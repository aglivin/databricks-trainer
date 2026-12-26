import argparse
import json
import shutil
import sys

from kb.config import LANGS, build_model, db_path


def command_build(args: argparse.Namespace) -> int:
    from kb.build import build
    from kb.embedding import Embedder
    from kb.sources import load_all

    build(db_path(), load_all(committed_only=args.committed_only), Embedder(build_model()))
    return 0


def command_search(args: argparse.Namespace) -> int:
    from kb.search import Index

    hits = Index(db_path()).search(args.text, k=args.k, lang=args.lang, source=args.source, mode=args.mode)
    for number, hit in enumerate(hits, 1):
        print(f"{number}. {hit.title} [{hit.trust}, {hit.lang}]\n   {hit.document_id} · {hit.heading}")
        print(f"   {hit.url or hit.path or ''}\n   {' '.join(hit.text.split())[:240]}\n")
    if not hits:
        print("Nothing found")
    return 0


def command_stats(_: argparse.Namespace) -> int:
    from kb.store import connect, read_meta

    with connect(db_path()) as connection:
        rows = connection.execute(
            """SELECT d.source, d.trust, count(DISTINCT d.id) AS documents, count(c.id) AS chunks
            FROM documents d LEFT JOIN chunks c ON c.document_id = d.id GROUP BY 1, 2 ORDER BY 1, 2"""
        ).fetchall()
        print(f"{'source':12} {'trust':12} {'documents':>9} {'chunks':>7}")
        for row in rows:
            print(f"{row['source']:12} {row['trust']:12} {row['documents']:9} {row['chunks']:7}")
        for table in ("documents", "chunks", "questions", "answers"):
            print(f"{table}: {connection.execute(f'SELECT count(*) FROM {table}').fetchone()[0]}")
        for key, value in read_meta(connection).items():
            print(f"{key}: {value}")
    print(f"size: {db_path().stat().st_size / 1e6:.1f} MB")
    return 0


def command_eval(args: argparse.Namespace) -> int:
    from kb.evaluate import evaluate
    from kb.search import Index

    results = evaluate(Index(db_path()))
    print(f"{'mode':8} {'lang':4} {'hit@1':>6} {'hit@5':>6} {'mrr':>6}")
    for mode, result in results.items():
        for lang, scores in result["scores"].items():
            print(f"{mode:8} {lang:4} {scores['hit@1']:6.2f} {scores['hit@5']:6.2f} {scores['mrr']:6.2f}")
    if args.missed:
        print(json.dumps(results["vector"]["missed"], ensure_ascii=False, indent=2))
    return 0


def command_ask(args: argparse.Namespace) -> int:
    from kb.agent import ask

    return ask(args.question, args.lang)


def command_coach(args: argparse.Namespace) -> int:
    from kb.agent import coach

    coach(args.mode)
    return 0


def parser() -> argparse.ArgumentParser:
    root = argparse.ArgumentParser(prog="kb", description="Local interview knowledge base")
    commands = root.add_subparsers(required=True, metavar="command")

    build = commands.add_parser("build", help="rebuild the database, answers are kept")
    build.add_argument("--committed-only", action="store_true", help="skip my/ and sources.local.toml")
    build.set_defaults(run=command_build)

    search = commands.add_parser("search", help="find passages")
    search.add_argument("text")
    search.add_argument("--lang", choices=LANGS, help="only documents in this language")
    search.add_argument("--source")
    search.add_argument("--mode", choices=("vector", "keyword", "hybrid"), default="vector")
    search.add_argument("-k", type=int, default=8)
    search.set_defaults(run=command_search)

    stats = commands.add_parser("stats", help="show counts, model and size")
    stats.set_defaults(run=command_stats)

    evaluate = commands.add_parser("eval", help="measure retrieval on eval/questions.json")
    evaluate.add_argument("--missed", action="store_true", help="print questions that vector search missed")
    evaluate.set_defaults(run=command_eval)

    ask = commands.add_parser("ask", help="one answer with sources, uses your Claude Code login")
    ask.add_argument("question")
    ask.add_argument("--lang", choices=LANGS, help="answer language")
    ask.set_defaults(run=command_ask)

    coach = commands.add_parser("coach", help="open an interactive coaching session")
    coach.add_argument("mode", nargs="?", choices=("ask", "mock", "drill"), default="ask")
    coach.set_defaults(run=command_coach)
    return root


def main() -> int:
    from kb.store import DatabaseMissing

    args = parser().parse_args()
    if args.run in (command_ask, command_coach) and not shutil.which("claude"):
        print("Claude Code is not installed: https://code.claude.com", file=sys.stderr)
        return 1
    try:
        return args.run(args)
    except DatabaseMissing as error:
        print(error, file=sys.stderr)
        return 1
