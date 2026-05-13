# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with this repository.

## Project Overview

Personal tech blog built with **Hugo** + **Hugo Blox Builder** theme, deployed to GitHub Pages at `https://tonystarkguo.github.io/`. Default language is Chinese (`zh-cn`).

## Essential Commands

```bash
pnpm dev              # Start dev server (localhost:1313)
pnpm build            # Production build + Pagefind index
hugo server           # Alternative dev server
hugo                  # Production build to public/
hugo new posts/xxx.md # Create new blog post
```

## Architecture

### Configuration
All config lives in `config/_default/`:
- `hugo.yaml` — baseURL, pagination, taxonomies, markup, outputs
- `params.yaml` — Hugo Blox params (identity, theme colors, header/footer, TOC, copyright)
- `menus.yaml` — nav menu items (Home, Posts, About)
- `module.yaml` — Hugo module imports
- `languages.yaml` — language config (zh-cn only)

### Content Structure
- `content/_index.md` — Homepage (landing type, `dev-hero` block + `collection` block for latest posts)
- `content/about/index.md` — About page (profile, skills, social links)
- `content/uses.md` — /uses page
- `content/posts/` — Tony's blog posts
- `content/blog/` — Starter/demo blog posts from template
- `data/authors/me.yaml` — Author profile data (name, role, social links)

### Theme & Styling
- Theme: **Hugo Blox Builder** (git submodule at `themes/hugo-blox-builder/`)
- Custom CSS: `assets/css/custom.css`
- Custom head injection: `layouts/partials/hooks/head-end.html`
- Uses TailwindCSS 4 for styling

### Deployment
- Primary: GitHub Pages via `git subtree push --prefix public origin gh-pages`
- Also configured for Netlify (`netlify.toml`) with Hugo 0.161.1, Go 1.21.5, Node 22
- No GitHub Actions workflows

### Key Dependencies
- Hugo 0.161.1, Pagefind 1.4 (search indexing), TailwindCSS 4

## Content Creation

Blog posts go in `content/posts/` with slug-based directory names (e.g., `2024-09-16-event-binding/`). Use `hugo new posts/your-post-title.md` to create. Posts use Hugo Blox page type "post" with frontmatter for title, summary, date, tags, and authors.
