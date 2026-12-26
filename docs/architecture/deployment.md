# Deployment

One deployable: the Astro project in `website/`, built into static files and served by GitHub Pages as a project
site.

| What | Value | Where it is set |
|---|---|---|
| Host | the GitHub Pages host of the account | `site` in `website/astro.config.mjs` |
| Base path | `/webpage`, the repository name | `base` in `website/astro.config.mjs`; `withBase()` in `website/src/lib/url.ts` adds it to every internal link |
| Build | `astro build` into `website/dist/`, directory format | `website/astro.config.mjs`, `website/package.json` |
| Runner | `ubuntu-latest`, Node 24, WeasyPrint 69.0 for the CV | `.github/workflows/deploy-website.yml` |
| Environment | `github-pages`; only the `deploy` job may write to Pages | the workflow's permissions |
| Secret | `CV_PHONE`, read only while the CV is rendered | the repository's Actions secrets |

There is one environment and no staging: a pull request is built and checked but never published, and a merge
into `main` is the release ([release guide](../guides/release.md)). Moving to another repository name or a custom
domain means changing `site` and `base`. How to publish, check and take back a publish is in
[operations](../operations/README.md); the steps are drawn in [build and deploy](../diagrams/build-and-deploy.md).
