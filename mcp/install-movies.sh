#!/bin/bash
set -euo pipefail
src=$(realpath "$(dirname "$0")")
dest=/workspace/chimera/ComfyUI/custom_nodes/chimera_movies
mkdir -p "$dest"
cp "$src/chimera_jobs.py" "$dest/__init__.py"
cp "$src/pod_movie.py" "$src/comfyui-workflow.json" "$dest/"
