# Knowledge base

One SQLite file, `data/interview.db`, holds the text, the keyword index, the vectors and your answers. Git ignores it. Set `KB_DB` to use another path.

```sh
uv run kb build
uv run kb build --committed-only
uv run kb search "row filter" --lang en --source interview -k 5
uv run kb stats
uv run kb eval --missed
```

A rebuild reuses the vectors of unchanged text and keeps the `answers` table.

## Size

Built with `--committed-only`, so you should get the same numbers:

| Documents | Chunks | Practice questions | File |
|---:|---:|---:|---:|
| 2,586 | 6,644 | 2,215 | 34 MB |

Each language counts as its own document and question, so these numbers are higher than in the README.

## Schema

| Table | Content |
|---|---|
| `documents` | One row per lesson, question, architecture, report or file: title, language, topic, link, trust |
| `chunks` | Parts of a document with their heading and a `float32` vector |
| `chunks_fts` | FTS5 index over heading, text and title |
| `questions` | Practice questions with options, reference answer and explanation |
| `answers` | Your ratings: `know`, `unsure` or `dont_know`, with a note. Kept across rebuilds |
| `meta` | Build time, model, vector size and git commit |

The definition is in [kb/store.py](../kb/store.py).

## Sources

Committed content is always indexed:

| Source | Content | Languages |
|---|---|---|
| `lesson`, `quiz` | 69 lessons and 96 lesson checks | RU, EN, DE |
| `interview` | 82 questions, 8 stages, 14-day plan | RU, EN, DE |
| `exam` | 364 exam-style questions | RU |
| `bank` | 1,317 questions | EN |
| `blueprint`, `cert`, `video` | 7 architectures, 8 certifications, notes on 12 videos | RU, EN, DE |
| `theory`, `research` | 13 theory chapters, research reports and corrections | RU |

### Question cards

The `cards` loader reads a JSON list. `id`, `topic`, `question` and `answer` are required; the cards also appear in practice when the agent asks for their source.

```json
[
  {
    "id": "vacuum-retention",
    "topic": "Delta",
    "level": 2,
    "question": "What does VACUUM delete?",
    "answer": "Files that the table no longer references and that are older than the retention period.",
    "explanation": "Time travel to older versions stops working after that.",
    "url": "https://docs.databricks.com/aws/en/delta/vacuum",
    "options": [{ "text": "Unreferenced old files", "correct": true, "why": "The log no longer points to them." }]
  }
]
```

### Add your own files

1. Copy [sources.example.toml](../sources.example.toml) to `sources.local.toml`. Git ignores the copy.
2. Point each `[[source]]` to your files. Loaders exist for Markdown, PDF, video transcripts, question cards and the progress export of the app.
3. Set `trust` for each source, see below.
4. Put interview stories into [my/](../my/README.md).
5. Run `uv run kb build`. A missing path gives a warning, not an error.

Video transcripts, PDFs and other third-party texts are not in this repository. Only add files that you may use.

## Trust levels

| Level | Meaning | What the agent does |
|---|---|---|
| `verified` | Content of this repository that was compared with documentation | Prefers it |
| `unverified` | Not re-checked: 868 answers of the bank, 59 basic questions, 13 theory chapters, one research report | Uses it with a warning |
| `third_party` | Videos, PDFs and other people's texts | Uses it with a warning |
| `personal` | Your stories, notes and progress | Uses it for your experience, never for product facts over `verified` |

`verified` does not mean "always correct". It means that a check took place; [Content quality](../README.md#content-quality) shows its scope.

## Search

1. By default the question runs through vector search with the multilingual model `paraphrase-multilingual-MiniLM-L12-v2`. It finds text with the same meaning, also in another language.
2. `--mode keyword` uses FTS5 with BM25 instead. Words are cut to their stem in Russian, English and German. Use it for an exact name.
3. `--mode hybrid` runs both and merges the best 80 results of each list with reciprocal rank fusion.
4. A lesson or question that exists in three languages appears once, in the language of your question.
5. Every result carries its title, link, language and trust level.

Set `KB_MODEL` before a build to use another [fastembed](https://github.com/qdrant/fastembed) model.

## Search quality

[eval/questions.json](../eval/questions.json) holds 51 questions with the documents that should come back. `kb eval` measures how often a right document is in the first five results (hit@5) and how high it stands (MRR, 1.0 is always first).

| Search | hit@1 | hit@5 | MRR |
|---|---:|---:|---:|
| Keyword | 0.35 | 0.61 | 0.47 |
| Vector | 0.47 | 0.75 | 0.59 |
| Hybrid | 0.39 | 0.67 | 0.50 |

Vector search wins here, so it is the default. The questions use everyday words. Keyword search helps with exact names such as an option or an error, which this set does not test. The agent can switch the mode when the first search is weak. A result counts only if it is in the expected list, so a useful exam question that is not in the list counts as a miss.

The same questions with other models, vector search only:

| Model (`KB_MODEL`) | hit@5 | MRR | Download |
|---|---:|---:|---:|
| `sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2` (default) | 0.75 | 0.59 | 0.2 GB |
| `intfloat/multilingual-e5-large` | 0.80 | 0.63 | 2.2 GB |
| `sentence-transformers/paraphrase-multilingual-mpnet-base-v2` | 0.67 | 0.54 | 1.0 GB |
| `minishlab/potion-multilingual-128M` | 0.67 | 0.46 | 0.5 GB |

With 51 questions, one question is 0.02. The default is small and builds fast; the large model finds slightly more and needs far more time and disk.

This measures search only. It says nothing about the wording or correctness of the agent's answers.
