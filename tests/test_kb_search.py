from pathlib import Path

import pytest
from conftest import FakeEmbedder

from kb.build import build
from kb.config import ROOT, db_path
from kb.evaluate import first_hit, score
from kb.models import Content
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


def test_failed_first_build_leaves_no_database(tmp_path, content, embedder):
    path = tmp_path / "new.db"
    content.questions.append(content.questions[0])
    with pytest.raises(Exception, match="UNIQUE"):
        build(path, content, embedder, lambda line: None)
    assert list(tmp_path.iterdir()) == []


def test_database_without_content_names_the_command(tmp_path, content, embedder):
    path = tmp_path / "empty.db"
    path.touch()
    with pytest.raises(DatabaseMissing, match="kb build"):
        Index(path, embedder).search("x")
    build(path, content, embedder, lambda line: None)
    assert Index(path, embedder).search("vacuum")


def test_search_during_a_rebuild_sees_one_version(database, content, embedder):
    class RebuildingEmbedder(FakeEmbedder):
        def query(self, text):
            smaller = Content(documents=content.documents[:1], questions=content.questions[:1])
            build(database, smaller, embedder, lambda line: None)
            return super().query(text)

    hits = Index(database, RebuildingEmbedder()).search("vacuum old files", mode="hybrid")
    assert hits[0].document_id == "interview/vacuum/en"
    assert len(Index(database, embedder).search("vacuum old files")) == 1


def test_database_path_expands_the_home_folder(monkeypatch):
    monkeypatch.setenv("KB_DB", "~/kb/interview.db")
    assert db_path() == Path.home() / "kb" / "interview.db"
    monkeypatch.setenv("KB_DB", "")
    assert db_path() == ROOT / "data" / "interview.db"
