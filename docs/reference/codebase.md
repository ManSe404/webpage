# Codebase map

```text
README.md                     the profile, the featured projects, how the repository is laid out
AGENTS.md                     the rules anyone changing the site must keep
Makefile                      one command per verb: install, lint, typecheck, test, build, check, dev, docs, docs-check
.gitignore                    keeps agent and editor tooling, secrets, build output and local environment files out
.github/workflows/
  deploy-website.yml          checks, tests and builds every pull request; deploys to Pages on a push to main or a manual run
files/
  cv/stefan-seman-cv.html     source of the CV; the phone number is a placeholder
  cv/render.sh                renders the CV with WeasyPrint, phone number from CV_PHONE (CI secret or cv/.env)
  cv/.env.example             the one setting render.sh reads
  cv/fonts/                   Fira Sans and Fira Mono files the CV loads, with their OFL licence
  stefan_context.txt          plain-text summary of the site data, for reuse elsewhere; kept by hand
website/                      the Astro project
  .gitignore                  node_modules, dist and .astro
  astro.config.mjs            site, base (/webpage), trailing slash, directory build format
  package.json                scripts dev, build, preview, check, test; astro as the only runtime dependency
  package-lock.json           the lockfile CI installs from with npm ci
  tsconfig.json               Astro's strict TypeScript settings
  README.md                   commands, where content lives, how to add a project or a publication
  tests/                      offline tests run by node --test: csv, publications (h-index and the tracked list), research (the research page's numbers), signal, honeycomb
  public/
    files/                    the CV PDF the site links, rendered there by files/cv/render.sh (not committed)
    images/                   site icon (favicon.svg; favicon.png and apple-touch-icon.png are renders of it) and the link-preview card share-card.jpg (a render of docs/design/visuals/share-card.html)
  src/
    content.config.ts         the four content collections and their schemas
    content/projects/         one Markdown file per project, frontmatter only
    data/                     profile, experience, skills, education (JSON); publications (CSV)
    assets/                   images optimised at build time (the portrait)
    layouts/Base.astro        HTML shell: meta tags, JSON-LD, fonts, navigation, footer, scroll reveal
    pages/
      index.astro             home page: dashboard, the Chosen work honeycomb, contact
      projects/index.astro    every project in one big honeycomb, with field and type-of-work filters
      research.astro          publications and the numbers derived from them (computed in lib/research.ts)
      contact.astro           the contact page: email card (send, copy, CV), profiles, what to write about
      lab.astro               the lab page: three demos behind tabs, each with an address (#signal, #data-platform, #ai-system)
    components/
      hive/HiveDashboard.astro home dashboard: portrait, name, tagline and actions, the honeycomb, the panels, and the vitals monitor as a full-width line at the bottom; seven honeycomb cells with count-up numbers, deep links that open a panel
      hive/HivePanels.astro   the panel each cell opens: featured projects, the career timeline (newest first), research (four figures, the most cited as ranked cards), skills, in progress, contact
      hive/VitalsMonitor.astro a sweeping synthetic ECG with heart rate and HRV computed from its beats, linking to the lab; a small `strip` or a full-width `line` under a one-line header (the dashboard); with `pulse`, each beat lights one or two random on-screen cells marked `data-beat` (dashboard and Chosen work)
      hive/ProjectHive.astro  a honeycomb of projects with a popup per project; used by the home page and /projects/
      hive/ProjectDetails.astro one project's five-line description (summary, result, role, stack, company, link); the popups and the Projects panel rows
      lab/Lab.astro           the lab's three tabs (Signal processing, Data platform, AI system), picked by the address too
      lab/SignalLab.astro     synthetic ECG-like signal, filter and peak detection with sliders, live numbers, donut
      lab/ArchitectureLab.astro data platform and AI system diagrams with a switch (hidden with `bare`, where the lab's tabs drive it); draws each with lab/ArchDiagram.astro
      Section.astro           section wrapper with eyebrow, title and lede
      Nav.astro               menu (Home, Projects, Research, Lab with a dropdown of the demos, Contact), CV download, mobile toggle
      Footer.astro            footer links
      EcgTrace.astro          animated ECG trace on a canvas (the contact page's card)
      NodeField.astro         animated node-and-edge field behind the top of the dashboard: at most one screen high, 1x resolution, 30 frames a second
    lib/
      honeycomb.ts            honeycomb placement (cell position, row tracks, columns), shared by the dashboard and the project honeycombs, server and browser
      vitals.ts               the monitor's synthetic heart: R-peak times, signal value, heart rate and HRV, the sweep sizes (strip, line), the first window and the SVG path
      lab.ts                  the lab's demos in tab order (address, label, panel, diagram), read by the lab tabs and the menu
      signal.ts               pure functions behind the signal lab: generation, filtering, peak detection, scoring, plot paths
      url.ts                  withBase(): prefixes paths with the configured base
      dashboard.ts            reduces the collections to the dashboard's numbers and panels (h-index, a role's length, what is in progress, a project's result and attribution); also used by lib/research.ts, HivePanels, ProjectHive, ProjectDetails and projects/index.astro
      research.ts             the research page's numbers: the list newest first, works per year, research areas, works, citations, h-index, first-author works
      csv.ts                  small RFC 4180 CSV parser for publications.csv
    styles/global.css         shared styles and design tokens
docs/                         this documentation
  README.md                   the index and reading order
  index.html                  the project notebook, generated by make docs; never edited by hand
  product/                    vision.md, users-and-problems.md, glossary.md, features/README.md (the feature catalogue)
  roadmap.md                  fixes and planned work
  design/visuals/             the link-preview card and its source
  architecture/               overview.md, components/ (one file per part), runtime.md, data.md, deployment.md, crosscutting.md, personal-data.md, risks.md
  diagrams/                   context, container, build and deploy (Mermaid, by hand); flow-*.md generated from runtime.md
  adr/                        no decision records; the rules are in AGENTS.md
  reference/                  this map, the content model, configuration.md, cli.md, api.md (not applicable)
  guides/                     setup, development, testing, release, writing a project
  operations/                 publishing, taking a publish back, postmortems/
```

Generated and not committed: `website/node_modules/`, `website/dist/`, `website/.astro/`.

Entry points: the five files under `website/src/pages/`, one route each: `/`, `/projects/`, `/research/`, `/lab/` and `/contact/`.
