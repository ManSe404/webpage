# Agent instructions

The public portfolio and research site: an Astro project in `website/`, published to GitHub Pages. How it is
built is in the [documentation](docs/README.md); the commands and conventions are in the
[development guide](docs/guides/development.md). Rules for agents live in this file: `.gitignore` keeps
`CLAUDE.md` and other tooling files out of the repository on purpose.

## Rules

- Content lives in data files read at build time: projects as Markdown frontmatter in
  `website/src/content/projects/`, records as JSON and CSV in `website/src/data/`. Change content there, not in
  components; compute numbers from the data instead of typing them in; every collection keeps its schema in
  `website/src/content.config.ts`.
- A project is frontmatter only: no Markdown body and no `/projects/<id>/` page. It shows as a honeycomb cell
  whose popup carries five short lines, and one project is linked by its popup anchor `#<group>-<id>`.
- No date shows on a project: the popup's Company / client line is "org · with client". Keep `period` in the
  project files; it decides what is in progress.
- The phone number exists only in the `CV_PHONE` repository secret and in the published CV. Never write it into
  a tracked file and never commit a CV PDF; `files/cv/render.sh` fills it in during the build.
- Every pull request runs the `build` job, a required check on `main`: the `pull_request` trigger in
  `.github/workflows/deploy-website.yml` keeps no paths filter. Renaming the job means changing the required
  check on GitHub in the same change.
- The `push` trigger on `main` keeps its paths filter (`website/**`, `files/cv/**`, the workflow), so a change to
  documents alone does not redeploy the site.
- `make check` runs what CI runs (type check, tests, build, docs overview); a number the site computes gets a
  test in `website/tests/` ([testing guide](docs/guides/testing.md)).
- `docs/index.html` is generated from `docs/` by `make docs`: never edit it by hand, and rebuild it in the same
  commit as a change under `docs/`.
- A rule that must hold from now on goes into this file; the repository keeps no decision records.
