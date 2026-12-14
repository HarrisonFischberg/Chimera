# Supplement embedded lyrics with exact artist/title matches. Only record
# the lyric identifier in the deployed index. Keep the audit cache local.
import sys,json,gzip,pathlib,re,subprocess,time,collections
from names import names,canonical
import pyarrow.parquet as pq
root=pathlib.Path(sys.argv[1])
sources=json.load(gzip.open('chimera/catalog.gzdata'))
mapping=collections.defaultdict(list)
for i,(_,_,paths) in enumerate(sources[:2]):
    for path in paths:
        t,a=names(i,path)
        if a:mapping[canonical(t,a)].append([t,a])
known={}
for item in pq.read_table(root/'dali.parquet').to_pylist():
    k=canonical(item['lrclib_title'],item['lrclib_artist'])
    if item['lrclib_synced_lyrics'] and k in mapping:
        known[k]={'id':item['lrclib_id'],'duration':item['lrclib_duration'],'syncedLyrics':item['lrclib_synced_lyrics']}
cache=root/'lyrics.jsonl'
if cache.exists():
    for line in open(cache):
        a,t,v=json.loads(line);known[(a,t)]=v
print('bulk matches',len(known),flush=True)
from urllib.parse import urlencode
ordered=sorted(mapping,key=lambda k:(k[1] not in ['yesterday','espresso','imagine','hotelcalifornia','smellsliketeenspirit','nothingelsematters','yellowsubmarine','takeonme','wonderwall','creep','billiejean','letitbe','heyjude','dancingqueen','sweetchildomine','badguy','blindinglights','shapeofyou','thriller','hallelujah','wannabe','someonelikeyou','dontstopbelievin','loseyourself','rollinginthedeep','vivalaVida'.lower(),'likeaprayer','africa','thefinalcountdown','everybreathyoutake','tinyDancer'.lower()],-len(mapping[k])))
with open(cache,'w') as out:
    for (a,t),entry in known.items():out.write(json.dumps([a,t,entry])+'\n')
    out.flush()
    for a,t in [k for k in ordered if k not in known][:125]:
        title,artist=mapping[(a,t)][0]
        url='https://lrclib.net/api/search?'+urlencode({'track_name':title,'artist_name':artist})
        time.sleep(.65)
        r=subprocess.run(['curl','-fsS','--max-time','10','-A','Chimera Studio catalog check (https://harrisonfischberg.com/chimera/)',url],capture_output=True)
        if b'429' in r.stderr:break
        if r.returncode:continue
        rows=[v for v in json.loads(r.stdout) if v.get('syncedLyrics') and v['duration'] and canonical(v['trackName'],v['artistName'])==(a,t)]
        if rows:
            out.write(json.dumps([a,t,{k:rows[0][k] for k in ['id','duration','syncedLyrics']}])+'\n')
            out.flush()
