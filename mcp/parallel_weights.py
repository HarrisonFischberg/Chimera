"""Verified, bounded parallel downloads for ephemeral RunPod disks."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import hashlib
import os
import time
import urllib.request

BASE = "https://huggingface.co/Comfy-Org/Wan-2.2/resolve/5df3a4a3ed0628002308022198249dbbbd045d09/split_files/"
CHUNK = 64 * 1024 * 1024


def download(path, sha):
    dest = Path(path)
    if dest.exists():
        return  # weights.sh independently checks the installed file.
    tmp = dest.with_suffix(".multi")
    def get(start, end):
        request = urllib.request.Request(BASE + path, headers={"Range": f"bytes={start}-{end}"})
        return urllib.request.urlopen(request, timeout=45)

    with get(0, 1) as response:
        if response.status != 206:
            raise ValueError("Server does not support ranges")
        size = int(response.headers["Content-Range"].split("/")[-1])
    with tmp.open("wb") as out:
        def fetch(start):
            end = min(size, start+CHUNK)-1
            for attempt in range(4):
                try:
                    with get(start, end) as response:
                        if response.headers["Content-Range"] != f"bytes {start}-{end}/{size}":
                            raise ValueError("Unexpected model range")
                        offset = start
                        while block := response.read(1024*1024):
                            if os.pwrite(out.fileno(), block, offset) != len(block):
                                raise OSError("Short model write")
                            offset += len(block)
                        if offset != end+1:
                            raise OSError("Short model response")
                        return
                except OSError:
                    if attempt == 3:
                        raise
                    time.sleep(2**attempt)
        with ThreadPoolExecutor(10) as workers:
            list(workers.map(fetch, range(0, size, CHUNK)))
    with tmp.open("rb") as f:
        if hashlib.file_digest(f, "sha256").hexdigest() != sha:
            raise ValueError("Model checksum mismatch")
    tmp.replace(dest)


if __name__ == "__main__":
    for row in Path(__file__).with_name("wan.sha256").read_text().splitlines():
        expected, name = row.split()
        try:
            download(name, expected)
        except (OSError, ValueError, KeyError) as exc:
            print(f"Retrying {name} with curl ({type(exc).__name__})", flush=True)
            Path(name).with_suffix(".multi").unlink(missing_ok=True)
