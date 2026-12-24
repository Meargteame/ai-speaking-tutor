"""
The speech server: speech to text and text to speech on your own machine.

    POST /transcribe?lang=es-ES   a recording (WAV, WebM, Ogg or MP4)   -> {"text": "..."}
    POST /speak                   {"text", "lang", "who", "slow"}       -> an MP3
    GET  /health                                                        -> {"ok": true, ...}

Every request needs the header "Authorization: Bearer <SPEECH_KEY>".
Nothing is kept: recordings and text are never written to disk or to the log.

Settings (environment variables):
    SPEECH_KEY   required, at least 24 characters
    MODELS       where models.py put the models (default ./models)
    WARM         voices to load at the start (default es-ES,fr-FR); others load when first used
    THREADS      default: the number of cores, at most 4
    HOST, PORT   default 127.0.0.1 and 8000
"""

import os

# ONNX Runtime, which runs the models, reports its use to Microsoft unless this is set before it loads.
os.environ["ORT_DISABLE_TELEMETRY"] = "1"

import asyncio
import hmac
import json
import logging
import time
from concurrent.futures import ThreadPoolExecutor
from contextlib import asynccontextmanager
from pathlib import Path

import numpy as np
import uvicorn
from starlette.applications import Starlette
from starlette.exceptions import HTTPException
from starlette.requests import Request
from starlette.responses import JSONResponse, Response
from starlette.routing import Route

from audio import RATE, READERS, NotAudio, mp3, read
from stt import LANGUAGES, SpeechToText
from tts import CAST, Voices

KEY = os.environ.get("SPEECH_KEY", "")
MODELS = Path(os.environ.get("MODELS") or Path(__file__).parent / "models")
THREADS = int(os.environ.get("THREADS") or min(4, os.cpu_count() or 1))
WARM = [lang for lang in os.environ.get("WARM", "es-ES,fr-FR").split(",") if lang]

MAX_RECORDING = 1024 * 1024  # bytes; the app's longest answer (15 s) is half that
MAX_TEXT = 400  # characters
QUEUE = 10  # jobs that may wait for their turn
PATIENCE = 6  # seconds; by then the app has turned to its backup

log = logging.getLogger("uvicorn.error")


class Busy(Exception):
    pass


class Worker:
    """
    Does one job at a time, in turn: two at once would only make both slow.
    With too many waiting it says so straight away, so the app can use its
    backup instead of making a learner wait.
    """

    def __init__(self) -> None:
        self.thread = ThreadPoolExecutor(1)
        self.jobs = 0

    async def do(self, job):
        if self.jobs > QUEUE:
            raise Busy
        asked = time.monotonic()

        def in_turn():
            if time.monotonic() - asked > PATIENCE:
                raise Busy
            return job()

        self.jobs += 1
        try:
            return await asyncio.get_running_loop().run_in_executor(self.thread, in_turn)
        finally:
            self.jobs -= 1


def locked(handler):
    """Only for callers with the key, checked before anything else is read."""

    async def check(request: Request) -> Response:
        given = request.headers.get("authorization", "")
        if not KEY or not hmac.compare_digest(given.encode(), f"Bearer {KEY}".encode()):
            raise HTTPException(401, "wrong key")
        return await handler(request)

    return check


async def body(request: Request, limit: int) -> bytes:
    data = bytearray()
    async for chunk in request.stream():
        data += chunk
        if len(data) > limit:
            raise HTTPException(413, "too long")
    return bytes(data)


@locked
async def transcribe(request: Request) -> Response:
    lang = request.query_params.get("lang", "").split("-")[0].lower()
    if lang not in LANGUAGES:
        raise HTTPException(400, "unknown language")
    kind = request.headers.get("content-type", "").split(";")[0].strip().lower()
    if kind not in READERS:
        raise HTTPException(415, "send WAV, WebM, Ogg or MP4 audio")
    recording = await body(request, MAX_RECORDING)
    state = request.app.state
    text = await state.ears.do(lambda: state.stt.transcribe(read(recording, kind), lang))
    return JSONResponse({"text": text})


@locked
async def speak(request: Request) -> Response:
    try:
        ask = json.loads(await body(request, 8192))
    except ValueError:
        raise HTTPException(400, "send JSON") from None
    match ask:
        case {"text": str(text), "lang": str(lang), "who": str(who)} if lang in CAST and who in CAST[lang][1]:
            slow = ask.get("slow") is True
        case _:
            raise HTTPException(400, "send text, a language and a character we know")
    if len(text) > MAX_TEXT:
        raise HTTPException(413, "too long")
    state = request.app.state

    def job() -> bytes:
        sound, rate = state.voices.say(text, lang, who, slow)
        return mp3(sound, rate) if sound.size else b""

    spoken = await state.mouth.do(job)
    if not spoken:
        raise HTTPException(422, "nothing to say in that")
    return Response(spoken, media_type="audio/mpeg")


@locked
async def health(request: Request) -> Response:
    state = request.app.state
    return JSONResponse({
        "ok": True,
        "languages": list(CAST),
        "voicesLoaded": list(state.voices.loaded),
        "jobs": state.ears.jobs + state.mouth.jobs,
    })


async def busy(request: Request, error: Exception) -> Response:
    return Response("busy", 503, {"Retry-After": "2"})


async def not_audio(request: Request, error: Exception) -> Response:
    return Response("can't read that recording", 422)


@asynccontextmanager
async def models(app: Starlette):
    state = app.state
    state.ears, state.mouth = Worker(), Worker()
    state.stt = SpeechToText(MODELS / "stt", THREADS)
    state.voices = Voices(MODELS / "voices", THREADS)
    # A model's first run is its slowest: better now than for the first learner.
    state.stt.transcribe(np.random.default_rng(0).normal(0, 0.01, RATE * 3).astype(np.float32), "es")
    for lang in WARM:
        state.voices.say("uno", lang, "maya", False)
    log.info("speech server ready: %d threads, voices loaded: %s", THREADS, ", ".join(WARM) or "none")
    yield


app = Starlette(
    routes=[
        Route("/transcribe", transcribe, methods=["POST"]),
        Route("/speak", speak, methods=["POST"]),
        Route("/health", health),
    ],
    exception_handlers={Busy: busy, NotAudio: not_audio},
    lifespan=models,
)

if __name__ == "__main__":
    if len(KEY) < 24:
        raise SystemExit("Set SPEECH_KEY to a long random value, for example from: openssl rand -hex 32")
    uvicorn.run(
        app,
        host=os.environ.get("HOST", "127.0.0.1"),
        port=int(os.environ.get("PORT", "8000")),
        access_log=False,
        server_header=False,
    )
