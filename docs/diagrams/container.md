# Containers

## Question

Which parts make up the repository and where does each one run?

## Diagram

There is one deployable, the Astro project in `website/`; the CV is rendered from `files/cv/` by the build job,
with the phone number from a secret.

```mermaid
flowchart TB
    subgraph repo["Repository"]
        direction TB
        st_content["Content<br/>Markdown frontmatter, JSON, CSV"]:::shipped
        svc_site["Astro project<br/>website/: pages, components, layout, styles, content.config.ts"]:::shipped
        st_public["Static files<br/>website/public/: favicon, social image"]:::shipped
        job_cv["CV source<br/>files/cv/: HTML, fonts, render.sh"]:::shipped
        job_workflow["Workflow<br/>.github/workflows/deploy-website.yml"]:::shipped
    end

    st_secret[("Secret CV_PHONE<br/>GitHub Actions secret")]
    ext_actions["GitHub Actions<br/>job build: npm ci, WeasyPrint, astro check, tests, astro build; job deploy: main only"]
    ext_pages["GitHub Pages<br/>serves website/dist"]
    usr_visitor(["Visitor's browser<br/>HTML, CSS, small inline module scripts"])

    svc_site -->|"reads at build time, files"| st_content
    svc_site -->|"copies as is, files"| st_public
    ext_actions -->|"renders the CV, bash and WeasyPrint"| job_cv
    ext_actions -->|"reads the phone number, secret"| st_secret
    job_workflow -->|"defines the jobs, YAML"| ext_actions
    ext_actions -->|"checks, tests and builds, npm"| svc_site
    ext_actions -->|"publishes website/dist, Pages artifact"| ext_pages
    usr_visitor -->|"reads pages, HTTPS"| ext_pages
    classDef shipped fill:#221a0f,stroke:#8ae0a3,stroke-width:2px,color:#f7f0e3
```

## Notes

| Container | Technology | Runs where | Doc |
|---|---|---|---|
| Astro project | Astro 5, TypeScript, plain CSS | at build time, in GitHub Actions or locally | [overview](../architecture/overview.md) |
| Content | Markdown, JSON, CSV checked by Zod schemas | read at build time | [data model](../reference/data-model.md) |
| Workflow | GitHub Actions, Node 24, WeasyPrint 69.0 | on every pull request; on a push to `main` that touches `website/`, `files/cv/` or the workflow; on a manual run | [build and deploy](build-and-deploy.md) |
| Published site | static HTML and CSS | GitHub Pages | [overview](../architecture/overview.md#context) |
| CV | HTML rendered to PDF with WeasyPrint, phone number from the `CV_PHONE` secret | in the build job; locally with `files/cv/render.sh` | [development](../guides/development.md#the-cv) |

Each part has its own file in [architecture/components/](../architecture/overview.md#components).
