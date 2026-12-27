---
id: "fonts"
name: "Google Fonts"
description: "Serves the font stylesheet and files to the visitor's browser."
kind: system
zone: "Outside"
status: ok
evidence: document
checked: "2026-12-26"
repo: "webpage"
personal_data:
  - data: "WEB-PD-3"
    retention: "set by Google, not kept by the site"
    status: within
open: ["WEB-OQ-1"]
---
# Google Fonts

## What it does

Serves the two font families the pages use. It is the only request a page causes outside GitHub, and it sends the visitor's IP address to Google.

## Where it runs

At Google.

## Workflow

[A visitor reads a page](../runtime.md).

## Code

The stylesheet link in `website/src/layouts/Base.astro`.

## Runbook

Not applicable. Hosting the fonts with the site is an open question in the [vision](../../product/vision.md).
