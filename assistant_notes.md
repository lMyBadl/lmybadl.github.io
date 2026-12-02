# Project handoff notes

## Project structure

- This is a Jekyll site. Root-level `.html` pages use the `portfolio` layout.
- Experiences are individual HTML documents in `_experiences/`, collected and rendered together on `experience.html`; the collection uses `output: false`, so it does not create separate public pages.
- Projects are individual HTML documents in `_projects/`, collected and rendered as expandable cards on `projects.html`; each entry can provide an image path and alt text, and the collection uses `output: false`.
- Retired Just the Docs stylesheet files are kept in `deletion/` and excluded from Jekyll output; they have not been deleted.
- Shared navigation, page shell, and mobile menu behavior live in `_layouts/portfolio.html`.
- Global layout and responsive styles live in `assets/css/portfolio.css`.
- Add new top-level pages to the shared navigation when they should be discoverable throughout the site.

## Adding an experience

- Create a new `.html` file in `_experiences/` with front matter for `order`, `title`, `role`, `date_range`, and a brief `summary`, followed by the entry body as HTML. Replace `MMM YYYY - MMM YYYY` with verified dates, using `MMM YYYY - Present` when the role is ongoing. Add an optional `tags` YAML list to show unlabeled skill chips on the row. Optionally add `image`, `image_alt`, and `image_caption` for the expanded dialog; without an image, it shows a labeled placeholder.
- The Experience page sorts entries by `order` and applies the same card/header/body styling to each entry automatically. Clicking the full horizontal row opens a dialog with the full entry body and a photo on the right. The desktop split is controlled by `--experience-dialog-columns` in `assets/css/portfolio.css` and stacks on mobile.
- Experience entries use full-width horizontal rows with the title, role, and short description on the left and the date aligned to the far right. The full body and photo are only shown in the clickable detail dialog.

## Adding a project

- Create a new `.html` file in `_projects/` with `order`, `title`, a brief `summary`, `date_range`, and one `main_topic`, plus an `image` path and descriptive `image_alt`; put the expanded full description in the file after the front matter. Replace `MMM YYYY - MMM YYYY` with verified dates, using `MMM YYYY - Present` if the project is ongoing.
- The Projects page renders the short summary on each card. Its button opens a large native dialog with the full description; optional `photos` front matter can list extra `image`, `alt`, and `caption` values for the gallery.
- Project cards open by clicking anywhere on the card. The filter buttons are generated from each project's `main_topic`; the separate `tags` list shows technical tags but does not affect filtering.
- Use a project-specific image in `assets/images/projects/`; the existing SVGs are labeled illustrative placeholders, not photos of actual builds.

Optional gallery front matter:

```yaml
photos:
  - image: /assets/images/projects/project-detail-1.jpg
    alt: Close-up of the assembled board
    caption: Board assembly, top side
```

## Content guardrails

- The project examples and bio details were seeded from `action.md`; avoid presenting unspecified dates, project outcomes, measurements, leadership metrics, or personal interests as facts.
- Contact links currently use the LinkedIn profile already in the site and the GitHub profile `lMyBadl`. Ask before adding an email address or claiming a different contact route.
- The resume is currently an HTML page. No resume PDF or board/media assets were present during the latest implementation.
- Project case studies are outlines only; populate them from actual designs, source repositories, and test evidence.

## Follow-up and verification

- Ask for project-specific repository links, technical details, resume PDF, contact email, current workbench updates, and verified leadership impact if those sections are to be completed.
- The expected local build command is `bundle exec jekyll build`; Bundler was unavailable during the last validation attempt.
- Static checks and `git diff --check` passed for the latest changes.
