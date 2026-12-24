"""
Tests that need no models:  python -m unittest

(`npm run speech:check` in the app tests a running server, models and all.)
"""

import asyncio
import io
import json
import os
import subprocess
import sys
import threading
import time
import unittest
import wave
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import Request, urlopen

import av
import numpy as np
import uvicorn

import server
from audio import MAX_SECONDS, RATE, NotAudio, mp3, read
from stt import features
from tts import CAST, LOUDNESS, clean, even

server.KEY = "a-key-only-for-these-tests"


def tone(seconds: float, rate: int = RATE, level: float = 0.5) -> np.ndarray:
    return (level * np.sin(2 * np.pi * 440 * np.arange(int(seconds * rate)) / rate)).astype(np.float32)


def wav(sound: np.ndarray, rate: int = RATE) -> bytes:
    out = io.BytesIO()
    with wave.open(out, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(rate)
        w.writeframes((sound * 32767).astype(np.int16).tobytes())
    return out.getvalue()


class Sound(unittest.TestCase):
    def test_reads_a_recording_at_the_models_rate(self):
        self.assertAlmostEqual(len(read(wav(tone(1, 48000), 48000), "audio/wav")) / RATE, 1, places=2)

    def test_reads_what_each_browser_records(self):
        for browser, kind, container, codec, options in [
            ("Chrome", "audio/webm", "webm", "libopus", {}),
            ("Firefox", "audio/ogg", "ogg", "libopus", {}),
            ("Safari", "audio/mp4", "mp4", "aac", {"movflags": "frag_keyframe+empty_moov+default_base_moof"}),
        ]:
            out = io.BytesIO()
            with av.open(out, "w", format=container, options=options) as box:
                stream = box.add_stream(codec, rate=48000, layout="mono")
                frame = av.AudioFrame.from_ndarray(tone(2, 48000)[None], format="flt", layout="mono")
                frame.sample_rate = 48000
                box.mux(stream.encode(frame))
                box.mux(stream.encode(None))
            with self.subTest(browser):
                self.assertAlmostEqual(len(read(out.getvalue(), kind)) / RATE, 2, delta=0.1)

    def test_cuts_a_very_long_recording(self):
        self.assertEqual(len(read(wav(tone(MAX_SECONDS + 5)), "audio/wav")), MAX_SECONDS * RATE)

    def test_refuses_what_is_not_the_audio_it_claims_to_be(self):
        for data, kind in [(b"", "audio/wav"), (b"not a recording" * 99, "audio/webm"), (wav(tone(1)), "audio/mp4"), (wav(tone(0)), "audio/wav")]:
            with self.subTest(kind=kind, size=len(data)), self.assertRaises(NotAudio):
                read(data, kind)

    def test_mp3_keeps_the_length_when_the_pitch_changes_the_rate(self):
        with av.open(io.BytesIO(mp3(tone(2, 23814), 23814))) as box:
            seconds = sum(frame.samples / frame.sample_rate for frame in box.decode(audio=0))
        self.assertAlmostEqual(seconds, 2, delta=0.1)

    def test_evens_out_loudness_without_clipping(self):
        for level in (0.05, 0.9):
            speech = even(tone(1, level=level), RATE)
            self.assertAlmostEqual(np.sqrt((speech**2).mean()), LOUDNESS, places=2)
        spiky = tone(1, level=0.01)
        spiky[8000] = 0.5
        self.assertLessEqual(np.abs(even(spiky, RATE)).max(), 0.98)
        self.assertEqual(even(np.zeros(RATE, dtype=np.float32), RATE).max(), 0)

    def test_features_have_the_shape_the_model_wants(self):
        got = features(tone(1))
        self.assertEqual((got.shape, got.dtype), ((1, 128, 100), np.float32))
        self.assertLessEqual(np.abs(features(np.zeros(RATE, dtype=np.float32))).max(), 1)


class Text(unittest.TestCase):
    def test_says_words_and_not_marks(self):
        self.assertEqual(clean("¡**Muy** bien! 🎉 [[h@l@]] `sí`"), "¡ Muy bien! h@l@ sí")
        self.assertEqual(clean("L'été, c'est où ?"), "L'été, c'est où ?")
        self.assertEqual(clean("はい、元気です。"), "はい、元気です。")
        self.assertEqual(clean("🎉 ⭐ ✨"), "")

    def test_every_language_has_every_character(self):
        for lang, (_, cast) in CAST.items():
            self.assertEqual(set(cast), {"maya", "pip", "sunny", "momo"}, lang)


class FakeStt:
    def transcribe(self, sound, lang):
        return f"{lang} {len(sound) / RATE:.0f}"


class FakeVoices:
    loaded: dict = {}

    def say(self, text, lang, who, slow):
        time.sleep(0.2 if text == "wait" else 0)
        return (tone(0.5) if clean(text) else np.zeros(0, dtype=np.float32)), RATE


class Http(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        state = server.app.state
        state.stt, state.voices = FakeStt(), FakeVoices()
        cls.web = uvicorn.Server(uvicorn.Config(server.app, port=0, lifespan="off", log_level="error"))
        cls.thread = threading.Thread(target=cls.web.run, daemon=True)
        cls.thread.start()
        while not cls.web.started:
            time.sleep(0.01)
        cls.at = f"http://127.0.0.1:{cls.web.servers[0].sockets[0].getsockname()[1]}"

    @classmethod
    def tearDownClass(cls):
        cls.web.should_exit = True
        cls.thread.join()

    def setUp(self):
        server.app.state.ears, server.app.state.mouth = server.Worker(), server.Worker()

    def call(self, path, data=None, kind="application/json", key=None):
        headers = {"Authorization": f"Bearer {server.KEY if key is None else key}", "Content-Type": kind}
        try:
            with urlopen(Request(self.at + path, data, headers), timeout=10) as r:
                return r.status, r.headers["content-type"], r.read()
        except HTTPError as e:
            with e:
                return e.code, e.headers["content-type"], e.read()

    def say(self, **ask):
        return self.call("/speak", json.dumps({"text": "hola", "lang": "es-ES", "who": "maya", **ask}).encode())

    def test_every_door_needs_the_key(self):
        for path, data in [("/health", None), ("/speak", b"{}"), ("/transcribe?lang=es-ES", b"")]:
            for key in ("", "wrong", server.KEY + "x", server.KEY[:-1], "ñ"):
                self.assertEqual(self.call(path, data, key=key)[0], 401, (path, key))

    def test_no_key_set_lets_nobody_in(self):
        key, server.KEY = server.KEY, ""
        try:
            self.assertEqual(self.call("/health", key="")[0], 401)
        finally:
            server.KEY = key

    def test_health(self):
        status, _, text = self.call("/health")
        self.assertEqual((status, json.loads(text)["ok"], json.loads(text)["jobs"]), (200, True, 0))

    def test_transcribes(self):
        status, _, text = self.call("/transcribe?lang=pt-BR", wav(tone(3)), "audio/wav; codecs=1")
        self.assertEqual((status, json.loads(text)), (200, {"text": "pt 3"}))

    def test_refuses_recordings_it_cannot_use(self):
        good = wav(tone(1))
        self.assertEqual(self.call("/transcribe?lang=xx-XX", good, "audio/wav")[0], 400)
        self.assertEqual(self.call("/transcribe", good, "audio/wav")[0], 400)
        self.assertEqual(self.call("/transcribe?lang=es-ES", good, "video/quicktime")[0], 415)
        self.assertEqual(self.call("/transcribe?lang=es-ES", b"junk" * 50, "audio/ogg")[0], 422)
        self.assertEqual(self.call("/transcribe?lang=es-ES", bytes(server.MAX_RECORDING + 1), "audio/wav")[0], 413)

    def test_speaks(self):
        status, kind, sound = self.say(slow=True)
        self.assertEqual((status, kind), (200, "audio/mpeg"))
        self.assertGreater(len(sound), 2000)

    def test_refuses_text_it_cannot_speak(self):
        for ask in [{"lang": "xx-XX"}, {"lang": ["es-ES"]}, {"who": "buddy"}, {"who": None}, {"text": 5}]:
            self.assertEqual(self.say(**ask)[0], 400, ask)
        self.assertEqual(self.call("/speak", b"not json")[0], 400)
        self.assertEqual(self.call("/speak", b"[]")[0], 400)
        self.assertEqual(self.say(text="a" * (server.MAX_TEXT + 1))[0], 413)
        self.assertEqual(self.say(text="🎉")[0], 422)

    def test_says_busy_when_too_many_are_waiting(self):
        got: list[int] = []
        crowd = [threading.Thread(target=lambda: got.append(self.say(text="wait")[0])) for _ in range(server.QUEUE + 6)]
        for one in crowd:
            one.start()
        for one in crowd:
            one.join()
        self.assertEqual((got.count(200), got.count(503)), (server.QUEUE + 1, 5))
        self.assertEqual(self.say()[0], 200)  # and is ready again after


class Patience(unittest.TestCase):
    def test_skips_a_job_nobody_waits_for_any_more(self):
        async def crowd():
            worker, done = server.Worker(), []
            patience, server.PATIENCE = server.PATIENCE, 0.1
            try:
                return done, await asyncio.gather(
                    worker.do(lambda: time.sleep(0.3)), worker.do(lambda: done.append("late")), return_exceptions=True
                )
            finally:
                server.PATIENCE = patience

        done, (first, second) = asyncio.run(crowd())
        self.assertEqual((done, first, type(second)), ([], None, server.Busy))


class Privacy(unittest.TestCase):
    def test_the_model_runner_does_not_report_to_its_maker(self):
        # It reads its off switch only once, when it's first imported: see what it finds there.
        watch = """
import os, sys
class Watch:
    def find_spec(self, name, *_):
        if name == "onnxruntime":
            print(os.environ.get("ORT_DISABLE_TELEMETRY"))
sys.meta_path.insert(0, Watch())
import server
"""
        env = {k: v for k, v in os.environ.items() if k != "ORT_DISABLE_TELEMETRY"}
        folder = Path(server.__file__).parent
        seen = subprocess.run([sys.executable, "-B", "-c", watch], cwd=folder, env=env, capture_output=True, text=True)
        self.assertEqual(seen.stdout.split(), ["1"], seen.stderr)


if __name__ == "__main__":
    unittest.main()
