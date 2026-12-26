# Development

## The loop

`npm run dev` in `website/` reloads on every change. Content lives under `website/src/` (see the
[content model](../reference/data-model.md)); changing what the site says should not need a component.

Before a commit, run what CI runs on every pull request:

```bash
make check        # from the root: astro check, the tests, the build and the docs overview
```

The same in `website/`: `npm run check && npm test && npm run build`. What the tests cover is in the
[testing guide](testing.md).

Watch the build output for `[timeline] UNCONFIRMED DATE` warnings: the career timeline
(`website/src/components/hive/HivePanels.astro`) prints one for every role in `experience.json` whose start
date is still a placeholder.

## Add a project

Copy one of the two templates into `website/src/content/projects/<id>.md`: the lead card for a
project with a `featured` position, the project card for the rest (they no longer stand for different cards).
[Writing a project](writing-a-project.md) says where each field shows. The frontmatter follows the `projects`
schema in `website/src/content.config.ts` (fields in the [content model](../reference/data-model.md#projects))
and is the whole project: the file has no body and the site has no page per project. The honeycomb cell and its
popup, on the home page when the category and `order` place it there and always on `/projects/`, and the
filter counts follow from it.

## Add a publication

Append a row to `website/src/data/publications.csv` with the columns
`year,title,venue,type,topic,role,citations,url`. Wrap any field that contains a comma in double quotes. Set
`role` to `First author` for the highlight chip. Refresh the `citations` column now and then; the research page
recomputes every number from the file, and so does the home dashboard. The counts in the root `README.md` are
typed in, so update them by hand.

## The CV

`files/cv/stefan-seman-cv.html` is the source and mirrors the site data, so a change in `website/src/data/` or in
a project file usually needs the same change there.

The PDF is not committed. CI renders it on every build with `files/cv/render.sh`, which fills the phone number
into the `{{CV_PHONE}}` and `{{CV_PHONE_TEL}}` placeholders from the `CV_PHONE` repository secret
([AGENTS.md](../../AGENTS.md)). To see the CV locally, or to have the dev server serve it, run from the
repository root:

```bash
cp files/cv/.env.example files/cv/.env   # once; put the real number in it, the file is not committed
bash files/cv/render.sh                  # writes website/public/files/stefan-seman-cv.pdf (ignored)
bash files/cv/render.sh out.pdf          # or anywhere else
```

The script needs WeasyPrint 69.0 (the version CI pins). The fonts come from `files/cv/fonts/`, so the result is the
same on any machine. Never write the number into a tracked file; to change it, update the secret
(`gh secret set CV_PHONE`) and your local `.env`.

The research figures in the CV come from Google Scholar, not from a hand-kept count; check the profile before
changing them.

## Conventions

- Internal links and asset paths go through `withBase()` from `website/src/lib/url.ts`.
- No UI framework and no client-side router; a script stays small and inline in its component, works without
  JavaScript (the dashboard panels are the exception: they stay closed and their cells link to a page) and
  respects `prefers-reduced-motion`.
- The repository is the public site and nothing else: `.gitignore` keeps agent and editor tooling, secrets and
  local environment files out.

## Documents

A change updates the documents it makes wrong in the same commit: the [architecture](../architecture/overview.md),
the [diagrams](../diagrams/) when the workflow or the parts change, the
[feature catalogue](../product/features/README.md) when a feature is added or changes status, and the pages
under [reference](../reference/). A rule that must hold from now on goes into [AGENTS.md](../../AGENTS.md); the
repository keeps no decision records.
