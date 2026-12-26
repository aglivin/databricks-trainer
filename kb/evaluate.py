import json
from collections import defaultdict
from pathlib import Path

from kb.config import ROOT
from kb.search import MODES, Index, family

QUESTIONS = ROOT / "eval" / "questions.json"
DEPTH = 10


def first_hit(found: list[str], expected: list[str]) -> int | None:
    return next((rank for rank, item in enumerate(found, 1) if item in expected or family(item) in expected), None)


def score(ranks: list[int | None]) -> dict[str, float]:
    total = len(ranks)
    return {
        "hit@1": sum(rank == 1 for rank in ranks) / total,
        "hit@5": sum(rank is not None and rank <= 5 for rank in ranks) / total,
        "mrr": sum(1 / rank for rank in ranks if rank) / total,
    }


def evaluate(index: Index, path: Path = QUESTIONS) -> dict[str, dict]:
    questions = json.loads(path.read_text(encoding="utf-8"))
    results = {}
    for mode in MODES:
        ranks, missed = defaultdict(list), []
        for item in questions:
            found = [hit.document_id for hit in index.search(item["question"], k=DEPTH, mode=mode)]
            rank = first_hit(found, item["expected"])
            ranks["all"].append(rank)
            ranks[item["lang"]].append(rank)
            if rank is None or rank > 5:
                missed.append({"question": item["question"], "found": found[:5]})
        results[mode] = {"scores": {name: score(values) for name, values in ranks.items()}, "missed": missed}
    return results
