---
date: "2026-12-26"
problems:
  - id: "WEB-PR-1"
    kind: problem
    text: "People deciding whether to work with the owner need one public place that shows the work, the career, the skills and the research, readable on a phone in one visit."
    evidence: "the earlier hand-written site this one replaced, kept at the v1-legacy tag"
  - id: "WEB-PR-2"
    kind: problem
    text: "Numbers and content typed into pages drift from the lists under them."
    evidence: "roadmap F2: the hero counts were typed into profile.json while the research page counted the publication list"
quality_goals:
  - id: "WEB-QG-1"
    name: "Numbers cannot drift from the data"
    target: "every number a visitor reads is computed from the data files, except the years of experience"
    today: "computed in src/lib/research.ts and src/lib/dashboard.ts; the research numbers, the h-index and the CSV parser have tests"
    status: met
  - id: "WEB-QG-2"
    name: "A typo in content fails the build"
    target: "every content collection has a schema"
    today: "the three collections have Zod schemas; profile.json, skills.json, education.json and architectures.json have none"
    status: met
  - id: "WEB-QG-3"
    name: "Readable without JavaScript and on a phone"
    target: "every page shows its content without JavaScript and fits a phone screen"
    today: "nothing opens the built site in a browser; phone widths are checked by hand"
    status: "not measured"
constraints:
  - id: "WEB-CON-1"
    text: "The site is a GitHub Pages project site: every internal link and asset path carries the base prefix, added by withBase()."
  - id: "WEB-CON-2"
    text: "No UI framework and no client-side router: Astro components only, with astro as the single runtime dependency."
  - id: "WEB-CON-3"
    text: "The phone number exists only in the CV_PHONE repository secret and the published CV, never in a tracked file."
non_goals:
  - "An application: no server, no database, no forms, no tracking scripts."
  - "A blog or a CMS: content is edited as files and published by merging a pull request."
  - "A template for others: the repository holds one person's site."
open_questions:
  - id: "WEB-OQ-1"
    text: "Host the two font families with the site, so a visitor's IP address no longer reaches Google Fonts?"
    owner: "Stefan"
  - id: "WEB-OQ-2"
    text: "files/stefan_context.txt, a hand-kept summary of the profile: keep it, generate it from the site data, or move it out of the repository?"
    owner: "Stefan"
solutions:
  - problem: "WEB-PR-1"
    name: "A static Astro site on GitHub Pages, with a CV to download"
    status: confirmed
    components: ["site", "pages", "cv"]
  - problem: "WEB-PR-2"
    name: "Content as data files with schemas; numbers computed from them at build time and tested"
    status: confirmed
    components: ["content", "site", "workflow"]
---
# Vision

## Why

A personal portfolio and research site: one public place that shows the work (a short description per
project), the career, the skills and the peer-reviewed research, with a CV to download. It replaced an earlier
hand-written site.

## For whom

People deciding whether to work with the site's owner: clients, employers, collaborators and other researchers.
They read it in a browser, often on a phone, often once.

## What it promises

- **Content that cannot drift.** Projects, records and publications are files; pages are generated from them. The
  research page computes its numbers from the publication list, and so does the home dashboard, which also
  counts the projects, tools and career; only the years of experience are typed in.
- **A typo fails the build.** Every collection has a schema, so a broken frontmatter field never ships as an empty
  block.
- **Readable everywhere.** Static pages that work without JavaScript, apart from the home dashboard's panels,
  respect reduced motion and keep the animations off when they are not on screen.
- **One source for the CV.** The CV is rendered from one HTML file that mirrors the site data.

What the site offers, feature by feature, is in the [feature catalogue](features/README.md).

## What it is not

- Not an application: no server, no database, no forms, no tracking scripts in the code.
- Not a blog or a CMS: content is edited as files in the repository and published by merging a pull request into `main`.
- Not a template for others: the repository holds one person's site and nothing else.
