from names import canonical,names
import gzip,sys,pathlib,json
root=pathlib.Path(sys.argv[1])
data=json.load(gzip.open('chimera/catalog.gzdata'))
lyrics={(a,t):v for a,t,v in map(json.loads,open(root/'lyrics.jsonl'))}
options={}
count=0
for path in sorted(root.glob('scan-*.jsonl')):
    for r in map(json.loads,open(path)):
        count+=1
        i,n=map(int,r['id'].split(':'))
        if not r.get('hash') or r['duration']<30:continue
        title,artist=names(i,data[i][2][n])
        lrc=lyrics.get(canonical(title,artist))
        if lrc or r.get('embedded'):options[r['id']]=lrc
assert count==sum(len(r[2]) for r in data),count
print(count,len(options))
json.dump(options,open(root/'candidates.json','w'))
