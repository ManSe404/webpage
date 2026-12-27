---
id: "owner"
name: "Owner"
description: "The person the site describes; changes it through pull requests."
kind: user
zone: "Outside"
status: ok
evidence: document
checked: "2026-12-26"
repo: "webpage"
links:
  - to: "content"
    what: "edits content files, git"
  - to: "workflow"
    what: "opens and merges a pull request, GitHub"
---
# Owner

## What it does

Edits the content files, opens a pull request, merges it when the `build` check is green, and looks at the published site.

## Where it runs

On their own machine and on GitHub.

## Workflow

[A change is published](../runtime.md).

## Code

Not applicable: not code.

## Runbook

[Development guide](../../guides/development.md), [release](../../guides/release.md), [operations](../../operations/README.md).
