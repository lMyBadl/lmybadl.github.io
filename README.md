# Yuan Dong: Portfolio

Source for [www.yuanbdong.com](https://www.yuanbdong.com), a Jekyll site published with GitHub Pages.

## Preview locally

With Ruby and Bundler installed:

```sh
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000. Pushing to `main` builds and deploys the site (`.github/workflows/pages.yml`). Pull requests get a build check (`ci.yml`).

## Where things live

| What | Where |
| --- | --- |
| Pages | `index.html`, `projects.html`, `experience.html`, `resume.html`, `contact.html`, `404.html` |
| Projects | one file each in `_projects/` |
| Experience entries | one file each in `_experiences/` |
| Header, nav, footer | `_layouts/portfolio.html` |
| Styles / script | `assets/css/portfolio.css`, `assets/js/site.js` |
| Site title, description, GitHub and LinkedIn URLs | `_config.yml` |

Keep `CNAME` set to `www.yuanbdong.com`.

## Add a project

Create `_projects/<name>.html`. The front matter controls the card, and the HTML body becomes the case study in the pop-up:

```yaml
---
order: 4                    # position on the page; the home page features the first 3
title: Project name
date_range: Jan 2026 – Present
main_topic: PCB Design      # one topic; it becomes a filter button
summary: One or two sentences for the card.
tags: [STM32, Altium]       # shown as chips, not used for filtering
image: /assets/images/projects/<name>/main.jpg    # optional
image_alt: What the photo shows
image_caption: Optional caption
photos:                     # optional gallery in the pop-up
  - image: /assets/images/projects/<name>/detail.jpg
    alt: Close-up of the assembled board
    caption: Board assembly, top side
---
<p>Case study HTML…</p>
```

The resume page lists every project, and the home page shows the first three.

## Add an experience entry

Create `_experiences/<name>.html`:

```yaml
---
order: 6
title: Organization
role: Your role
date_range: Sep 2026 – Present
summary: One sentence shown on the row.
tags: [Skill, Skill]
image: /assets/images/...   # optional; without one, the pop-up uses a single column
details: false              # optional; a plain row with no pop-up
---
<ul><li>Details shown in the pop-up…</li></ul>
```

The roles list on the resume page is written by hand. Update it there too.

## Images

- Export web copies at no more than 1600 px on the long side as JPEG, and put them in `assets/images/projects/<project>/`.
- Keep full-resolution originals out of git, as `assets/images/projects/MOSFET-Driver/` is in `.gitignore`.
- Any optional field you leave out (image, date, photos) is simply not shown.

## Notes

- Files without front matter are copied into the published site as-is. List private notes under `exclude` in `_config.yml`.
- The home page's "On the workbench" section is dated. Update it about once a month.
