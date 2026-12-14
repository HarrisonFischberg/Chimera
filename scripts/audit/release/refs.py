import csv
import gzip
import json
from pathlib import Path

import mido
import numpy as np
from match import index, key, songs
from rapidfuzz.distance import Levenshtein


def pitchrefs():
    for r in csv.reader(open("rs.txt", encoding="latin-1"), delimiter="\t"):
        if len(r) < 4:
            continue
        i = index.get(key(r[2], r[3]))
        if not i:
            continue
        matches = list(Path("rs200_melody_nlt").glob(r[0] + "_*.nlt"))
        if not matches:
            continue
        vals = [l.split() for l in open(matches[0]) if len(l.split()) == 4]
        yield i, "rock", [(float(v[0]), int(v[2])) for v in vals if int(v[2]) > 0]
    for row in csv.DictReader(open("bi/metadata/bimmuda_per_song_metadata.csv")):
        i = index.get(key(row["Title"], row["Artist"]))
        if not i:
            continue
        paths = list(
            (Path("bi/bimmuda_dataset") / row["Year"] / row["Position"]).glob(
                "*_full.mid"
            )
        )
        if not paths:
            continue
        t = 0
        vals = []
        for e in mido.MidiFile(paths[0]):
            t += e.time
            if e.type == "note_on" and e.velocity:
                vals.append((t, e.note))
        yield i, "billboard", vals


def melody(s):
    origin = np.interp(s["start"], s["grid"], s["times"]) - 0.3
    flat = []
    for i, (b, _, role, _, r) in enumerate(s["voices"]):
        if role not in ["lead", "reply", "high"]:
            continue
        for j, (p, d) in enumerate(r["notes"]):
            if p:
                flat.append((b, p, i, j, d))
            b += d
    flat.sort()
    tm = np.interp([v[0] for v in flat], s["grid"], s["times"]) - origin
    return [(t, *v[1:]) for t, v in zip(tm, flat)]


def pitches(s, source, ref):
    a = melody(s)
    p = [v[1] for v in a]
    if min(len(p), len(ref)) < 30:
        return None
    best = sorted(
        (Levenshtein.distance(p, [n + k for t, n in ref]), k) for k in range(-18, 19)
    )
    dist, shift = best[0]
    q = [n + shift for t, n in ref]
    ratio = 1 - dist / max(len(p), len(q))
    if ratio < 0.52 or best[1][0] - dist < 0.10 * len(p):
        return None
    edits = []
    anchors = []
    for tag, l, r, u, v in Levenshtein.opcodes(p, q):
        if tag == "equal" and r - l >= 3:
            anchors.extend((a[j][0], ref[u + j - l][0]) for j in range(l, r))
        if tag != "replace" or r - l != 1 or v - u != 1:
            continue
        if min(l, u, len(p) - r, len(q) - v) < 4:
            continue
        if p[l - 4 : l] != q[u - 4 : u] or p[r : r + 4] != q[v : v + 4]:
            continue
        if len(set(q[u - 4 : u + 5])) < 3 or not 36 <= q[u] <= 85:
            continue
        if abs(q[u] - p[l]) > 4 and abs(q[u] - p[l]) != 12:
            continue
        # Guard ornamental notes and covers with a different rhythm.
        x = np.array([e[0] for e in a[l - 3 : l + 4]])
        y = np.array([e[0] for e in ref[u - 3 : u + 4]])
        if np.min(np.diff(x)) < 0.08 or np.min(np.diff(y)) < 0.08:
            continue
        if np.max(abs((x - x[0]) / np.ptp(x) - (y - y[0]) / np.ptp(y))) > 0.092:
            continue
        if source == "rock" and abs(x[3] - y[3]) > 3:
            continue
        if not 0.84 < np.ptp(x) / np.ptp(y) < 1.16:
            continue
        if p[l - 1] == p[l] == p[l + 1]:
            continue
        _, _, i, j, d = a[l]
        edits.append([i, j, q[u], d])
    return dict(
        source=source,
        ratio=round(ratio, 3),
        edits=edits,
        anchors=anchors if source == "rock" else [],
    )


if __name__ == "__main__":
    matches = {}
    seen = set()
    for i, source, ref in pitchrefs():
        seen.add(i)
        s = json.load(gzip.open("cache/" + i + ".gz"))
        o = pitches(s, source, ref)
        if o:
            if i in matches and matches[i]["ratio"] > o["ratio"]:
                continue
            matches[i] = o
    print(len(seen), len(matches), sum(len(t["edits"]) for t in matches.values()))
    print(
        [
            (songs[i][0], v["source"], len(v["edits"]))
            for i, v in matches.items()
            if v["edits"]
        ][:22]
    )
    json.dump(matches, open("pitch.json", "w"))
