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


    def test_ipv6_and_mapped_ip_checks(self):
        self.assertFalse(bridge._is_public_ip("::1"))
        self.assertFalse(bridge._is_public_ip("fe80::1"))
        self.assertFalse(bridge._is_public_ip("::ffff:127.0.0.1"))
        self.assertFalse(bridge._is_public_ip("10.0.0.1"))
        self.assertTrue(bridge._is_public_ip("93.184.216.34"))

    def test_recording_connect_ipv6_first(self):
        ip = "2606:4700:4700::1111"
        address = (bridge.socket.AF_INET6, bridge.socket.SOCK_STREAM, 6, "", (ip, 443, 0, 0))
        connection = bridge.RecordingConnection("example.org", timeout=20)
        with patch.object(bridge.socket, "getaddrinfo", return_value=[address]), \
                patch.object(bridge.socket, "create_connection") as connect, \
                patch.object(bridge.ssl, "create_default_context") as context:
            connection.connect()
            connect.assert_called_once_with((ip, 443), timeout=20)
            context.return_value.wrap_socket.assert_called_once_with(
                connect.return_value, server_hostname="example.org")

    def test_clean_field_strips_control_breaks(self):
        self.assertEqual(bridge._clean_field("Bad\r\n--boundary\x00Title"), "Bad --boundary Title")

    def test_recording_rejects_ipv6_literal(self):
        with self.assertRaises(ValueError):
            bridge.download_recording("https://[::1]/song.mp3")

    def test_director_model_cached(self):
        calls = []
        fake_mod = type("mlx_lm", (), {
            "load": staticmethod(lambda *a, **kw: (calls.append(a), ("m", "t"))[1])
        })
        bridge._DIRECTOR_CACHE = None
        with patch.dict("sys.modules", {"mlx_lm": fake_mod}):
            first = bridge._get_director_model()
            second = bridge._get_director_model()
        self.assertEqual(first, second)
        self.assertEqual(len(calls), 1)
        bridge._DIRECTOR_CACHE = None

    @patch.object(bridge, "extract", lambda url, d, frames=False: (
        ([], []) if frames else ((d / "soundtrack.mp3").write_bytes(b"audio"), "Line1\r\n--x\r\nLine2")[1]
    ))
    def test_storyboard_sanitizes_title(self):
        with bridge.ThreadingHTTPServer(("127.0.0.1", 0), bridge.Handler) as server:
            server.origin = bridge.SITE
            worker = threading.Thread(target=server.handle_request, daemon=True)
            worker.start()
            client = HTTPConnection(*server.server_address, timeout=5)
            client.request("POST", "/youtube", b'{"url":"fixture"}', {
                "Host": f"127.0.0.1:{bridge.PORT}", "Origin": bridge.SITE,
                "X-Chimera": "1", "Content-Type": "application/json"})
            response = client.getresponse()
            raw = response.read()
            client.close()
            worker.join(timeout=5)
            header = ("Content-Type: " + response.getheader("Content-Type") + "\r\n\r\n").encode()
            form = BytesParser(policy=default).parsebytes(header + raw)
            title = [p.get_payload(decode=True) for p in form.iter_parts()
                     if p.get_param("name", header="content-disposition") == "title"]
            self.assertEqual(title, [b"Line1 --x Line2"])


if __name__ == "__main__":
    unittest.main()
