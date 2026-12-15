"""Private ComfyUI routes for one queued music video at a time."""
import asyncio
import json
import math
from pathlib import Path
import secrets
import shutil
import time
import wave

from aiohttp import web
from PIL import Image, ImageOps
from server import PromptServer
from .pod_movie import HOME, render

NODE_CLASS_MAPPINGS = {}
routes = PromptServer.instance.routes
jobs = {}
tasks = set()
root = HOME / "movies"
root.mkdir(mode=0o700, exist_ok=True)
site = "https://harrisonfischberg.com"


def guard(request):
    if request.headers.get("Origin", site) != site or request.remote not in ("127.0.0.1", "::1"):
        raise web.HTTPForbidden()


@routes.get("/chimera/health")
async def health(request):
    guard(request)
    return web.json_response({"version": 1, "busy": any(j["state"] == "running" for j in jobs.values())})


async def produce(key, scenes, duration):
    directory = root / key
    job = jobs[key]
    def progress(message):
        job["message"] = message
    try:
        photo = directory / "portrait.png"
        await asyncio.to_thread(render, directory, scenes, duration, progress,
                                photo if photo.exists() else None, size=(480, 608) if photo.exists() else (832, 480))
        job["state"] = "done"
    except Exception:
        import logging
        logging.exception("Chimera movie failed")
        job.update(state="error", message="GPU render failed during " + job["message"])
    finally:
        for path in [directory / "portrait.png", directory / "mix.wav", *directory.glob("shot*.mp4")]:
            path.unlink(missing_ok=True)
        job["finished"] = time.time()
    await asyncio.sleep(3600)
    jobs.pop(key, None)
    shutil.rmtree(directory, ignore_errors=True)


@routes.post("/chimera/jobs")
async def submit(request):
    guard(request)
    if request.content_type != "multipart/form-data" or not 0 < (request.content_length or 0) <= 110_000_000:
        raise web.HTTPBadRequest()
    data = await request.post()
    try:
        scenes = json.loads(data["scenes"])
        sound = data["mix"].file
        size = sound.seek(0, 2)
        sound.seek(0)
        with wave.open(sound, "rb") as reader:
            duration = reader.getnframes()/reader.getframerate()
            if (reader.getnchannels()!=2 or reader.getsampwidth()!=3 or reader.getframerate() not in (24000,48000)
                    or not 0 < duration <= 720 or reader.getnframes()*6+44 != size):
                raise ValueError
        sound.seek(0)
        if (not isinstance(scenes, list) or len(scenes)!=math.ceil(duration/5)
                or any(not isinstance(s,str) or not 0<len(s)<=1600 for s in scenes)):
            raise ValueError
        photo = None
        if "portrait" in data:
            with Image.open(data["portrait"].file, formats=("PNG","JPEG","WEBP")) as original:
                if original.width * original.height > 24_000_000:
                    raise ValueError
                photo = ImageOps.fit(ImageOps.exif_transpose(original).convert("RGB"), (480,608))
    except (ValueError, KeyError, TypeError, AttributeError, wave.Error, EOFError, OSError, Image.DecompressionBombError):
        raise web.HTTPBadRequest()
    if any(j["state"] == "running" for j in jobs.values()):
        raise web.HTTPConflict()
    key = secrets.token_hex(16)
    directory = root / key
    directory.mkdir(mode=0o700)
    if photo is not None:
        photo.save(directory / "portrait.png")
    with (directory / "mix.wav").open("wb") as out:
        shutil.copyfileobj(sound, out)
    jobs[key] = {"state":"running", "message":"Starting"}
    task = asyncio.create_task(produce(key, scenes, duration))
    tasks.add(task)
    task.add_done_callback(tasks.discard)
    return web.json_response({"id":key})


@routes.get("/chimera/jobs/{key}")
async def status(request):
    guard(request)
    key = request.match_info["key"]
    if key not in jobs:
        raise web.HTTPNotFound()
    if request.query.get("download") and jobs[key]["state"]=="done":
        return web.FileResponse(root / key / "movie.mp4", headers={"Cache-Control":"no-store"})
    return web.json_response(jobs[key], headers={"Cache-Control":"no-store"})
