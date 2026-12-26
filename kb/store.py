import json
import sqlite3
from collections.abc import Iterator
from contextlib import contextmanager
from pathlib import Path

import numpy as np

from kb.models import Chunk, Content, ImportedAnswer

DERIVED_TABLES = ("chunks_fts", "chunks", "questions", "documents", "meta")
DERIVED_SCHEMA = (
    """CREATE TABLE documents (
        id TEXT PRIMARY KEY, source TEXT NOT NULL, kind TEXT NOT NULL, title TEXT NOT NULL, lang TEXT NOT NULL,
        topic TEXT, url TEXT, path TEXT, links_json TEXT NOT NULL,
        trust TEXT NOT NULL CHECK (trust IN ('verified', 'unverified', 'third_party', 'personal')))""",
    """CREATE TABLE chunks (
        id INTEGER PRIMARY KEY, document_id TEXT NOT NULL REFERENCES documents(id), position INTEGER NOT NULL,
        heading TEXT NOT NULL, text TEXT NOT NULL, embedding BLOB NOT NULL)""",
    "CREATE INDEX chunks_document ON chunks(document_id, position)",
    """CREATE VIRTUAL TABLE chunks_fts USING fts5(
        heading, text, title, tokenize = 'unicode61 remove_diacritics 2', prefix = '3 4 5')""",
    """CREATE TABLE questions (
        id TEXT PRIMARY KEY, source TEXT NOT NULL, block TEXT NOT NULL, level INTEGER NOT NULL, lang TEXT NOT NULL,
        question TEXT NOT NULL, options_json TEXT NOT NULL, answer TEXT NOT NULL, explanation TEXT NOT NULL,
        trust TEXT NOT NULL)""",
    "CREATE INDEX questions_filter ON questions(source, lang, block, level)",
    "CREATE TABLE meta (key TEXT PRIMARY KEY, value TEXT NOT NULL)",
)
ANSWERS_SCHEMA = """CREATE TABLE IF NOT EXISTS answers (
    id INTEGER PRIMARY KEY, question_id TEXT NOT NULL, answered_at TEXT NOT NULL,
    rating TEXT NOT NULL CHECK (rating IN ('know', 'unsure', 'dont_know')), note TEXT NOT NULL DEFAULT '')"""


class DatabaseMissing(RuntimeError):
    def __init__(self, path: Path):
        super().__init__(f"No knowledge base at {path}. Run: uv run kb build")


def has_content(connection: sqlite3.Connection) -> bool:
    return connection.execute("SELECT 1 FROM sqlite_master WHERE name = 'meta'").fetchone() is not None


@contextmanager
def connect(path: Path, create: bool = False) -> Iterator[sqlite3.Connection]:
    if create:
        path.parent.mkdir(parents=True, exist_ok=True)
    elif not path.exists():
        raise DatabaseMissing(path)
    connection = sqlite3.connect(path, timeout=30, isolation_level=None)
    connection.row_factory = sqlite3.Row
    try:
        if not create and not has_content(connection):
            raise DatabaseMissing(path)
        yield connection
    finally:
        connection.close()


@contextmanager
def snapshot(path: Path) -> Iterator[sqlite3.Connection]:
    with connect(path) as connection:
        connection.execute("BEGIN")
        yield connection


@contextmanager
def removed_on_failure(path: Path) -> Iterator[None]:
    existed = path.exists()
    try:
        yield
    except BaseException:
        if not existed:
            for suffix in ("", "-wal", "-shm"):
                path.with_name(path.name + suffix).unlink(missing_ok=True)
        raise


def embedding_input(title: str, heading: str, text: str) -> str:
    return "\n".join(dict.fromkeys(part for part in (title, heading, text) if part))


def read_meta(connection: sqlite3.Connection) -> dict[str, str]:
    return {row["key"]: row["value"] for row in connection.execute("SELECT key, value FROM meta")}


def known_embeddings(path: Path, model: str) -> dict[str, bytes]:
    if not path.exists():
        return {}
    with connect(path, create=True) as connection:
        if not has_content(connection) or read_meta(connection).get("model") != model:
            return {}
        rows = connection.execute(
            "SELECT d.title, c.heading, c.text, c.embedding FROM chunks c JOIN documents d ON d.id = c.document_id"
        )
        return {embedding_input(row["title"], row["heading"], row["text"]): row["embedding"] for row in rows}


def insert_answers(connection: sqlite3.Connection, answers: list[ImportedAnswer]) -> None:
    connection.executemany(
        """INSERT INTO answers (question_id, answered_at, rating, note)
        SELECT :question_id, :answered_at, :rating, :note
        WHERE NOT EXISTS (SELECT 1 FROM answers WHERE question_id = :question_id AND answered_at = :answered_at)""",
        [vars(answer) for answer in answers],
    )


def replace_content(
    path: Path, content: Content, chunks: list[Chunk], embeddings: list[bytes], meta: dict[str, str]
) -> None:
    titles = {document.id: document.title for document in content.documents}
    with removed_on_failure(path), connect(path, create=True) as connection:
        connection.execute("PRAGMA journal_mode = WAL")
        connection.execute("BEGIN IMMEDIATE")
        try:
            for table in DERIVED_TABLES:
                connection.execute(f"DROP TABLE IF EXISTS {table}")
            for statement in (*DERIVED_SCHEMA, ANSWERS_SCHEMA):
                connection.execute(statement)
            connection.executemany(
                "INSERT INTO documents VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                [
                    (d.id, d.source, d.kind, d.title, d.lang, d.topic, d.url, d.path, json.dumps(d.links), d.trust)
                    for d in content.documents
                ],
            )
            connection.executemany(
                "INSERT INTO chunks VALUES (?, ?, ?, ?, ?, ?)",
                [
                    (row, c.document_id, c.position, c.heading, c.text, blob)
                    for row, (c, blob) in enumerate(zip(chunks, embeddings, strict=True), 1)
                ],
            )
            connection.executemany(
                "INSERT INTO chunks_fts (rowid, heading, text, title) VALUES (?, ?, ?, ?)",
                [(row, c.heading, c.text, titles[c.document_id]) for row, c in enumerate(chunks, 1)],
            )
            connection.executemany(
                "INSERT INTO questions VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                [
                    (
                        q.id,
                        q.source,
                        q.block,
                        q.level,
                        q.lang,
                        q.question,
                        json.dumps(q.options, ensure_ascii=False),
                        q.answer,
                        q.explanation,
                        q.trust,
                    )
                    for q in content.questions
                ],
            )
            connection.executemany("INSERT INTO meta VALUES (?, ?)", list(meta.items()))
            insert_answers(connection, content.answers)
            connection.execute("COMMIT")
        except BaseException:
            connection.execute("ROLLBACK")
            raise
        connection.execute("VACUUM")
        connection.execute("PRAGMA wal_checkpoint(TRUNCATE)")


def load_matrix(connection: sqlite3.Connection) -> tuple[np.ndarray, np.ndarray]:
    rows = connection.execute("SELECT id, embedding FROM chunks ORDER BY id").fetchall()
    ids = np.array([row["id"] for row in rows], dtype=np.int64)
    matrix = np.frombuffer(b"".join(row["embedding"] for row in rows), dtype=np.float32).reshape(len(rows), -1)
    return ids, matrix
