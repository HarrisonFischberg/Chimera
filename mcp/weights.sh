#!/bin/bash
set -euo pipefail
manifest=$(realpath "$(dirname "$0")/wan.sha256")
cd "${1:?ComfyUI directory required}/models"
python "$(dirname "$manifest")/parallel_weights.py"
while read -r hash path; do
  if ! test -e "$path"; then
    curl -fLsS --retry 4 -C - "https://huggingface.co/Comfy-Org/Wan-2.2/resolve/5df3a4a3ed0628002308022198249dbbbd045d09/split_files/$path" -o "$path.part"
    echo "$hash  $path.part" | sha256sum -c -
    mv "$path.part" "$path"
  else
    echo "$hash  $path" | sha256sum -c -
  fi
done < "$manifest"
