---
flows:
  - name: "A pull request is checked"
    steps:
      - text: "The owner changes content or code on a branch and opens a pull request"
        components: ["owner", "content"]
        status: ok
      - text: "The workflow starts the build job for every pull request, whatever it touches"
        components: ["owner", "workflow"]
        status: ok
      - text: "The build job renders the CV, with a placeholder number when the pull request gets no secrets, and checks its fonts"
        components: ["workflow", "cv"]
        status: ok
      - text: "astro check, the offline tests and the build run; nothing is uploaded or deployed"
        components: ["workflow", "site", "content"]
        status: ok
  - name: "A change is published"
    steps:
      - text: "The owner merges the pull request into main once the build check is green"
        components: ["owner", "workflow"]
        status: ok
      - text: "The build job renders the CV with the number from the secret into the site's public files"
        components: ["workflow", "cv"]
        status: ok
      - text: "Astro reads the content and renders every page once into website/dist"
        components: ["workflow", "site", "content"]
        status: ok
      - text: "The deploy job publishes the Pages artifact"
        components: ["workflow", "pages"]
        status: ok
  - name: "A visitor reads a page"
    steps:
      - text: "The browser loads static HTML and CSS"
        components: ["visitor", "pages"]
        status: ok
      - text: "The browser loads the font stylesheet and files"
        components: ["visitor", "fonts"]
        status: ok
---
# Runtime flows

There is no runtime beyond the visitor's browser: the flows that matter are checking a pull request, publishing
`main` and reading a page. The header above lists their steps, the [project notebook](../index.html) draws them,
and `make docs` writes one diagram per flow into `docs/diagrams/`. The hand-drawn
[build and deploy](../diagrams/build-and-deploy.md) diagram shows the first two in one picture.

The triggers, the concurrency groups, the permissions and the timeouts of the workflow are in the
[overview](overview.md#runtime). A push to `main` that touches only documents starts nothing, so a change under
`docs/` alone does not redeploy the site.

In the browser the only code is small inline scripts ([overview](overview.md#scripts-in-the-browser)); none of
them sends a request.
