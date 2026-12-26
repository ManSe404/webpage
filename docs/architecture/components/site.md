---
id: "site"
name: "Astro project"
description: "Pages, components, layout and the modules that compute the numbers; built into static files."
kind: service
zone: "Repository"
status: ok
evidence: code
checked: "2026-12-26"
repo: "webpage"
goals: ["WEB-QG-1", "WEB-QG-3"]
links:
  - to: "content"
    what: "reads at build time, files"
---
# Astro project

## What it does

Renders every page once from the content: the home dashboard, the project honeycombs, the research page, the lab and the contact page. The numbers a visitor reads are computed in `src/lib/` (`research.ts` for the research page, `dashboard.ts` for the home dashboard), not typed in. Pages and components: [overview](../overview.md#building-blocks).

## Where it runs

At build time only, in the workflow's `build` job or locally (`make build`); the output is `website/dist/`. Nothing of it runs on a server; small inline scripts run in the visitor's browser.

## Workflow

[A change is published](../runtime.md).

## Code

`website/src/pages/`, `website/src/components/`, `website/src/layouts/`, `website/src/lib/`, `website/src/styles/`, `website/astro.config.mjs`; tests in `website/tests/`.

## Runbook

`make dev`, `make check`; [setup](../../guides/setup.md), [testing](../../guides/testing.md).
