"""Apply only audited deltas to the same library used for the lookup pass."""
import gzip,json,pathlib,sys
cache=pathlib.Path(sys.argv[1])
index=pathlib.Path('chimera/library.gzdata')
rows=json.load(gzip.open(index))
runs=[r for path in cache.glob('report[0-9]*.json') for r in json.load(open(path))]
expected={i for i,r in enumerate(rows) if r[2]}|set('queen bird chop-suey stairway time aerials always'.split())
assert len(runs)==len(expected) and {r['i'] for r in runs}==expected
ok=[r for r in runs if 'plan' in r]
for entry in ok:
 i=entry['i']
 assert isinstance(i,int)
 title,artist,voices,band=rows[i]
 cached=json.load(gzip.open(cache/'cache'/f'{i}.gz'))
 assert (title,artist)==(cached['title'],cached['artist'])
 ref=voices[0]
 if len(ref)==4:ref.append(None)
 assert len(ref)==5
 ref.append(entry['plan'])
assert sum(len(r[2][0])==6 for r in rows if r[2])==len(ok)
index.write_bytes(gzip.compress(json.dumps(rows,ensure_ascii=False,separators=(',',':')).encode(),mtime=0))
timed=[r['stats'] for r in ok if 'before' in r['stats']]
report=dict(reviewed=len(runs),notes=sum(r['stats']['notes'] for r in runs),
 multipleFiles=sum(r['stats']['files']>1 for r in runs),
 multipleLeadCandidates=sum(r['stats']['melodies']>1 for r in runs),
 matchedClocks=sum(bool(r['stats']['references']) for r in runs),
 changed=len(ok),localTiming=len(timed),rejectedChanges=sum('reject' in r for r in runs),
 heldOutMeanSeconds={k:round(sum(t[k] for t in timed)/len(timed),3) for k in ('before','after')})
for field in ['pitch','redistributed','rushed']:
 report[field]={'songs':sum(bool(r['stats'][field]) for r in ok),'events':sum(r['stats'][field] for r in ok)}
pathlib.Path('scripts/audit/review-results.json').write_text(json.dumps(report,indent=2)+'\n')
print(report)
