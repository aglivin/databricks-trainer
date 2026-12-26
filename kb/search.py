import re
import sqlite3
import threading
from dataclasses import asdict, dataclass
from pathlib import Path

import numpy as np

from kb.config import LANGS
from kb.embedding import Embedder
from kb.language import detect_language, fts_query
from kb.store import load_matrix, read_meta, snapshot

POOL = 80
RRF_K = 60
MODES = ("keyword", "vector", "hybrid")
DEFAULT_MODE = "vector"
LONG_KINDS = ("transcript", "pdf", "note", "story")
TIMESTAMP_LINK = re.compile(r"\]\((https://youtu\.be/[^)]+)\)")


@dataclass(frozen=True)
class Hit:
    document_id: str
    title: str
    heading: str
    text: str
    url: str | None
    path: str | None
    trust: str
    source: str
    lang: str
    score: float

    def as_dict(self) -> dict:
        return asdict(self)


@dataclass(frozen=True)
class Vectors:
    built_at: str
    ids: np.ndarray
    matrix: np.ndarray
    embedder: Embedder


def family(document_id: str) -> str:
    base, _, tail = document_id.rpartition("/")
    return base if tail in LANGS else document_id


def fuse(rankings: list[list[int]]) -> dict[int, float]:
    scores: dict[int, float] = {}
    for ranking in rankings:
        for rank, chunk_id in enumerate(ranking, 1):
            scores[chunk_id] = scores.get(chunk_id, 0.0) + 1 / (RRF_K + rank)
    return scores


class Index:
    def __init__(self, path: Path, embedder: Embedder | None = None):
        self.path = path
        self.embedder = embedder
        self._lock = threading.Lock()
        self._vectors = None

    def _current_vectors(self, connection: sqlite3.Connection) -> Vectors:
        meta = read_meta(connection)
        with self._lock:
            if self._vectors is None or self._vectors.built_at != meta["built_at"]:
                if self.embedder is None or self.embedder.model_name != meta["model"]:
                    self.embedder = Embedder(meta["model"])
                self._vectors = Vectors(meta["built_at"], *load_matrix(connection), self.embedder)
            return self._vectors

    def search(
        self, query: str, k: int = 8, lang: str | None = None, source: str | None = None, mode: str = DEFAULT_MODE
    ) -> list[Hit]:
        with snapshot(self.path) as connection:
            vectors = self._current_vectors(connection)
            rankings = []
            if mode in ("keyword", "hybrid"):
                rankings.append(self._keyword(connection, query, lang, source))
            if mode in ("vector", "hybrid"):
                rankings.append(self._vector(connection, vectors, query, lang, source))
            return self._collect(connection, fuse(rankings), k, lang or detect_language(query))

    def _keyword(self, connection: sqlite3.Connection, query: str, lang: str | None, source: str | None) -> list[int]:
        expression = fts_query(query)
        if not expression:
            return []
        rows = connection.execute(
            """SELECT f.rowid AS id FROM chunks_fts f
            JOIN chunks c ON c.id = f.rowid JOIN documents d ON d.id = c.document_id
            WHERE chunks_fts MATCH :expression AND (:lang IS NULL OR d.lang = :lang)
              AND (:source IS NULL OR d.source = :source)
            ORDER BY bm25(chunks_fts, 2.0, 1.0, 3.0) LIMIT :pool""",
            {"expression": expression, "lang": lang, "source": source, "pool": POOL},
        )
        return [row["id"] for row in rows]

    def _vector(
        self, connection: sqlite3.Connection, vectors: Vectors, query: str, lang: str | None, source: str | None
    ) -> list[int]:
        scores = vectors.matrix @ vectors.embedder.query(query)
        if lang or source:
            allowed = connection.execute(
                """SELECT c.id FROM chunks c JOIN documents d ON d.id = c.document_id
                WHERE (:lang IS NULL OR d.lang = :lang) AND (:source IS NULL OR d.source = :source)""",
                {"lang": lang, "source": source},
            )
            scores = np.where(np.isin(vectors.ids, [row["id"] for row in allowed]), scores, -np.inf)
        best = np.argsort(-scores)[:POOL]
        return [int(vectors.ids[index]) for index in best if np.isfinite(scores[index])]

    def _collect(self, connection: sqlite3.Connection, scores: dict[int, float], k: int, preferred: str) -> list[Hit]:
        groups: dict[tuple, list[Hit]] = {}
        for chunk_id in sorted(scores, key=scores.get, reverse=True):
            row = connection.execute(
                """SELECT d.id, d.title, c.heading, c.text, d.url, d.path, d.trust, d.source, d.lang, d.kind
                FROM chunks c JOIN documents d ON d.id = c.document_id WHERE c.id = ?""",
                (chunk_id,),
            ).fetchone()
            minute = TIMESTAMP_LINK.search(row["text"]) if row["kind"] == "transcript" else None
            hit = Hit(
                document_id=row["id"],
                title=row["title"],
                heading=row["heading"],
                text=row["text"],
                url=minute[1] if minute else row["url"],
                path=row["path"],
                trust=row["trust"],
                source=row["source"],
                lang=row["lang"],
                score=round(scores[chunk_id], 5),
            )
            key = (row["id"], row["heading"]) if row["kind"] in LONG_KINDS else (family(row["id"]),)
            groups.setdefault(key, []).append(hit)
        return [next((h for h in hits if h.lang == preferred), hits[0]) for hits in list(groups.values())[:k]]
