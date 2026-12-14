import collections
import gzip
import json
import re
from collections import Counter
from pathlib import Path

import numpy as np
from clocks import data
from match import norm, songs

cache = Path("cache")


def model(s, source, d, beats, relative=False):
    b = np.array(beats)
    start = float(np.interp(s["start"], s["grid"], s["times"]))

    def time(x):
        return np.interp(x, s["grid"], s["times"]) - start + 0.3

    length = time(s["end"])
    if len(b) < 80 or np.any(np.diff(b) <= 0) or not np.all(np.isfinite(b)):
        return
    if abs(length - d) > max(7, 0.047 * d) and not (
        source == "qm" and abs(length - d) < 22
    ):
        return
    beat = np.median(np.diff(b))
    if not 0.24 < beat < 1.28:
        return
    step = min([0.5, 1, 2], key=lambda k: abs(beat - 60 / s["bpm"] * k))
    grid = np.arange(0, s["end"], step)
    x = time(grid)
    dt = np.median(np.diff(x))
    if abs(dt - beat) > 0.038 * beat or len(x) < 100:
        return
    # Estimate phase with training beats only. Handle tracks whose first
    # MIDI beat is a pickup, but never introduce fractional note shifts.
    hold = np.arange(len(b)) % 4 == 2
    opts = []
    for phase in [0, 1] if step == 2 else [0]:
        x = time(grid + phase)
        idx = np.searchsorted(x, b)
        idx = idx.clip(1, len(x) - 1)
        idx -= np.abs(x[idx - 1] - b) < np.abs(x[idx] - b)
        residual = b - x[idx]
        train = ~hold
        quality = np.median(abs(residual[train]))
        opts.append((quality, x, idx, residual))
    quality, x, idx, residual = min(opts, key=lambda o: o[0])
    if quality > 0.31 * beat:
        return
    # Reject skipped beats and tempo switches before estimating a correction.
    ok = (
        (b > max(0.5, x[0]))
        & (b < min(x[-1], d - 0.2))
        & (np.abs(residual) < 0.45 * beat)
    )
    if ok.mean() < 0.84 or np.mean(np.diff(idx) == 1) < 0.93:
        return
    train = ok & ~hold
    test = ok & hold
    if test.sum() < 20:
        return
    xx = x[idx]
    bias = np.median(residual[train]) if relative else 0
    residual = residual - bias
    X = [0.3]
    Y = [0.0]
    for u in np.arange(5, length, 6):
        sel = train & (abs(xx - u) < 6.5)
        e = residual[sel]
        if len(e) < 7:
            continue
        shift = np.median(e)
        if np.median(abs(e - shift)) > 0.041:
            continue
        if abs(shift) > 0.38 * beat:
            continue
        bound = 0.022 * (u - X[-1])
        X.append(float(u))
        Y.append(
            float(
                np.clip(
                    0.92 * shift, max(-0.23, Y[-1] - bound), min(0.23, Y[-1] + bound)
                )
            )
        )
    if len(X) < 6 or X[-1] < 0.8 * length:
        return
    dy = np.interp(xx, X, Y)
    # Score against *all* held-out beats within the performance including
    # beats not used by the fit. Disallow shifts onto a neighboring beat.
    valid = hold & (b > x[0]) & (b < x[-1])
    old = abs(residual[valid])
    new = abs(residual[valid] - dy[valid])
    if (
        relative
        and abs(residual[valid] + bias - dy[valid]).mean()
        > abs(residual[valid] + bias).mean() + 0.002
    ):
        return
    if new.mean() > 0.065 or old.mean() - new.mean() < 0.023:
        return
    if np.mean(new > 0.125) > 0.10 or np.mean(new > old + 0.055) > 0.055:
        return
    if any(np.mean(part) < -0.006 for part in np.array_split(old - new, 4)):
        return
    if (abs(residual[train]) - abs(residual[train] - dy[train])).mean() < 0.022:
        return
    return {
        "knots": [[start + u - 0.3, round(v, 5)] for u, v in zip(X, Y)],
        "before": round(float(old.mean()), 5),
        "after": round(float(new.mean()), 5),
        "n": len(old),
        "bias": round(float(bias), 5),
        "source": source,
    }


def lyrics(s, fit, lyric):
    # Compare exact cues used for this arrangement, when available.
    entry = lyric.get(str(s.get("timingRef", ""))) or lyric.get(
        (re.search("LRCLIB (\\d+)", s.get("credit", "")) or ["", ""])[1]
    )
    if not entry:
        return True
    l = collections.defaultdict(list)
    for text in entry["syncedLyrics"].splitlines():
        k = norm(re.sub(r"\[[^\]]+\]", "", text))
        for m, v in re.findall(r"\[(\d+):(\d+\.?\d*)\]", text):
            l[k].append(int(m) * 60 + float(v))
    origin = np.interp(s["start"], s["grid"], s["times"]) - 0.3
    X, Y = zip(*fit["knots"])
    loss = []
    for b, _, role, text, r in s["voices"]:
        times = l.get(norm(text))
        if not times:
            continue
        t = np.interp(b, s["grid"], s["times"])
        err = min((t - origin - u for u in times), key=abs)
        loss.append(abs(err + np.interp(t, X, Y)) - abs(err))
    if len(loss) >= 8:
        fit["cueDelta"] = round(float(np.mean(loss)), 4)
        if np.mean(loss) > 0.014 or np.mean(np.array(loss) > 0.11) > 0.08:
            return False
    return True


def vocal_clock(s, info):
    anchors = info.get("anchors", [])
    if len(anchors) < 70:
        return
    a, b = np.array(anchors).T
    if np.ptp(a) < 60:
        return
    held = np.arange(len(a)) % 3 == 1
    bias = np.median((b - a)[~held])
    residual = b - a - bias
    if abs(bias) > 6 or np.percentile(abs(residual), 90) > 2.6:
        return
    start = float(np.interp(s["start"], s["grid"], s["times"]))
    length = np.interp(s["end"], s["grid"], s["times"]) - start + 0.3
    x = [0.3]
    y = [0]
    for t in np.arange(6, length, 6):
        sample = residual[(abs(a - t) < 9) & ~held]
        if len(sample) < 5:
            continue
        m = np.median(sample)
        if np.median(abs(sample - m)) > 0.24 or abs(m) > 2.5:
            continue
        bound = 0.042 * (t - x[-1])
        # Limit the accumulation of tempo errors during long solos.
        target = np.clip(m, -1.75, 1.75)
        x.append(float(t))
        y.append(float(np.clip(target, y[-1] - bound, y[-1] + bound)))
    if len(x) < 6:
        return
    delta = np.interp(a, x, y)
    before = abs(residual[held])
    after = abs(residual[held] - delta[held])
    gain = before - after
    if np.median(after) > 0.24 or gain.mean() < 0.07 or np.mean(gain < -0.14) > 0.08:
        return
    if np.mean(abs((b - a)[held] - delta[held])) > np.mean(abs((b - a)[held])) + 0.01:
        return
    return dict(
        source="rock",
        reference="RS200",
        knots=[[start + t - 0.3, round(v, 5)] for t, v in zip(x, y)],
        before=round(float(before.mean()), 5),
        after=round(float(after.mean()), 5),
        bias=float(bias),
        n=len(gain),
    )


if __name__ == "__main__":
    clocks = data()
    pitch = json.load(open("pitch.json"))
    lyric = json.load(open("timed.json"))
    report = {}
    for i in sorted(set(clocks) | set(pitch)):
        s = json.load(gzip.open(cache / (i + ".gz")))
        revisions = []
        for source, ident, d, b in clocks.get(i, []):
            fit = model(s, source, d, b)
            if not fit or not lyrics(s, fit, lyric):
                fit = model(s, source, d, b, True)
                if not fit or not lyrics(s, fit, lyric):
                    continue
            fit["reference"] = ident
            revisions.append(fit)
        best = min(
            revisions, key=lambda v: (v["source"] == "ab", v["after"]), default={}
        )
        info = pitch.get(i, {})
        vocal = vocal_clock(s, info)
        if vocal and lyrics(s, vocal, lyric):
            best = vocal
        if best or info.get("edits"):
            report[i] = dict(
                timing=best,
                pitch=info.get("edits", []),
                melodySource=info.get("source"),
            )
    print(
        len(clocks),
        len(report),
        Counter(v["timing"].get("source", "") for v in report.values()),
    )
    print([(i, songs[i][0]) for i, r in report.items() if not i.isdigit()])
    print(
        [
            (songs[i][0], r["timing"]["before"], r["timing"]["after"])
            for i, r in report.items()
            if r["timing"]
        ][:10]
    )
    json.dump(report, open("proposals.json", "w"))
