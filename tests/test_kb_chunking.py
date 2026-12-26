from kb.chunking import MAX_CHARS, chunk_document, split_text
from kb.language import detect_language, fts_query, search_prefixes
from kb.models import Document, Section


def test_short_paragraphs_share_a_chunk_and_long_text_is_split():
    assert split_text("one\n\ntwo") == ["one\n\ntwo"]
    parts = split_text(" ".join(f"Sentence number {n}." for n in range(300)))
    assert len(parts) > 1
    assert max(map(len, parts)) <= MAX_CHARS
    assert " ".join(parts).count("Sentence") == 300


def test_long_code_stays_fenced():
    code = "```\n" + "\n".join(f"line_{n} = {n}" for n in range(300)) + "\n```"
    parts = split_text(code)
    assert len(parts) > 1
    assert all(part.startswith("```\n") and part.endswith("\n```") and len(part) <= MAX_CHARS for part in parts)


def test_unbroken_text_is_split():
    assert max(map(len, split_text("x" * 5000))) <= MAX_CHARS


def test_chunks_keep_heading_and_order():
    sections = (Section("First", "a"), Section("Second", "b"))
    chunks = chunk_document(Document("d", "s", "k", "t", "en", "verified", sections))
    assert [(chunk.position, chunk.heading, chunk.text) for chunk in chunks] == [(0, "First", "a"), (1, "Second", "b")]


def test_language_detection():
    assert detect_language("Как ускорить MERGE?") == "ru"
    assert detect_language("Wie ziehe ich eine Tabelle um?") == "de"
    assert detect_language("How do I speed up MERGE?") == "en"


def test_query_uses_stems_without_stopwords_or_fts_syntax():
    assert "таблиц" in search_prefixes("как вернуть таблицу")
    assert "how" not in search_prefixes("how to partition")
    assert fts_query('AND "quoted" (x) -') == '"quot"*'
    assert fts_query("???") == ""
