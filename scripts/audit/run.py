import os,sys,gzip,json,zipfile,subprocess,base64,concurrent.futures,pathlib
cache=pathlib.Path(sys.argv[1]).resolve()
stage=sys.argv[2]
sources=json.load(gzip.open('chimera/catalog.gzdata'))
def worker(idx):
    i,k=idx
    out=cache/f'{stage}-{i}-{k}.jsonl'
    with zipfile.ZipFile(cache/f'{i}.zip') as z,open(out,'w') as f:
        root=z.namelist()[0]
        assert root.endswith(sources[i][1].split('/')[-1]+'/')
        p=subprocess.Popen(['node',cache/'check.mjs',stage],stdin=subprocess.PIPE,stdout=f)
        for n,path in enumerate(sources[i][2]):
            if n%3!=k: continue
            ident=f'{i}:{n}'
            if stage=='voice' and ident not in candidates:continue
            data=base64.b64encode(z.read(root+path)).decode()
            p.stdin.write((json.dumps([ident,data,candidates.get(ident)])+'\n').encode())
        p.stdin.close()
        assert p.wait()==0
    print(out,flush=True)
candidates=json.load(open(cache/'candidates.json')) if stage=='voice' else {}
subprocess.run(['scripts/film/node_modules/.bin/esbuild','scripts/audit/check.mjs','--bundle','--format=esm','--platform=node','--outfile='+str(cache/'check.mjs')],check=True)
with concurrent.futures.ThreadPoolExecutor(8) as pool:
    list(pool.map(worker,[(i,k) for k in range(3) for i in (2,0,1)]))
