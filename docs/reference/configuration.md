# Configuration

The site reads no environment variable at build time or in the browser, apart from Astro's own `BASE_URL`.
Everything that can be set:

| Setting | Where | Default | Read by | What it does |
|---|---|---|---|---|
| `site` | `website/astro.config.mjs` | the GitHub Pages host of the account | Astro | the host in canonical and share URLs |
| `base` | `website/astro.config.mjs` | `/webpage` | Astro; `withBase()` in `website/src/lib/url.ts` through `import.meta.env.BASE_URL` | the path prefix of every link and asset |
| `trailingSlash`, `build.format` | `website/astro.config.mjs` | `ignore`, `directory` | Astro | one folder with an `index.html` per page |
| `CV_PHONE` | the repository's Actions secret in CI; an uncommitted `files/cv/.env` locally (`files/cv/.env.example` is the placeholder) | none: a push to `main` fails without it; a pull request without secrets renders a placeholder | `files/cv/render.sh` | the phone number in the CV PDF, and nowhere else |
| `DOCS_PAGE_REV` | the root `Makefile` | a pinned commit of the generator | `make docs`, `make docs-check` | which version of the notebook generator draws `docs/index.html` |
| `XDG_CACHE_HOME` | the environment | `$HOME/.cache` | the root `Makefile` | where the generator is cached |
| Node version | `.github/workflows/deploy-website.yml` | 24 | the `build` job | the Node that checks, tests and builds |
| WeasyPrint version | `.github/workflows/deploy-website.yml` | 69.0 | the `build` job | the renderer of the CV |

Content is not configuration: it is in `website/src/data/` and `website/src/content/` ([content model](data-model.md)).
