"""
Speech to text with Cohere Transcribe 2.0 Nano, run directly on ONNX Runtime.

It writes down what was said word for word, mistakes included: a learner who
says "yo tener hambre" must not be given "tengo hambre". Two choices serve that:
the model's "verbatim" mode, and no digits ("cuatro", never "4"), because the
app compares words.

We don't use the sherpa-onnx library that packages the model: its latest release
(2.0.4) still sends this model the prompt of the older Cohere Transcribe.
"""

import re
from pathlib import Path

import numpy as np
import onnxruntime as ort

from audio import RATE

LANGUAGES = {"de", "en", "es", "fr", "it", "ja", "pt"}  # the model knows 14; these are the ones we teach

# How the model was trained to hear: 25 ms windows, one every 10 ms, in 128 bands.
FFT, WINDOW, HOP, BANDS = 512, 400, 160, 128
END = "<|endoftext|>"


def options(threads: int) -> ort.SessionOptions:
    """ONNX Runtime settings that suit a small shared server; the voices use them too."""
    opts = ort.SessionOptions()
    opts.intra_op_num_threads = threads
    opts.enable_cpu_mem_arena = False  # about 180 MB less memory, no slower
    # Threads that wait by spinning fight over a VPS's virtual cores: up to 4 times slower.
    opts.add_session_config_entry("session.intra_op.allow_spinning", "0")
    opts.log_severity_level = 3
    return opts


def _bands() -> np.ndarray:
    """The mel filters (Slaney's, as in librosa) from 0 to 8000 Hz: (257, 128)."""

    def to_mel(hz):
        return np.where(hz < 1000, hz * 3 / 200, 15 + np.log(np.maximum(hz, 1e-9) / 1000) * 27 / np.log(6.4))

    def to_hz(mel):
        return np.where(mel < 15, mel * 200 / 3, 1000 * np.exp((mel - 15) * np.log(6.4) / 27))

    edges = to_hz(np.linspace(0, to_mel(np.float64(RATE / 2)), BANDS + 2))
    bins = np.linspace(0, RATE / 2, FFT // 2 + 1)[:, None]
    up = (bins - edges[:-2]) / (edges[1:-1] - edges[:-2])
    down = (edges[2:] - bins) / (edges[2:] - edges[1:-1])
    return (np.maximum(0, np.minimum(up, down)) * 2 / (edges[2:] - edges[:-2])).astype(np.float32)


_BANDS = _bands()
_HANN = np.pad(np.hanning(WINDOW), (FFT - WINDOW) // 2).astype(np.float32)


def features(sound: np.ndarray) -> np.ndarray:
    """The sound as the model reads it: (1, 128, frames), each band evened out over time."""
    x = np.append(sound[:1], sound[1:] - 0.97 * sound[:-1])
    frames = np.lib.stride_tricks.sliding_window_view(np.pad(x, FFT // 2), FFT)[::HOP][: len(sound) // HOP]
    power = np.abs(np.fft.rfft(frames * _HANN, axis=1)) ** 2
    mel = np.log(power.astype(np.float32) @ _BANDS + 2.0**-24)
    mel = (mel - mel.mean(axis=0)) / (mel.std(axis=0, ddof=1) + 1e-5)
    return mel.T[None].astype(np.float32)


class SpeechToText:
    def __init__(self, folder: Path, threads: int):
        self.encoder, self.decoder = (
            ort.InferenceSession(str(folder / f"cohere-{part}.int8.onnx"), options(threads), providers=["CPUExecutionProvider"])
            for part in ("encoder", "decoder")
        )
        rows = (line.rsplit(" ", 1) for line in (folder / "tokens.txt").read_text(encoding="utf-8").split("\n") if line)
        self.ids = {token: int(i) for token, i in rows}
        self.tokens = {i: token for token, i in self.ids.items()}
        self.digits = [i for i, token in self.tokens.items() if re.search(r"\d", re.sub(r"<.*>", "", token))]
        self.cache_shape = [n if isinstance(n, int) else 1 for n in self.decoder.get_inputs()[1].shape]

    def transcribe(self, sound: np.ndarray, lang: str) -> str:
        """What was said, or "" when there is nothing to hear."""
        if len(sound) < RATE // 10:
            return ""
        mel = features(sound)
        if np.abs(mel).max() <= 1:  # complete silence
            return ""
        prompt = ("\u2581", "<|startofcontext|>", "<|startoftranscript|>", "<|pnc|>", "<|verbatim|>", f"<|{lang}|>")
        return self._text(self._decode(mel, [self.ids[t] for t in prompt]))

    def _decode(self, mel: np.ndarray, prompt: list[int]) -> list[int]:
        cross_k, cross_v = self.encoder.run(None, {"mel": mel})
        k = v = np.zeros(self.cache_shape, dtype=np.float32)
        step, offset, said = prompt, 0, []
        most = max(32, mel.shape[2] * 12 // 100)  # 12 tokens a second: nobody talks faster
        while len(said) < most:
            logits, k, v = self.decoder.run(None, {
                "tokens": np.array([step], dtype=np.int64),
                "offset": np.array(offset, dtype=np.int64),
                "in_n_layer_self_k_cache": k,
                "in_n_layer_self_v_cache": v,
                "n_layer_cross_k": cross_k,
                "n_layer_cross_v": cross_v,
            })
            scores = logits[0, -1]
            scores[self.digits] = -np.inf
            token = int(scores.argmax())
            if token == self.ids[END]:
                break
            said.append(token)
            offset += len(step)
            step = [token]
        return said

    def _text(self, ids: list[int]) -> str:
        parts = [t for t in (self.tokens[i] for i in ids) if not re.fullmatch(r"<\|.*\|>", t)]
        # Rare characters come as single bytes, written like <0xE4>.
        raw = b"".join(bytes([int(t[3:5], 16)]) if re.fullmatch(r"<0x[0-9A-Fa-f]{2}>", t) else t.encode() for t in parts)
        return raw.decode("utf-8", errors="replace").replace("\u2581", " ").strip()
