"""Check the relationship between the reviewed native sources and shipped WASM."""
import hashlib
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LOCK = ROOT / "tools/native.json"
SOURCES = {
    "voice": ["vocal-synth/Cargo.toml", "vocal-synth/Cargo.lock",
              "vocal-synth/crates/chimera", "vocal-synth/crates/chimera-wasm"],
    "band": ["scripts/synth"]
}
def digest(data):
    return hashlib.sha256(data).hexdigest()

def record(name, paths):
    files = subprocess.check_output(["git", "ls-files", "-z", "--", *paths], cwd=ROOT)
    manifest = {p: digest((ROOT/p).read_bytes()) for p in files.decode().split("\0") if p}
    return {"inputs":digest(json.dumps(manifest,sort_keys=True).encode()),
            "wasm":digest((ROOT/"chimera"/(name+".wasm")).read_bytes())}

current = {name:record(name, paths) for name,paths in SOURCES.items()}
if sys.argv[1:] == ["--record"]:
    LOCK.write_text(json.dumps(current, indent=2)+"\n")
elif json.loads(LOCK.read_text()) != current:
    raise SystemExit("Native inputs changed. Rebuild, verify, then update tools/native.json.")
else:
    print("Native source and WASM fingerprints match.")
