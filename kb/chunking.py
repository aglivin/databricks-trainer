import re
from collections.abc import Iterable, Iterator

from kb.models import Chunk, Document

MAX_CHARS = 1200
FENCE = "```"


def split_blocks(text: str) -> Iterator[str]:
    for part in re.split(r"(```[\s\S]*?```)", text):
        if part.startswith(FENCE):
            yield part
        else:
            yield from (block.strip() for block in re.split(r"\n\s*\n", part) if block.strip())


def pack(pieces: Iterable[str], limit: int, separator: str) -> list[str]:
    packed: list[str] = []
    for piece in pieces:
        if packed and len(packed[-1]) + len(separator) + len(piece) <= limit:
            packed[-1] += separator + piece
        else:
            packed.append(piece)
    return packed


def split_long(block: str, limit: int) -> list[str]:
    if len(block) <= limit:
        return [block]
    if block.startswith(FENCE):
        body = block.removeprefix(FENCE).removesuffix(FENCE).strip("\n")
        inner = split_long(body, limit - 2 * len(FENCE) - 2)
        return [f"{FENCE}\n{part}\n{FENCE}" for part in inner]
    for pattern, separator in ((r"\n", "\n"), (r"(?<=[.!?])\s+", " "), (r"\s+", " ")):
        pieces = re.split(pattern, block)
        if len(pieces) > 1:
            return pack((part for piece in pieces for part in split_long(piece, limit)), limit, separator)
    return [block[start : start + limit] for start in range(0, len(block), limit)]


def split_text(text: str, limit: int = MAX_CHARS) -> list[str]:
    return pack((part for block in split_blocks(text) for part in split_long(block, limit)), limit, "\n\n")


def chunk_document(document: Document) -> list[Chunk]:
    parts = [(section.heading, part) for section in document.sections for part in split_text(section.text)]
    return [Chunk(document.id, position, heading, text) for position, (heading, text) in enumerate(parts)]
