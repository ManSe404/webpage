# Check, build and deploy

## Question

How do the content files become the published site?

## Diagram

Astro reads everything at build time, and the one GitHub Actions workflow,
`.github/workflows/deploy-website.yml`, checks every pull request and publishes `main` to GitHub Pages.

```mermaid
flowchart LR
    subgraph repo["Repository"]
        direction TB
        st_projects["Projects<br/>website/src/content/projects/*.md, frontmatter only"]
        st_records["Records<br/>website/src/data/*.json: profile, experience, skills, education"]
        st_publications["Publications<br/>website/src/data/publications.csv"]
        svc_site["Site source<br/>website/src: pages, components, layouts, styles, assets"]
        st_public["Static files<br/>website/public/: favicon, social image"]
        job_cv["CV<br/>files/cv/: source, fonts, render.sh"]
    end

    st_secret[("Secret CV_PHONE<br/>GitHub Actions secret")]

    subgraph actions["GitHub Actions: Website (check + deploy)"]
        direction TB
        job_trigger{{"Trigger<br/>any pull request, a push to main touching website/, files/cv/ or the workflow, or a manual run"}}
        job_build["build job<br/>Node 24: npm ci, render the CV with WeasyPrint, astro check, tests, astro build, docs check"]
        job_pr(["Pull request<br/>stops here"])
        job_artifact["Pages artifact<br/>website/dist"]
        job_deploy["deploy job<br/>actions/deploy-pages"]
        job_trigger -->|"starts"| job_build
        job_build -->|"on a pull request, ends"| job_pr
        job_build -->|"on a push to main or a manual run, uploads"| job_artifact
        job_artifact -->|"is published by"| job_deploy
    end

    ext_pages["GitHub Pages<br/>project site under /webpage"]
    usr_visitor(["Visitor's browser"])
    ext_fonts["Google Fonts"]

    job_build -->|"reads, files"| st_projects
    job_build -->|"reads, files"| st_records
    job_build -->|"reads, files"| st_publications
    job_build -->|"builds, npm"| svc_site
    job_build -->|"copies, files"| st_public
    job_build -->|"renders, bash"| job_cv
    job_build -->|"reads the phone number, only into the CV PDF"| st_secret
    job_deploy -->|"publishes, Pages"| ext_pages
    usr_visitor -->|"loads HTML, CSS and small inline scripts, HTTPS"| ext_pages
    usr_visitor -->|"loads the font stylesheet and files, HTTPS"| ext_fonts
```

## Notes

The same steps as flows are in [runtime](../architecture/runtime.md).
