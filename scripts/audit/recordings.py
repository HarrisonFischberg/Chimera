"""Compare private, version-matched local recordings with production scores.
Requires numpy, scipy and ffmpeg. Deliberately has no network input.
"""
import argparse, copy, gzip, hashlib, json, subprocess
from pathlib import Path
import numpy as np
from scipy.signal import find_peaks

SR, FPS = 8000, 50

def decode(path):
    if not path.is_file():
        raise FileNotFoundError(path)
    raw = subprocess.check_output(['ffmpeg','-v','error','-nostdin','-protocol_whitelist','file',
        '-i',str(path.resolve()),'-vn','-ac','1','-ar',str(SR),'-t','800','-f','f32le','-'])
    return np.frombuffer(raw,dtype='<f4')

def notes(score):
    def clock(b):
        return float(np.interp(b,score['grid'],score['times']))
    origin = clock(score['start']) - .3
    rows = []
    for i,(b,_,role,_,raw) in enumerate(score['voices']):
        if role not in ('lead','reply','high'):
            continue
        for j,(pitch,duration) in enumerate(raw['notes']):
            if pitch and clock(b+duration)-clock(b)>=.09:
                rows.append((clock(b)-origin,clock(b+duration)-origin,pitch,i,j))
            b += duration
    return sorted(rows), clock(score['end'])-origin

def chroma(audio):
    # Local spectral peaks across octaves. Use mixed recordings for timing only.
    windows = np.lib.stride_tricks.sliding_window_view(np.pad(audio,320),640)[::SR//FPS]
    freq = np.fft.rfftfreq(1024,1/SR)[10:260]
    pitch = np.rint(69+12*np.log2(freq/440)).astype(int)%12
    blocks = []
    for start in range(0,len(windows),512):
        mag = np.abs(np.fft.rfft(windows[start:start+512]*np.hanning(640),1024))[:,10:260]
        peaks = (mag>np.roll(mag,1,axis=1)) & (mag>=np.roll(mag,-1,axis=1))
        weights = np.array([(mag*peaks)[:,pitch==p].max(axis=1) for p in range(12)]).T
        weights /= 1e-5+weights.max(axis=1,keepdims=True)
        blocks.append(weights-weights.mean(axis=1,keepdims=True))
    return np.vstack(blocks)

def alignment(rows,energy):
    # Fit a small tempo and count-in error. Never splice sections or
    # extrapolate from a preview. Reserve every third note for validation.
    anchors = np.array([[(a+b)/2,p%12] for a,b,p,*_ in rows])
    if len(anchors)<40 or np.ptp(anchors[:,0])<35:
        return None
    t,p = anchors.T
    p = p.astype(int)
    held = np.arange(len(t))%3==1
    def scores(rate,offset):
        idx = np.rint((t*rate+offset)*FPS).astype(int)
        return np.where((idx>=0)&(idx<len(energy)),energy[idx.clip(0,len(energy)-1),p],0)
    offsets = np.arange(-1.5,1.501,.02)[:,None]
    trials = []
    for rate in np.arange(.98,1.0201,.001):
        fit = scores(rate,offsets)[:,~held].mean(axis=1)
        j = np.argmax(fit)
        trials.append((fit[j],float(rate),float(offsets[j,0])))
    _,rate,delay = max(trials)
    base,after = scores(1,0),scores(rate,delay)
    gain = after-base
    good = after[held].mean()>.18 and gain[held].mean()>.06 and gain[~held].mean()>.06
    # Require support across the performance, not just the hook.
    for part in np.array_split(np.flatnonzero(held),3):
        good = good and gain[part].mean()>.005
    return dict(scale=round(rate,6),delay=round(delay,4),apply=bool(good),
                heldOutGain=round(float(gain[held].mean()),4),agreement=round(float(after[held].mean()),4))

def fundamental(x):
    # Normalized autocorrelation on the center of a dry vocal. Reject
    # imprecise, unvoiced or unstable notes rather than rounding slides.
    estimates = []
    for start in range(0,len(x)-479,80):
        block = x[start:start+480].astype(float)
        block -= block.mean()
        if np.std(block)<.006:continue
        corr = np.correlate(block,block,'full')[479:600]
        power = np.r_[0,np.cumsum(block**2)]
        corr /= np.sqrt(power[480-np.arange(121)]*(power[-1]-power[:121])+1e-15)
        candidates = find_peaks(corr,height=max(.86,.96*corr[9:].max()))[0]
        candidates = candidates[candidates>=9]
        if not len(candidates):continue
        k = candidates[0]
        lag = k+.5*(corr[k-1]-corr[k+1])/(corr[k-1]+corr[k+1]-2*corr[k])
        estimates.append(69+12*np.log2(SR/(440*lag)))
    if len(estimates)<max(6,.62*(len(x)-480)/80):return None
    p = round(float(np.median(estimates)))
    if np.mean(np.abs(np.array(estimates)-p)<.32)<.85:return None
    return p

def compare(song,audio,stem=False):
    rows,duration = notes(song)
    result = {'notes':len(rows),'changes':[]}
    if abs(len(audio)/SR-duration)>max(3,.04*duration):
        return {**result,'status':'duration mismatch'},None
    fit = alignment(rows,chroma(audio))
    if not fit or fit['agreement']<.18:
        return {**result,'status':'weak match','fit':fit},None
    result['fit']=fit
    out = copy.deepcopy(song)
    if fit['apply']:
        grid,times = np.array(song['grid']),np.array(song['times'])*fit['scale']
        start = np.interp(song['start'],grid,times)
        new = start+.3*(fit['scale']-1)-fit['delay']
        first = min(song['band'][0][0],song['voices'][0][0])
        if new>np.interp(first,grid,times):
            return {**result,'status':'would trim music'},None
        if new<times[0]:
            grid = np.r_[grid[0]+(new-times[0])*(grid[1]-grid[0])/(times[1]-times[0]),grid]
            times = np.r_[new,times]
        out.update(grid=grid.tolist(),times=times.tolist(),start=float(np.interp(new,times,grid)),
                   bpm=round(song['bpm']/fit['scale']))
        rows,_ = notes(out)
    if stem and fit['agreement']>.38:
        observed = [fundamental(audio[max(0,int((a+.035)*SR)):int((b-.035)*SR)]) if b-a>.22 else None
                    for a,b,*_ in rows]
        evidence = [v-p for v,(_,_,p,*_) in zip(observed,rows) if v is not None]
        if len(evidence)>=25:
            shift = int(np.median(evidence))
            result.update(stableNotes=len(evidence),register=shift)
            if shift%12==0 and np.mean(np.array(evidence)==shift)>.82:
                for n,(_,_,p,i,j) in enumerate(rows):
                    if n==0 or n==len(rows)-1 or observed[n] is None:continue
                    if any(observed[k]!=rows[k][2]+shift for k in (n-1,n+1)):continue
                    q = observed[n]-shift
                    if 36<=q<=85 and 0<abs(q-p)<=3:
                        out['voices'][i][4]['notes'][j][0] = q
                        result['changes'].append([i,j,p,q])
    changed = fit['apply'] or bool(result['changes'])
    result['status']='corrected candidate' if changed else 'no safe edit'
    return result,out if changed else None

def batch(cache,manifest,destination):
    files=json.loads(manifest.read_text())
    if destination.exists() and any(destination.iterdir()):
        raise ValueError('Choose an empty output directory to avoid stale edits')
    destination.mkdir(exist_ok=True,parents=True)
    with (destination/'report.jsonl').open('w') as report:
        for path in sorted(cache.glob('*.gz')):
            record={'id':path.stem,'status':'missing recording'}
            try:
                song=json.load(gzip.open(path))
                record.update(title=song['title'],artist=song['artist'])
                spec=files.get(path.stem)
                if spec:
                    if (spec['title'],spec['artist'])!=(song['title'],song['artist']):
                        raise ValueError('catalog identity mismatch')
                    audio=decode(manifest.parent/spec['file'])
                    record['audioDigest']=hashlib.sha256(audio).hexdigest()
                    result,out=compare(song,audio,spec.get('isolatedVocal') is True)
                    record.update(result)
                    if out:
                        with gzip.open(destination/path.name,'wt') as f:json.dump(out,f)
            except Exception as error:
                record.update(status='error',error=str(error)[:200])
            print(json.dumps(record),file=report)

if __name__=='__main__':
    cli=argparse.ArgumentParser()
    for name in ('cache','manifest','destination'):cli.add_argument(name,type=Path)
    batch(**vars(cli.parse_args()))
