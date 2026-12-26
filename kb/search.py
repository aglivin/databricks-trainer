import re
import sqlite3
import threading
from dataclasses import asdict, dataclass
from pathlib import Path

import numpy as np

from kb.config import LANGS
from kb.embedding import Embedder
from kb.language import detect_language, fts_query
from kb.store import connect, load_matrix, read_meta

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
        self._built_at = None

    def _refresh(self, connection: sqlite3.Connection) -> None:
        meta = read_meta(connection)
        with self._lock:
            if self._built_at == meta["built_at"]:
                return
            self._ids, self._matrix = load_matrix(connection)
            if self.embedder is None or self.embedder.model_name != meta["model"]:
                self.embedder = Embedder(meta["model"])
            self._built_at = meta["built_at"]

    def search(
        self, query: str, k: int = 8, lang: str | None = None, source: str | None = None, mode: str = DEFAULT_MODE
    ) -> list[Hit]:
        with connect(self.path) as connection:
            self._refresh(connection)
            rankings = []
            if mode in ("keyword", "hybrid"):
                rankings.append(self._keyword(connection, query, lang, source))
            if mode in ("vector", "hybrid"):
                rankings.append(self._vector(connection, query, lang, source))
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

    def _vector(self, connection: sqlite3.Connection, query: str, lang: str | None, source: str | None) -> list[int]:
        scores = self._matrix @ self.embedder.query(query)
        if lang or source:
            allowed = connection.execute(
                """SELECT c.id FROM chunks c JOIN documents d ON d.id = c.document_id
                WHERE (:lang IS NULL OR d.lang = :lang) AND (:source IS NULL OR d.source = :source)""",
                {"lang": lang, "source": source},
            )
            scores = np.where(np.isin(self._ids, [row["id"] for row in allowed]), scores, -np.inf)
        best = np.argsort(-scores)[:POOL]
        return [int(self._ids[index]) for index in best if np.isfinite(scores[index])]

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
