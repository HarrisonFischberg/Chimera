"""Smoke-test all distinct roles in verified.gzdata. See README for inputs."""
import base64, concurrent.futures, gzip, json, pathlib, subprocess, sys, zipfile
cache=pathlib.Path(sys.argv[1]).resolve()
role=sys.argv[2]
assert role in ('voice','band','publish')
rows=json.load(gzip.open('chimera/verified.gzdata'))
sources=json.load(gzip.open('chimera/catalog.gzdata'))
builtins='queen bird chop-suey stairway time aerials always mahna'.split()
if role=='publish':
    report={}
    for mode,column in [('voice',2),('band',3)]:
        results=json.load(open(cache/f'{mode}-library.json'))
        expected=set(builtins)|{i for i,r in enumerate(rows) if r[column]}
        assert len(results)==len(expected) and {v['i'] for v in results}==expected
        assert all(v['role']==mode for v in results)
        if mode=='voice':
            # Expanded candidates must also clear a release-clock check.
            # Retain established songs if no suitable external version exists.
            for v in results:
                if v.get('ok') and isinstance(v['i'],int) and rows[v['i']][2][0][5:]==['release']:
                    if v.get('timing',{}).get('after',999)>.8:
                        v.update(ok=False,error='Insufficient timing agreement')
        failed=[v['i'] for v in results if not v.get('ok')]
        assert all(isinstance(i,int) for i in failed)
        for i in failed:rows[i][column]=[]
        report[mode]={'tested':len(results),'published':len(results)-len(failed),'excluded':len(failed)}
        if mode=='voice':
            for row in rows:
                if row[2]:del row[2][0][4:]
            for v in results:
                plan=v.get('timing',{}).get('plan')
                if plan and v.get('ok'):
                    rows[v['i']][2][0][4:]=[plan]
            timed=[v['timing'] for v in results if v.get('ok') and v.get('timing')]
            if timed:
                fixed=[t for t in timed if t.get('plan')]
                report[mode].update(matchedTiming=len(timed),adjusted=len(fixed))
                for field in ('before','after'):
                    report[mode][field+'MeanSeconds']=round(sum(t[field] for t in fixed)/max(1,len(fixed)),3)
            report[mode]['lyricLines']=sum(v.get('lines',0) for v in results if v.get('ok'))
    data=[r for r in rows if r[2] or r[3]]
    for key,col in [('voice',2),('band',3)]:
        assert sum(bool(r[col]) for r in data)+len(builtins)==report[key]['published']
    pathlib.Path('chimera/library.gzdata').write_bytes(gzip.compress(json.dumps(data,ensure_ascii=False,separators=(',',':')).encode(),mtime=0))
    pathlib.Path('scripts/audit/library-results.json').write_text(json.dumps(report,indent=2)+'\n')
    print(report)
    sys.exit()
previous={}
if '--recheck' in sys.argv:
    previous={v['i']:v for v in json.load(open(cache/f'{role}-library.json')) if v.get('ok')}
def lane(k):
    archives={}
    def get(a,b):
        path=cache/'scores'/f'{a}_{b}'
        if path.exists():return path.read_bytes()
        if a not in archives:archives[a]=zipfile.ZipFile(cache/f'{a}.zip')
        z=archives[a]
        return z.read(z.namelist()[0]+sources[a][2][b])
    out=cache/f'{role}-library-{k}.jsonl'
    with open(out,'w') as f:
        proc=subprocess.Popen(['node',cache/'library.mjs',cache],stdin=subprocess.PIPE,stdout=f)
        def submit(row):proc.stdin.write((json.dumps(row)+'\n').encode())
        for name in builtins[k::4]:
            if name not in previous:submit([name,role,[]])
        for i in range(k,len(rows),4):
            if i in previous:continue
            title,artist,vocals,band=rows[i]
            if not (vocals if role=='voice' else band):continue
            refs=vocals+band if role=='voice' else band[:1]
            payload=[[a,b,base64.b64encode(get(a,b)).decode()] for a,b,*_ in refs]
            submit([i,role,payload])
        proc.stdin.close()
        assert proc.wait()==0
    return list(map(json.loads,open(out)))
with concurrent.futures.ThreadPoolExecutor(4) as pool:
    results=list(previous.values())+sum(pool.map(lane,range(4)),[])
assert len(results)==len(builtins)+sum(bool(r[2 if role=='voice' else 3]) for r in rows)
json.dump(results,open(cache/f'{role}-library.json','w'))
print(role,len(results),sum(bool(r.get('ok')) for r in results))
