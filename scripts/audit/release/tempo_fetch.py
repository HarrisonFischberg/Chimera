from match import *
from urllib.parse import quote
import time, subprocess, concurrent.futures
from clocks import data
from refs import pitchrefs

old = set(data()) | {i for i, *_ in pitchrefs()}
remaining = {i: v for i, v in songs.items() if i not in old}
base = pathlib.Path("extra")
base.mkdir(exist_ok=True)


def get(k, path):
    f = base / k
    if f.exists():
        return json.loads(f.read_text())
    for n in range(3):
        try:
            r = subprocess.run(
                [
                    "curl",
                    "-sSL",
                    "--compressed",
                    "--max-time",
                    "15",
                    "-w",
                    "%{http_code}",
                    "-A",
                    "Chimera music reference audit (harrisonfischberg.com)",
                    "https://api.reccobeats.com/v1/" + path,
                ],
                capture_output=True,
            )
            if r.stdout[-3:] == b"429":
                time.sleep(45)
                continue
            if r.stdout[-3:] != b"200":
                raise ValueError
            v = json.loads(r.stdout[:-3])["content"]
            if k.endswith(".tracks"):
                v = [
                    [
                        x["id"],
                        x["trackTitle"],
                        [a["name"] for a in x["artists"]],
                        x["durationMs"],
                    ]
                    for x in v
                ]
            else:
                v = {x["id"]: x["tempo"] for x in v if x}
            f.write_text(json.dumps(v))
            return v
        except Exception:
            time.sleep(n + 1)
    return []


def search(i):
    t, a = remaining[i]
    return [
        (i, id, d)
        for id, title, artists, d in get(
            i + ".tracks", "track/search?searchText=" + quote(t, safe="")
        )
        if artists and d and key(t, a) == key(title, artists[0]) and artist(a)
    ]


if __name__ == "__main__":
    import hashlib

    candidates = json.load(open(base / "candidates.json"))
    ids = [
        i
        for i, (t, a) in remaining.items()
        if artist(a) and norm(t) and i in candidates
    ]
    out = {}
    with concurrent.futures.ThreadPoolExecutor(5) as pool:
        for pos in range(0, len(ids), 30):
            hits = [v for group in pool.map(search, ids[pos : pos + 30]) for v in group]
            hits = list({(i, d): (i, id, d) for i, id, d in hits}.values())
            for j in range(0, len(hits), 30):
                part = hits[j : j + 30]
                path = "audio-features?ids=" + ",".join(v[1] for v in part)
                bpm = get(hashlib.sha256(path.encode()).hexdigest() + ".bpm", path)
                for i, id, d in part:
                    if id in bpm and bpm[id]:
                        out.setdefault(i, []).append([id, d / 1000, bpm[id]])
            print(pos, len(out), flush=True)
            (base / "refs.json").write_text(json.dumps(out))
