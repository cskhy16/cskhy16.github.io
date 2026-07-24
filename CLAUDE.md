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
bundle exec jekyll build              # bin/cibuild is an alias for this

# Deploy to gh-pages branch (prompts y/N before proceeding)
./bin/deploy --src main               # default src is master, but this repo uses main
./bin/deploy --no-push --verbose      # build without pushing
```

There are no tests or linters; verify changes by building the site.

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

Each collection has a `<name>_limit` setting in `_config.yml` (default 5) controlling how many items display on the main page. Files prefixed with `_` (e.g., `_announcement_2.md`, `_pages/_projects.md`) are excluded from build output — this is the convention for hiding content without deleting it.

### Publications

Bibliography lives in `_bibliography/papers.bib` (BibTeX format), rendered by `jekyll-scholar` using APA style. Entries with `selected={true}` appear in the homepage's selected-papers section. Co-author linking is configured in `_data/coauthors.yml` which maps author last names to URLs.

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

GitHub Actions (`.github/workflows/deploy.yml`) triggers on push and pull requests to `master`/`main`, uses Ruby 3.2.2, installs mermaid.cli via npm, and runs `bin/deploy` to build and push to `gh-pages` (PR builds use `--no-push`). Pushing to `main` is all that's needed to deploy — CI handles the rest.
