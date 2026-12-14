"""Join the private LRCLIB hit files (candidate index, id, duration, cues)
to the published library. Ignore live/remix releases at snapshot extraction."""
import gzip,json,pathlib,sys,collections
cache,hits=map(pathlib.Path,sys.argv[1:])
candidates=json.load(gzip.open('chimera/verified.gzdata'))
rows=json.load(gzip.open('chimera/library.gzdata'))
lookup={(t,a):i for i,(t,a,v,b) in enumerate(rows) if v}
ids={i:lookup.get((t,a)) for i,(t,a,*_) in enumerate(candidates)}
for i,name in enumerate('queen bird chop-suey stairway time aerials always'.split()):
 ids[len(candidates)+i]=name
found=collections.defaultdict(dict)
for n in range(75):
 for i,ident,dur,text in map(json.loads,open(hits/f'{n}.hit')):
  k=ids.get(i)
  if k is None or not 8<=text.count('\n')<=200 or len(text)>16000:continue
  if len(found[k])<20:found[k].setdefault(text,[ident,dur])
with open(cache/'versions.json','w') as out:
 json.dump({k:[[i,d,t] for t,(i,d) in v.items()] for k,v in found.items()},out)
print(len(found),sum(map(len,found.values())))
