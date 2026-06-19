# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal academic website for Hoyoung Kim, built on the **al-folio** Jekyll theme. Deployed to GitHub Pages at `https://cskhy16.github.io` via the `gh-pages` branch.

## Build & Development Commands

```bash
# Install dependencies
bundle install

# Local development server (serves at localhost:4000)
bundle exec jekyll serve

# Production build (outputs to _site/)
bundle exec jekyll build

# Deploy to gh-pages branch
./bin/deploy                          # default: master → gh-pages
./bin/deploy --no-push --verbose      # build without pushing
```

## Architecture

**Jekyll site** using kramdown (GFM) markdown, rouge syntax highlighting, and compressed SASS output.

### Content Collections

Content is organized into Jekyll collections defined in `_config.yml`, each with its own directory and output path:

| Collection | Directory | Purpose |
|---|---|---|
| `news` | `_news/` | Announcements on the about page |
| `projects` | `_projects/` | Research/project portfolio |
| `education` | `_education/` | Education history |
| `experience` | `_experience/` | Work experience |
| `honors` | `_honors/` | Awards and honors |
| `teaching` | `_teaching/` | Teaching activities |

Each collection has a `limit` (default 5) controlling how many items display on the main page. Files prefixed with `_` (e.g., `_announcement_2.md`) are excluded from build output.

### Publications

Bibliography lives in `_bibliography/papers.bib` (BibTeX format), rendered by `jekyll-scholar` using APA style. Co-author linking is configured in `_data/coauthors.yml` which maps author last names to URLs.

### Pages & Layouts

- `_pages/` — Top-level site pages (`about.md` is the homepage via `permalink: /`)
- `_layouts/` — Page templates; `about.html` is the main landing layout, `post.html` for blog entries, `bib.html` for bibliography entries
- `_includes/` — Reusable components (header, footer, news list, selected papers, etc.)
- `_sass/` — Theme styling; `_themes.scss` defines `$theme-color` and dark mode variables

### Key Config Notes

- Dark mode toggle is enabled (`enable_darkmode: true`)
- MathJax is enabled for LaTeX rendering (`enable_math: true`)
- Blog uses permalink pattern `/blog/:year/:title/`
- Scholar config: `scholar.last_name: Kim`, `scholar.first_name: [Hoyoung]`

### CI/CD

GitHub Actions (`.github/workflows/deploy.yml`) triggers on push to `master`/`main`, uses Ruby 3.2.2, installs mermaid.cli via npm, runs `bin/deploy` to build and push to `gh-pages`.
