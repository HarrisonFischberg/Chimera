import collections
import json
import pathlib
import re
import tarfile

from match import index, key


def data():
    out = collections.defaultdict(list)
    m = {r[1]: r[0] for r in map(json.loads, open("ids.jsonl"))}
    for mb, v in map(json.loads, open("ab.jsonl")):
        if not v:
            continue
        t, a, album, d, b, bpm = v
        i = m[mb]
        if index.get(key(t, a)) != i or re.search(
            "(?i)\\b(live|tribute|concert|remix|karaoke|unplugged|demo|acoustic)\\b",
            album,
        ):
            continue
        out[i].append(("ab", mb, d, b))
    for i, entries in json.load(open("harmonix.json")).items():
        for r in entries:
            file = pathlib.Path("hx/dataset/beats_and_downbeats") / (r["File"] + ".txt")
            if file.exists():
                out[i].append(
                    (
                        "hx",
                        r["File"],
                        float(r["Duration"]),
                        [float(l.split()[0]) for l in open(file) if l.strip()],
                    )
                )
    with tarfile.open("beatles.tar.gz") as f:
        for entry in f:
            if not (entry.name.startswith("beat/") and entry.name.endswith(".txt")):
                continue
            t = re.sub("^.*?-_", "", entry.name.split("/")[-1][:-4]).replace("_", " ")
            i = index.get(key(t, "The Beatles"))
            if not i:
                continue
            beats = [
                float(line.split()[0]) for line in f.extractfile(entry) if line.strip()
            ]
            if beats:
                out[i].append(("qm", t, beats[-1], beats))
    return out
