import json
import random
import sqlite3
from collections import Counter, defaultdict
from datetime import UTC, datetime

from kb.config import RATINGS
from kb.search import family

WEAKNESS = {"dont_know": 0, "unsure": 1, None: 2, "know": 3}
DEFAULT_SOURCE = "interview"


class NotFound(LookupError):
    pass


def latest_answers(connection: sqlite3.Connection) -> dict[str, sqlite3.Row]:
    rows = connection.execute("SELECT question_id, rating, answered_at, note FROM answers ORDER BY answered_at, id")
    return {family(row["question_id"]): row for row in rows}


def get_question(
    connection: sqlite3.Connection,
    block: str | None = None,
    level: int | None = None,
    lang: str = "ru",
    weak_first: bool = False,
    source: str = DEFAULT_SOURCE,
) -> dict:
    rows = connection.execute(
        """SELECT id, source, block, level, lang, question, options_json, trust FROM questions
        WHERE source = :source AND lang = :lang AND (:block IS NULL OR block = :block)
          AND (:level IS NULL OR level = :level)""",
        {"source": source, "lang": lang, "block": block, "level": level},
    ).fetchall()
    if not rows:
        raise NotFound(f"No {source} question for block={block}, level={level}, lang={lang}. Use list_topics.")
    answered = latest_answers(connection)

    def priority(row: sqlite3.Row) -> tuple:
        last = answered.get(family(row["id"]))
        weakness = WEAKNESS[last["rating"] if last else None] if weak_first else last is not None
        return weakness, last["answered_at"] if last else "", random.random()

    row = min(rows, key=priority)
    last = answered.get(family(row["id"]))
    options = [option["text"] for option in json.loads(row["options_json"])]
    if row["source"] != "bank":
        random.shuffle(options)
    return {
        "question_id": row["id"],
        "source": row["source"],
        "block": row["block"],
        "level": row["level"],
        "lang": row["lang"],
        "question": row["question"],
        "options": options,
        "trust": row["trust"],
        "last_rating": last["rating"] if last else None,
    }


def check_answer(connection: sqlite3.Connection, question_id: str) -> dict:
    row = connection.execute(
        """SELECT q.*, d.title, d.url, d.path, d.links_json FROM questions q JOIN documents d ON d.id = q.id
        WHERE q.id = ?""",
        (question_id,),
    ).fetchone()
    if not row:
        raise NotFound(f"Unknown question_id: {question_id}")
    return {
        "question_id": row["id"],
        "title": row["title"],
        "question": row["question"],
        "options": json.loads(row["options_json"]),
        "reference_answer": row["answer"],
        "explanation": row["explanation"],
        "trust": row["trust"],
        "url": row["url"],
        "path": row["path"],
        "sources": json.loads(row["links_json"]),
    }


def log_answer(connection: sqlite3.Connection, question_id: str, rating: str, note: str = "") -> dict:
    if rating not in RATINGS:
        raise ValueError(f"rating must be one of {', '.join(RATINGS)}")
    if not connection.execute("SELECT 1 FROM questions WHERE id = ?", (question_id,)).fetchone():
        raise NotFound(f"Unknown question_id: {question_id}")
    answered_at = datetime.now(UTC).isoformat(timespec="microseconds")
    connection.execute(
        "INSERT INTO answers (question_id, answered_at, rating, note) VALUES (?, ?, ?, ?)",
        (question_id, answered_at, rating, note),
    )
    return {"question_id": question_id, "rating": rating, "answered_at": answered_at}


def progress(connection: sqlite3.Connection) -> dict:
    rows = connection.execute("SELECT id, source, block, question FROM questions ORDER BY lang DESC, id").fetchall()
    questions = {family(row["id"]): row for row in rows}
    texts = {row["id"]: row["question"] for row in rows}
    answered = {key: row for key, row in latest_answers(connection).items() if key in questions}
    totals = Counter((row["source"], row["block"]) for row in questions.values())
    ratings: dict[tuple, Counter] = defaultdict(Counter)
    for key, row in answered.items():
        ratings[questions[key]["source"], questions[key]["block"]][row["rating"]] += 1
    weak = sorted(
        (key for key, row in answered.items() if row["rating"] != "know"),
        key=lambda key: (WEAKNESS[answered[key]["rating"]], answered[key]["answered_at"]),
    )
    return {
        "answered": len(answered),
        "attempts": connection.execute("SELECT count(*) FROM answers").fetchone()[0],
        "ratings": dict(Counter(row["rating"] for row in answered.values())),
        "blocks": [
            {"source": source, "block": block, "questions": totals[source, block], **counts}
            for (source, block), counts in sorted(ratings.items())
        ],
        "weak": [
            {
                "question_id": answered[key]["question_id"],
                "question": texts.get(answered[key]["question_id"], questions[key]["question"]),
                "rating": answered[key]["rating"],
                "note": answered[key]["note"],
            }
            for key in weak[:20]
        ],
    }


def list_topics(connection: sqlite3.Connection, lang: str = "ru") -> dict:
    documents = connection.execute(
        "SELECT source, trust, lang, count(*) AS documents FROM documents GROUP BY source, trust, lang ORDER BY source"
    )
    blocks = connection.execute(
        """SELECT source, lang, block, count(*) AS questions FROM questions
        WHERE lang = :lang OR source NOT IN (SELECT source FROM questions WHERE lang = :lang)
        GROUP BY source, lang, block ORDER BY source, block""",
        {"lang": lang},
    )
    return {"documents": [dict(row) for row in documents], "question_blocks": [dict(row) for row in blocks]}


def get_document(connection: sqlite3.Connection, document_id: str) -> dict:
    row = connection.execute(
        "SELECT id AS document_id, source, kind, title, lang, topic, url, path, trust, links_json AS links "
        "FROM documents WHERE id = ?",
        (document_id,),
    ).fetchone()
    if not row:
        raise NotFound(f"Unknown document id: {document_id}")
    chunks = connection.execute(
        "SELECT heading, text FROM chunks WHERE document_id = ? ORDER BY position", (document_id,)
    ).fetchall()
    return {**dict(row), "links": json.loads(row["links"]), "sections": [dict(chunk) for chunk in chunks]}
