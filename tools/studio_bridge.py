"""Loopback-only helper for Studio. One foreground job, no saved media or credentials."""
from email.parser import BytesParser
from email.policy import default
import argparse
import json
from pathlib import Path
import re
import secrets
import subprocess
import sys
import tempfile
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import urlsplit, parse_qs

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "skills/youtube-stem-video/scripts"))
from download_mp3 import local_stems, STEMS

SITE = "https://harrisonfischberg.com"
PORT = 8189
MODEL = "mlx-community/Qwen2.5-1.5B-Instruct-4bit"


def video_id(url):
    u = urlsplit(url)
    if u.scheme != "https" or u.hostname not in {
        "youtube.com", "www.youtube.com", "music.youtube.com", "m.youtube.com", "youtu.be"
    }:
        raise ValueError("Enter an HTTPS YouTube link.")
    if u.path == "/watch":
        value = parse_qs(u.query).get("v", [""])[0]
    elif u.hostname == "youtu.be" or u.path.startswith(("/shorts/", "/embed/", "/live/")):
        value = u.path.split("/")[-1]
    else:
        value = ""
    if not re.fullmatch("[A-Za-z0-9_-]{11}", value):
        raise ValueError("Use a single YouTube video link.")
    return value


def extract(url, directory, frames=False):
    vid = video_id(url)
    cmd = [sys.executable, "-m", "yt_dlp", "--ignore-config", "--no-playlist",
           "--js-runtimes", "node", "--no-cache-dir", "--match-filters", "duration <= 360 & !is_live",
           "--max-filesize", "100M", "--socket-timeout", "15", "--retries", "2",
           "-f", "bestaudio/best", "-x", "--audio-format", "mp3", "--audio-quality", "0",
           "--print", "after_move:%(title)j", "-o", "soundtrack.%(ext)s", "--",
           "https://www.youtube.com/watch?v=" + vid]
    if frames:
        cmd[cmd.index("-f"):-2] = ["-f", "bestvideo[height<=360]/best[height<=480]/worst",
                                    "-o", "video.%(ext)s"]
        try:
            subprocess.run(cmd, cwd=directory, capture_output=True, timeout=160, check=True)
            video = next(directory.glob("video.*"))
            subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", str(video),
                            "-vf", "fps=1/5:start_time=0:round=up,scale=160:90", "-frames:v", "72",
                            "shot%03d.jpg"], cwd=directory, capture_output=True, timeout=90, check=True)
            shots = sorted(directory.glob("shot*.jpg"))
            pixels = subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", "shot%03d.jpg",
                                     "-vf", "scale=1:1:flags=area", "-pix_fmt", "rgb24", "-f", "rawvideo", "-"],
                                    cwd=directory, capture_output=True, timeout=30, check=True).stdout
            cues = []
            for r, g, b in zip(pixels[::3], pixels[1::3], pixels[2::3]):
                light = (r*3 + g*6 + b)/10
                tone = "warm" if r>b+15 else "cool" if b>r+15 else "neutral"
                cues.append(tone + (" low light" if light<80 else " daylight" if light>160 else " soft light"))
            if len(shots) == len(cues):
                return shots, cues
        except (OSError, StopIteration, subprocess.SubprocessError):
            pass
        return [], []
    result = subprocess.run(cmd, cwd=directory, capture_output=True, text=True, timeout=360)
    if result.returncode or not (directory / "soundtrack.mp3").is_file():
        raise ValueError("YouTube could not provide this track. Choose an accessible recording up to six minutes long or import a file.")
    return json.loads(result.stdout.strip().splitlines()[-1])[:160]


def melody(directory):
    """Sample the isolated lead on the same 10 ms clock as Studio's carrier."""
    import numpy as np
    import parselmouth
    pcm = subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", str(directory / "vocals.mp3"),
                          "-ar", "16000", "-ac", "1", "-f", "f32le", "-"],
                         capture_output=True, check=True, timeout=60).stdout
    audio = np.frombuffer(pcm, dtype="<f4")
    pitch = parselmouth.Sound(audio, sampling_frequency=16000).to_pitch_ac(
        time_step=.01, pitch_floor=60, pitch_ceiling=1000, voicing_threshold=.5)
    hz = np.interp(np.arange(0, len(audio), 160)/16000, pitch.xs(),
                   pitch.selected_array["frequency"], left=0, right=0)
    return hz.round(1).tolist()


def excerpt(directory, seconds):
    # Keep a fixed clip from spending minutes separating unused stems.
    if seconds not in (30, 120):
        raise ValueError("Choose 30 seconds, two minutes or the full song.")
    source = directory / "soundtrack.mp3"
    target = directory / "excerpt.mp3"
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", str(source), "-t", str(int(seconds)),
                    "-c:a", "copy", str(target)], check=True, timeout=45)
    target.replace(source)


def direct(prompt):
    if not isinstance(prompt, str) or not 1 <= len(prompt) <= 10000:
        raise ValueError("Invalid director prompt.")
    from mlx_lm import load, generate
    model, tokenizer = load(MODEL, tokenizer_config={"trust_remote_code": False})
    text = tokenizer.apply_chat_template([{"role": "user", "content": prompt}],
                                         tokenize=False, add_generation_prompt=True)
    return generate(model, tokenizer, prompt=text, max_tokens=1100)


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def allowed(self):
        return (self.headers.get("Host") == f"127.0.0.1:{PORT}"
                and self.headers.get("Origin") == self.server.origin
                and self.path in ("/youtube", "/director", "/convert"))

    def start(self, status, kind, size=None):
        self.send_response(status)
        self.send_header("Access-Control-Allow-Origin", self.server.origin)
        self.send_header("Access-Control-Allow-Headers", "Content-Type, X-Chimera")
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Content-Type", kind)
        self.send_header("Cache-Control", "no-store")
        if size is not None:
            self.send_header("Content-Length", str(size))
        self.end_headers()

    def do_OPTIONS(self):
        if not self.allowed():
            return self.send_error(403)
        self.start(204, "text/plain")

    def reply(self, status, obj):
        data = json.dumps(obj).encode()
        self.start(status, "application/json", len(data))
        self.wfile.write(data)

    def do_POST(self):
        if (not self.allowed() or self.headers.get("X-Chimera") != "1"
                or self.headers.get_content_type() != ("multipart/form-data" if self.path == "/convert" else "application/json")):
            return self.send_error(403)
        try:
            size = int(self.headers.get("Content-Length", "0"))
            if self.path == "/convert":
                if not 0 < size <= 35_000_000:
                    return self.send_error(413)
                from voice_convert import convert
                header = ("Content-Type: " + self.headers["Content-Type"] + "\r\n\r\n").encode()
                msg = BytesParser(policy=default).parsebytes(header + self.rfile.read(size))
                fields = {part.get_param("name", header="content-disposition"): part.get_payload(decode=True)
                          for part in msg.iter_parts()}
                if set(fields) != {"audio", "character"}:
                    return self.reply(400, {"error": "Missing vocal or character."})
                wav = convert(fields["character"].decode(), fields["audio"])
                self.start(200, "audio/wav", len(wav))
                self.wfile.write(wav)
                return
            if not 0 < size <= 40000:
                return self.send_error(413)
            data = json.loads(self.rfile.read(size))
            if self.path == "/director":
                return self.reply(200, {"text": direct(data["prompt"])})
            with tempfile.TemporaryDirectory(prefix="chimera-") as work:
                directory = Path(work)
                title = extract(data["url"], directory)
                shots, cues = extract(data["url"], directory, True) if data.get("storyboard") is True else ([], [])
                if data.get("seconds"):
                    excerpt(directory, data["seconds"])
                    cues, shots = cues[:int(data["seconds"])//5], shots[:int(data["seconds"])//5]
                names = ["soundtrack"]
                if data.get("separate") is True:
                    local_stems(directory / "soundtrack.mp3")
                    names.extend(STEMS)
                pitch = melody(directory) if data.get("melody") is True and "vocals" in names else None
                boundary = secrets.token_hex(20)
                self.start(200, "multipart/form-data; boundary=" + boundary)
                self.wfile.write(f'--{boundary}\r\nContent-Disposition: form-data; name="title"\r\n\r\n{title}\r\n'.encode())
                self.wfile.write(f'--{boundary}\r\nContent-Disposition: form-data; name="cues"\r\n\r\n{json.dumps(cues)}\r\n'.encode())
                if pitch is not None:
                    self.wfile.write(f'--{boundary}\r\nContent-Disposition: form-data; name="pitch"\r\n\r\n{json.dumps(pitch)}\r\n'.encode())
                for shot in shots:
                    self.wfile.write((f'--{boundary}\r\nContent-Disposition: form-data; name="frames"; filename="{shot.name}"\r\n'
                                      'Content-Type: image/jpeg\r\n\r\n').encode())
                    self.wfile.write(shot.read_bytes() + b"\r\n")
                for name in names:
                    self.wfile.write((f'--{boundary}\r\nContent-Disposition: form-data; name="files"; filename="{name}.mp3"\r\n'
                                      'Content-Type: audio/mpeg\r\n\r\n').encode())
                    self.wfile.write((directory / (name + ".mp3")).read_bytes())
                    self.wfile.write(b"\r\n")
                self.wfile.write(f"--{boundary}--\r\n".encode())
        except (BrokenPipeError, ConnectionResetError):
            return
        except ValueError as error:
            self.reply(400, {"error": str(error)[:200]})
        except Exception:
            self.reply(500, {"error": "Local processing failed. Check the Studio helper dependencies and try again."})


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--dev", action="store_true", help="Only accept the local test site")
    args = parser.parse_args()
    server = HTTPServer(("127.0.0.1", PORT), Handler)
    server.origin = "http://127.0.0.1:8767" if args.dev else SITE
    print("Chimera helper ready for", server.origin, flush=True)
    server.serve_forever()
