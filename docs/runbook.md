# Runbook

## App

| Problem | Cause | Solution |
|---|---|---|
| `Address already in use` | Another program uses port 8123 | `python3 tools/serve.py 8200`, then open http://127.0.0.1:8200 |
| Progress is empty | The browser keeps progress per address. `localhost`, `127.0.0.1` and another port are different addresses | Open the old address, export the progress in the settings, import it at the new one |
| An installed copy shows old text | The version in `app/sw.js` did not change | Run `node tools/stamp_version.mjs`, reload, choose **Update** |
| You want to test offline mode locally | The service worker is off on local addresses | Open http://127.0.0.1:8123/?sw=1 |
| `start.command` does not open | macOS blocks a downloaded script | Run `python3 tools/serve.py` in a terminal |
| A desktop icon stopped working | The project folder was moved | Run `tools/make_desktop_apps.sh` again |

## Content checks

| Message | Solution |
|---|---|
| `VERSION is stale` | `node tools/stamp_version.mjs` |
| `not cached <file>` | Add the file to `CORE` or `EXTRA` in `app/sw.js` |
| `Cyrillic in en/de` | A translation is missing |
| `unknown lesson` | The lesson id in a link does not exist |

## Knowledge base

| Problem | Solution |
|---|---|
| `No knowledge base at ...` | `uv run kb build` |
| `tools/export_content.mjs failed`, or `node` is not found | Install Node.js, then run `node tools/check_content.mjs` to see content errors |
| `sources.local.toml not found` | A note, not an error: only the content of this repository is indexed |
| `nothing found at <path>` | Correct the path in `sources.local.toml` |
| The model download fails | Check the network and run the build again. The files go to `~/.cache/fastembed`; set `FASTEMBED_CACHE_PATH` to change this |
| Search misses an exact term | Add `--mode keyword`, and remove `--lang` and `--source` |
| You want a clean start | Delete `data/interview.db` and build again. **This also deletes your ratings** |

## Agent

| Problem | Solution |
|---|---|
| `Claude Code is not installed` | Install it from https://code.claude.com and log in once with `claude` |
| The agent sees no tools | Run `uv run kb stats`. If it works, run `uv run kb-mcp` from the repository root and read the error; stop it with Ctrl+C |
| The answer has no source | Ask again and name the topic. If it repeats, check with `uv run kb search` that the base has the text |
| New content is missing | Run `uv run kb build`; the server reads the new database at the next search |

## Tests and diagrams

| Problem | Solution |
|---|---|
| `test_svg_is_current_and_parses` fails | `python3 docs/diagrams/build.py`, then commit the SVG files |
| `test_boxes_link_to_repo` fails | A file moved. Correct `href` in `docs/diagrams/specs` and build again |
| `test_text_fits_boxes` fails | Shorten the text in the spec, or make the box wider |
