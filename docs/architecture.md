# Architecture

[![Animated architecture diagram](diagrams/architecture.svg)](https://raw.githubusercontent.com/aglivin/databricks-trainer/main/docs/diagrams/architecture.svg)

The repository holds two products that share one set of content files.

| Product | Runs in | Needs | Entry point |
|---|---|---|---|
| Trainer app | A browser | Python 3 for the local web server | [app/index.html](../app/index.html) |
| Knowledge base and agent | A terminal | uv, Node.js; Claude Code for the agent | [kb/cli.py](../kb/cli.py) |

## Trainer app

- Plain HTML, CSS and JavaScript. There is no framework, no package manager and no build step.
- Content lives in data files such as [app/interview.js](../app/interview.js). Code lives in [app/js/](../app/js).
- Progress is saved in the browser. There is no account and no server-side storage.
- [app/sw.js](../app/sw.js) stores the files for use without a network. Its version is a hash of the content, written by [tools/stamp_version.mjs](../tools/stamp_version.mjs).
- The public website is a copy of the `app/` folder on GitHub Pages, see [hosting.md](hosting.md).
- On `localhost` and `127.0.0.1` the service worker is off, so changes show at once.

## Knowledge base

| Step | Code | What it does |
|---|---|---|
| Export | [tools/export_content.mjs](../tools/export_content.mjs) | Runs the app's own data code and prints the content as JSON |
| Load | [kb/sources.py](../kb/sources.py), [kb/loaders/](../kb/loaders) | Reads committed files and your optional local files |
| Split | [kb/chunking.py](../kb/chunking.py) | Cuts text into parts of up to 1,200 characters and keeps code blocks fenced |
| Embed | [kb/embedding.py](../kb/embedding.py) | Turns each part into a vector on your machine |
| Store | [kb/store.py](../kb/store.py) | Replaces the content in one transaction and keeps your answers |
| Search | [kb/search.py](../kb/search.py) | Finds passages by meaning (default), by keyword, or both |
| Serve | [kb/server.py](../kb/server.py) | Offers seven tools over the Model Context Protocol |

## Why it is built this way

| Decision | Reason | Cost |
|---|---|---|
| SQLite instead of a vector database | One file, nothing to run, easy to delete and rebuild | Vectors are compared one by one; this fits thousands of chunks, not millions |
| Local embeddings | No API key, and the text stays on your machine during build and search | The first build downloads a model |
| Vector search by default, keyword search on request | Vectors scored best in `kb eval`; exact names such as `txnAppId` need keywords | The agent or the user has to choose the mode |
| The app exports its own content | One source for the app and the agent | The build needs Node.js |
| Claude Code as the agent | It already handles the conversation, the tools and the login | The agent depends on one product; search works without it |
