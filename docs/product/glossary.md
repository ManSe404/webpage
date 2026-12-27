# Glossary

| Word | Meaning here |
|---|---|
| Project | one piece of work shown on the site: a frontmatter-only Markdown file in `website/src/content/projects/` |
| Collection | a set of content files with a schema, declared in `website/src/content.config.ts`: `projects`, `experience`, `publications` |
| Honeycomb | the hexagon grid that lays out the dashboard's cells and the projects; placement is in `website/src/lib/honeycomb.ts` |
| Dashboard | the top of the home page: portrait, name and seven honeycomb cells, each opening a panel |
| Panel | what a dashboard cell opens in place: projects, career, research, tools, in progress |
| Popup | the five-line description a project cell opens; one project is linked by its anchor `#<group>-<id>` |
| Chosen work | the honeycomb of projects with a `home` rank on the home page |
| Lab | the page of three demos: a synthetic signal, a data platform and an AI system |
| Vitals monitor | the synthetic ECG along the bottom of the dashboard; not a real recording |
| Headline numbers | works, citations, h-index and first-author works, computed from the publication list |
| h-index | the largest h where h works each have at least h citations |
| Base | the path prefix of the project site, `/webpage`; `withBase()` adds it to every internal link |
| Share card | the link-preview image shown when the site is shared; it carries no photo |
