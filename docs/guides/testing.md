# Testing

Three checks guard the site, and every pull request runs all of them in the `build` job of
`.github/workflows/deploy-website.yml`. None needs the network, a secret or a running server.

| Check | Command (in `website/`) | From the root | What it catches |
|---|---|---|---|
| Diagnostics | `npm run check` | `make lint` | type errors in `.astro` and `.ts` files, the tests included |
| Tests | `npm test` | `make test` | a wrong computed number or layout (below) |
| Build | `npm run build` | `make build` | content that breaks a collection schema, a broken import |

`make check` runs the three and `make docs-check`.

## What the tests cover

The tests are in `website/tests/`, one file per module, run by Node's own test runner (`node --test`); Node
runs the TypeScript files directly, so there is no test framework to install. They cover the code whose result
a visitor reads as a number or a position, and which the build alone would not catch:

| File | Module | Checks |
|---|---|---|
| `csv.test.ts` | `src/lib/csv.ts` | quoted fields, escaped quotes, line endings, blank lines, short and long rows |
| `publications.test.ts` | `hIndex` and `topCited` in `src/lib/dashboard.ts`, and `src/data/publications.csv` | the h-index definition, the order of the most cited works, and that every row of the tracked list has the columns and number formats the pages count |
| `research.test.ts` | `src/lib/research.ts`, and `src/data/publications.csv` | the order of the list, works per year, the tallest bar, research areas, the four headline numbers (works, citations, h-index, first-author works), on a made-up list and on the tracked list |
| `signal.test.ts` | `src/lib/signal.ts` | the seeded generator repeats, the filter and the moving average, every beat of a clean recording is detected, the score adds up, the donut segments, plot positions |
| `honeycomb.test.ts` | `src/lib/honeycomb.ts` | cell positions, the shifted second row, no two cells in one place, row and column counts |

## Not covered

- The rest of `src/lib/dashboard.ts`, whose functions take content-collection entries.
- `src/lib/vitals.ts`: it imports `./signal` without a file extension, which Astro resolves and Node does not.
- The pages themselves: nothing opens the built site in a browser. Layout at phone widths is checked by hand
  (see the [roadmap](../roadmap.md)).

## Writing a test

Name the file `website/tests/<module>.test.ts`, import from `node:test` and `node:assert/strict`, and import
the module with its extension (`../src/lib/csv.ts`). A module is testable this way when it imports nothing
that only Astro resolves at run time; `import type` is fine, and so is another module of `src/lib/` imported with
its extension (`./dashboard.ts`), as `src/lib/research.ts` does.
