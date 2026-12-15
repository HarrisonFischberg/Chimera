#!/bin/bash
# Run from the Chimera checkout on a CUDA PyTorch pod with /workspace mounted.
set -euo pipefail
uname -a
nvidia-smi
python -c 'import torch; assert torch.cuda.is_available()'
src=$(realpath "$(dirname "$0")")
mkdir -p /workspace/chimera
cd /workspace/chimera
rev=121c58570c0afae799a3f383bf6a8f2fe04b2ec1
if ! test -d ComfyUI; then
  git clone --filter=blob:none --no-checkout https://github.com/comfyanonymous/ComfyUI
  git -C ComfyUI checkout "$rev"
fi
test "$(git -C ComfyUI rev-parse HEAD)" = "$rev"
python -m venv --system-site-packages env
env/bin/python -m pip install --no-cache-dir -r ComfyUI/requirements.txt -r ComfyUI/manager_requirements.txt supervisor==4.3.0
bash "$src/install-movies.sh"
bash "$src/weights.sh" ComfyUI
env/bin/supervisord -c "$src/supervisord.conf"
curl -fsS --retry 35 --retry-delay 2 --retry-connrefused http://127.0.0.1:8188/system_stats
