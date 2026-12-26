import pytest

from kb.practice import NotFound, check_answer, get_document, get_question, list_topics, log_answer, progress
from kb.store import connect


@pytest.fixture
def connection(database):
    with connect(database) as opened:
        yield opened


def test_question_never_contains_the_answer(connection):
    asked = get_question(connection, block="delta", lang="en")
    assert sorted(asked["options"]) == ["Right", "Wrong"]
    assert "Answer" not in str(asked)
    assert check_answer(connection, asked["question_id"])["reference_answer"] == "Answer interview/vacuum/en"


def test_new_questions_come_before_answered_ones(connection):
    log_answer(connection, "interview/skew/en", "know")
    assert get_question(connection, lang="en")["question_id"] == "interview/vacuum/en"


def test_weak_first_uses_ratings_across_languages(connection):
    log_answer(connection, "interview/skew/ru", "dont_know")
    asked = get_question(connection, lang="en", weak_first=True)
    assert (asked["question_id"], asked["last_rating"]) == ("interview/skew/en", "dont_know")


def test_progress_uses_the_latest_rating(connection):
    log_answer(connection, "interview/skew/en", "dont_know")
    log_answer(connection, "interview/skew/ru", "know")
    log_answer(connection, "interview/vacuum/en", "unsure", "retention")
    summary = progress(connection)
    assert (summary["answered"], summary["attempts"]) == (2, 3)
    assert [(item["question_id"], item["note"]) for item in summary["weak"]] == [("interview/vacuum/en", "retention")]


def test_unknown_values_are_rejected(connection):
    with pytest.raises(NotFound):
        log_answer(connection, "nope", "know")
    with pytest.raises(ValueError, match="rating"):
        log_answer(connection, "interview/skew/en", "great")
    with pytest.raises(NotFound):
        get_question(connection, block="absent")
    with pytest.raises(NotFound):
        get_document(connection, "absent")


def test_topics_and_document(connection):
    assert {row["block"] for row in list_topics(connection, "en")["question_blocks"]} == {"spark", "delta"}
    assert get_document(connection, "interview/vacuum/en")["links"] == ["https://docs.example"]


def test_weak_question_is_shown_in_the_language_of_the_answer(connection):
    log_answer(connection, "interview/skew/ru", "unsure")
    assert progress(connection)["weak"][0]["question"] == "Question interview/skew/ru?"
    log_answer(connection, "interview/skew/en", "unsure")
    assert progress(connection)["weak"][0]["question"] == "Question interview/skew/en?"


def test_weak_question_without_its_translation_falls_back_to_another(connection):
    connection.execute(
        "INSERT INTO answers (question_id, answered_at, rating) VALUES ('interview/vacuum/de', '2026-01-01', 'unsure')"
    )
    assert progress(connection)["weak"][0]["question"] == "Question interview/vacuum/en?"
