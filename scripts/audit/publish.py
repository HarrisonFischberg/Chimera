"""Create the public role index. No lyric text or MIDI data is included."""
import collections,gzip,json,pathlib,sys,re
from names import names,key,canonical
cache=pathlib.Path(sys.argv[1])
def rows(passname):
    return {r['id']:r for f in sorted(cache.glob(passname+'-*.jsonl')) for r in map(json.loads,open(f))}
scan=rows('scan')
voices=rows('voice')
sources=json.load(gzip.open('chimera/catalog.gzdata'))
assert len(scan)==sum(len(r[2]) for r in sources)
assert set(voices)==set(json.load(open(cache/'candidates.json')))
bundled=[('Bohemian Rhapsody','Queen'),('Free Bird','Lynyrd Skynyrd'),('Chop Suey!','System of a Down'),('Stairway to Heaven','Led Zeppelin'),('Time','Pink Floyd'),('Aerials','System of a Down'),('I Will Always Love You','Whitney Houston')]
def artistkey(a):
    return key(''.join(sorted(re.findall(r"\w+",re.sub(r'^the\s+|,?\s+the$','',a.lower())))))
def group(t,a):
    return artistkey(a),canonical(t,a)[1]
built={group(t,a) for t,a in bundled}
# Prefer an attributed, readable name for identical note sequences.
byhash=collections.defaultdict(list)
for ident,r in scan.items():
    v=voices.get(ident,{})
    if not r.get('band') and 'lyric' not in v:continue
    i,n=map(int,ident.split(':'))
    t,a=names(i,sources[i][2][n])
    byhash[r['hash']].append((i,n,t,a,r,v))
groups=collections.defaultdict(list)
for variants in byhash.values():
    variants.sort(key=lambda x:(not x[3],x[0],x[1]))
    _,_,t,a,*_=variants[0]
    if not t or not key(t) or len(t)>120 or any(group(t,a) in built for _,_,t,a,*_ in variants):continue
    if not a:
        t=re.sub(r'(?i)(?<=[a-z])(?:[ _-]?v?\d{1,2}|\(\d+\))$','',t)
        if len(re.sub('[^a-z]','',t.lower()))<4 or re.fullmatch('(?:song|track|midi|unknown|untitled)[ _0-9-]*',t,re.I):continue
    groups[group(t,a)].append((t,a,variants))
# Omit anonymous copies if a titled performance is already available.
attributed={t for a,t in set(groups)|built if a}
qualified={prefix for a,t in set(groups)|built if a for prefix in (a+t,t+a)}
result=[]
for (who,title),versions in groups.items():
    if not who and (title in attributed or title in qualified):continue
    t,a,_=min(versions,key=lambda v:(len(v[0]),v[0]))
    allfiles=[file for _,_,files in versions for file in files]
    allfiles.sort(key=lambda x:(-x[4]['tracks'],x[0],x[1]))
    backing=[[i,n] for i,n,_,_,r,v in allfiles if r.get('band')]
    allfiles.sort(key=lambda x:(bool(x[-1].get('lyric')),not x[4].get('lead'),-x[4]['tracks'],x[0],x[1]))
    vocals=[[i,n,v['lyric'],v['channel']] for i,n,_,_,r,v in allfiles if 'lyric' in v]
    result.append([t,a,vocals[:3],backing[:3]])
result.sort(key=lambda x:(not x[1],x[0].casefold(),x[1].casefold()))
def save(path,data):
    pathlib.Path(path).write_bytes(gzip.compress(json.dumps(data,ensure_ascii=False,separators=(',',':')).encode(),mtime=0))
save('chimera/verified.gzdata',result)
stats=dict(files=len(scan),readable=sum('hash' in x for x in scan.values()),backingFiles=sum(bool(x.get('band')) for x in scan.values()),vocalCandidates=len(voices),vocalFiles=sum('lyric' in v for v in voices.values()),distinctPerformances=len(byhash),catalogSongs=len(result),vocalSongs=sum(bool(x[2]) for x in result),instrumentalSongs=sum(bool(x[3]) for x in result),bundled=len(built))
print(stats)
pathlib.Path('scripts/audit/results.json').write_text(json.dumps(stats,indent=2)+'\n')
