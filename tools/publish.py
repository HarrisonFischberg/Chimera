"""Stage a verified snapshot into a fresh, separate harrison-site checkout."""
import json
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MARKER = "scripts/chimera-release.json"
# The first run accepts only the managed trees from the last pre-migration site.
INITIAL = {
    "chimera": "8e5f99cf2dee3507cbf8386c2a9ff68267197ce5",
    "chimera-videos": "8f709116700a8bd3404883c4f2e05a4f5a93ab1b",
    "assets/vendor/hls-1.5.20.min.js": "ec01e5051314bf3d2d0f6de156e6bf23b0aa2b55",
    "scripts/film": "503925589de1b829e3e1c0fc2952249480e5daa7",
    "scripts/audit": "ec1a64231c65c849071d7ad98b467e2f3b48a7a7",
    "scripts/synth": "da00738b6f4589429f0849505fb505e8eb29353b",
    "scripts/music-index.py": "314a607c0e79efd16ddbc44d39000bb0b3055ae7",
    "scripts/sessions.json": "afcb6543739a9edd6a84c22508171424dfb75e98",
}


def git(folder, *args):
    return subprocess.check_output(["git", "-C", folder, *args], text=True).strip()


def trees(site, ref):
    return {name: git(site, "rev-parse", f"{ref}:{name}") for name in INITIAL}


def stage(site):
    if site == ROOT or Path(git(site, "rev-parse", "--show-toplevel")) != site:
        raise SystemExit("Expected a separate site checkout.")
    if git(site, "status", "--porcelain", "--ignored", "--", *INITIAL, MARKER, "_headers"):
        raise SystemExit("Site checkout contains uncommitted or ignored files in managed paths.")
    marker = site / MARKER
    expected = json.loads(marker.read_text())["trees"] if marker.is_file() else INITIAL
    current = trees(site, "HEAD")
    if current != expected:
        changed = [k for k in INITIAL if current[k] != expected.get(k)]
        raise SystemExit("Review direct changes in harrison-site before publishing: " + str(changed))
    commit = git(ROOT, "rev-parse", "HEAD")
    if git(ROOT, "status", "--porcelain", "--untracked-files=no"):
        raise SystemExit("Publish a clean source commit.")
    # Materialize only committed regular files. No dependencies, secrets or local outputs.
    entries = git(ROOT, "ls-tree", "-rz", "HEAD", "--", *INITIAL).strip("\0").split("\0")
    names = []
    for item in entries:
        meta, path = item.split("\t", 1)
        if meta.split()[0] not in ("100644", "100755") or not (ROOT / path).is_file():
            raise SystemExit("Unsupported deployment file: " + path)
        names.append(path)
    if not {"chimera/index.html","chimera/voice.wasm","chimera/band.wasm","chimera/film.js","chimera/fast-film.js","chimera/cast-film.js"}.issubset(names):
        raise SystemExit("Missing runtime files.")
    for name in INITIAL:
        target = site / name
        if target.is_symlink() or not target.resolve().is_relative_to(site):
            raise SystemExit("Unexpected website link.")
        if target.is_dir():
            shutil.rmtree(target)
    for path in names:
        dest = site / path
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(ROOT / path, dest)
    (site / "chimera/build.json").write_text(json.dumps({"revision": commit}) + "\n")
    git(site, "add", "-A", "--", *INITIAL)
    # Scope new origins to the studio only. Preserve unrelated site policies.
    headers = site / "_headers"
    lines = headers.read_text().splitlines(keepends=True)
    start = lines.index("/chimera/*\n") + 1
    for i in range(start, len(lines)):
        if not lines[i].startswith(" "):
            break
        if lines[i].strip().startswith("Content-Security-Policy:"):
            policy = lines[i].rstrip()
            rules = policy.split("; ")
            origins = {
                "img-src": ["blob:", "https://upload.wikimedia.org"],
                "connect-src": ["http://127.0.0.1:8188", "http://127.0.0.1:8189",
                                "https://*.cdn.hf.co", "https://cdn-lfs.huggingface.co", "https://en.wikipedia.org",
                                "https://huggingface.co", "https://api.sketchfab.com",
                                "https://media.sketchfab.com", "https://sketchfab-prod-media.s3.amazonaws.com",
                                "https://api.elevenlabs.io", "https://litterbox.catbox.moe",
                                "https://litter.catbox.moe", "blob:"],
            }
            for name, values in origins.items():
                j = next(j for j, rule in enumerate(rules) if rule.startswith(name+" "))
                for value in values:
                    if value not in rules[j].split():
                        rules[j] += " " + value
            lines[i] = "; ".join(rules) + "\n"
            break
    else:
        raise SystemExit("Missing studio policy")
    if not any("http://127.0.0.1:8188" in line for line in lines[start:i+1]):
        raise SystemExit("Check studio CSP before publishing")
    headers.write_text("".join(lines))
    git(site, "add", "--", "_headers")
    snapshot = trees(site, git(site, "write-tree"))
    for name in INITIAL:
        if name != "chimera" and snapshot[name] != git(ROOT, "rev-parse", "HEAD:" + name):
            raise SystemExit("Unexpected metadata change: " + name)
    marker.write_text(json.dumps({"source": "HarrisonFischberg/Chimera", "revision": commit,
                                  "trees": snapshot}, indent=2) + "\n")
    git(site, "add", "--", MARKER)
    print(git(site, "diff", "--cached", "--stat"))


if __name__ == "__main__":
    stage(Path(sys.argv[1]).resolve())
