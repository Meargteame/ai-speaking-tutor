"""Sound in and out: what a phone or browser recorded, to 16 kHz; speech, to MP3."""

import io
from itertools import chain

import av
import numpy as np

RATE = 16000  # what the speech-to-text model hears
MAX_SECONDS = 30  # the app stops recording at 15

# Each type we accept, and the one reader allowed to open it. (Left to guess,
# FFmpeg would also try formats that can point at other files.) No browser
# records MP3: it's here so the server can be checked with its own voice.
READERS = {"audio/wav": "wav", "audio/webm": "matroska", "audio/ogg": "ogg", "audio/mp4": "mp4", "audio/mpeg": "mp3"}


class NotAudio(ValueError):
    pass


def read(data: bytes, kind: str) -> np.ndarray:
    """A recording as 16 kHz mono sound, cut at MAX_SECONDS. Raises NotAudio if it can't be read."""
    parts: list[np.ndarray] = []
    length = 0
    try:
        with av.open(io.BytesIO(data), format=READERS[kind]) as box:
            to16k = av.AudioResampler(format="flt", layout="mono", rate=RATE)
            for frame in chain(box.decode(audio=0), [None]):  # None: hand over what's left
                for piece in to16k.resample(frame):
                    parts.append(piece.to_ndarray().ravel())
                    length += parts[-1].size
                if length >= MAX_SECONDS * RATE:
                    break
    except (av.FFmpegError, IndexError, ValueError) as e:
        raise NotAudio(str(e)) from e
    if not parts:
        raise NotAudio("no sound in it")
    return np.concatenate(parts)[: MAX_SECONDS * RATE].astype(np.float32)


def mp3(sound: np.ndarray, rate: int) -> bytes:
    out = io.BytesIO()
    with av.open(out, "w", format="mp3") as box:
        stream = box.add_stream("libmp3lame", rate=24000, layout="mono", bit_rate=64000)
        frame = av.AudioFrame.from_ndarray((sound * 32767).astype(np.int16)[None], format="s16", layout="mono")
        frame.sample_rate = rate
        to24k = av.AudioResampler(format="s16p", layout="mono", rate=24000)
        for piece in chain(to24k.resample(frame), to24k.resample(None)):
            box.mux(stream.encode(piece))
        box.mux(stream.encode(None))
    return out.getvalue()
