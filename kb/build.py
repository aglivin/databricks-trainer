import subprocess
import time
from collections import Counter
from collections.abc import Callable
from datetime import UTC, datetime
from pathlib import Path

from kb.chunking import chunk_document
from kb.config import ROOT
from kb.embedding import Embedder
from kb.models import Content
from kb.store import embedding_input, known_embeddings, replace_content


def git_sha() -> str:
    result = subprocess.run(["git", "rev-parse", "HEAD"], cwd=ROOT, capture_output=True, text=True)
    return result.stdout.strip() if result.returncode == 0 else ""


def build(path: Path, content: Content, embedder: Embedder, report: Callable[[str], None] = print) -> None:
    started = time.monotonic()
    chunks = [chunk for document in content.documents for chunk in chunk_document(document)]
    titles = {document.id: document.title for document in content.documents}
    inputs = [embedding_input(titles[chunk.document_id], chunk.heading, chunk.text) for chunk in chunks]
    vectors = known_embeddings(path, embedder.model_name)
    fresh = [text for text in dict.fromkeys(inputs) if text not in vectors]
    if fresh:
        report(f"Embedding {len(fresh)} new chunks with {embedder.model_name}")
        vectors |= {text: vector.tobytes() for text, vector in zip(fresh, embedder.passages(fresh), strict=True)}
    embeddings = [vectors[text] for text in inputs]
    meta = {
        "built_at": datetime.now(UTC).isoformat(),
        "model": embedder.model_name,
        "dimensions": str(len(embeddings[0]) // 4),
        "git_sha": git_sha(),
    }
    replace_content(path, content, chunks, embeddings, meta)
    counts = Counter((document.source, document.trust) for document in content.documents)
    for (source, trust), count in sorted(counts.items()):
        report(f"{source:12} {trust:12} {count:6}")
    for warning in content.warnings:
        report(f"WARNING {warning}")
    report(f"{len(content.documents)} documents, {len(chunks)} chunks, {len(content.questions)} questions")
    report(f"{path}: {path.stat().st_size / 1e6:.1f} MB, {time.monotonic() - started:.0f} s")
