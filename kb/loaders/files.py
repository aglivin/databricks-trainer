import json
import re
import unicodedata
from bisect import bisect_right
from datetime import UTC, datetime
from pathlib import Path

from pypdf import PdfReader

from kb.config import AUTO_LANG
from kb.language import detect_language
from kb.models import Content, Document, ImportedAnswer, Question, Section

TIMESTAMP = re.compile(r"^\[((?:\d+:)?\d+:\d\d)\]\((https?://\S+?)\)\s*(.*)", re.DOTALL)
FENCE = re.compile(r"\s*```[^`]*$")
APP_RATINGS = {"k": "know", "u": "unsure", "d": "dont_know"}
SPARSE_PAGE_CHARS = 200


def slug(text: str) -> str:
    return re.sub(r"[\W_]+", "-", unicodedata.normalize("NFC", text).lower()).strip("-")[:80]


def drop_frontmatter(text: str) -> str:
    return re.sub(r"\A---\n.*?\n---\n", "", text, count=1, flags=re.DOTALL)


def markdown_sections(text: str, title: str) -> list[Section]:
    sections, heading, lines, fenced = [], title, [], False
    for line in text.splitlines():
        fenced ^= bool(FENCE.match(line))
        match = re.match(r"#{1,6} (.*)", line)
        if match and not fenced:
            sections.append(Section(heading, "\n".join(lines).strip()))
            heading, lines = match[1].strip(), []
        else:
            lines.append(line)
    sections.append(Section(heading, "\n".join(lines).strip()))
    return [section for section in sections if section.text]


def markdown_title(text: str, fallback: str) -> str:
    match = re.search(r"^# (.+)$", text, re.MULTILINE)
    return match[1].strip() if match else fallback


def load_markdown(path: Path, spec: dict) -> Content:
    text = drop_frontmatter(path.read_text(encoding="utf-8"))
    title = markdown_title(text, path.stem)
    lang = detect_language(text) if spec["lang"] == AUTO_LANG else spec["lang"]
    document = Document(
        id=f"{spec['name']}/{slug(path.stem)}/{lang}",
        source=spec["name"],
        kind=spec.get("kind", "note"),
        title=title,
        lang=lang,
        trust=spec["trust"],
        path=str(path),
        sections=tuple(markdown_sections(text, title)),
    )
    return Content(documents=[document] if document.sections else [])


def seconds(clock: str) -> int:
    total = 0
    for part in clock.split(":"):
        total = total * 60 + int(part)
    return total


def load_transcript(path: Path, spec: dict) -> Content:
    head, _, body = path.read_text(encoding="utf-8").partition("## Transcript")
    title = markdown_title(head, path.parent.name)
    marks = [TIMESTAMP.match(line.removeprefix("- ")) for line in head.splitlines() if line.startswith("- [")]
    chapters = [(seconds(mark[1]), mark[3].strip()) for mark in marks if mark]
    starts = [start for start, _ in chapters]
    paragraphs: dict[str, list[str]] = {}
    for block in re.split(r"\n\s*\n", body):
        mark = TIMESTAMP.match(block.strip())
        if not mark:
            continue
        chapter = bisect_right(starts, seconds(mark[1])) - 1
        heading = chapters[chapter][1] if chapter >= 0 else title
        paragraphs.setdefault(heading, []).append(block.strip().replace("\n", " "))
    video = re.search(r"https://youtu\.be/[\w-]+", head)
    document = Document(
        id=f"{spec['name']}/{video[0].rsplit('/', 1)[1] if video else slug(path.parent.name)}/{spec['lang']}",
        source=spec["name"],
        kind="transcript",
        title=title,
        lang=spec["lang"],
        trust=spec["trust"],
        url=video[0] if video else None,
        path=str(path),
        sections=tuple(Section(heading, "\n\n".join(texts)) for heading, texts in paragraphs.items()),
    )
    warnings = [] if paragraphs else [f"{path}: no timestamped paragraphs found"]
    return Content(documents=[document] if paragraphs else [], warnings=warnings)


def load_pdf(path: Path, spec: dict) -> Content:
    pages = [(page.extract_text() or "").strip() for page in PdfReader(path).pages]
    sections = tuple(Section(f"Page {number}", text) for number, text in enumerate(pages, 1) if text)
    warnings = []
    total = sum(map(len, pages))
    if total < SPARSE_PAGE_CHARS * len(pages):
        warnings.append(f"{path}: little text, {total} characters on {len(pages)} pages")
    document = Document(
        id=f"{spec['name']}/{slug(path.stem)}/{spec['lang']}",
        source=spec["name"],
        kind="pdf",
        title=path.stem,
        lang=spec["lang"],
        trust=spec["trust"],
        path=str(path),
        sections=sections,
    )
    return Content(documents=[document] if sections else [], warnings=warnings)


def load_cards(path: Path, spec: dict) -> Content:
    content = Content()
    common = {"source": spec["name"], "lang": spec["lang"], "trust": spec["trust"]}
    for card in json.loads(path.read_text(encoding="utf-8")):
        identifier = f"{spec['name']}/{card['id']}/{spec['lang']}"
        options = tuple(card.get("options", ()))
        listed = "\n".join(f"- [{'x' if o['correct'] else ' '}] {o['text']}\n  {o.get('why', '')}" for o in options)
        texts = (("Answer", card["answer"]), ("Options", listed), ("Explanation", card.get("explanation", "")))
        content.documents.append(
            Document(
                id=identifier,
                kind="question",
                title=card["question"],
                topic=card["topic"],
                url=card.get("url"),
                path=str(path),
                sections=tuple(Section(heading, text) for heading, text in texts if text),
                **common,
            )
        )
        content.questions.append(
            Question(
                id=identifier,
                block=card["topic"],
                level=card.get("level", 2),
                question=card["question"],
                options=options,
                answer=card["answer"],
                explanation=card.get("explanation", ""),
                **common,
            )
        )
    return content


def load_progress(path: Path, spec: dict) -> Content:
    exported = json.loads(path.read_text(encoding="utf-8"))
    ratings = json.loads(exported.get("data", {}).get("dbxiv", "{}"))
    answers = [
        ImportedAnswer(
            question_id=f"interview/{question}/{spec['lang']}",
            answered_at=datetime.fromtimestamp(rating["ts"] / 1000, UTC).isoformat(timespec="seconds"),
            rating=APP_RATINGS[rating["r"]],
            note="app export",
        )
        for question, rating in ratings.items()
        if rating.get("r") in APP_RATINGS and rating.get("ts")
    ]
    return Content(answers=answers)
