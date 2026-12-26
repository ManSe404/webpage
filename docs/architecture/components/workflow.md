---
id: "workflow"
name: "Check and deploy workflow"
description: "The one GitHub Actions workflow: checks every pull request, publishes main to GitHub Pages."
kind: ops
zone: "GitHub"
status: ok
evidence: code
checked: "2026-12-26"
repo: "webpage"
links:
  - to: "cv"
    what: "renders the CV with the CV_PHONE secret, bash"
  - to: "site"
    what: "type-checks, tests and builds, npm"
  - to: "pages"
    what: "uploads website/dist and deploys, Pages artifact"
personal_data:
  - data: "WEB-PD-2"
    retention: "while the CV is published"
    status: within
---
# Check and deploy workflow

## What it does

The `build` job installs, renders the CV and checks its fonts, runs `astro check`, the tests, the build and the docs check; on a push to `main` or a manual run it uploads `website/dist` and the `deploy` job publishes it. `build` is a required check on `main`. Triggers and permissions: [overview](../overview.md#runtime).

## Where it runs

On GitHub Actions (`ubuntu-latest`, Node 24), for every pull request, a push to `main` that touches `website/`, `files/cv/` or the workflow, and a manual run.

## Workflow

[A pull request is checked](../runtime.md) and [A change is published](../runtime.md); drawn in [build and deploy](../../diagrams/build-and-deploy.md).

## Code

`.github/workflows/deploy-website.yml`; the same steps locally are the root `Makefile` targets.

## Runbook

[Operations](../../operations/README.md).
