"""Run an entire Wan sequence beside ComfyUI. The browser only uploads once."""
from pathlib import Path
import json
import secrets
import subprocess
import time
import urllib.request

HOME = Path("/workspace/chimera")
COMFY = HOME / "ComfyUI"
BASE = "http://127.0.0.1:8188"
TEMPLATE = Path(__file__).with_name("comfyui-workflow.json")


def api(path, data=None):
    req = urllib.request.Request(BASE + path, None if data is None else json.dumps(data).encode(),
                                 {"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=30) as response:
        return json.load(response)


def ffmpeg(*args):
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", *args], check=True, timeout=600)


def render(directory, scenes, duration, update, portrait=None, steps=14, size=(832, 480)):
    key = directory.name
    image = COMFY / "input" / (key + ".png")
    if portrait:
        image.write_bytes(portrait.read_bytes())
    files = []
    started = time.monotonic()
    try:
        for index, scene in enumerate(scenes):
            mark = time.monotonic()
            label = f"Shot {index+1} of {len(scenes)}"
            update(label + " · preparing")
            workflow = json.loads(TEMPLATE.read_text())
            workflow["4"]["inputs"]["text"] = scene
            workflow["6"]["inputs"].update(width=size[0], height=size[1], length=81)
            workflow["8"]["inputs"].update(seed=secrets.randbits(48), steps=steps)
            workflow["11"]["inputs"]["filename_prefix"] = "video/" + key
            if image.exists():
                workflow["12"] = {"class_type": "LoadImage", "inputs": {"image": image.name}}
                workflow["6"]["inputs"]["start_image"] = ["12", 0]
            ident = api("/prompt", {"prompt": workflow})["prompt_id"]
            while True:
                time.sleep(1)
                job = api("/history/" + ident).get(ident)
                if job:
                    break
                if time.monotonic()-mark > 3600:
                    raise TimeoutError("Timed out waiting for Wan")
                update(label + f" · on GPU server · {int(time.monotonic()-mark)}s")
            if job["status"]["status_str"] != "success":
                raise RuntimeError("Wan failed on "+label)
            output = next(f for items in job["outputs"]["11"].values() for f in items
                          if isinstance(f, dict) and f.get("filename", "").endswith(".mp4"))
            clip = COMFY / "output" / output["subfolder"] / output["filename"]
            if not clip.resolve().is_relative_to((COMFY / "output").resolve()):
                raise ValueError("Invalid clip")
            local = directory / f"shot{index:03}.mp4"
            clip.replace(local)
            files.append(f"file {local.name}\nduration 5\n")
            if not portrait and index+1 < len(scenes):
                ffmpeg("-ss", "5", "-i", local, "-frames:v", "1", image)
                if not image.is_file():
                    raise ValueError("Missing boundary frame")
            update(label + f" · ready in {time.monotonic()-mark:.1f}s")
        update("Mixing and encoding MP4")
        playlist = directory / "shots.txt"
        playlist.write_text("".join(files))
        # Drop Wan's extra boundary frame before cutting to the next shot.
        filters = r"select=not(eq(mod(n\,81)\,80)),setpts=N/(16*TB)"
        if portrait:
            filters += ",drawtext=text='AI PERFORMANCE / CHIMERA':fontcolor=white@0.9:fontsize=13:box=1:boxcolor=black@0.5:boxborderw=6:x=16:y=h-30"
        ffmpeg("-f", "concat", "-safe", "1", "-i", playlist, "-i", directory / "mix.wav",
               "-vf", filters,
               "-t", str(duration), "-map", "0:v", "-map", "1:a", "-r", "16",
               "-c:v", "libx264", "-threads", "6", "-crf", "16", "-preset", "veryfast",
               "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart",
               directory / "movie.mp4")
        update(f"Ready in {time.monotonic()-started:.1f}s")
    finally:
        image.unlink(missing_ok=True)
