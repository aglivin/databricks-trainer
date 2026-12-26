# Contributing

Thank you for helping. The most useful contribution is a correction with a source.

## Report a wrong or outdated answer

Open an issue with the template **Wrong or outdated answer**. Give the question or lesson, what is wrong, and a link to the official documentation. Without a link the report is still welcome, but the fix takes longer.

## Change or add content

1. Read the [content guide](docs/content-guide.md). It shows the format of a lesson and of a question.
2. Write your own text. Do not copy questions from a real exam, a dump site or a paid course.
3. Link the official page that confirms each answer. Open the page; do not rely on memory or on a language model.
4. Say in the pull request what you checked and what you did not.

Keep saved answers working: do not change question ids or the first 70 characters of an existing question.

## Run the checks

```sh
node tools/stamp_version.mjs
node tools/check_content.mjs
python3 tools/import_questions.py --check
uv run ruff check kb tests tools/serve.py
uv run pytest -q
```

Run `stamp_version.mjs` after the last change in `app/`. Without it, installed copies of the app keep the old files.

After a change in `docs/diagrams/specs`, run `python3 docs/diagrams/build.py` and commit the SVG files too.

## Pull requests

- One topic per pull request, with a title such as `fix: correct the MERGE duplicate rule`.
- For a change in the app, open it at 390 px and on a wide screen, in the light and the dark theme.
- By contributing you agree that your work is published under the [MIT licence](LICENSE).
- Never add personal data, employer documents or copyrighted texts.
