import pytest

from kb.build import build
from kb.evaluate import first_hit, score
from kb.practice import log_answer
from kb.search import MODES, Index
from kb.store import DatabaseMissing, connect


@pytest.mark.parametrize("mode", MODES)
def test_each_mode_finds_the_document(index, mode):
    assert index.search("vacuum old files", mode=mode)[0].document_id == "interview/vacuum/en"


def test_translations_collapse_to_the_language_of_the_question(index):
    found = [hit.document_id for hit in index.search("join данных медленная задача")]
    assert found[0] == "interview/skew/ru"
    assert "interview/skew/en" not in found


def test_filters_limit_language_and_source(index):
    assert {hit.lang for hit in index.search("join", lang="ru")} == {"ru"}
    assert {hit.source for hit in index.search("join vacuum photon", source="transcript")} == {"transcript"}
    assert index.search("join", source="absent") == []


def test_transcript_hit_links_to_the_minute(index):
    hit = index.search("photon vectorized engine")[0]
    assert (hit.url, hit.trust) == ("https://youtu.be/abc?t=65", "third_party")


def test_answers_survive_rebuild_and_embeddings_are_reused(database, content, embedder):
    with connect(database) as connection:
        log_answer(connection, "interview/skew/en", "unsure", "missed salting")
    embedder.embedded.clear()
    build(database, content, embedder, lambda line: None)
    with connect(database) as connection:
        rows = connection.execute("SELECT question_id, rating, note FROM answers").fetchall()
    assert [tuple(row) for row in rows] == [("interview/skew/en", "unsure", "missed salting")]
    assert embedder.embedded == []


def test_failed_rebuild_keeps_the_old_database(database, content, embedder, index):
    content.questions.append(content.questions[0])
    with pytest.raises(Exception, match="UNIQUE"):
        build(database, content, embedder, lambda line: None)
    assert index.search("vacuum")


def test_open_index_sees_a_rebuild(database, content, embedder, index):
    assert index.search("vacuum", mode="vector")
    content.documents = content.documents[:1]
    content.questions = content.questions[:1]
    build(database, content, embedder, lambda line: None)
    assert {hit.document_id for hit in index.search("vacuum", mode="vector")} == {"interview/skew/en"}


def test_missing_database_names_the_command(tmp_path):
    with pytest.raises(DatabaseMissing, match="kb build"):
        Index(tmp_path / "none.db").search("x")


def test_eval_scoring():
    assert first_hit(["a/b/en", "c/d/ru"], ["c/d"]) == 2
    assert score([1, 2, None, 10]) == {"hit@1": 0.25, "hit@5": 0.5, "mrr": 0.4}
