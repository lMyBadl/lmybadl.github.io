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

- **One layout.** Every page uses `_layouts/portfolio.html`, which holds the `<head>`, the header, the footer (a drawing-style title block) and the shared lightbox `<dialog>`. The nav is hand-written, so add new top-level pages there.
- **Profile links.** The GitHub and LinkedIn URLs live only in `_config.yml`. Pages use `site.social.github` and `site.social.linkedin`, and `social.links` reuses them through YAML aliases. Their logos are `_includes/icon-github.html` and `icon-linkedin.html`.
- **Site settings** in `_config.yml`:
  - `project_sort`: the default project order (`newest`, `oldest`, `relevance`).
  - `resume_pdf`: the PDF export URL of the owner's public Google Doc resume, which has no phone or email. Empty hides the button.
  - `web3forms_key`: the contact form's Web3Forms access key, public by design. Empty hides the form.
  - The dev server doesn't reload `_config.yml`, so restart it after changing it.
- **Script.** `assets/js/site.js`, loaded with `defer`, does these jobs:
  - the theme toggle and the mobile nav;
  - the dialogs and the lightbox;
  - the project filters and the sort menu;
  - the contact form, which it submits with `fetch` and reports in `.contact-form-status`.
- **Collections render inside pages, not as pages.** `_projects/` and `_experiences/` have `output: false`.
  - **Projects** have no `sort_by`. `_includes/sort-projects.html` builds `projects_newest`, `projects_oldest`, `projects_relevance`, `projects_sorted` (by `site.project_sort`) and `projects_featured`.
  - **Experiences** keep `sort_by: order`. The owner chooses that order, so don't sort them by date.
  - `projects.html` renders every project as a card plus a native `<dialog>` (`_includes/project-dialog.html`). The document body is the dialog content, as HTML.
  - `experience.html` renders a timeline plus dialogs (`_includes/experience-dialog.html`).
  - `index.html` features 3 projects from `projects_featured` and renders their dialogs in place. `resume.html` lists all projects, newest first.
  - The resume's roles list and education section are hand-written to match the owner's PDF. Update them when experiences change.
- **Includes share the page's scope**, so each one prefixes its variables (`dlg_`, `xd`, `pn_`, `sp_`, `dr_`). Liquid's `for` can't take a filter, so assign the list first.
- **Dialog wiring.**
  - Openers are links: `<a href="/projects.html#slug" data-open-dialog="slug">`. A plain click opens the matching dialog on the current page, and Ctrl-click or middle-click still opens a new tab.
  - Each dialog has `data-slug`. Opening one pushes `#slug` to the history, Back closes it, and loading a page with `#slug` opens it.
  - The close control is `.project-dialog-close`. Closing plays an exit animation (`.is-closing`) before `close()`.
  - Experience dialogs reuse the `project-dialog` classes.
  - Inside a dialog body, a link that wraps an image opens the lightbox.
- **Per-item color.** `.accent-1/2/3` set `--project-accent`, which drives the card's top edge, labels and dialog accent. `_includes/project-accent.html` cycles projects by start date, and experiences cycle by list position.
- **Project front matter:**
  - Required: `title`, `summary`, and `start` (`YYYY-MM`). `end` is `YYYY-MM`, `present`, or left out. `_includes/date-range.html` formats them, and a literal `date_range` overrides that text.
  - `featured: true` picks the home page projects. `relevance` (1–5, default 3) drives the Relevance sort.
  - `main_topic`: exactly one per project. `projects.html` renders one filter button per distinct value.
  - `tags`: display only.
  - Optional: `image`, `image_alt`, `image_caption`.
  - Optional `photos`: a list of `{image, alt, caption}` for the "More photos" gallery at the end of the dialog.
  - Photos that belong next to the text use `{% include figure.html src alt caption align %}` (align `right`/`left`, or omit it for full width), or a `<div class="figure-row">` of several.
  - The write-up is `dl.case-study` sections with `<p>`s inside each `<dd>`.
- **Experience front matter:**
  - `order`, `title`, `role`, `start`, `end`, `summary`, `highlights` (short bullets for the timeline; `summary` shows if there are none), `tags`.
  - Optional `image`, `image_alt`, `image_caption`.
  - `details: false` gives a plain row with no dialog.
- **Missing optional fields render nothing.** Don't add placeholder text, default dates or "coming soon" boxes.
- **Styles** all live in `assets/css/portfolio.css`.
  - **Themes:** dark (charcoal) is the base `:root`. Light applies through `:root[data-theme="light"]`, or through `prefers-color-scheme: light` when the visitor hasn't picked dark. The light values are duplicated in both blocks, so change them together.
  - **Theme toggle:** an inline script in `<head>` applies the saved `localStorage.theme` before first paint.
  - **Variables:** `--ink`, `--muted`, `--paper`, `--surface`, `--line`, `--accent`/`-2`/`-3`, `--on-accent`, `--body-weight`.
  - **Fonts:** Manrope and IBM Plex Mono, self-hosted from `assets/fonts/`.
  - **Mobile:** the breakpoint is 760px.
  - **Grid borders:** cell grids draw borders with per-cell `box-shadow: 0 0 0 1px var(--line)` over `gap: 1px; padding: 1px`, so an unfilled row shows plain background.
  - **Caching:** the CSS and JS links carry `?v=<build timestamp>`, so every deploy busts the browser cache automatically.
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
- **Contact details.** Ask before adding an email address or phone number anywhere on the site. The contact form keeps the owner's address off the page, and the linked resume must stay the contact-free copy.
