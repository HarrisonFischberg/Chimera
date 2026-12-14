import collections
import csv
import gzip
import json
import pathlib
import re
import sys
import unicodedata


def catalog():
    entries = {}
    for path in pathlib.Path("cache").glob("*.gz"):
        s = json.load(gzip.open(path))
        entries[path.stem] = [s["title"], s["artist"]]
    return entries


songs = (
    json.load(open("songs.json")) if pathlib.Path("songs.json").exists() else catalog()
)
if __name__ == "__main__":
    songs = catalog()
    json.dump(songs, open("songs.json", "w"))


def norm(s):
    return re.sub("[^a-z0-9]", "", unicodedata.normalize("NFKD", s.casefold()))


def artist(s):
    return norm(re.sub(r"^the |,? the$", "", s.casefold()))


def key(t, a):
    return norm(t), artist(a)


index = {key(t, a): i for i, (t, a) in songs.items() if a}
for i, (t, a) in songs.items():
    if len(a.split()) == 2 and not a.lower().startswith("the "):
        index.setdefault((norm(t), artist(" ".join(a.split()[::-1]))), i)
if __name__ == "__main__":
    artists = {k[1] for k in index}
    hits = collections.defaultdict(list)
    for r in csv.DictReader(open("hx/dataset/metadata.csv")):
        i = index.get(key(r["Title"], r["Artist"]))
        if i:
            hits[i].append(r)
    json.dump(hits, open("harmonix.json", "w"))
    print("Harmonix", len(hits), flush=True)
    names = {}
    with open("ids.jsonl", "w") as out:
        for r in csv.reader(sys.stdin):
            if len(r) != 10:
                continue
            if r[3] not in names:
                names[r[3]] = artist(r[3]) in artists
            if not names[r[3]]:
                continue
            i = index.get(key(r[7], r[3]))
            if not i or re.search(
                r"(?i)\b(live|remix|demo|acoustic|in concert|unplugged|tribute|karaoke)\b",
                r[5],
            ):
                continue
            print(json.dumps([i, r[6], r[5], r[3], r[7]]), file=out, flush=True)
