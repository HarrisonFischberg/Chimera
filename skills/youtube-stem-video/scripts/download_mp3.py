#!/usr/bin/env python3
"""Download a YouTube video's audio as MP3 for the StemDeck/Wan pipeline.

Adapted from the ComposioHQ/awesome-claude-skills "video-downloader" skill
(audio-only mode). Installs yt-dlp automatically if missing, then extracts
the best available audio stream to MP3.

Usage:
  python3 download_mp3.py "https://www.youtube.com/watch?v=..." [-o OUTPUT_DIR]
"""
import argparse
import importlib.util
import os
import subprocess
import sys


def main():
    ap = argparse.ArgumentParser(description="YouTube URL -> MP3")
    ap.add_argument("url")
    ap.add_argument("-o", "--output", default="./library", help="output directory (default ./library)")
    args = ap.parse_args()

    if importlib.util.find_spec("yt_dlp") is None:
        print("yt-dlp not found — installing…", file=sys.stderr)
        subprocess.check_call([sys.executable, "-m", "pip", "install", "--user", "-U", "yt-dlp"])

    os.makedirs(args.output, exist_ok=True)
    template = os.path.join(args.output, "%(title)s.%(ext)s")
    cmd = [sys.executable, "-m", "yt_dlp",
           "-x", "--audio-format", "mp3", "--audio-quality", "0",
           "--no-playlist", "-o", template, args.url]
    print("Running:", " ".join(cmd), file=sys.stderr)
    subprocess.check_call(cmd)
    print("Done. MP3 files are in", os.path.abspath(args.output))


if __name__ == "__main__":
    main()