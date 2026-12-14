from calculate import *
from tempo_fetch import base, remaining, subprocess
from refs import pitchrefs, pitches
import xml.etree.ElementTree as ET
import tarfile, sys

rev = (base / "rev").read_text().strip()
matches = {}
for l in open(base / "index"):
    row = json.loads(l)
    m = dict(row["metadata"])
    for title in m.get("musicName", []):
        for a in m.get("artists", [])[:1]:
            i = index.get(key(title, a))
            if i in remaining:
                matches[i] = row["rawLyricFile"]


def sec(t):
    n = 0
    for part in t.split(":"):
        n = n * 60 + float(part)
    return n


def words(i):
    f = base / matches[i]
    if not f.exists():
        subprocess.run(
            [
                "curl",
                "-fsSL",
                "--retry",
                "2",
                "https://raw.githubusercontent.com/amll-dev/amll-ttml-db/"
                + rev
                + "/raw-lyrics/"
                + f.name,
                "-o",
                str(f),
            ],
            check=True,
        )
    for p in ET.parse(f).iterfind(".//{*}p"):
        data = [
            (norm(x.text), sec(x.get("begin")))
            for x in p.findall("{*}span")
            if x.get("begin") and x.text and norm(x.text)
        ]
        if data:
            yield data


timed = json.load(open("timed.json"))


def cues(s):
    entry = timed.get(str(s.get("timingRef", ""))) or timed.get(
        (re.search(r"LRCLIB (\d+)", s.get("credit", "")) or ["", ""])[1]
    )
    if not entry:
        return []
    l = collections.defaultdict(list)
    for text in entry["syncedLyrics"].splitlines():
        k = norm(re.sub(r"\[[^\]]+\]", "", text))
        for m, v in re.findall(r"\[(\d+):(\d+\.?\d*)\]", text):
            l[k].append(int(m) * 60 + float(v))
    origin = np.interp(s["start"], s["grid"], s["times"]) - 0.3
    a = []
    for b, _, role, text, r in s["voices"]:
        times = l.get(norm(text))
        if not times or len(norm(text)) < 6:
            continue
        t = np.interp(b, s["grid"], s["times"]) - origin
        u = min(times, key=lambda u: abs(t - u))
        if abs(u - t) < 3 and (not a or u > a[-1][1] + 0.4):
            a.append((t, u))
    return a


def anchors(s, i):
    groups = collections.defaultdict(list)
    for row in words(i):
        groups["".join(w for w, t in row)].append(row)
    out = []
    start = np.interp(s["start"], s["grid"], s["times"])
    for b, _, role, text, r in s["voices"]:
        t = np.interp(b, s["grid"], s["times"]) - start + 0.3
        hits = [row for row in groups.get(norm(text), []) if abs(row[0][1] - t) < 2]
        if len(hits) != 1:
            continue
        row = hits[0]
        a = {}
        prefix = ""
        k = 0
        for note, d in r["notes"]:
            if note:
                syl = r["syllables"][k]
                k += 1
                if not syl.get("melisma"):
                    a[len(prefix)] = np.interp(b, s["grid"], s["times"]) - start + 0.3
                    prefix += norm(syl.get("text", ""))
            b += d
        points = [(t, row[0][1])]
        if prefix == norm(text):
            j = len(row[0][0])
            for w, u in row[1:]:
                if j in a and abs(u - a[j]) < 1:
                    points.append((a[j], u))
                j += len(w)
        out.append(points)
    return out


def fit(s, i, pairs, source):
    if len(pairs) < 16:
        return
    train = np.array([p for j, g in enumerate(pairs) if j % 3 != 2 for p in g])
    test = np.array([p for j, g in enumerate(pairs) if j % 3 == 2 for p in g])
    if len(test) < 6:
        return
    x, y = train.T
    e = y - x
    if np.ptp(x) < 70 or np.mean(abs(e)) > 0.75:
        return
    X = [0.3]
    Y = [0.0]
    start = np.interp(s["start"], s["grid"], s["times"])
    length = np.interp(s["end"], s["grid"], s["times"]) - start + 0.3
    for t in np.arange(10, length, 10):
        keep = abs(x - t) < 21
        if keep.sum() < 5:
            continue
        err = e[keep]
        m = np.median(err)
        if np.median(abs(err - m)) > 0.18:
            continue
        bound = 0.013 * (t - X[-1])
        X.append(t)
        Y.append(
            float(
                np.clip(0.78 * m, max(-0.225, Y[-1] - bound), min(0.225, Y[-1] + bound))
            )
        )
    if len(X) < 6:
        return
    for sample in (train, test):
        u, v = sample.T
        before = abs(v - u)
        after = abs(v - u - np.interp(u, X, Y))
        if (
            np.mean(before - after) < 0.043
            or np.mean(after) > 0.41
            or np.mean(after > before + 0.09) > 0.09
        ):
            return
        if min(np.mean(q) for q in np.array_split(before - after, 3)) < -0.01:
            return
    plan = dict(
        source=source,
        knots=[[float(start + t - 0.3), round(z, 5)] for t, z in zip(X, Y)],
        n=len(test),
        before=round(float(before.mean()), 4),
        after=round(float(after.mean()), 4),
    )
    if not lyrics(s, plan, timed):
        return
    return plan


def guests():
    for row in csv.DictReader(open("bi/metadata/bimmuda_per_song_metadata.csv")):
        a = re.split(r"(?i) feat\.? | featuring |, | & | and | with ", row["Artist"])[0]
        t = re.split(r"(?i) \(feat\.? | \(with ", row["Title"])[0]
        i = index.get(key(t, a))
        if i in remaining and len(artist(a)) > 2:
            index[key(row["Title"], row["Artist"])] = i
    for i, src, ref in pitchrefs():
        if i in remaining:
            yield i, src, pitches(json.load(gzip.open("cache/" + i + ".gz")), src, ref)


def mcgill():
    with tarfile.open("extra/billboard.tgz") as f:
        for item in f:
            if not item.name.endswith("salami_chords.txt"):
                continue
            text = f.extractfile(item).read().decode("utf8", errors="replace")
            h = dict(re.findall(r"^# (\w+): (.*)$", text, re.M))
            i = index.get(key(h.get("title", ""), h.get("artist", "")))
            if i not in remaining:
                continue
            pts = [
                (float(t), s)
                for t, s in re.findall(r"^([0-9.e+-]+)\t(.+)$", text, re.M)
            ]
            beats = []
            if h.get("metre") == "4/4":
                for (x, label), (y, _) in zip(pts, pts[1:]):
                    n = (label.count("|") - 1) * 4
                    if n > 0 and 0.23 < (y - x) / n < 1.3:
                        beats.extend(np.linspace(x, y, n, endpoint=False))
            yield i, item.name.split("/")[1], pts[-1][0], beats


if __name__ == "__main__" and sys.argv[1:] == ["screen"]:
    res = {}
    for i in remaining:
        if not i.isdigit():
            continue
        s = json.load(gzip.open("cache/" + i + ".gz"))
        a = cues(s)
        if len(a) < max(20, len(s["voices"]) * 0.7):
            continue
        p = fit(s, i, [[pt] for pt in a], "cue")
        if p:
            res[i] = p
    json.dump(res, open(base / "candidates.json", "w"))
    print("candidates", len(res))
    sys.exit()
candidates = json.load(open(base / "candidates.json"))
beats = json.load(open(base / "refs.json"))
review = {i: dict(timing={}, pitch=[]) for i in remaining}
for i, src, p in guests():
    if p and p["edits"]:
        review[i].update(pitch=p["edits"], melodySource=src)


def corroborate(s, p, refs):
    start = np.interp(s["start"], s["grid"], s["times"])
    length = np.interp(s["end"], s["grid"], s["times"]) - start + 0.3
    X, Y = zip(*p["knots"])
    good = []
    for uid, d, bpm in refs:
        if abs(d - length) > max(6, 0.045 * d):
            continue
        bpm = min([bpm / 2, bpm, bpm * 2], key=lambda b: abs(s["bpm"] - b))
        if abs(s["bpm"] - bpm) > 0.019 * bpm:
            continue
        b = np.arange(s["start"], s["end"], 4)
        u = np.interp(b, s["grid"], s["times"])
        a = abs(np.diff(u) - 240 / bpm)
        z = abs(np.diff(u + np.interp(u, X, Y)) - 240 / bpm)
        if np.mean(z) > 0.023 or np.mean(z - a) > 0.006:
            continue
        good.append((abs(d - length), uid))
    return min(good)[1] if good else None


for i, p in candidates.items():
    s = json.load(gzip.open("cache/" + i + ".gz"))
    uid = corroborate(s, p, beats.get(i, []))
    if not uid:
        continue
    if i in matches:
        a = anchors(s, i)
        start = np.interp(s["start"], s["grid"], s["times"])
        if sum(map(len, a)) < 20:
            continue
        x, y = np.array(sum(a, [])).T
        X, Y = zip(*p["knots"])
        gain = abs(y - x) - abs(y - x - np.interp(x + start - 0.3, X, Y))
        if np.mean(gain) < 0.01:
            continue
        p["wordGain"] = round(float(np.mean(gain)), 4)
    p.update(source="LRCLIB + ReccoBeats", reference=uid)
    review[i]["timing"] = p
for i, r, d, b in mcgill():
    s = json.load(gzip.open("cache/" + i + ".gz"))
    p = model(s, "mcgill", d, b) or model(s, "mcgill", d, b, True)
    if p and lyrics(s, p, timed):
        p["reference"] = r
        review[i]["timing"] = p
accepted = {i: v for i, v in review.items() if v["timing"] or v["pitch"]}
print(
    len(accepted),
    [(songs[i][0], p["timing"].get("wordGain")) for i, p in accepted.items()],
)
json.dump(accepted, open(base / "proposals.json", "w"))
