"""Rebuild the client-side filename index. No recordings or scores are bundled."""
import gzip, json, pathlib, subprocess
root = pathlib.Path(__file__).resolve().parents[1]
sources = [
 ('Lakh MIDI', 'imsparsh/Lakh-MIDI-Dataset-Clean','10c79f6fa87a56e8a3ebe7e6ac2d97caf307b138'),
 ('SS14 MIDI','ProblematicReality/SS14-Midis','ec90dac9f0acc9aec01b2bac29656deff40143e4'),
 ('MIDI archives','sebamacchia/MIDIs','fe63b97210817f0169807e73906f1e9970a9070f'),
]
seen = set()
catalog = []
for label, repo, rev in sources:
    tree = json.loads(subprocess.check_output(['gh','api',f'repos/{repo}/git/trees/{rev}?recursive=1']))
    assert not tree['truncated'] and tree['sha'] == rev
    rows = []
    for item in tree['tree']:
        path = item['path']
        if (not path.lower().endswith(('.mid','.midi','.kar')) or
                not 128 <= item.get('size',0) <= 900000 or item['sha'] in seen):
            continue
        seen.add(item['sha'])
        rows.append(path)
    catalog.append([label,repo+'/'+rev,rows])
    print(label,len(rows))
data=json.dumps(catalog,ensure_ascii=False,separators=(',',':')).encode()
(root/'chimera'/'catalog.gzdata').write_bytes(gzip.compress(data,mtime=0))
