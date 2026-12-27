# Crosscutting

## Security

- Nothing runs on a server and the site takes no input: no forms, no cookies, no storage in the browser and no
  request from a page script.
- The one secret is `CV_PHONE`. It is read only by the step that renders the CV, pull requests that get no
  secrets render with a placeholder, and the phone number is never in a tracked file ([AGENTS.md](../../AGENTS.md)).
- The workflow's default permission is `contents: read`; only the `deploy` job gets `pages: write`,
  `id-token: write` and `actions: read`.
- `main` accepts changes only through a pull request with the `build` check green.
- Everything in the repository is public. `.gitignore` keeps agent and editor tooling, secrets and build output
  out.

## Errors

Errors surface at build time, not in front of a visitor: a value that breaks a collection schema, a type error,
a failing test or a CV that fell back to another font fails the `build` job
([operations](../operations/README.md#when-the-build-fails)). The career timeline prints a build warning for
every role marked `dateUnconfirmed`.

## Observability

None beyond the workflow's run log: the site has no analytics and GitHub Pages keeps no log the owner can read.

## Accessibility and motion

A skip link to the main content, `aria-hidden` on decorative canvases with a text alternative for the ECG trace,
reduced motion honoured by every animation, and canvases that stop drawing off screen. Without JavaScript the
numbers and the project descriptions are still in the HTML ([overview](overview.md#scripts-in-the-browser)).

## Personal data

[personal-data.md](personal-data.md).
