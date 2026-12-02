# Implementation log

## Completed

- Replaced the generic homepage introduction with a role-focused headline and technical focus areas.
- Added an education/focus section and a CWRUbotix Public Relations & Outreach entry, based on the information in `action.md`.
- Reworked the projects page into three case-study outlines using the example project names in `action.md`. Each outline identifies the details needed; it does not claim unprovided specifications or test results.
- Made the resume page an in-browser HTML profile with the education, focus areas, and role information available in the checklist.
- Updated the shared navigation to Projects, Leadership / Experience, Resume, and Contact; added GitHub and LinkedIn links.
- Added an accessible, responsive mobile navigation toggle with Escape-to-close behavior.
- Reworked the shared stylesheet to use a dark, high-contrast palette and added styles for the new sections and case-study outlines.
- Updated the contact page to provide direct LinkedIn and GitHub links.
- Added visible, selectable LinkedIn and GitHub URLs beside their contact buttons.
- Moved Leadership / Experience to its own page and updated the site navigation to link to it directly.
- Repositioned the mobile menu control at the right edge of the header and replaced the text button with a compact, screen-reader-labeled menu icon.
- Corrected desktop header fallback: explicitly hide the mobile toggle above the mobile breakpoint, add visible social-link labels and intrinsic SVG sizing, and bump the stylesheet URL to avoid stale cached CSS.
- Added a Home navigation link that points to the same root URL as the wordmark.
- Matched the contact button colors and stacked each copyable URL below its button with consistent left alignment and spacing.
- Moved experience entries into a sorted Jekyll collection: add one HTML document under `_experiences/` with `order`, `title`, and `role` front matter plus an HTML body, and it will appear in the shared card layout on the Experience page without generating a separate public page.
- Moved project entries into a sorted Jekyll collection under `_projects/`; each appears as an expandable card on `projects.html` with a picture header. Added explicitly labeled SVG illustrations because no real project images were available.
- Added a brief `summary` field for each collapsed project card and expanded each project body into a longer, structured description scaffold. Project-specific technical facts remain marked for later completion rather than being invented.
- Replaced the inline project expansion with a large, accessible native dialog per project, including a top-left close control, full description, primary image, and optional additional photo gallery configured per project file.
- Made the full project card a keyboard-accessible click target, added generated tag filters, animated dialog entry, and flattened resume/experience cards into horizontal separators.
- Removed the unused Just the Docs theme dependency and configuration. Preserved, but neutralized, its four old stylesheet entrypoints rather than deleting files.
- Moved the four archived theme stylesheets into `deletion/` and excluded that folder from generated site output, preserving every file.

## Not completed / information needed

- Active workbench updates: no confirmed current projects or monthly status were supplied. The homepage therefore shows focus areas rather than claiming these are current builds.
- Monthly reminder: setting a calendar reminder requires access to the user's calendar, which is not available here.
- Direct email link: no email address was supplied. The existing LinkedIn contact route remains, and no placeholder address was invented.
- Full engineering case studies, specific GitHub repository/file links, exact firmware toolchains, measurements, simulation comparisons, and revision lessons: project evidence was not present. The page shows the requested structure but marks the details as pending.
- Hardware photos, schematics, PCB renders, oscilloscope captures, and interactive board viewer: no media assets or source design files were present.
- PDF resume and standardized download: no resume PDF was present. The resume is readable as HTML, but no PDF embed or download button was added.
- Leadership impact metrics: the CWRUbotix role is listed, but no event, mentoring, onboarding, or membership figures were provided.
- Personal interests: piano and pickleball were examples in the checklist, not confirmed personal details, so they were not presented as facts.

## Assumptions and decisions

- Treated the project names, degree/field, university, and CWRUbotix role in `action.md` as user-provided context, but did not infer dates, metrics, design details, or outcomes.
- Used the repository owner name (`lMyBadl`) for a GitHub profile link; project-specific repositories were unavailable.
- Kept the existing LinkedIn URL and the working name “Yuan Dong” used by the current site.
- Did not delete or rename any files. Existing uncommitted changes to the site were preserved and incorporated.

## Validation

- `bundle exec jekyll build` could not run because the `bundle` command is not installed/available in this environment.
- Static source checks passed: all four content pages have one primary heading and any local fragment links resolve; the layout contains the responsive toggle and Escape-close logic.
- Follow-up checks passed: the new experience page has one primary heading, the header links to it directly, both contact URLs are visible alongside their buttons, and the mobile menu control is positioned at the right edge.
- Project checks passed: all three project files have ordering and image metadata, their SVG placeholders parse, the projects page renders them from the collection in expandable cards, and all referenced CSS variables are defined.
- Browser verification passed: a project button opens its native dialog, the dialog fills nearly the full viewport, and its top-left close button closes it and restores focus.
- `git diff --check` passed.
- Kept the mobile header compact by hiding the GitHub and LinkedIn text labels at the mobile breakpoint.
- Reviewed the pasted `bundle exec jekyll serve` output: it completed and started the server. The long output consists of Sass deprecation warnings from the pinned Just the Docs theme (`@import`, global built-ins, and color functions), plus Jekyll's optional Windows `wdm` watcher suggestion; no Jekyll or Liquid errors are shown.
- Latest browser verification: tag filters generate 10 distinct tags plus “All projects”; selecting ROV shows one card and All restores all three. Clicking the full-card button opens the animated modal; Escape and the close button dismiss it and restore focus.
- Verified the experience entry renders without a panel background or shadow and uses horizontal separators; the resume document has no panel border, background, or shadow.
- Replaced the project-tag background with the existing `--surface` token and added explicit Escape-key handling for project dialogs after the preview browser did not close them through native keyboard behavior alone.
- Final `git diff --check` passed. A Jekyll build could not be run because Ruby and Bundler are unavailable in this environment.
- Removed the project card sequence numbers and added editable `date_range` fields to every project and experience entry, with a matching display on the projects page, experience page, project dialogs, and resume section.
- Used `Dates not provided` for all four date ranges, per the user's response; no dates were inferred. Documented the field in `assistant_notes.md`.
- Browser verification confirmed the project numbers are gone and each project card, project dialog, experience entry, and resume experience displays its date-range placeholder.
- Replaced the date text with `MMM YYYY - MMM YYYY` placeholders at the user's request; documented `MMM YYYY - Present` for ongoing work. No real dates were invented.
- Reworked the Experience page into full-width horizontal rows, with date metadata at left and title, role, and description at right; entries stack on mobile while retaining the horizontal separators.
- Browser verification confirmed the wide two-column desktop layout, single-column mobile stack, and retained horizontal separator; `git diff --check` passed.
- Made each full experience row keyboard- and pointer-clickable, opening a matching detail dialog with the complete entry and existing date metadata. Added an entry summary for the collapsed row and documented the new field.
- Browser verification confirmed the opener covers the full row, opens the detail dialog, and both Escape and the close button dismiss it and restore focus; `git diff --check` passed.
- Added photo support to expanded experience dialogs through optional `image`, `image_alt`, and `image_caption` metadata. Because no experience photo is ready or present in the repository, the dialog currently shows a labeled photo placeholder and instructions for adding one.
- Browser verification confirmed the expanded experience dialog displays the accessible placeholder at full feature width; `git diff --check` passed.
- Split the expanded experience dialog into a 50/50 text-left/photo-right grid, controlled by the local `--experience-dialog-columns` CSS variable; it stacks on mobile. Updated the handoff note for future ratio adjustments.
- Browser verification confirmed equal-width columns on desktop and a vertical stack on mobile; `git diff --check` passed.
- Adjusted the collapsed experience row so the title, role, summary, and click hint stay on the left while the date range aligns at the far right; photos remain exclusive to the expanded dialog.
- Browser verification confirmed the date aligns to the row's right edge on desktop and mobile, with the photo remaining inside the expanded dialog only; `git diff --check` passed.
- Added editable `tags` to experience front matter and display them as unlabeled chips without filters. Project cards retain descriptive `tags`; project filters now derive unique buttons only from the `main_topic` field.
- Browser verification confirmed the experience chips render without a visible “tags” label, project filter buttons list only the three main topics, and selecting Embedded Systems shows only the STM32 project; `git diff --check` passed.