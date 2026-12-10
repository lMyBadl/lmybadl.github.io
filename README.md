# Yuan Dong: Portfolio

Source for [www.yuanbdong.com](https://www.yuanbdong.com), a Jekyll site published with GitHub Pages.

## Preview locally

With Ruby and Bundler installed:

```sh
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000. Restart the server after editing `_config.yml`, which it doesn't reload. Pushing to `main` builds and deploys the site (`.github/workflows/pages.yml`). Pull requests get a build check (`ci.yml`).

## Where things live

| What | Where |
| --- | --- |
| Pages | `index.html`, `projects.html`, `experience.html`, `resume.html`, `contact.html`, `404.html` |
| Projects | one file each in `_projects/` |
| Experience entries | one file each in `_experiences/` |
| Header, nav, footer | `_layouts/portfolio.html` |
| Reusable pieces (dialogs, figures, icons, sorting) | `_includes/` |
| Styles / script | `assets/css/portfolio.css`, `assets/js/site.js` |
| Fonts (Manrope, IBM Plex Mono) | `assets/fonts/` |
| Site settings, GitHub and LinkedIn URLs | `_config.yml` |

Keep `CNAME` set to `www.yuanbdong.com`.

## Settings in `_config.yml`

| Setting | What it does |
| --- | --- |
| `project_sort` | Default project order: `newest`, `oldest`, or `relevance`. Visitors can change it with the Sort menu. |
| `resume_pdf` | Link for the Resume page's "Download PDF" button. It points at the public Google Doc's PDF export, so editing the doc updates the download. Leave empty to hide the button. That doc must not contain a phone number or email. |
| `web3forms_key` | Access key for the contact form (web3forms.com). Messages go to the email the key was made with. Leave empty to hide the form. |

## Add a project

Create `_projects/<name>.html`. The front matter controls the card, and the HTML body becomes the case study in the pop-up:

```yaml
---
title: Project name
start: 2026-09              # year-month; sets the order and the dates shown
end: present                # year-month, "present", or leave out for a single month
featured: true              # optional; featured projects go first on the home page (it shows 3)
relevance: 4                # optional, 1-5 (default 3); used by the "Relevance" sort
main_topic: PCB Design      # one topic; it becomes a filter button
summary: One or two sentences for the card.
tags: [STM32, KiCad]        # shown as chips, not used for filtering
image: /assets/images/projects/<name>/main.jpg    # optional
image_alt: What the photo shows
image_caption: Optional caption
photos:                     # optional "More photos" gallery at the end of the pop-up
  - image: /assets/images/projects/<name>/detail.jpg
    alt: Close-up of the assembled board
    caption: Board assembly, top side
---
<p>Case study HTML…</p>
```

No numbering is needed. Each project's color (teal, blue, pink) cycles by start date. Instead of `start`/`end`, you can write the dates out with `date_range: Jan 2026 – Present`, but then the project sorts as if it had no date.

To give a project its own address, link to `projects.html#<name>`. That opens its pop-up directly.

## Photos next to the text

Inside a write-up, place a photo beside the paragraph it belongs to:

```liquid
{% include figure.html src="/assets/images/projects/<name>/photo.jpg" alt="What it shows" caption="Optional caption" align="right" %}
```

`align` can be `right` or `left` (it floats beside the text on wide screens and stacks on phones). Leave it out for full width. To set photos side by side, wrap several in `<div class="figure-row">…</div>`. Clicking any photo in a pop-up opens it full screen. Put miscellaneous photos in `photos:` instead, so they sit at the end.

## Add an experience entry

Create `_experiences/<name>.html`:

```yaml
---
order: 6                    # you choose the position on the Experience page
title: Organization
role: Your role
start: 2026-09
end: present
summary: One sentence (used when there are no highlights).
highlights:                 # short bullets shown on the timeline
  - What you did, briefly
tags: [Skill, Skill]
image: /assets/images/...   # optional photo at the top of the pop-up
details: false              # optional; a plain row with no pop-up
---
<p>Write-up shown in the pop-up…</p>
```

The roles list on the resume page is written by hand. Update it there too.

## Images

- Export web copies at no more than 1600 px on the long side as JPEG, and put them in `assets/images/projects/<project>/`.
- Keep full-resolution originals out of git, as `assets/images/projects/MOSFET-Driver/` is in `.gitignore`.
- Any optional field you leave out (image, date, photos) is simply not shown.

## Notes

- Files without front matter are copied into the published site as-is. List private notes under `exclude` in `_config.yml`.
- The home page's "On the workbench" section is dated. Update it about once a month.
- The site has a light and a dark theme. It follows the visitor's system setting until they use the toggle in the header.
