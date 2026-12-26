# Data

The site has no database and keeps nothing at run time. Its data is files in the repository, read once per build.

| Store | Where | Format | Written by | Read by |
|---|---|---|---|---|
| Projects | `website/src/content/projects/*.md` | Markdown frontmatter, Zod schema | the owner | the `projects` collection |
| Career | `website/src/data/experience.json` | JSON, Zod schema | the owner | the `experience` collection |
| Publications | `website/src/data/publications.csv` | CSV (RFC 4180), Zod schema | the owner | the `publications` collection, through `src/lib/csv.ts` |
| Profile, skills, education, lab diagrams | `website/src/data/*.json` | JSON, no schema | the owner | imported by the pages and components |
| CV source | `files/cv/stefan-seman-cv.html` | HTML with a placeholder phone number | the owner | `files/cv/render.sh` |
| Build output | `website/dist/`, `website/public/files/` (the CV PDF) | static files | the build | GitHub Pages; never committed |

Every field is in the [content model](../reference/data-model.md). Numbers are derived, never stored: the
research page's in `website/src/lib/research.ts`, the home dashboard's in `website/src/lib/dashboard.ts`.

There are no migrations and no backups of their own: git is the history of every store. Whose personal data
these files hold is in [personal data](personal-data.md).
