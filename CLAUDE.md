# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal academic website for Hoyoung Kim. Jekyll site (originally al-folio, now a custom single-page design: fixed left sidebar + one reading column, no Bootstrap/jQuery, light theme only). Deployed to GitHub Pages at `https://cskhy16.github.io` via the `gh-pages` branch.

## Build & Development Commands

```bash
# Install dependencies
bundle install

# Local development server (serves at localhost:4000)
bundle exec jekyll serve

# Production build (outputs to _site/)
bundle exec jekyll build              # bin/cibuild is an alias for this

# Deploy to gh-pages branch (prompts y/N before proceeding)
./bin/deploy --src main               # default src is master, but this repo uses main
./bin/deploy --no-push --verbose      # build without pushing
```

There are no tests or linters; verify changes by building the site.

## Architecture

**Jekyll site** using kramdown (GFM) markdown and compressed SASS output. All styling is in `_sass/_site.scss` (imported by `assets/css/main.scss`); the only script is `assets/js/site.js` (sidebar scroll-spy).

### Home page

`_pages/about.md` (`permalink: /`, layout `_layouts/about.html`) is the whole home page. Its front matter holds the profile (`profile.image/role/affiliation`), `research_interests`, and on/off flags for each section; its body is the Biography text. Name, e-mail, Scholar/GitHub ids and `cv_path` come from `_config.yml`.

Sections are filled from collections (newest = highest file number, lists are reversed):

| Collection | Directory | Rendered as | Front matter used |
|---|---|---|---|
| `news` | `_news/` | News list (`news_limit`, currently 7) | `date`; body = text |
| `experience` | `_experience/` | Timeline rows (above education) | `period`, `institution`; body = lines |
| `education` | `_education/` | Timeline rows | `period`, `institution`; body = lines |
| `teaching` | `_teaching/` | Dated lists under the timeline (TA, internships) | `groups` → `title`, `items` (`date`, `text`) |
| `honors` | `_honors/` | Honors & Awards, one file per award | `year`, `award`, optional `paper`, `venue` |
| `service` | `_service/` | Academic Service (reviewer lists) | body |
| `projects` | `_projects/` | Not shown on the home page | |

Files prefixed with `_` (e.g. `_news/_announcement_2.md`, `_pages/_projects.md`) are excluded from build output — this is the convention for hiding content without deleting it.

### Publications

`_bibliography/papers.bib`, rendered by `jekyll-scholar` through `_layouts/bib.html`, grouped by year (newest first; order inside a year = order in the file). Only entries with `selected={true}` are shown. Per entry:

- `year` must be a bare year (it is the group key). Put qualifiers in `note={Spotlight}` → shown as "ECCV 2026 (Spotlight)".
- `abbr={ICML}` gives the short venue ("ICML 2026"). Without `abbr`, `booktitle` is printed as is (used for `Under review`).
- `arxiv={id}` makes the title a link; optional `code`, `website`, `poster`, `slides`, `html` add small links.

### Sidebar and other pages

`_includes/sidebar.html` lists the home sections from `_data/navigation.yml`, then every page with `nav: true` (label = `nav_title` or `title`). The CV is linked from the profile block only. `_pages/music.md` (Music) keeps its videos in a `videos:` front-matter list (`id` = YouTube id, `title` = caption). Stand-alone pages use `_layouts/page.html` (heading = `title2` or `title`).

### Key Config Notes

- MathJax is enabled for LaTeX rendering (`enable_math: true`)
- Scholar config: `scholar.last_name: Kim`, `scholar.first_name: [Hoyoung]` (used to bold the name in author lists)

### CI/CD

GitHub Actions (`.github/workflows/deploy.yml`) triggers on push and pull requests to `master`/`main`, uses Ruby 3.2, installs mermaid.cli via npm, and runs `bin/deploy` to build and push to `gh-pages` (PR builds use `--no-push`). Pushing to `main` is all that's needed to deploy — CI handles the rest.
