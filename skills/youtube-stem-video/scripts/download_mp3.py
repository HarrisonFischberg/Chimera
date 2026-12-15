#!/usr/bin/env python3
"""Prepare a YouTube link or local recording for Chimera. Optional local StemDeck."""
import argparse
import importlib.util
import json
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
import time
from urllib.parse import urlsplit
from urllib.request import urlopen

STEMS = ("vocals", "drums", "bass", "guitar", "piano", "other")


def prepare(source, folder):
    audio = folder / "soundtrack.mp3"
    if not source.startswith("https://") and Path(source).is_file():
        subprocess.run(["ffmpeg", "-v", "error", "-nostdin", "-n", "-i",
                        str(Path(source).resolve()), "-vn", "-codec:a", "libmp3lame",
                        "-q:a", "0", str(audio)], check=True)
    else:
        url = urlsplit(source)
        if url.scheme != "https" or url.hostname not in {
            "youtube.com", "www.youtube.com", "music.youtube.com", "m.youtube.com", "youtu.be"
        }:
            raise ValueError("Choose a local recording or an HTTPS YouTube URL.")
        if importlib.util.find_spec("yt_dlp") is None:
            raise ValueError("Install yt-dlp in a virtual environment or run with uv run --with yt-dlp.")
        subprocess.run([sys.executable, "-m", "yt_dlp", "--ignore-config", "--no-playlist",
                        "--playlist-items", "1", "-x", "--audio-format", "mp3", "--audio-quality", "0",
                        "-o", str(folder / "soundtrack.%(ext)s"), "--", source], check=True)
    if not audio.is_file() or not audio.stat().st_size:
        raise ValueError("No MP3 was produced.")
    return audio


def separate(audio, port):
    api = f"http://127.0.0.1:{port}/api"
    with urlopen(api + "/health", timeout=10) as response:
        response.read()
    # One JSON array is required in the multipart stems field.
    body = subprocess.check_output(["curl", "-q", "-fsS", "--max-time", "300",
                                    "-F", "file=@soundtrack.mp3", "--form-string",
                                    "stems=" + json.dumps(STEMS), api + "/jobs"], cwd=audio.parent)
    job = json.loads(body)["job_id"]
    if not re.fullmatch(r"[a-zA-Z0-9_-]+", job):
        raise ValueError("Unexpected job identifier.")
    endpoint = api + "/jobs/" + job
    print("StemDeck job", job, flush=True)
    deadline = time.monotonic() + 3600
    while time.monotonic() < deadline:
        with urlopen(endpoint, timeout=30) as response:
            data = json.load(response)
        status = data.get("status", data.get("state"))
        if status == "done":
            break
        if status in ("failed", "error", "stopped", "unavailable", "cancelled", "canceled", None):
            raise ValueError(f"StemDeck job {job}: {status}. Check the local server.")
        time.sleep(3)
    else:
        raise TimeoutError(f"Check StemDeck job {job} before resubmitting.")
    for name in STEMS:
        path = audio.parent / (name + ".mp3")
        temp = path.with_suffix(".part")
        with urlopen(endpoint + "/stems/" + path.name, timeout=180) as response, temp.open("wb") as out:
            shutil.copyfileobj(response, out)
        subprocess.run(["ffmpeg", "-v", "error", "-xerror", "-i", str(temp),
                        "-map", "0:a:0", "-f", "null", "-"], check=True)
        temp.replace(path)


def local_stems(audio):
    """Run the six-source Demucs model without a Docker server."""
    if importlib.util.find_spec("demucs") is None:
        raise ValueError("Install the optional Demucs dependencies described in the guide.")
    with tempfile.TemporaryDirectory(dir=audio.parent) as work:
        subprocess.run([sys.executable, "-m", "demucs", "-n", "htdemucs_6s",
                        "-d", "cpu", "--out", work, str(audio)], check=True)
        for name in STEMS:
            source = Path(work) / "htdemucs_6s" / audio.stem / (name + ".wav")
            subprocess.run(["ffmpeg", "-v", "error", "-n", "-i", str(source),
                            "-codec:a", "libmp3lame", "-b:a", "192k",
                            str(audio.parent / (name + ".mp3"))], check=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", help="HTTPS YouTube URL or local audio/video file")
    parser.add_argument("-o", "--output", default="./library", type=Path)
    group = parser.add_mutually_exclusive_group()
    group.add_argument("--local", action="store_true", help="Separate with Demucs on this CPU")
    group.add_argument("--stems", action="store_true", help="Separate through local StemDeck")
    parser.add_argument("--port", type=int, default=7860)
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    folder = Path(tempfile.mkdtemp(prefix="chimera-", dir=args.output.resolve()))
    print("Output folder", folder, flush=True)
    try:
        audio = prepare(args.source, folder)
        print("Soundtrack", audio, flush=True)
        if args.local or args.stems:
            if args.local:
                local_stems(audio)
            else:
                separate(audio, args.port)
            print("Use soundtrack.mp3 for the mix and vocals.mp3 for mouth timing.")
    except (ValueError, OSError, KeyError, subprocess.CalledProcessError) as error:
        parser.exit(1, f"Audio preparation failed: {error}\n")


if __name__ == "__main__":
    main()
