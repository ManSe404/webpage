---
project: Portfolio site
prefix: WEB
valid_as_of: 2026-12-26
owner: Stefan Seman
---

# Documentation

This repository is a personal portfolio and research website, a static Astro site in `website/` published to
GitHub Pages. Work on it continues: the [roadmap](roadmap.md) lists the fixes and the planned items.

Read in this order:

| # | Document | What it answers | Status | Last checked |
|---|---|---|---|---|
| 0 | [index.html](index.html) | All of the below on one generated page (`make docs`); never edited by hand | current | 2026-12-26 |
| 1 | [product/vision.md](product/vision.md) | Why the site exists, for whom, what it is not | current | 2026-11-16 |
| 2 | [product/features/README.md](product/features/README.md) | What the site offers, feature by feature, with status and where each lives in the code | current | 2026-11-22 |
| 3 | [roadmap.md](roadmap.md) | The fixes the code needs and what comes next, in priority order | current | 2026-12-26 |
| 4 | [guides/setup.md](guides/setup.md) | How to install, run and build it | current | 2026-11-22 |
| 5 | [architecture/overview.md](architecture/overview.md) | How it is built: content, pages, components, CI and deploy | current | 2026-11-22 |
| 6 | [diagrams/context.md](diagrams/context.md) | Who uses the site and what it touches outside itself | current | 2026-12-26 |
| 7 | [diagrams/container.md](diagrams/container.md) | The parts of the repository and where each one runs | current | 2026-12-26 |
| 8 | [diagrams/build-and-deploy.md](diagrams/build-and-deploy.md) | How content becomes the published site | current | 2026-12-26 |
| 9 | [reference/data-model.md](reference/data-model.md) | Where each piece of content lives and its fields | current | 2026-11-22 |
| 10 | [reference/codebase.md](reference/codebase.md) | Where each part lives in the code | current | 2026-11-22 |
| 11 | [guides/development.md](guides/development.md) | The dev loop, adding a project or a publication, the CV | current | 2026-11-22 |
| 12 | [guides/writing-a-project.md](guides/writing-a-project.md) | The two project templates, where each field of a project shows, and what is known about lengths | current | 2026-11-16 |
| 13 | [design/visuals/README.md](design/visuals/README.md) | The link-preview card shown when the site is shared, its source and how to rebuild it | current | 2026-11-19 |
| 14 | [guides/testing.md](guides/testing.md) | What the checks and tests cover, what they leave out, how to add a test | current | 2026-12-26 |
| 15 | [architecture/personal-data.md](architecture/personal-data.md) | Whose personal data the site holds and who receives it | current | 2026-12-26 |
| 16 | [operations/README.md](operations/README.md) | Publishing, checking a publish, taking one back, what to do when the build fails | current | 2026-12-26 |
| 17 | [product/users-and-problems.md](product/users-and-problems.md) | Who reads the site and what brings them | current | 2026-12-26 |
| 18 | [product/glossary.md](product/glossary.md) | The words: project, collection, honeycomb, panel, popup, base | current | 2026-12-26 |
| 19 | [architecture/components/](architecture/overview.md#components) | One file per part: what it does, where it runs, its code and how it is operated | current | 2026-12-26 |
| 20 | [architecture/runtime.md](architecture/runtime.md) | The three flows: a pull request is checked, a change is published, a visitor reads a page | current | 2026-12-26 |
| 21 | [architecture/data.md](architecture/data.md) | The stores: which files hold what, who writes and reads them | current | 2026-12-26 |
| 22 | [architecture/deployment.md](architecture/deployment.md) | Where the site runs and where each deployment value is set | current | 2026-12-26 |
| 23 | [architecture/crosscutting.md](architecture/crosscutting.md) | Security, errors, observability, accessibility | current | 2026-12-26 |
| 24 | [architecture/risks.md](architecture/risks.md) | What could go wrong, what holds it, and the debt | current | 2026-12-26 |
| 25 | [reference/configuration.md](reference/configuration.md) | Every setting, where it is set and what reads it | current | 2026-12-26 |
| 26 | [reference/cli.md](reference/cli.md) | The make targets | current | 2026-12-26 |
| 27 | [reference/api.md](reference/api.md) | Not applicable: no API | current | 2026-12-26 |
| 28 | [guides/release.md](guides/release.md) | How a change reaches the published site | current | 2026-12-26 |
| 29 | [operations/postmortems/](operations/postmortems/README.md) | None so far | current | 2026-12-26 |
| 30 | [../AGENTS.md](../AGENTS.md) | The rules anyone changing the site must keep | current | 2026-12-10 |

The diagrams `diagrams/flow-*.md` are written by `make docs` from the flows in `architecture/runtime.md`; they are
never edited by hand.

`website/README.md` is the short guide next to the code: commands and where content lives.

**Layout.** `product/` says why and what, `roadmap.md` what comes next, `architecture/` how it is built,
`diagrams/` holds the Mermaid diagrams, `reference/` what exists and can be checked against the code, `guides/`
how to do things, `operations/` how the site is published and taken back. `adr/` holds no decision records: the rules every change must keep are in `AGENTS.md`. A change
updates the documents it makes wrong in the same commit.
