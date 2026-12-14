import concurrent.futures
import json
import pathlib
import subprocess
import time


def fetch(batch):
    url = "https://acousticbrainz.org/api/v1/low-level?recording_ids=" + ";".join(batch)
    for n in range(3):
        try:
            d = json.loads(
                subprocess.check_output(
                    [
                        "curl",
                        "-fsSL",
                        "--compressed",
                        "--max-time",
                        "30",
                        "-A",
                        "Chimera catalog timing check (harrisonfischberg.com)",
                        url,
                    ]
                )
            )
            if "mbid_mapping" not in d:
                raise ValueError(str(d)[:80])
            results = {}
            for mb in batch:
                entry = d.get(d["mbid_mapping"].get(mb, mb), {}).get("0")
                if not entry:
                    results[mb] = None
                    continue
                tags = entry["metadata"]["tags"]
                results[mb] = [
                    tags.get("title", [""])[0],
                    tags.get("artist", [""])[0],
                    tags.get("album", [""])[0],
                    entry["metadata"]["audio_properties"]["length"],
                    entry["rhythm"]["beats_position"],
                    entry["rhythm"]["bpm"],
                ]
            return results
        except Exception as e:
            print(str(e)[:90], flush=True)
            time.sleep(4 * (n + 1))
    return {}


path = pathlib.Path("ab.jsonl")
path.touch()
seen = {json.loads(x)[0] for x in open(path)}
with concurrent.futures.ThreadPoolExecutor(3) as pool, open(path, "a") as out:
    while True:
        ids = list(
            dict.fromkeys(
                json.loads(l)[1] for l in open("ids.jsonl") if l.endswith("\n")
            )
        )
        ids = [mb for mb in ids if mb not in seen]
        if not ids:
            break
        jobs = []
        for i in range(0, min(75, len(ids)), 25):
            jobs.append(pool.submit(fetch, ids[i : i + 25]))
            time.sleep(0.3)
        for job in jobs:
            for mb, entry in job.result().items():
                print(json.dumps([mb, entry]), file=out, flush=True)
                seen.add(mb)
        if not any(j.result() for j in jobs):
            raise RuntimeError("AcousticBrainz unavailable")
