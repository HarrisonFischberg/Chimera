"""Stage the pinned RVC architecture and ContentVec files. No voice archives."""
import hashlib
from pathlib import Path
import shutil
import subprocess
import tempfile

from install_bridge import target

REV = "81eed5e8f68b6bed1789f682fe78cdd324495afc"
BASE = ("https://huggingface.co/IAHispano/Applio/resolve/"
        "5cab9acca00deb55a29bc2340acbcfc3568e00b5/Resources/embedders/contentvec/")
FILES = {
    "config.json": "2ddde063b795d38d9051a7215a092fecf4cfe148b54251e38de51d88d356898b",
    "pytorch_model.bin": "d8dd400e054ddf4e6be75dab5a2549db748cc99e756a097c496c099f65a4854e",
}


def install():
    if not (target / "tools/voice_convert.py").exists():
        raise SystemExit("Run python3 tools/install_bridge.py first.")
    with tempfile.TemporaryDirectory(dir=target) as tmp:
        root = Path(tmp)
        for name, sha in FILES.items():
            dest = target / "contentvec" / name
            if dest.exists() and hashlib.sha256(dest.read_bytes()).hexdigest() == sha:
                continue
            path = root / name
            subprocess.run(["curl", "-fsSL", "--retry", "2", BASE + name, "-o", path], check=True)
            if hashlib.sha256(path.read_bytes()).hexdigest() != sha:
                raise SystemExit("ContentVec verification failed.")
            dest.parent.mkdir(exist_ok=True)
            path.replace(dest)
        subprocess.run(["git", "init", "-q", tmp], check=True)
        subprocess.run(["git", "-C", tmp, "fetch", "--depth=1",
                        "https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI.git",
                        REV], check=True)
        subprocess.run(["git", "-C", tmp, "checkout", REV, "--", "infer/module", "LICENSE"], check=True)
        shutil.copytree(root / "infer/module", target / "rvc/infer/module", dirs_exist_ok=True)
        shutil.copyfile(root / "LICENSE", target / "rvc/LICENSE")
    print("Installed RVC architecture and ContentVec. Supply licensed voice archives separately.")


if __name__ == "__main__":
    install()
