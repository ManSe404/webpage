---
id: "content"
name: "Content"
description: "Projects as Markdown frontmatter, records as JSON and CSV, read at build time."
kind: store
zone: "Repository"
status: ok
evidence: code
checked: "2026-12-26"
repo: "webpage"
goals: ["WEB-QG-2"]
personal_data:
  - data: "WEB-PD-1"
    retention: "while the owner keeps it published"
    status: within
---
# Content

## What it does

Holds everything the site says: one frontmatter-only Markdown file per project, the profile, career, skills and education as JSON, and the publication list as CSV. Three collections have Zod schemas, so a value that breaks one fails the build. Fields: [content model](../../reference/data-model.md).

## Where it runs

Nowhere: files in the repository, read once per build.

## Workflow

[A change is published](../runtime.md); the stores are described in [data](../data.md).

## Code

`website/src/content/projects/`, `website/src/data/`, `website/src/content.config.ts`, `website/src/assets/`.

## Runbook

How to add a project or a publication: [development guide](../../guides/development.md) and [writing a project](../../guides/writing-a-project.md).
