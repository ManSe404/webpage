# Architecture overview

A static site built with [Astro](https://astro.build/) from the `website/` folder. All content is read from files
at build time; the output is plain HTML and CSS with a few small inline scripts, published to GitHub Pages. The
[context](../diagrams/context.md) and [container](../diagrams/container.md) diagrams show who uses it and what
it is made of; the pipeline is drawn in [build-and-deploy](../diagrams/build-and-deploy.md). What the site
offers is listed in the [feature catalogue](../product/features/README.md).

## Context

- **Source.** `website/` holds the Astro project. `files/` holds the CV source and its PDF, outside the build.
- **Build.** `astro build` renders every page once and writes `website/dist/`. Nothing runs on a server.
- **Hosting.** GitHub Pages serves the output as a project site: `astro.config.mjs` sets `site` to the GitHub
  Pages host and `base` to `/webpage`, the repository name.
- **Outside services.** Visitors' browsers load the fonts from Google Fonts (`Base.astro`). Links point to
  external profiles and DOIs; nothing else is fetched.

## Goals

- Content changes without touching a component: projects are Markdown files of frontmatter, records are JSON
  and CSV.
- Numbers are computed from the data, so they cannot drift from it: the research page counts the publication
  list in `src/lib/research.ts`, and the home dashboard reduces the projects, career, education and publication
  files in `src/lib/dashboard.ts`. Only the years of experience are typed into `profile.json`.
- A typo in content fails the build instead of rendering an empty page: every collection has a Zod schema.
- Pages work without JavaScript, except the dashboard panels, which stay closed (their cells link to a page
  instead); animations respect `prefers-reduced-motion`.

## Constraints

- Every internal link and asset path must carry the `base` prefix. `withBase()` in `src/lib/url.ts` adds it.
  With `trailingSlash: 'ignore'` Astro keeps `base` as written, so `BASE_URL` is `/webpage`; `withBase()`
  strips a trailing slash first, so it works either way.
- No UI framework and no client-side router: Astro components only, with `astro` as the single runtime
  dependency.
- Moving to another repository name or a custom domain means changing `site` and `base` in `astro.config.mjs`.
  The project files have no Markdown body, so no internal link is written by hand outside `withBase()`.

## Components

One file per part in `components/`, with what it does, where it runs, its code and how it is operated; the
[project notebook](../index.html) draws them and their links.

| Component | What it is |
|---|---|
| [Visitor](components/visitor.md) | a client, employer, collaborator or researcher reading the site |
| [Owner](components/owner.md) | the person the site describes; changes it through pull requests |
| [Content](components/content.md) | projects as Markdown frontmatter, records as JSON and CSV |
| [Astro project](components/site.md) | pages, components, layout and the modules that compute the numbers |
| [CV renderer](components/cv.md) | the CV from one HTML file to a PDF |
| [Check and deploy workflow](components/workflow.md) | the one GitHub Actions workflow |
| [GitHub Pages](components/pages.md) | serves the built site |
| [Google Fonts](components/fonts.md) | serves the fonts to the visitor's browser |

The other architecture documents: [runtime](runtime.md), [data](data.md), [deployment](deployment.md),
[crosscutting](crosscutting.md), [personal data](personal-data.md), [risks](risks.md).

## Building blocks

### Content (`website/src/content.config.ts`)

Three content collections, each with a schema (fields in [data-model](../reference/data-model.md)):

| Collection | Loader | Source |
|---|---|---|
| `projects` | `glob` over Markdown | `src/content/projects/*.md`: frontmatter only; the files have no body |
| `experience` | `file` | `src/data/experience.json` |
| `publications` | `file` with a CSV parser | `src/data/publications.csv`, parsed by `src/lib/csv.ts`; the id is a slug of year, venue and title |

`profile.json`, `skills.json` and `education.json` in `src/data/` are imported directly by
the pages and components that need them.

### Pages (`website/src/pages/`)

| Route | File | What it renders |
|---|---|---|
| `/` | `index.astro` | The dashboard (portrait, name, tagline and actions beside seven honeycomb cells, a synthetic heartbeat along its bottom that lights random cells on each beat, each opening a panel, except Lab and Contact, which open their pages), the Chosen work honeycomb (the eight projects with a `home` rank, in that order, a popup per project) |
| `/projects/` | `projects/index.astro` | Every project in one big honeycomb (six cells per row on wide screens), clustered by field (AI, Data & analytics, Software & research) and coloured by it, each cell opening a popup, with field and type-of-work filters that combine and run in the browser |
| `/lab/` | `lab.astro` | Three demos behind tabs: a synthetic signal, a data platform and an AI system; the address picks the tab (`#signal`, `#data-platform`, `#ai-system`), which is where the menu's Lab dropdown links |
| `/contact/` | `contact.astro` | Where to write: the email with send, copy and CV, the four profiles, and what to write about; every value from `profile.json` |
| `/research/` | `research.astro` | The publication list, works per year, research areas, and headline numbers computed from the list: works, total citations, h-index, first-author count |

### Layout and components

- `src/layouts/Base.astro`: the HTML shell for every page: title and description (from `profile.json` unless a
  page passes its own), canonical URL, Open Graph and Twitter card tags, a schema.org `Person` in JSON-LD, the
  fonts, navigation, footer and the scroll-reveal script.
- `src/components/hive/`: `HiveDashboard` (the dashboard and its cells), `HivePanels` (the panel each cell
  opens, the career timeline among them), `ProjectDetails` (one project's five-line description), `VitalsMonitor` (the sweeping synthetic ECG with
  heart rate and HRV along the bottom of the dashboard, lighting random honeycomb cells on each beat, from `src/lib/vitals.ts`) and `ProjectHive` (a honeycomb of projects with
  a popup per project, used by the home page and `/projects/`).
- `src/components/`: `Section`, `Nav`, `Footer`, and two canvas animations, `EcgTrace` and
  `NodeField`. See the [codebase map](../reference/codebase.md).
- `src/styles/global.css`: the shared styles and design tokens.

### Scripts in the browser

The only JavaScript is small inline scripts: the vitals monitor's sweep, the ECG canvas on the contact page and the node field, scroll reveals, the dashboard's
cells, panels, deep links and count-up numbers, the project honeycombs' popups and their re-packing after a
filter (the `phive:relayout` event), the navigation toggle and sticky state, and the field and type-of-work filters on
`/projects/`. The rows inside the panels open with native `<details>`, without
a script. Without JavaScript the dashboard's numbers are still in the HTML and each cell links to a page; the
panels stay hidden; every project popup shows as a list under its honeycomb, and each project cell links to its
entry. The canvases stop drawing when off screen or when the tab is hidden.

## Runtime

There is no runtime beyond the browser. The flow that matters is check, build and deploy, all in
`.github/workflows/deploy-website.yml` ("Website (check + deploy)"), the only workflow:

| Event | What runs |
|---|---|
| Every pull request, whatever it touches | The build job: `npm ci`, render the CV (WeasyPrint, `CV_PHONE` secret, a placeholder number when the pull request gets no secrets) and check its fonts, `npm run check` (astro check), `npm test`, `npm run build`, the docs check. Nothing is uploaded or deployed. |
| Push to `main` touching `website/`, `files/cv/` or the workflow | The same checks and build, then `website/dist` is uploaded as the Pages artifact and the deploy job publishes it to the `github-pages` environment. |
| Manual run (`workflow_dispatch`) | The same as a push to `main`. |

- `build` is a required check on `main`, which is why every pull request runs it: a pull request that skipped it
  could not be merged. The rule matches the job by name.
- The build job runs on Node 24, with the npm cache keyed on `website/package-lock.json`, in `website/`.
- The workflow's default permission is `contents: read`; only the deploy job gets `pages: write`,
  `id-token: write` and `actions: read`.
- Each job has a 10-minute timeout.
- Pull-request runs share one concurrency group per branch ref and a newer run cancels an older one. Every other
  run joins the `pages` group and is never cancelled midway, so Pages is not left half-published.

## Crosscutting

- **Build-time checks.** Schema errors in any collection fail the build. The career timeline
  (`components/hive/HivePanels.astro`) prints a warning for every role marked `dateUnconfirmed` in
  `experience.json`, so a placeholder date is visible in every build log.
- **Accessibility.** A skip link to the main content, `aria-hidden` on decorative canvases with a text
  alternative for the ECG trace, and reduced motion honoured by every animation.
- **What is public.** Everything in the repository is published or readable on GitHub. `.gitignore` keeps agent
  and editor tooling, secrets and build output out.

## The CV

`files/cv/stefan-seman-cv.html` is the source of the CV; it mirrors the site data. The build job renders it to
`website/public/files/stefan-seman-cv.pdf`, where `profile.json` links it, with `files/cv/render.sh` and WeasyPrint,
filling in the phone number from the `CV_PHONE` secret; the PDF is never committed, so the number is only in the
published CV. Pull requests that get no secrets (forks, Dependabot) render it with a placeholder number; a push to
`main` without the secret fails. The Fira fonts ship in `files/cv/fonts/` and are loaded with `@font-face`, so the
laptop and CI produce the same PDF, and the build fails when the PDF embeds any other font. Rendering it locally is
in [development](../guides/development.md#the-cv).

## Earlier version

The hand-written site this replaced is not in the working tree; it is kept at the `v1-legacy` tag.

## Open

- WeasyPrint is not declared anywhere in the repository; which version renders the CV is not recorded.
- What the tests leave out is listed in the [testing guide](../guides/testing.md#not-covered): the functions
  of `src/lib/dashboard.ts` that take collection entries, `src/lib/vitals.ts` and the pages in a browser.
- With JavaScript, a link to one project (`#<group>-<id>`) does not open its popup: `ProjectHive.astro` does
  not read the address, so a single project cannot be linked to.
- `body` has `overflow-x: hidden` in `global.css`, so content wider than the screen is cut off instead of
  scrolling, which hides layout mistakes on narrow screens; grids use `minmax(min(…, 100%), 1fr)` so they fit
  ([roadmap F1](../roadmap.md#f1-featured-cards-cut-off-on-phones)).
