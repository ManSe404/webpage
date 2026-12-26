# Operations

The site is static files on GitHub Pages. Nothing of it runs after the deploy, so there is no service to
watch, restart or scale; operating it means publishing, checking what was published and taking a bad publish
back.

## Publish

A merge into `main` that touches `website/**`, `files/cv/**` or the workflow starts
`.github/workflows/deploy-website.yml`: the `build` job checks, tests and builds the site and renders the CV,
the `deploy` job publishes the result to Pages. A change to documents alone does not redeploy. To publish
without a change, run the workflow by hand (`gh workflow run deploy-website.yml`).

## Check a publish

- The workflow run is green and its `deploy` step prints the page address.
- The home page, `/projects/`, `/research/`, `/lab/` and `/contact/` open, and the CV link downloads a PDF.

## Take a bad publish back

Revert the pull request that caused it and merge the revert; the deploy that follows publishes the previous
state. `main` accepts no direct push, so the revert goes through a pull request like any change.

## When the build fails

| Symptom | Cause | What to do |
|---|---|---|
| `Render the CV` fails on a push to `main` | the `CV_PHONE` secret is missing or empty | set it again with `gh secret set CV_PHONE`; pull requests render with a placeholder and do not need it |
| `Check the CV fonts` fails | the CV fell back to a font other than Fira | check `files/cv/fonts/` and the WeasyPrint version pinned in the workflow |
| `Type-check` or `Build` fails | a type error, or content that breaks a collection schema | the message names the file and field ([data model](../reference/data-model.md)) |
| `Test` fails | a computed number or layout changed | [testing guide](../guides/testing.md) |
| `Check the docs overview` fails | `docs/` changed after `docs/index.html` was built | run `make docs` and commit the page |

## Monitoring

None. GitHub Pages keeps no log the owner can read and the site has no analytics; a broken publish is noticed
by looking at the site.

## Postmortems

None so far. One would live in `postmortems/YYYY-MM-DD-<title>.md`.
