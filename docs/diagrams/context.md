# Context

## Question

Who uses the site and what does it touch outside itself?

## Diagram

The site is static: after the deploy nothing of it runs except the small scripts in the visitor's browser.

```mermaid
flowchart LR
    usr_visitor(["Visitor<br/>client, employer, collaborator, researcher"])
    usr_owner(["Owner<br/>edits content through pull requests"])

    svc_site["Portfolio site<br/>static pages on GitHub Pages, project site under /webpage"]:::shipped

    ext_github["GitHub<br/>repository, pull requests, Actions, Pages"]
    ext_fonts["Google Fonts<br/>font stylesheet and files"]
    ext_profiles["Outside profiles and papers<br/>LinkedIn, GitHub, Google Scholar, ResearchGate, DOIs, project links"]

    usr_visitor -->|"reads pages and downloads the CV, HTTPS"| svc_site
    usr_visitor -->|"loads fonts, HTTPS"| ext_fonts
    usr_visitor -->|"follows links, HTTPS"| ext_profiles
    usr_owner -->|"opens and merges a pull request, git"| ext_github
    ext_github -->|"builds and publishes, Actions"| svc_site
    classDef shipped fill:#221a0f,stroke:#8ae0a3,stroke-width:2px,color:#f7f0e3
```

## Notes

Nothing on the site sends data anywhere: there are no forms, no analytics and no requests from page scripts.
The email link opens the visitor's own mail client. The same picture as components and links is in
[architecture/components/](../architecture/overview.md#components).
