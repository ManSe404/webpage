---
disagreements: []
---
# Risks and technical debt

| Risk | What holds it today | Where the fix is tracked |
|---|---|---|
| A computed number is wrong | `website/tests/` pins the research numbers, the h-index and the CSV parser; CI runs them | the functions of `src/lib/dashboard.ts` that take collection entries have no test ([testing](../guides/testing.md#not-covered)) |
| A layout breaks on a phone and nobody sees it | checked by hand; `body` hides horizontal overflow, which also hides the mistake | [roadmap 2](../roadmap.md#2-a-mobile-design-of-its-own) |
| The phone number reaches a tracked file | the rule in [AGENTS.md](../../AGENTS.md); the CV source holds a placeholder and the PDF is not committed | nothing checks a commit for it |
| The CV drifts from the site data | the CV is one HTML file that mirrors the data by hand | [roadmap 5](../roadmap.md#5-cv-and-linkedin-brought-in-line) |
| A visitor's IP address reaches Google | none: the fonts load from Google Fonts | open question in the [vision](../product/vision.md) |
| A build differs between the laptop and CI | the lockfile, Node 24 in CI, WeasyPrint pinned in the workflow, the CV fonts shipped in `files/cv/fonts/` | Astro's upgrade is [roadmap F4](../roadmap.md#f4-upgrade-astro) |

## Technical debt

- `files/stefan_context.txt` is a hand-kept summary of the profile that no build reads; it goes stale when the
  site data changes ([roadmap 7](../roadmap.md#7-tests-one-command-per-verb-and-the-documentation-base-set)).
- `profile.json`, `skills.json`, `education.json` and `architectures.json` have no schema: a typo there is caught
  only where TypeScript infers the shape.
- `src/lib/vitals.ts` imports `./signal` without a file extension, so Node cannot load it and it has no test.
- The lab page's radio-group name carries a random suffix, so two builds of the same commit differ in that one
  page.
- The context, container and build-and-deploy diagrams are drawn by hand; nothing compares them with the
  component files in `components/`.
