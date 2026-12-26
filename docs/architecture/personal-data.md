---
data:
  - id: WEB-PD-1
    name: The owner's public profile
    category: name, portrait, email address, employment and education history, publications
    purpose: presenting the owner's work to clients, employers and researchers
    subjects: the owner of the site
    recipients: anyone who opens the site
    retention_target: while the owner keeps it published; git history keeps earlier versions
    protection: published on purpose by the person it describes; changed only through a pull request
    source: website/src/data/, website/src/content/projects/, files/cv/stefan-seman-cv.html, files/stefan_context.txt
  - id: WEB-PD-2
    name: The owner's phone number
    category: contact detail
    purpose: shown on the published CV only
    subjects: the owner of the site
    recipients: anyone who downloads the CV PDF
    retention_target: while the CV is published
    protection: kept in the CV_PHONE repository secret and filled in during the build; never in a tracked file, and the PDF is never committed
    source: the CV_PHONE secret, read by files/cv/render.sh
  - id: WEB-PD-3
    name: Visitor connection data
    category: IP address and browser headers
    purpose: none of the site's own; a side effect of serving pages and fonts
    subjects: visitors
    recipients: GitHub (Pages hosting) and Google (the font stylesheet and files)
    retention_target: not kept by the site; set by GitHub and Google
    protection: the site sets no cookies, has no forms, no analytics and no requests from page scripts
    source: website/src/layouts/Base.astro (the Google Fonts link); GitHub Pages
---

# Personal data

The site keeps no data about visitors: no forms, no cookies, no analytics, no storage in the browser and no
request from a page script. The personal data in the repository is the owner's own, published on purpose.

| Data | Whose | Where it lives | Who receives it |
|---|---|---|---|
| Name, portrait, email, career, education, publications | the owner | `website/src/data/`, `website/src/content/projects/`, `website/src/assets/`, `files/cv/stefan-seman-cv.html`, `files/stefan_context.txt` | every visitor |
| Phone number | the owner | the `CV_PHONE` repository secret only; `files/cv/render.sh` writes it into the CV PDF during the build | whoever downloads the CV |
| IP address and browser headers | visitors | nowhere in the site; GitHub Pages serves the pages and Google Fonts the fonts, each under its own policy | GitHub, Google |

Rules that follow, kept in [AGENTS.md](../../AGENTS.md): the phone number is never written into a tracked file
and a CV PDF is never committed. The project schema has fields for an organisation and a client
(`org`, `client` in `website/src/content.config.ts`) and none for a private person.

`files/stefan_context.txt` is a plain-text summary of the same public profile, kept by hand next to the site
and not used by the build. It holds no data beyond what the site shows, and it goes stale when the site data
changes.

**Open:** loading the fonts from Google sends each visitor's IP address to Google. Hosting the two font
families with the site would remove that; it is not planned yet.
