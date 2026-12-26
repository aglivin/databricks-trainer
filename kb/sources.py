import glob
import tomllib
from collections.abc import Callable
from pathlib import Path

from kb.config import LANGS, ROOT, TRUST_LEVELS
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
    for key, allowed in (("loader", LOADERS), ("trust", TRUST_LEVELS), ("lang", LANGS)):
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
    return without_duplicates(content)
