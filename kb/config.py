import os
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_MODEL = "sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2"
LANGS = ("ru", "en", "de")
AUTO_LANG = "auto"
TRUST_LEVELS = ("verified", "unverified", "third_party", "personal")
RATINGS = ("know", "unsure", "dont_know")


def db_path() -> Path:
    return Path(os.environ.get("KB_DB") or ROOT / "data" / "interview.db").expanduser()


def build_model() -> str:
    return os.environ.get("KB_MODEL", DEFAULT_MODEL)


def model_cache() -> Path:
    return Path(os.environ.get("FASTEMBED_CACHE_PATH") or "~/.cache/fastembed").expanduser()
