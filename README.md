# alanrobson.au

Personal technical blog built with [Astro](https://astro.build/) (TypeScript, static output) using a 100% CSS-only port of the Mainroad theme, deployed on Netlify at [alanrobson.au](https://alanrobson.au).

> The previous Hugo version of this site is archived on Git branch `hugo-archive` and tag `hugo-final`.

## Writing Posts

Add new Markdown posts to `src/content/post/` with frontmatter:

```markdown
---
title: "Post Title"
description: "Short description"
date: 2026-12-14T12:00:00+11:00
draft: false
categories:
  - "Programming"
tags:
  - "TypeScript"
---
```

Place static images in `public/images/` and reference them in Markdown as `/images/filename.jpg`.

## Local Development & Build

Requires Node.js 24 (`NODE_VERSION = "24"`).

```powershell
npm install
npm run dev      # Start local dev server
npm run build    # Type-check and compile static HTML to dist/
npm run preview  # Preview the built dist/ output locally
```

## Deployment

Pushing to `main` triggers Netlify to run `npm run build` and publish `dist/` (configured in `netlify.toml`).
