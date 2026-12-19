"""Loopback-only helper for Studio. One foreground job, no saved media or credentials."""
from email.parser import BytesParser
from email.policy import default
import argparse
from http.client import HTTPSConnection
import ipaddress
import socket
import ssl
import json
from pathlib import Path
import re
import secrets
import subprocess
import sys
import tempfile
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer, ThreadingHTTPServer
from urllib.parse import urlsplit, parse_qs

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "skills/youtube-stem-video/scripts"))
from download_mp3 import local_stems, STEMS

SITE = "https://harrisonfischberg.com"
PORT = 8189
MODEL = "mlx-community/Qwen2.5-1.5B-Instruct-4bit"


def _is_public_ip(host_ip):
    addr = ipaddress.ip_address(host_ip)
    if getattr(addr, "ipv4_mapped", None) is not None:
        addr = addr.ipv4_mapped
    return addr.is_global and not addr.is_multicast and not addr.is_reserved


class RecordingConnection(HTTPSConnection):
    """Pin the public address we validated, preserving TLS hostname checks."""
    def connect(self):
        addresses = socket.getaddrinfo(self.host, 443, socket.AF_UNSPEC, socket.SOCK_STREAM)
        if not addresses or any(not _is_public_ip(a[4][0]) for a in addresses):
            raise ValueError("Use a public HTTPS MP3 URL.")
        # IPv6 socket addresses also include flowinfo and scope_id.
        host, port = addresses[0][4][:2]
        raw = socket.create_connection((host, port), timeout=self.timeout)
        try:
            self.sock = ssl.create_default_context().wrap_socket(raw, server_hostname=self.host)
        except Exception:
            raw.close()
            raise


def download_recording(url):
    u = urlsplit(url)
    if (u.scheme != "https" or not u.hostname or u.username is not None or u.password is not None
            or u.port not in (None, 443) or not u.path.lower().endswith(".mp3")
            or not re.fullmatch(r"[a-zA-Z0-9.-]+", u.hostname)):
        raise ValueError("Enter a direct HTTPS MP3 link.")
    try:
        if not _is_public_ip(u.hostname):
            raise ValueError("Use a public HTTPS MP3 URL.")
    except ValueError as err:
        if str(err) == "Use a public HTTPS MP3 URL.":
            raise
    connection = RecordingConnection(u.hostname, timeout=20)
    try:
        connection.request("GET", u.path + ("?" + u.query if u.query else ""))
        response = connection.getresponse()
        if response.status != 200:
            raise ValueError("Use a public link to the MP3 file without redirects or sign-in.")
        limit = 32_000_000
        payload = response.read(limit + 1)
        if not 0 < len(payload) <= limit:
            raise ValueError("Choose an MP3 up to 32 MB.")
        return payload
    finally:
        connection.close()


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


def instrument_events(directory):
    """Estimate visual cues only. The film audio uses the actual stereo stems."""
    import numpy as np
    events = []
    for channel, name in enumerate(("piano", "guitar", "bass", "drums")):
        pcm = subprocess.check_output([
            "ffmpeg", "-nostdin", "-v", "error", "-i", str(directory / (name + ".mp3")),
            "-ar", "8000", "-ac", "1", "-f", "f32le", "-"], timeout=60)
        samples = np.frombuffer(pcm, dtype="<f4")
        blocks = samples[:len(samples)//800*800].reshape(-1, 800)
        if not len(blocks):
            continue
        power = np.mean(blocks**2, axis=1)
        threshold = max(0.00001, float(power.max()) * 0.015)
        window = np.hanning(800)
        for i in np.flatnonzero(power > threshold):
            spectrum = np.abs(np.fft.rfft(blocks[i] * window, n=2048))
            hz = (8 + int(spectrum[8:].argmax())) * 8000 / 2048
            if name == "drums":
                if i and power[i] < power[i-1] * 1.35:
                    continue
                key = 36 if hz < 130 else 38 if hz < 1500 else 42
            else:
                key = round(69 + 12 * float(np.log2(hz / 440)))
                if not (21, 40, 28)[channel] <= key <= (108, 88, 67)[channel]:
                    continue
            events.append([int(i)/10, .1, key, 90, channel])
    return events


def excerpt(directory, seconds):
    # Keep a fixed clip from spending minutes separating unused stems.
    if seconds not in (30, 120):
        raise ValueError("Choose 30 seconds, two minutes or the full song.")
    source = directory / "soundtrack.mp3"
    target = directory / "excerpt.mp3"
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", str(source), "-t", str(int(seconds)),
                    "-c:a", "copy", str(target)], check=True, timeout=45)
    target.replace(source)


_DIRECTOR_LOCK = threading.Lock()
_DIRECTOR_CACHE = None


def _get_director_model():
    global _DIRECTOR_CACHE
    if _DIRECTOR_CACHE is None:
        from mlx_lm import load
        _DIRECTOR_CACHE = load(MODEL, tokenizer_config={"trust_remote_code": False})
    return _DIRECTOR_CACHE


def direct(prompt):
    if not isinstance(prompt, str) or not 1 <= len(prompt) <= 10000:
        raise ValueError("Invalid director prompt.")
    from mlx_lm import generate
    with _DIRECTOR_LOCK:
        model, tokenizer = _get_director_model()
        text = tokenizer.apply_chat_template([{"role": "user", "content": prompt}],
                                             tokenize=False, add_generation_prompt=True)
        return generate(model, tokenizer, prompt=text, max_tokens=1100)


def _clean_field(value, limit=160):
    return re.sub(r"[\r\n\x00]+", " ", str(value or "")).strip()[:limit]


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def allowed(self):
        return (self.headers.get("Host") == f"127.0.0.1:{PORT}"
                and self.headers.get("Origin") == self.server.origin
                and self.path in ("/youtube", "/director", "/convert", "/mp3"))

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
        mp3 = self.path == "/mp3"
        kind = "multipart/form-data" if self.path == "/convert" else "application/json"
        if (not self.allowed() or self.headers.get("X-Chimera") != "1"
                or self.headers.get_content_type() != kind):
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
                if set(fields) != {"audio", "character"} or not fields["audio"] or not fields["character"]:
                    return self.reply(400, {"error": "Missing vocal or character."})
                character = fields["character"].decode("utf-8", errors="strict").strip()
                if not 1 <= len(character) <= 80:
                    return self.reply(400, {"error": "Invalid character name."})
                wav = convert(character, fields["audio"])
                self.start(200, "audio/wav", len(wav))
                self.wfile.write(wav)
                return
            if not 0 < size <= 40000:
                return self.send_error(413)
            data = json.loads(self.rfile.read(size))
            v2 = data.get("vocalVersion") == 2
            if mp3:
                data = {"url": data["url"], "seconds": data.get("seconds"), "melody": True, "separate": True}
            if self.path == "/director":
                return self.reply(200, {"text": direct(data["prompt"])})
            with tempfile.TemporaryDirectory(prefix="chimera-") as work:
                directory = Path(work)
                if mp3:
                    payload = download_recording(data["url"])
                    # Force the MP3 demuxer and read only stdin, even for mislabeled files.
                    result = subprocess.run([
                        "ffmpeg", "-nostdin", "-v", "error", "-f", "mp3", "-i", "pipe:0",
                        "-t", "361", "-map", "0:a:0", "-map_metadata", "-1", "-c:a", "copy",
                        str(directory / "soundtrack.mp3")], input=payload, capture_output=True, timeout=45)
                    if result.returncode:
                        raise ValueError("The link did not return a playable MP3.")
                    duration = subprocess.check_output([
                        "ffprobe", "-v", "error", "-show_entries", "format=duration",
                        "-of", "csv=p=0", str(directory / "soundtrack.mp3")], timeout=10)
                    if not 0 < float(duration) <= 360.1:
                        raise ValueError("Choose a recording up to six minutes long.")
                    title = "Imported recording"
                else:
                    title = extract(data["url"], directory)
                shots, cues = extract(data["url"], directory, True) if data.get("storyboard") is True else ([], [])
                if data.get("seconds"):
                    excerpt(directory, data["seconds"])
                    cues, shots = cues[:int(data["seconds"])//5], shots[:int(data["seconds"])//5]
                names = ["soundtrack"]
                if data.get("separate") is True:
                    local_stems(directory / "soundtrack.mp3")
                    names.extend(STEMS)
                performance = pitch = None
                if data.get("melody") is True and "vocals" in names:
                    if v2:
                        from vocal_score import analyze
                        performance = analyze(directory)
                        # Only instrumental media crosses the bridge in V2.
                        names = [name for name in STEMS if name != "vocals"]
                    else:
                        pitch = melody(directory)
                events = instrument_events(directory) if performance or pitch is not None else []
                boundary = secrets.token_hex(20)
                self.start(200, "multipart/form-data; boundary=" + boundary)
                self.wfile.write(f'--{boundary}\r\nContent-Disposition: form-data; name="title"\r\n\r\n{_clean_field(title)}\r\n'.encode())
                self.wfile.write(f'--{boundary}\r\nContent-Disposition: form-data; name="cues"\r\n\r\n{json.dumps(cues)}\r\n'.encode())
                if performance:
                    performance["events"] = events
                    self.wfile.write(f'--{boundary}\r\nContent-Disposition: form-data; name="performance"\r\n\r\n{json.dumps(performance)}\r\n'.encode())
                if pitch is not None:
                    self.wfile.write(f'--{boundary}\r\nContent-Disposition: form-data; name="pitch"\r\n\r\n{json.dumps(pitch)}\r\n'.encode())
                    self.wfile.write(f'--{boundary}\r\nContent-Disposition: form-data; name="events"\r\n\r\n{json.dumps(events)}\r\n'.encode())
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
    server = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    server.origin = "http://127.0.0.1:8767" if args.dev else SITE
    print("Chimera helper ready for", server.origin, flush=True)
    server.serve_forever()
