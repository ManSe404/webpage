---
id: "cv"
name: "CV renderer"
description: "Renders the CV from one HTML file to a PDF, filling in the phone number from a secret."
kind: ops
zone: "Repository"
status: ok
evidence: code
checked: "2026-12-26"
repo: "webpage"
personal_data:
  - data: "WEB-PD-1"
    retention: "while the owner keeps it published"
    status: within
  - data: "WEB-PD-2"
    retention: "while the CV is published"
    status: within
---
# CV renderer

## What it does

`files/cv/render.sh` renders `files/cv/stefan-seman-cv.html` with WeasyPrint into `website/public/files/`, where the site links it, and fills in the phone number from `CV_PHONE`. The PDF is never committed. Details: [overview](../overview.md#the-cv).

## Where it runs

In the workflow's `build` job; locally with `files/cv/render.sh` and an uncommitted `files/cv/.env`.

## Workflow

[A change is published](../runtime.md).

## Code

`files/cv/`.

## Runbook

[Development guide](../../guides/development.md#the-cv); a failed render is in [operations](../../operations/README.md#when-the-build-fails).
