---
id: "pages"
name: "GitHub Pages"
description: "Serves the built site as a project site under /webpage."
kind: system
zone: "GitHub"
status: ok
evidence: document
checked: "2026-12-26"
repo: "webpage"
personal_data:
  - data: "WEB-PD-3"
    retention: "set by GitHub, not kept by the site"
    status: within
---
# GitHub Pages

## What it does

Serves `website/dist` as static files over HTTPS. It receives each visitor's connection data under GitHub's own policy.

## Where it runs

At GitHub; the address and the base path are `site` and `base` in `website/astro.config.mjs` ([deployment](../deployment.md)).

## Workflow

[A visitor reads a page](../runtime.md).

## Code

Not applicable: an outside service; the `github-pages` environment of the repository.

## Runbook

[Operations](../../operations/README.md): check a publish, take one back.
