#!/bin/zsh
set -eu
cd "${0:A:h}"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if ! command -v uv >/dev/null || ! command -v ffmpeg >/dev/null; then
  echo "Install uv and FFmpeg first (brew install uv ffmpeg)."
  exit 1
fi
read -r 'source_audio?Paste a YouTube URL or local audio file path and press Return: '
[[ -n "$source_audio" ]] || exit 0
read -r 'split?Also separate six tracks on this Mac? First use downloads Demucs. [y/N] '
dir=skills/youtube-stem-video/scripts
output=$(mktemp -d "$HOME/Downloads/Chimera-XXXXXXXX")
if [[ "$split" == [yY]* ]]; then
  uv run --no-project --python 3.12 --with-requirements "$dir/requirements.txt" "$dir/download_mp3.py" --local -o "$output" -- "$source_audio"
else
  uv run --no-project --python 3.12 --with yt-dlp "$dir/download_mp3.py" -o "$output" -- "$source_audio"
fi
open "$output"/chimera-*(/N)
