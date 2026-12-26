import glob
import tomllib
from collections import Counter
from collections.abc import Callable
from dataclasses import replace
from pathlib import Path

from kb.config import AUTO_LANG, LANGS, ROOT, TRUST_LEVELS
from kb.loaders.app import load_app
from kb.loaders.files import load_cards, load_markdown, load_pdf, load_progress, load_transcript
from kb.models import Content

LOADERS: dict[str, Callable[[Path, dict], Content]] = {
    "markdown": load_markdown,
    "transcript": load_transcript,
    "pdf": load_pdf,
    "cards": load_cards,
    "progress": load_progress,
}
COMMITTED = [
    {"name": "research", "trust": "verified", "paths": ["research/*-corrections.md"]},
    {"name": "research", "trust": "unverified", "paths": ["research/report.md"]},
    {"name": "research", "trust": "third_party", "paths": ["research/video-insights.md"]},
]
MY_STORIES = {
    "name": "my",
    "kind": "story",
    "trust": "personal",
    "lang": AUTO_LANG,
    "paths": ["my/*.md"],
    "exclude": ["README.md", "stories.example.md"],
    "optional": True,
}
DEFAULTS = {"loader": "markdown", "lang": "ru", "exclude": [], "optional": False}


def read_local_specs(path: Path) -> list[dict]:
    return tomllib.loads(path.read_text(encoding="utf-8")).get("source", [])


def checked(spec: dict) -> dict:
    spec = DEFAULTS | spec
    missing = [key for key in ("name", "trust", "paths") if key not in spec]
    if missing:
        raise ValueError(f"source {spec.get('name', '?')}: missing {', '.join(missing)}")
    langs = (*LANGS, AUTO_LANG) if spec["loader"] == "markdown" else LANGS
    for key, allowed in (("loader", LOADERS), ("trust", TRUST_LEVELS), ("lang", langs)):
        if spec[key] not in allowed:
            raise ValueError(f"source {spec['name']}: {key} must be one of {', '.join(allowed)}")
    return spec


def expand(pattern: str, root: Path) -> list[Path]:
    absolute = str(root / Path(pattern).expanduser())
    if Path(absolute).exists():
        return [Path(absolute)]
    return [Path(match) for match in sorted(glob.glob(absolute))]


def load_spec(spec: dict, root: Path) -> Content:
    spec = checked(spec)
    content = Content()
    for pattern in spec["paths"]:
        files = [path for path in expand(pattern, root) if path.name not in spec["exclude"]]
        if not files and not spec["optional"]:
            content.warnings.append(f"{spec['name']}: nothing found at {pattern}")
        for path in files:
            content.extend(LOADERS[spec["loader"]](path, spec))
    return content


def numbered(identifier: str, taken: set[str]) -> str:
    base, _, lang = identifier.rpartition("/")
    number = 2
    while f"{base}-{number}/{lang}" in taken:
        number += 1
    return f"{base}-{number}/{lang}"


def with_unique_ids(content: Content) -> Content:
    taken = {document.id for document in content.documents}
    seen, new_ids, documents = Counter(), {}, []
    for document in content.documents:
        occurrence = (document.id, seen[document.id])
        seen[document.id] += 1
        new_ids[occurrence] = numbered(document.id, taken) if occurrence[1] else document.id
        taken.add(new_ids[occurrence])
        documents.append(replace(document, id=new_ids[occurrence]))
    seen, questions = Counter(), []
    for question in content.questions:
        questions.append(replace(question, id=new_ids.get((question.id, seen[question.id]), question.id)))
        seen[question.id] += 1
    return replace(content, documents=documents, questions=questions)


def without_duplicates(content: Content) -> Content:
    seen, kept, dropped = set(), [], set()
    for document in content.documents:
        key = (document.title, document.lang, document.sections)
        if key in seen:
            dropped.add(document.id)
        else:
            kept.append(document)
        seen.add(key)
    warnings = [f"{len(dropped)} duplicate documents skipped"] if dropped else []
    return Content(
        documents=kept,
        questions=[question for question in content.questions if question.id not in dropped],
        answers=content.answers,
        warnings=content.warnings + warnings,
    )


def prepared(content: Content) -> Content:
    return without_duplicates(with_unique_ids(content))


def load_all(root: Path = ROOT, committed_only: bool = False) -> Content:
    content = load_app()
    specs = [*COMMITTED]
    if not committed_only:
        specs.append(MY_STORIES)
        local = root / "sources.local.toml"
        if local.exists():
            specs += read_local_specs(local)
        else:
            content.warnings.append("sources.local.toml not found, only the content of this repository is indexed")
    for spec in specs:
        content.extend(load_spec(spec, root))
    return prepared(content)
