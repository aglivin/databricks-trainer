import json
import re
import shutil

import pytest

from kb.config import ROOT
from kb.loaders.files import load_cards, load_progress, load_transcript, markdown_sections
from kb.sources import MY_STORIES, checked, load_all, load_spec, prepared

needs_node = pytest.mark.skipif(not shutil.which("node"), reason="node is not installed")


def spec(**extra) -> dict:
    return {"name": "notes", "trust": "personal", "paths": ["*.md"], **extra}


@pytest.fixture(scope="module")
def committed():
    return load_all(committed_only=True)


@needs_node
def test_committed_content_is_complete(committed):
    documents = {document.id: document for document in committed.documents}
    lessons = [document for document in documents.values() if document.source == "lesson"]
    interview = [question for question in committed.questions if question.source == "interview"]
    assert len(documents) == len(committed.documents)
    assert len(lessons) >= 69 * 3
    assert len(interview) >= 82 * 3
    assert committed.warnings == []
    assert {document.trust for document in documents.values()} == {"verified", "unverified", "third_party"}


@needs_node
def test_trust_of_banks_follows_the_app(committed):
    trust = {q.id.split("/")[1][0]: q.trust for q in committed.questions if q.source == "bank"}
    marked = re.search(r"UNVERIFIED = \[([\d, ]+)\]", (ROOT / "app/js/questions.js").read_text(encoding="utf-8"))
    assert {bank for bank, value in trust.items() if value == "unverified"} == set(marked[1].split(", "))


@needs_node
def test_content_without_a_recorded_check_is_unverified(committed):
    unchecked = [d for d in committed.documents if d.source == "theory" or d.id.startswith("exam/base-")]
    assert len(unchecked) == 59 + 13
    assert {document.trust for document in unchecked} == {"unverified"}


@needs_node
def test_html_is_stripped_and_code_is_kept(committed):
    lesson = next(document for document in committed.documents if document.id == "lesson/acid/en")
    text = "\n".join(section.text for section in lesson.sections)
    assert "<code>" not in text
    assert "<- half of the new rows" in text


@needs_node
def test_eval_expects_only_committed_documents(committed):
    known = {document.id.rpartition("/")[0] for document in committed.documents}
    questions = json.loads((ROOT / "eval" / "questions.json").read_text(encoding="utf-8"))
    assert len(questions) >= 45
    assert {item["lang"] for item in questions} == {"ru", "en", "de"}
    assert {expected for item in questions for expected in item["expected"]} <= known


def test_missing_source_is_a_warning(tmp_path):
    assert load_spec(spec(), tmp_path).warnings == ["notes: nothing found at *.md"]
    assert load_spec(spec(optional=True), tmp_path).warnings == []


def test_paths_with_brackets_and_excludes(tmp_path):
    (tmp_path / "Sheet [4].md").write_text("# Title\ntext")
    (tmp_path / "README.md").write_text("skip me")
    loaded = load_spec(spec(paths=["Sheet [4].md", "*.md"], exclude=["README.md"]), tmp_path)
    assert len(loaded.documents) == 2
    assert len(prepared(loaded).documents) == 1


def test_bad_spec_is_an_error():
    with pytest.raises(ValueError, match="trust"):
        checked(spec(trust="sure"))
    with pytest.raises(ValueError, match="missing paths"):
        checked({"name": "x", "trust": "personal"})


def test_markdown_ignores_headings_inside_code():
    sections = markdown_sections("intro\n# One\n```\n# comment\n```\n## Two\nbody", "Title")
    assert [section.heading for section in sections] == ["Title", "One", "Two"]


def test_transcript_groups_by_chapter_and_keeps_links(tmp_path):
    link = "https://youtu.be/abc"
    path = tmp_path / "transcript.md"
    path.write_text(
        f"# Talk\n\nme · 1:10 · {link}\n\n- [00:00]({link}?t=0) Intro\n- [01:00]({link}?t=60) Delta\n\n"
        f"## Transcript\n\n[00:05]({link}?t=5) hello\nthere\n\n[01:02]({link}?t=62) log\n"
    )
    document = load_transcript(path, spec(name="transcript", lang="en")).documents[0]
    assert (document.id, document.url) == ("transcript/abc/en", link)
    assert [(section.heading, section.text) for section in document.sections] == [
        ("Intro", f"[00:05]({link}?t=5) hello there"),
        ("Delta", f"[01:02]({link}?t=62) log"),
    ]


def test_progress_export_becomes_answers(tmp_path):
    path = tmp_path / "export.json"
    ratings = {"skew": {"r": "u", "ts": 1767225600000, "n": 1}, "joins": {"n": 0}}
    path.write_text(json.dumps({"data": {"dbxiv": json.dumps(ratings)}}))
    (answer,) = load_progress(path, spec(lang="ru")).answers
    assert (answer.question_id, answer.rating) == ("interview/skew/ru", "unsure")
    assert answer.answered_at == "2026-01-01T00:00:00+00:00"


def test_cards_become_practice_questions(tmp_path):
    path = tmp_path / "cards.json"
    options = [{"text": "Yes", "correct": True, "why": "log"}, {"text": "No", "correct": False}]
    card = {"id": "acid", "topic": "Delta", "question": "Is it ACID?", "answer": "Yes", "options": options}
    path.write_text(json.dumps([card]))
    loaded = load_cards(path, spec(name="cards", lang="en"))
    assert [document.id for document in loaded.documents] == ["cards/acid/en"]
    assert "- [x] Yes\n  log" in loaded.documents[0].sections[1].text
    assert (loaded.questions[0].id, loaded.questions[0].block, loaded.questions[0].level) == (
        "cards/acid/en",
        "Delta",
        2,
    )


@needs_node
def test_titles_are_never_code_fences(committed):
    assert [document.id for document in committed.documents if document.title.startswith("```")] == []


def test_unclosed_fence_keeps_the_rest_of_the_file():
    sections = markdown_sections("# One\nintro\n```\ncode\n# comment\nlast line", "Title")
    assert [section.heading for section in sections] == ["One"]
    assert sections[0].text.endswith("# comment\nlast line")


def test_inline_fence_does_not_hide_headings():
    sections = markdown_sections("```x```\n# One\nbody", "Title")
    assert [section.heading for section in sections] == ["Title", "One"]


def test_cyrillic_and_equal_names_get_different_ids(tmp_path):
    for name in ("Заметки.md", "Вопросы.md", "a/Notes.md", "b/Notes.md"):
        (tmp_path / name).parent.mkdir(exist_ok=True)
        (tmp_path / name).write_text(f"# {name}\ntext")
    loaded = prepared(load_spec(spec(paths=["*.md", "*/*.md"]), tmp_path))
    assert sorted(document.id for document in loaded.documents) == [
        "notes/notes-2/ru",
        "notes/notes/ru",
        "notes/вопросы/ru",
        "notes/заметки/ru",
    ]


def test_equal_card_ids_keep_document_and_question_together(tmp_path):
    for name in ("a", "b"):
        card = {"id": "acid", "topic": "Delta", "question": f"Question {name}?", "answer": name}
        (tmp_path / f"{name}.json").write_text(json.dumps([card]))
    (tmp_path / "c.json").write_text((tmp_path / "a.json").read_text())
    loaded = prepared(load_spec(spec(loader="cards", paths=["*.json"]), tmp_path))
    titles = {document.id: document.title for document in loaded.documents}
    assert titles == {"notes/acid/ru": "Question a?", "notes/acid-2/ru": "Question b?"}
    assert {question.id: question.question for question in loaded.questions} == titles


def test_language_of_stories_is_detected(tmp_path):
    (tmp_path / "my").mkdir()
    texts = {
        "en": "I moved the tables and the team was happy with it.",
        "de": "Ich habe die Tabellen mit dem Team umgezogen.",
        "ru": "Я перенёс таблицы вместе с командой.",
    }
    for lang, text in texts.items():
        (tmp_path / "my" / f"story-{lang}.md").write_text(text)
    found = {document.title: document.lang for document in load_spec(MY_STORIES, tmp_path).documents}
    assert found == {f"story-{lang}": lang for lang in texts}


def test_language_detection_is_only_for_markdown():
    with pytest.raises(ValueError, match="lang"):
        checked(spec(loader="pdf", lang="auto"))
