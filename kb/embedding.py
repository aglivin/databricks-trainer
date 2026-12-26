from contextlib import contextmanager
from functools import cached_property
from tempfile import TemporaryDirectory

import numpy as np

from kb.config import model_cache

PREFIXES = {
    "intfloat/multilingual-e5-large": ("query: ", "passage: "),
    "google/embeddinggemma-300m": ("task: search result | query: ", "title: none | text: "),
    "Qwen/Qwen3-Embedding-0.6B-Q": (
        "Instruct: Given an interview question, retrieve passages that answer it\nQuery:",
        "",
    ),
}
BATCH_SIZE = 64
CPU_PROVIDER = "CPUExecutionProvider"
APPLE_PROVIDER = "CoreMLExecutionProvider"


def load_model(name: str, providers: list):
    from fastembed import TextEmbedding

    return TextEmbedding(name, cache_dir=str(model_cache()), providers=providers)


@contextmanager
def accelerated_model(name: str):
    import onnxruntime

    if APPLE_PROVIDER not in onnxruntime.get_available_providers():
        yield load_model(name, [CPU_PROVIDER])
        return
    with TemporaryDirectory(prefix="kb-coreml-") as compiled:
        yield load_model(name, [(APPLE_PROVIDER, {"ModelCacheDirectory": compiled}), CPU_PROVIDER])


def embed(model, texts: list[str]) -> np.ndarray:
    vectors = np.asarray(list(model.embed(texts, batch_size=BATCH_SIZE)), dtype=np.float32)
    return vectors / np.linalg.norm(vectors, axis=1, keepdims=True)


class Embedder:
    def __init__(self, model_name: str):
        self.model_name = model_name
        self.query_prefix, self.passage_prefix = PREFIXES.get(model_name, ("", ""))

    @cached_property
    def query_model(self):
        return load_model(self.model_name, [CPU_PROVIDER])

    def passages(self, texts: list[str]) -> np.ndarray:
        order = sorted(range(len(texts)), key=lambda index: len(texts[index]))
        with accelerated_model(self.model_name) as model:
            vectors = embed(model, [self.passage_prefix + texts[index] for index in order])
        restored = np.empty_like(vectors)
        restored[order] = vectors
        return restored

    def query(self, text: str) -> np.ndarray:
        return embed(self.query_model, [self.query_prefix + text])[0]
