"""Exercise the actual HTTP multipart response without network downloads or ML."""
from email.parser import BytesParser
from email.policy import default
from http.client import HTTPConnection
import threading
import unittest
from unittest.mock import patch

import studio_bridge as bridge


def fixture(url, directory, frames=False):
    if frames:
        image = directory / "shot001.jpg"
        image.write_bytes(b"\xff\xd8\xff\xd9")
        return [image], ["warm daylight"]
    (directory / "soundtrack.mp3").write_bytes(b"audio")
    return "Example"


class StudioBridgeTest(unittest.TestCase):
    def test_recording_sources(self):
        for url in ("http://example.org/song.mp3", "https://127.0.0.1/song.mp3",
                    "https://192.168.1.1/song.mp3", "https://user@example.org/song.mp3",
                    "https://example.org/song.mp3.exe", "https://example.org:8189/song.mp3"):
            with self.subTest(url=url), self.assertRaises(ValueError):
                bridge.download_recording(url)

    @patch.object(bridge, "extract", fixture)
    def test_storyboard(self):
        with bridge.HTTPServer(("127.0.0.1", 0), bridge.Handler) as server:
            server.origin = bridge.SITE
            worker = threading.Thread(target=server.handle_request, daemon=True)
            worker.start()
            client = HTTPConnection(*server.server_address, timeout=5)
            client.request("POST", "/youtube", b'{"url":"fixture","storyboard":true}', {
                "Host": f"127.0.0.1:{bridge.PORT}", "Origin": bridge.SITE,
                "X-Chimera": "1", "Content-Type": "application/json"})
            response = client.getresponse()
            self.assertEqual(response.status, 200)
            raw = response.read()
            client.close()
            worker.join(timeout=5)
            header = ("Content-Type: " + response.getheader("Content-Type") + "\r\n\r\n").encode()
            form = BytesParser(policy=default).parsebytes(header + raw)
            parts = [(p.get_param("name", header="content-disposition"), p.get_payload(decode=True))
                     for p in form.iter_parts()]
            self.assertEqual(parts, [("title", b"Example"), ("cues", b'["warm daylight"]'),
                                     ("frames", b"\xff\xd8\xff\xd9"), ("files", b"audio")])


if __name__ == "__main__":
    unittest.main()
