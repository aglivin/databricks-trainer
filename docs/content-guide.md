# Content guide

[![Animated diagram of the content flow](diagrams/content.svg)](https://raw.githubusercontent.com/aglivin/databricks-trainer/main/docs/diagrams/content.svg)

## Rules for all content

- Write short facts, code and technical detail. Start simple, then go deeper.
- Compare each claim with an official page and add the link.
- Write your own text. Do not copy exam questions, courses or articles.
- Cover Databricks only. The content check rejects names of some other platforms.
- Do not change ids, storage keys or the first 70 characters of an existing question. Saved progress depends on them.

## Add a lesson

New lessons go into `MORE_LESSONS` in [lessons-data.js](../app/lessons-data.js), [lessons-genai.js](../app/lessons-genai.js) or [lessons-ml.js](../app/lessons-ml.js). Copy a lesson and replace its content.

| Field | Content |
|---|---|
| `id` | Lower-case letters only, unique |
| `ru`, `en`, `de` | The same structure in each language |
| `g`, `t` | Group and title |
| `f` | 2 to 4 facts |
| `s`, `w` | Diagram boxes and the lines between them |
| `e` | Exactly 3 examples, easy to hard: title, input, code, output |
| `z` | Traps |
| `quiz` | Exactly 4 questions with 4 options each |
| `sources` | At least one link |

## Add an interview question

Add an entry to `INTERVIEW` in [app/interview.js](../app/interview.js). It needs `id`, `block`, `level` from 1 to 3, and `q`, `short`, `deep`, `traps` and `follow` in three languages, plus at least one link in `sources`. `short` is the answer as you would say it aloud.

## Add an exam-style question

1. Create or extend a file `research/questions-*.json`. [research/example.json](../research/example.json) shows the format.
2. Write 4 options of similar length and style. Between 0 and 4 can be correct. Explain each option.
3. Do not write "option A" in an explanation: the app shuffles the options.
4. Open the official page, check every option, add the link, and only then set `verified` to `true`.
5. Check the format, then import:

```sh
python3 tools/import_questions.py --check
python3 tools/import_questions.py
```

The import writes `app/exam3.js` and stops if a question is not verified or has no official link. Do not edit that file by hand.

## Correct something

Change the text in all languages where it appears. Record the old claim, the correction and the source in [interview-corrections.md](../research/interview-corrections.md), [question-corrections.md](../research/question-corrections.md) or [lesson-corrections.json](../research/lesson-corrections.json).

## Before you commit

```sh
node tools/stamp_version.mjs
node tools/check_content.mjs
uv run kb build
```

| Command | Why |
|---|---|
| `stamp_version.mjs` | Writes a new version into `app/sw.js`. Without it, installed copies keep the old files. Run it after your last change |
| `check_content.mjs` | Checks data, languages, links, missing files and the version. It must end without an `ERROR` line |
| `kb build` | Brings the change into your local database |

A new file in `app/` also needs an entry in [app/index.html](../app/index.html), if the page loads it, and in the `CORE` or `EXTRA` list of [app/sw.js](../app/sw.js).
