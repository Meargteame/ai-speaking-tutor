"""
Downloads the models this server runs, about 1.5 GB. Each is a fixed version,
checked against its known checksum, so every install is the one we tested.

    python models.py [folder]     (default: ./models)

Speech to text: Cohere Transcribe 2.0 Nano (Apache-2.0), packaged by sherpa-onnx.
Voices: Piper (see README.md for who recorded them and their licenses).
"""

import hashlib
import shutil
import sys
import tarfile
import time
import urllib.request
from pathlib import Path
from urllib.parse import quote

STT_ARCHIVE = "https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-cohere-transcribe-2.0-nano-int8.tar.bz2"
STT_ARCHIVE_SHA = "9ebcb7a6e2717f685111d515e39e872bc54e9c2bd45c2b16a52e8b619b9cafb3"
STT_FILES = {
    "cohere-encoder.int8.onnx": "7625f9d004119645e2060e4838ac89eeece62b7908d69b210a4d33af56723104",
    "cohere-decoder.int8.onnx": "2cf352c3c11f894d5bee528a5adbaa66751dd541655996085e3fb0d7a52ed706",
    "tokens.txt": "21ab6cd6f8e45f78021764f2e904e66434ff3a82508463a7f0a218eada320899",
}

VOICES_AT = "https://huggingface.co/rhasspy/piper-voices/resolve/97f2183611472245675bc257b5849a85ad0e853e"
# Language: the voice, then the checksums of its .onnx and .onnx.json files.
VOICES = {
    "es-ES": ("es_ES-sharvard-medium", "234dc4cf0fdb53ccb76b9b2c4d7ef1330364762674c1b78c1b62d8608c528a54", "c3d92a576c2fb5ac5120c9feeb6dd09e6577a564e20c75b91981ee1ceb441a90"),
    "fr-FR": ("fr_FR-siwis-medium", "b1d946fd68d0347155fa59bce0a018924abbef3c1561181db45ca463d83963ef", "3b3efdbcdcae930c40d8255527170ec5c87bf05e510b67f53d75fd028df40f43"),
    "it-IT": ("it_IT-paola-medium", "f9b8658aa8c01f8280aa88488f6e7643a639b6225a81514c40440a01f6364a20", "10e46e8534dd2d4051f1534ba6542f189f854454acea44a6d45ff464a83260fa"),
    "de-DE": ("de_DE-kerstin-medium", "c56d70475fb99248a20e60dafbcd107475e60d7e01deec18ba65201d288d015d", "cf620f4fa16400f7e49d16b08fda3979d50f12d245870c0657e3b2e7ebf05081"),
    "pt-BR": ("pt_BR-cadu-medium", "d5a662e3f606d5a49dd29ba9ce90c304ae45dd9543f8b0c773bcb0de282499de", "28c27ae86debf5e304176c5be533bbb3a483e456f42272eeb7dbfede48dae741"),
    "pt-PT": ("pt_PT-tugão-medium", "f90d87efaa88ba0d24018f7e74a0ea3feeddeb407bf46332322a3824e9451219", "511b014b3baeeb7dabc0c96b35ebdc1a039e9436f6912ec94cd85e6a7a6a533e"),
    "en-US": ("en_US-ljspeech-medium", "6f52a751e2349abe7a76735eb09dc1875298c77ea2342ffd2fef79ff81b87f22", "141d612cc0a95ed7efc1ca936b845c2364967f2e9217c5dbfcf69fc4d6c65860"),
    "ja-JP": ("ja_JP-kokoro-medium", "7212b8a3da662970fe3780f76b9c7a3e385a329914140a5c7102eee6a1c35742", "c4ba02362ef8b2dd13ce5b61faefa8c944a9a7fa9eef0d0f0302b242ee836e11"),
}


def sha256(path: Path) -> str:
    with path.open("rb") as f:
        return hashlib.file_digest(f, "sha256").hexdigest()


def fetch(url: str, to: Path, sha: str) -> None:
    """Download one file, unless it's already here. Raises if it isn't the file we expect."""
    if to.exists() and sha256(to) == sha:
        return
    to.parent.mkdir(parents=True, exist_ok=True)
    part = to.with_name(to.name + ".part")
    for attempt in range(1, 4):
        try:
            with urllib.request.urlopen(url, timeout=60) as r, part.open("wb") as f:
                shutil.copyfileobj(r, f, 1 << 20)
            break
        except OSError as e:
            if attempt == 3:
                raise
            print(f"  {e}; trying again", flush=True)
            time.sleep(5 * attempt)
    if sha256(part) != sha:
        part.unlink()
        raise SystemExit(f"{to.name} is not the file we tested (wrong checksum). Nothing was installed from it.")
    part.replace(to)


def install(folder: Path) -> None:
    stt = folder / "stt"
    if not all((stt / name).exists() and sha256(stt / name) == sha for name, sha in STT_FILES.items()):
        print("speech to text (516 MB)", flush=True)
        archive = folder / "stt.tar.bz2"
        fetch(STT_ARCHIVE, archive, STT_ARCHIVE_SHA)
        stt.mkdir(parents=True, exist_ok=True)
        with tarfile.open(archive, "r:bz2") as tar:
            for member in tar:
                name = Path(member.name).name
                if name in STT_FILES and member.isfile():
                    with tar.extractfile(member) as src, (stt / name).open("wb") as dst:
                        shutil.copyfileobj(src, dst, 1 << 20)
        archive.unlink()
    for lang, (voice, onnx, config) in VOICES.items():
        print(f"voice for {lang} (about 65 MB)", flush=True)
        locale, name, quality = voice.split("-")
        at = f"{VOICES_AT}/{locale[:2]}/{locale}/{quote(name)}/{quality}/{quote(voice)}.onnx"
        fetch(at, folder / "voices" / lang / "voice.onnx", onnx)
        fetch(f"{at}.json", folder / "voices" / lang / "voice.onnx.json", config)


if __name__ == "__main__":
    install(Path(sys.argv[1] if len(sys.argv) > 1 else Path(__file__).parent / "models"))
    print("models ready")
