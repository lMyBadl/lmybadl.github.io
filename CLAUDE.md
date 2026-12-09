# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Jekyll 4.4 portfolio site for www.yuanbdong.com (Yuan Dong, Electrical Engineering, CWRU). `.github/workflows/pages.yml` builds it with GitHub Actions and deploys it to GitHub Pages on every push to `main`. It does not use the `github-pages` gem, so any plugin in the Gemfile works. `ci.yml` also builds on PRs. Keep `CNAME` set to `www.yuanbdong.com`.

## Commands

```sh
bundle install
bundle exec jekyll serve            # http://localhost:4000
bundle exec jekyll build            # output in _site/
JEKYLL_ENV=production bundle exec jekyll build   # what CI deploys
git diff --check
```

There are no tests or linters. To verify a change, build it, grep the generated `_site/*.html`, and check it visually in a browser, including the mobile layout at 760px or narrower. On the owner's Windows machine, Ruby may not be on PATH. It is at `C:\Ruby40-x64\bin`.

## Architecture

- **One layout.** Every page uses `_layouts/portfolio.html`, which holds the `<head>`, the header and the footer. The nav is hand-written, so add new top-level pages there.
- **Profile links.** The GitHub and LinkedIn URLs live only in `_config.yml`. Pages use `site.social.github` and `site.social.linkedin`, and `social.links` reuses them through YAML aliases.
- **Script.** `assets/js/site.js`, loaded with `defer`, does three jobs: toggles the mobile nav, opens and closes the dialogs, and handles clicks on the project filters.
- **Collections render inside pages, not as pages.** `_projects/` and `_experiences/` have `output: false` and `sort_by: order`.
  - `projects.html` renders every project as a card with a native `<dialog>`. The document body is the dialog content, as HTML.
  - `experience.html` does the same for experiences.
  - `index.html` features the first 3 projects by `order`, and `resume.html` lists all projects.
  - The resume's roles list is hand-written, so update it when experiences change.
- **Dialog wiring.** Each card has a full-card opener button whose `aria-controls` names its dialog's id, and the close control is `.project-dialog-close`. The experience dialogs reuse the `project-dialog` classes.
- **Project front matter:**
  - Required: `order`, `title`, `summary`, `date_range`.
  - `main_topic`: exactly one per project. `projects.html` renders one filter button per distinct value, in project order.
  - `tags`: display only.
  - Optional: `image`, `image_alt`, `image_caption`.
  - Optional `photos`: a list of `{image, alt, caption}` for the gallery.
- **Experience front matter:**
  - `order`, `title`, `role`, `date_range`, `summary`, `tags`.
  - Optional `image`, `image_alt`, `image_caption`. With no image, the dialog uses one column.
  - `details: false` gives a plain row with no dialog.
- **Missing optional fields render nothing.** Don't add placeholder text, default dates or "coming soon" boxes.
- **Styles** all live in `assets/css/portfolio.css`. It is a dark theme built on CSS variables (`--ink`, `--paper`, `--accent`, `--surface`, etc.), with a mobile breakpoint at 760px. The CSS and JS links carry `?v=<build timestamp>`, so every deploy busts the browser cache automatically.
- **SEO.** `jekyll-seo-tag` (`{% seo %}`) writes the `<title>` and the meta and Open Graph tags; `jekyll-sitemap` writes `sitemap.xml` and `robots.txt`.
  - Page `title:` values are short (`Projects`), and the plugin adds ` | Yuan Dong`. The home page has no title, so it renders as `site.title | site.tagline`.
  - Don't put `|` in page titles: the plugin strips it from `og:title`.
  - `_config.yml` defaults give every page the MOSFET board photo as its preview image, and keep `assets/` out of the sitemap.

## Content and assets

- **Static copies.** Any file without front matter is copied verbatim into the published site. Add internal notes to `exclude` in `_config.yml`, as `README.md` and `CLAUDE.md` already are. `README.md` is the human-facing guide to adding projects and experiences; keep it in step with front-matter changes.
- **Images.**
  - Web images are resized to at most 1600px JPEG, which also strips EXIF, and kept under `assets/images/projects/<project>/`.
  - Full-resolution originals in `assets/images/projects/MOSFET-Driver/` are gitignored and excluded from the build.
  - The filesystem is case-insensitive, so folder names must not differ only by case.
- **Facts.** Don't present dates, measurements, outcomes or metrics the owner hasn't confirmed as facts.
- **Contact details.** Ask before adding an email address or phone number anywhere on the site.
