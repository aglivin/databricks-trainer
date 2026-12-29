<div align="center">

<img src="app/icons/icon.svg" width="72" alt="">

# Databricks Trainer

Lessons, interview questions and a local RAG agent for people who prepare for a Databricks interview or certification.

[![CI](https://github.com/aglivin/databricks-trainer/actions/workflows/ci.yml/badge.svg)](https://github.com/aglivin/databricks-trainer/actions/workflows/ci.yml)
[![Website](https://github.com/aglivin/databricks-trainer/actions/workflows/pages.yml/badge.svg)](https://aglivin.github.io/databricks-trainer/)
[![Licence: MIT](https://img.shields.io/badge/licence-MIT-2f6ca8)](LICENSE)
![App: no dependencies](https://img.shields.io/badge/app-no%20dependencies-d9642c)
![Lessons: RU, EN, DE](https://img.shields.io/badge/lessons-RU%20%7C%20EN%20%7C%20DE-645c4f)

### [Open the trainer →](https://aglivin.github.io/databricks-trainer/)

Free, no account, works on a phone and without a network.

[Quick start](#quick-start) · [What is inside](#what-is-inside) · [Architecture](#architecture) · [RAG agent](#how-the-agent-answers) · [Repository map](#repository-map) · [Hosting](#where-it-runs-and-what-it-costs) · [Русская версия](docs/README.ru.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/img/lesson-dark-en.webp">
  <img src="docs/img/lesson-light-en.webp" width="920" alt="A lesson step: an isometric diagram of a Delta CHECK constraint, the code, its input and output, and the key idea">
</picture>

</div>

## What is inside

| Part | Count | What you get |
|---|---:|---|
| Lessons | 69 | An animated diagram, examples with input, code and output, then the traps |
| Interview questions | 82 | A spoken answer, the reasoning behind it, traps, follow-up questions and sources, in 17 blocks |
| Interview stages | 8 | What each stage tests, strong and weak signs, and a 14-day plan |
| Practice questions | 460 | 364 exam-style questions and 96 lesson checks. Every option has its own explanation |
| Question bank | 1,317 | Multiple-choice questions for six certifications, also used by the timed mock exam |
| Architectures | 7 | One system at four sizes: what you run, what you do not need yet, what makes you grow |
| Certifications | 8 | Exam sections with their weight, linked to the lessons |
| RAG agent | 3 modes | Ask a question, run a mock interview, repeat your weak answers |

Lessons, interview questions, architectures and lesson checks are in Russian, English and German. The 364 exam-style questions are in Russian. The bank is in English with explanations in Russian and English.

<table>
<tr>
<td width="50%">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/img/interview-dark-en.webp">
  <img src="docs/img/interview-light-en.webp" alt="An interview question with the spoken answer open">
</picture>
<p align="center"><b>Interview question.</b> Answer aloud, then compare.</p>
</td>
<td width="50%">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/img/blueprint-dark-en.webp">
  <img src="docs/img/blueprint-light-en.webp" alt="The CDC architecture at the stage of 500 source tables">
</picture>
<p align="center"><b>Architecture.</b> Move the slider from 10 to 1,000+ tables.</p>
</td>
</tr>
</table>

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/img/phone-lesson-dark-en.webp">
  <img src="docs/img/phone-lesson-light-en.webp" width="260" alt="A lesson on a phone">
</picture>
&nbsp;&nbsp;&nbsp;
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/img/phone-interview-dark-en.webp">
  <img src="docs/img/phone-interview-light-en.webp" width="260" alt="An interview answer on a phone">
</picture>
</p>
<p align="center">The layout starts from a phone, 390 px wide.</p>

## Quick start

**Without installing anything:** open [aglivin.github.io/databricks-trainer](https://aglivin.github.io/databricks-trainer/). On a phone, add the page to the home screen; after the first visit it also works offline.

**On your computer** the app needs only Python 3, for a local web server.

```sh
git clone https://github.com/aglivin/databricks-trainer.git
cd databricks-trainer
python3 tools/serve.py
```

Open http://127.0.0.1:8123. On a Mac you can double-click `start.command` instead, or run `tools/make_desktop_apps.sh` once to put two icons on the desktop: the trainer and the interview coach. Your progress stays in the browser. The website and the local copy keep separate progress; move it with export and import in the settings.

**The knowledge base** needs [uv](https://docs.astral.sh/uv/) and Node.js. The first build downloads an embedding model. After that, build and search run on your machine.

```sh
uv run kb build
uv run kb search "why is my MERGE slow"
```

**The agent** also needs [Claude Code](https://code.claude.com/docs) with your own login. It does not ask for an API key.

```sh
uv run kb ask "When do I choose liquid clustering over partitions?"
uv run kb coach mock
```

## Architecture

[![Animated architecture diagram: sources, build, SQLite, semantic search, MCP server, agent and the app](docs/diagrams/architecture.svg)](https://raw.githubusercontent.com/aglivin/databricks-trainer/main/docs/diagrams/architecture.svg)

Click the diagram to open it full size, then click a box to open its code. The app and the agent use the same content files. The app needs no build step; the knowledge base is one SQLite file that you can delete and rebuild. More in [docs/architecture.md](docs/architecture.md).

## How the agent answers

[![Animated diagram: a question goes through semantic search to passages, an answer with sources and a logged rating](docs/diagrams/rag.svg)](https://raw.githubusercontent.com/aglivin/databricks-trainer/main/docs/diagrams/rag.svg)

The agent searches first and answers only from the passages it finds. Each passage has a trust level, and the answer names its sources. If the base has nothing, the agent says so.

> **Example.** This shows the shape of an answer. The text is shortened from an interview question in this repository; it is not a recorded session.
>
> **You:** MERGE got slow after the table grew to 2 TB. How do you speed it up?
>
> **Agent:** MERGE finds matches and writes changes, so first check which part is slow. If it is the search, add a filter to the condition and cluster the table on the key. If it is the write, check deletion vectors. The date filter is only correct if older records never change: otherwise MERGE inserts a duplicate.
>
> **Sources (verified):** [MERGE](https://docs.databricks.com/aws/en/delta/merge) · [Deletion vectors](https://docs.databricks.com/aws/en/tables/features/deletion-vectors) · [Liquid clustering](https://docs.databricks.com/aws/en/tables/clustering)

| Mode | Command | What happens |
|---|---|---|
| Ask | `uv run kb coach ask` | You ask, the agent answers with sources. `kb ask "..."` gives one answer and exits |
| Mock | `uv run kb coach mock` | One question at a time. You answer, the agent lists what is correct, missing and wrong |
| Drill | `uv run kb coach drill` | The same, but questions with weak ratings come first |

You can add your own notes, PDFs and transcripts. They stay in ignored files and in your local database. See [docs/knowledge-base.md](docs/knowledge-base.md) and [docs/agent.md](docs/agent.md).

## From documentation to a question

[![Animated diagram: documentation and research, draft, fact check, corrections, import, app and database](docs/diagrams/content.svg)](https://raw.githubusercontent.com/aglivin/databricks-trainer/main/docs/diagrams/content.svg)

## Content quality

Most content was compared with the official Databricks documentation. The table shows what was not. No independent expert reviewed it.

| Content | What was checked | Result |
|---|---|---|
| 82 interview questions | All read; risky claims compared with official pages | 13 corrected, [list](research/interview-corrections.md) |
| 246 exam-style questions | Compared with documentation | 21 corrected, 4 of them had a wrong key, [list](research/question-corrections.md) |
| 59 questions from research | Each has a link to an official page | [Import](tools/import_questions.py) rejects a question without one |
| Lessons | Claims compared with documentation | 21 corrections in 11 lessons, [list](research/lesson-corrections.json) |
| Question bank, 1,317 | **868 answers were not re-checked** (sets q1, q3, q4, q5) | The knowledge base marks them `unverified`; 85 questions in the other two sets were corrected |
| 59 basic questions, 13 theory chapters | **No recorded check** | The knowledge base marks them `unverified`; compare them with the documentation yourself |
| Code samples | **Not executed on Databricks** | Read them as examples, test before use |

Databricks changes often. The checks date from December 2026. If an answer is wrong, please [report it](https://github.com/aglivin/databricks-trainer/issues/new/choose) with a link to the documentation.

## Repository map

[![Animated repository map: the app, the knowledge base with the agent, and the checks, with the folders that feed each other](docs/diagrams/repository.svg)](https://raw.githubusercontent.com/aglivin/databricks-trainer/main/docs/diagrams/repository.svg)

One repository holds two products. The trainer works alone; the knowledge base reads the content of the trainer and your own files. Open the map full size, then click a folder.

| Path | Content |
|---|---|
| [app/](app) | The trainer: plain HTML, CSS and JavaScript, plus all lessons and questions |
| [kb/](kb) | The knowledge base: loaders, chunking, embeddings, search, MCP server |
| [eval/](eval) | Test questions for the search quality |
| [my/](my) | Your own stories; everything except the guide and the example is ignored by git |
| [research/](research) | Research reports, checked questions and lists of corrections |
| [tools/](tools) | Local server, content checks, import and export |
| [docs/](docs) | Documentation, diagrams and screenshots |
| [tests/](tests) | Tests for the knowledge base, the documentation and the diagrams |
| [.github/](.github) | Checks for every change, publishing of the website, form for wrong answers |
| [.claude/skills/](.claude/skills/interview-coach) | The rules that the agent follows |

| I want to | Start here |
|---|---|
| learn for an interview | [the website](https://aglivin.github.io/databricks-trainer/), section Interview |
| practise with the agent | [Quick start](#quick-start), then `uv run kb coach mock` |
| correct an answer | [Report it](https://github.com/aglivin/databricks-trainer/issues/new/choose) |
| add a lesson or a question | [Content guide](docs/content-guide.md) |
| study the RAG code | [kb/search.py](kb/search.py) and [Knowledge base](docs/knowledge-base.md) |

| Document | Read it to |
|---|---|
| [Architecture](docs/architecture.md) | understand the parts and why they are simple |
| [Knowledge base](docs/knowledge-base.md) | see the schema, sources, trust levels, search and its quality |
| [Agent](docs/agent.md) | learn the modes, tools, rules and what leaves your machine |
| [Hosting](docs/hosting.md) | see what runs where, install it on a phone, host a copy |
| [Content guide](docs/content-guide.md) | add a lesson or a question |
| [Runbook](docs/runbook.md) | fix a problem |
| [Limits](docs/limits.md) | know what this project does not do |

## Where it runs and what it costs

[![Animated hosting diagram: GitHub publishes the app folder, the browser runs it, the agent stays on your computer](docs/diagrams/hosting.svg)](https://raw.githubusercontent.com/aglivin/databricks-trainer/main/docs/diagrams/hosting.svg)

| Part | Runs on | Cost |
|---|---|---|
| Website | GitHub Pages, static files, about 3.5 MB | Free for a public repository |
| App and progress | Your browser; progress is not sent to a server | Free |
| Knowledge base | Your computer, one SQLite file | Free |
| Agent | Your computer and Claude | Uses the limits of your Claude account |

Every merge that changes `app/` publishes the website again. Limits, privacy and hosting your own copy: [docs/hosting.md](docs/hosting.md).

## Known limits

- The bank and the mock exam give practice, not a prediction of your exam result.
- 868 bank answers and all code samples need your own check, as described above.
- The agent can still misread a passage. Open the source before you rely on an answer.
- The knowledge base answers from this repository and your files. It does not search the web.

The full list is in [docs/limits.md](docs/limits.md).

## Contributing

Corrections are the most useful contribution. [CONTRIBUTING.md](CONTRIBUTING.md) explains how to report an answer, add a question and run the checks.

## Licence and notice

The project uses the [MIT licence](LICENSE). Two parts come from other authors and keep their own licence:

- `app/q0.js` to `app/q5.js`: based on the MIT-licensed [databricks-certification-study-guide](https://github.com/kengio/databricks-certification-study-guide), see [LICENSE-kengio-questions.txt](LICENSE-kengio-questions.txt). Some questions were corrected or removed, and explanations in Russian were added.
- JetBrains Mono in `app/css/fonts`: [SIL Open Font License](app/css/fonts/OFL.txt).

This is an independent project. Databricks does not sponsor or endorse it. Databricks, Delta Lake, Apache Spark, MLflow and other names are trademarks of their owners. The questions are practice questions, not questions from a real exam. Third-party texts such as video transcripts and PDFs are not in this repository. The visual style is inspired by [designed-to-scale](https://designed-to-scale.vercel.app); the code and texts are not taken from it.
