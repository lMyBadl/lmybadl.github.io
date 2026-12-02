# Project handoff notes

## Project structure

- This is a Jekyll site. Root-level `.html` pages use the `portfolio` layout.
- Shared navigation, page shell, and mobile menu behavior live in `_layouts/portfolio.html`.
- Global layout and responsive styles live in `assets/css/portfolio.css`.
- Add new top-level pages to the shared navigation when they should be discoverable throughout the site.

## Content guardrails

- The project examples and bio details were seeded from `action.md`; avoid presenting unspecified dates, project outcomes, measurements, leadership metrics, or personal interests as facts.
- Contact links currently use the LinkedIn profile already in the site and the GitHub profile `lMyBadl`. Ask before adding an email address or claiming a different contact route.
- The resume is currently an HTML page. No resume PDF or board/media assets were present during the latest implementation.
- Project case studies are outlines only; populate them from actual designs, source repositories, and test evidence.

## Follow-up and verification

- Ask for project-specific repository links, technical details, resume PDF, contact email, current workbench updates, and verified leadership impact if those sections are to be completed.
- The expected local build command is `bundle exec jekyll build`; Bundler was unavailable during the last validation attempt.
- Static checks and `git diff --check` passed for the latest changes.
