"""Install or refresh the per-user Chimera login helper on Apple Silicon."""
from pathlib import Path
import os
import platform
import plistlib
import shutil
import time
import subprocess

base = Path(__file__).resolve().parents[1]
label = "com.harrisonfischberg.chimera-audio"
home = Path.home()
target = home / "Library/Application Support/Chimera/Audio"
plist = home / "Library/LaunchAgents" / (label + ".plist")
domain = f"gui/{os.getuid()}"


def install():
    if platform.system() != "Darwin" or platform.machine() != "arm64":
        raise SystemExit("The local AI director requires an Apple Silicon Mac.")
    bins = []
    for exe in ("uv", "ffmpeg", "ffprobe", "node"):
        path = shutil.which(exe)
        if not path:
            raise SystemExit(f"Install {exe} first.")
        bins.append(str(Path(path).parent))
    target.mkdir(mode=0o700, parents=True, exist_ok=True)
    for file in ("tools/studio_bridge.py", "tools/vocal_score.py", "tools/voice_convert.py", "tools/bridge-requirements.txt",
                 "skills/youtube-stem-video/scripts/download_mp3.py",
                 "skills/youtube-stem-video/scripts/requirements.txt"):
        dest = target / file
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(base / file, dest)
    python = target / "env/bin/python"
    if not python.exists():
        subprocess.run(["uv", "venv", "--python", "3.12", target / "env"], check=True)
    subprocess.run(["uv", "pip", "install", "--python", python, "-r",
                    target / "tools/bridge-requirements.txt"], check=True)
    plist.parent.mkdir(parents=True, exist_ok=True)
    config = {
        "Label": label, "ProgramArguments": [str(python), str(target / "tools/studio_bridge.py")],
        "WorkingDirectory": str(target), "KeepAlive": True, "RunAtLoad": True,
        "ThrottleInterval": 20, "EnvironmentVariables": {
            "PATH": ":".join(dict.fromkeys(bins + ["/usr/bin", "/bin"])),
            "HF_HUB_DISABLE_TELEMETRY": "1", "TOKENIZERS_PARALLELISM": "false"
        }
    }
    plist.write_bytes(plistlib.dumps(config))
    subprocess.run(["launchctl", "bootout", domain + "/" + label], capture_output=True)
    # launchd can take a moment to retire the previous job after bootout.
    for attempt in range(5):
        result = subprocess.run(["launchctl", "bootstrap", domain, plist], capture_output=True)
        if result.returncode == 0:
            break
        if result.returncode != 5 or attempt == 4:
            raise SystemExit(result.stderr.decode())
        time.sleep(1)
    print("Installed", plist)


if __name__ == "__main__":
    install()
