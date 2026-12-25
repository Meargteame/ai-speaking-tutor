"""
Text to speech with Piper: one voice per language, shared by the characters.
Each character speaks it at their own pitch, close to their recorded lines.
"""

import json
import re
from pathlib import Path

import numpy as np
import onnxruntime as ort
from piper_tts import PiperVoice, SynthesisConfig
from piper_tts.config import PiperConfig

from stt import options

# Each character's pitch next to the voice they borrow. In the course recordings
# they speak at about 217 Hz (Maya), 200 (Momo), 178 (Sunny) and 104 (Pip).
WOMAN = {"maya": (None, 1.04), "momo": (None, 0.96), "sunny": (None, 0.87), "pip": (None, 0.68)}
MAN = {"maya": (None, 1.4), "momo": (None, 1.3), "sunny": (None, 1.2), "pip": (None, 0.87)}

# Language: the pace (above 1 is slower than the voice's own), and each
# character's (speaker in the voice file, pitch).
CAST = {
    "es-ES": (1.15, {"maya": (1, 1.08), "momo": (1, 0.96), "sunny": (1, 0.86), "pip": (0, 0.86)}),  # one woman, one man
    "fr-FR": (1.0, WOMAN),
    "it-IT": (1.2, WOMAN),
    "de-DE": (1.1, WOMAN),
    "pt-BR": (1.0, MAN),  # no woman's voice with a license we can use yet
    "pt-PT": (1.1, WOMAN),
    "en-US": (1.1, WOMAN),
    "ja-JP": (1.1, WOMAN),
}
SLOW = 1.6  # how much longer a slow line takes, like the app's browser voice
LOUDNESS = 10 ** (-14.6 / 20)  # the course recordings', so nothing jumps in volume


def clean(text: str) -> str:
    """Only what should be said: no emoji, markdown marks or phoneme brackets."""
    text = re.sub(r"[*_#~`\[\]<>|]|[\u2190-\u2bff\ufe0f\U0001f000-\U0001faff]", " ", text)
    return re.sub(r"\s+", " ", text).strip()


def even(sound: np.ndarray, rate: int) -> np.ndarray:
    """The same sound at the recordings' loudness, without clipping."""
    size = int(rate * 0.03)
    if len(sound) < size or not sound.any():
        return sound
    levels = np.sqrt((sound[: len(sound) // size * size].reshape(-1, size) ** 2).mean(axis=1))
    speech = np.sqrt((levels[levels > 0.2 * levels.max()] ** 2).mean())
    return sound * min(LOUDNESS / speech, 0.97 / np.abs(sound).max())


class Voices:
    """Loads each language's voice the first time it's needed (about 150 MB each), then keeps it."""

    def __init__(self, folder: Path, threads: int):
        self.folder, self.threads = folder, threads
        self.loaded: dict[str, PiperVoice] = {}

    def voice(self, lang: str) -> PiperVoice:
        if lang not in self.loaded:
            at = self.folder / lang
            config = PiperConfig.from_dict(json.loads((at / "voice.onnx.json").read_text(encoding="utf-8")))
            session = ort.InferenceSession(str(at / "voice.onnx"), options(self.threads), providers=["CPUExecutionProvider"])
            self.loaded[lang] = PiperVoice(config=config, session=session)
        return self.loaded[lang]

    def say(self, text: str, lang: str, who: str, slow: bool) -> tuple[np.ndarray, int]:
        """The spoken text and its sample rate; no sound when there's nothing to say."""
        voice = self.voice(lang)
        pace, cast = CAST[lang]
        speaker, pitch = cast[who]
        rate = voice.config.sample_rate
        # Played faster, a voice sounds higher but also hurries: let it speak that much slower first.
        how = SynthesisConfig(speaker_id=speaker, length_scale=voice.config.length_scale * pace * (SLOW if slow else 1) * pitch)
        pause = np.zeros(int(rate * pitch * (0.4 if slow else 0.2)), dtype=np.float32)
        parts: list[np.ndarray] = []
        for sentence in voice.synthesize(clean(text), how):
            parts += [pause, sentence.audio_float_array] if parts else [sentence.audio_float_array]
        sound = np.concatenate(parts) if parts else np.zeros(0, dtype=np.float32)
        return even(sound, rate), round(rate * pitch)
