# Yuan B. Dong — Portfolio

This repository contains the Jekyll site for [www.yuanbdong.com](https://www.yuanbdong.com), published with GitHub Pages.

## Customize the site

- Update the overview in `index.html`, projects in `projects.html`, resume in `resume.html`, and contact details in `contact.html`.
- Shared page structure and navigation are in `_layouts/portfolio.html`.
- Adjust the visual style in `assets/css/portfolio.css`.
- Keep the `CNAME` file set to `www.yuanbdong.com` for the custom domain.

## Preview locally

With Ruby and Bundler installed, run:

```sh
bundle install
bundle exec jekyll serve
```

Then open `http://localhost:4000`.

GitHub Actions builds and deploys the site when changes are pushed to `main`.
