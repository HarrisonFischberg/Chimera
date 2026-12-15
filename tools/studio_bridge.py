"""Loopback-only helper for Studio. One foreground job, no saved media or credentials."""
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


def extract(url, directory):
    vid = video_id(url)
    cmd = [sys.executable, "-m", "yt_dlp", "--ignore-config", "--no-playlist",
           "--js-runtimes", "node", "--no-cache-dir", "--match-filters", "duration <= 360 & !is_live",
           "--max-filesize", "100M", "--socket-timeout", "15", "--retries", "2",
           "-f", "bestaudio/best", "-x", "--audio-format", "mp3", "--audio-quality", "0",
           "--print", "after_move:%(title)j", "-o", "soundtrack.%(ext)s", "--",
           "https://www.youtube.com/watch?v=" + vid]
    result = subprocess.run(cmd, cwd=directory, capture_output=True, text=True, timeout=360)
    if result.returncode or not (directory / "soundtrack.mp3").is_file():
        raise ValueError("YouTube could not provide this track. Choose an accessible recording up to six minutes long or import a file.")
    return json.loads(result.stdout.strip().splitlines()[-1])[:160]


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
                and self.path in ("/youtube", "/director"))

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
                or self.headers.get_content_type() != "application/json"):
            return self.send_error(403)
        try:
            size = int(self.headers.get("Content-Length", "0"))
            if not 0 < size <= 40000:
                return self.send_error(413)
            data = json.loads(self.rfile.read(size))
            if self.path == "/director":
                return self.reply(200, {"text": direct(data["prompt"])})
            with tempfile.TemporaryDirectory(prefix="chimera-") as work:
                directory = Path(work)
                title = extract(data["url"], directory)
                names = ["soundtrack"]
                if data.get("separate") is True:
                    local_stems(directory / "soundtrack.mp3")
                    names.extend(STEMS)
                boundary = secrets.token_hex(20)
                self.start(200, "multipart/form-data; boundary=" + boundary)
                self.wfile.write(f'--{boundary}\r\nContent-Disposition: form-data; name="title"\r\n\r\n{title}\r\n'.encode())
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
