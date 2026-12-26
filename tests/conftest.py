import hashlib

import numpy as np
import pytest

from kb.build import build
from kb.language import search_prefixes
from kb.models import Content, Document, Question, Section
from kb.search import Index


class FakeEmbedder:
    model_name = "fake"

    def __init__(self):
        self.embedded = []

    def _vector(self, text: str) -> np.ndarray:
        vector = np.full(64, 1e-3, dtype=np.float32)
        for word in search_prefixes(text):
            vector[int(hashlib.sha256(word.encode()).hexdigest(), 16) % 64] += 1
        return vector / np.linalg.norm(vector)

    def passages(self, texts: list[str]) -> np.ndarray:
        self.embedded += texts
        return np.array([self._vector(text) for text in texts])

    def query(self, text: str) -> np.ndarray:
        return self._vector(text)


def document(key: str, lang: str, title: str, text: str, **extra) -> Document:
    fields = {"source": "interview", "kind": "question", "trust": "verified", **extra}
    return Document(id=key, lang=lang, title=title, sections=(Section("Answer", text),), **fields)


def question(key: str, block: str, lang: str = "en", options: tuple = ()) -> Question:
    return Question(
        key, "interview", block, 1, lang, f"Question {key}?", f"Answer {key}", "Because", "verified", options
    )


@pytest.fixture
def content() -> Content:
    options = ({"text": "Right", "correct": True, "why": "yes"}, {"text": "Wrong", "correct": False, "why": "no"})
    return Content(
        documents=[
            document("interview/skew/en", "en", "Data skew in joins", "One task is slow because a key is hot."),
            document("interview/skew/ru", "ru", "Перекос данных в join", "Одна задача медленная, ключ горячий."),
            document(
                "interview/vacuum/en", "en", "VACUUM", "Vacuum deletes old files.", links=("https://docs.example",)
            ),
            document(
                "transcript/abc/en",
                "en",
                "Course",
                "[1:05](https://youtu.be/abc?t=65) Photon is a vectorized engine",
                source="transcript",
                kind="transcript",
                trust="third_party",
                url="https://youtu.be/abc",
            ),
        ],
        questions=[
            question("interview/skew/en", "spark"),
            question("interview/skew/ru", "spark", "ru"),
            question("interview/vacuum/en", "delta", options=options),
        ],
    )


@pytest.fixture
def embedder() -> FakeEmbedder:
    return FakeEmbedder()


@pytest.fixture
def database(tmp_path, content, embedder):
    path = tmp_path / "interview.db"
    build(path, content, embedder, lambda line: None)
    return path


@pytest.fixture
def index(database, embedder) -> Index:
    return Index(database, embedder)
