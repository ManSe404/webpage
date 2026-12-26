# Commands

One command per verb, from the repository root (`make help` prints the same list):

| Command | What it does |
|---|---|
| `make install` | installs the locked dependencies (`npm ci` in `website/`) |
| `make dev` | starts the dev server |
| `make lint`, `make typecheck` | `astro check`: diagnostics for every Astro and TypeScript file |
| `make test` | the offline tests in `website/tests/` |
| `make build` | builds the site into `website/dist/` |
| `make check` | lint, test, build and docs-check: everything CI runs on a pull request, except rendering the CV |
| `make docs` | rebuilds `docs/index.html`, the project notebook |
| `make docs-check` | fails on a notebook error, or when `docs/` changed after `docs/index.html` was built |
| `bash files/cv/render.sh` | renders the CV PDF ([development](../guides/development.md#the-cv)) |

The npm scripts behind them are in `website/package.json`.
