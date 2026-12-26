# Hosting

[![Animated hosting diagram: GitHub publishes the app folder, the browser runs it, the agent stays on your computer](diagrams/hosting.svg)](https://raw.githubusercontent.com/aglivin/databricks-trainer/main/docs/diagrams/hosting.svg)

The trainer is a set of static files on [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages). There is no application server, no database and no account.

## What runs where

| Part | Where it runs | What it uses |
|---|---|---|
| Website | GitHub Pages sends the files | About 3.5 MB of storage |
| App logic | The browser of the visitor | A download of up to 4 MB on the first visit, then the offline copy |
| Progress | The storage of that browser | It is not sent to GitHub |
| Knowledge base | Your computer | Up to about 50 MB for the database, plus the embedding model |
| Agent | Your computer and Claude | The usage limits of your own Claude account |

## What it costs

| Item | Price | Limit |
|---|---|---|
| Website | Free for a public repository | 1 GB per site; a soft limit of 100 GB of traffic per month |
| Checks and publishing | Free on standard runners for a public repository | 10 minutes per deployment |
| Knowledge base | Free, runs locally | Your disk and processor |
| Agent | Uses your Claude account | The limits of your plan |

The limits come from the GitHub pages about [Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) and [Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions), read in December 2026. GitHub Pages is not meant for an online shop or a commercial service.

## How a change goes live

1. A pull request changes a file in [app/](../app).
2. [ci.yml](../.github/workflows/ci.yml) runs the tests and the content check.
3. After the merge to `main`, [pages.yml](../.github/workflows/pages.yml) checks the content again and publishes only the `app/` folder.
4. An open app finds the new version and offers an update.

## Install it on a phone

1. Open [the trainer](https://aglivin.github.io/databricks-trainer/) in Safari on an iPhone, or in Chrome on Android.
2. Add the page to the home screen from the share menu or the browser menu.
3. Open it once from the new icon with a good connection. It saves the files for later.

On an iPhone, the icon and the Safari tab keep separate progress, so always use the same one. Export your progress in the settings from time to time: removing the app or clearing the browser data deletes it.

## Privacy

- Your answers and ratings stay in your browser.
- GitHub records the IP address of visitors for security, as its documentation says.
- Video and documentation links open other websites.

## Host your own copy

1. Fork the repository and keep the fork public.
2. In the fork, open Settings, then Pages, and choose GitHub Actions as the source.
3. Allow workflows in the Actions tab, then start the Pages workflow.

The app uses relative paths, so it works under any repository name.
