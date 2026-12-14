# alanrobson.au — A Seasoned Programmer

[![Astro](https://img.shields.io/badge/Astro-7.5.1-BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![CSS3](https://img.shields.io/badge/CSS3-CSS--Only%20Theme-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![Markdown](https://img.shields.io/badge/Markdown-Content%20Layer-000000?style=for-the-badge&logo=markdown&logoColor=white)](https://daringfireball.net/projects/markdown/)
[![Shiki](https://img.shields.io/badge/Shiki-Syntax%20Highlighting-38BDF8?style=for-the-badge)](https://shiki.style/)
[![Netlify](https://img.shields.io/badge/Netlify-Static%20Deploy-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://www.netlify.com/)
[![Node.js](https://img.shields.io/badge/Node.js-24%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Zero Client JS](https://img.shields.io/badge/Client%20JS-0%20Bytes-16A34A?style=for-the-badge)](#technical-highlights)

Personal technical blog hosted at **[alanrobson.au](https://alanrobson.au)**, documenting practical programming notes, Windows and Linux administration tips, PowerShell workflows, SQL Server, Docker, and developer tooling.

Originally built with Hugo, the site has been migrated to **Astro (`output: 'static'`)** and **TypeScript**, compiling Markdown documents at build time into pure static HTML and CSS using a standalone, CSS-only port of the Mainroad theme. The legacy Hugo codebase remains archived on Git branch `hugo-archive` and annotated tag `hugo-final`.

---

## Features & Technologies

| Technology / Feature | Purpose |
| :--- | :--- |
| **[Astro](https://astro.build/) (`^7.5.1`)** | Static site generator (`output: 'static'`, `format: 'directory'`) compiling Markdown and `.astro` templates into static HTML pages in `dist/`. |
| **[TypeScript](https://www.typescriptlang.org/) (`^6.0.3`) & `@astrojs/check`** | Strict type-checking (`astro/tsconfigs/strict`) across all Astro components, pages, configuration, and content helpers. |
| **Astro Content Layer & Zod (`astro/zod`)** | Schema-validated Markdown collections via `glob()` loaders for blog posts (`src/content/post/`) and standalone pages (`src/content/pages/`). |
| **CSS-Only Mainroad Theme (`src/styles/mainroad.css`)** | Self-contained stylesheet using CSS custom properties (`:root`) and a zero-JavaScript responsive mobile menu. |
| **[Shiki](https://shiki.style/) Syntax Highlighting** | Build-time code block highlighting (`github-light` theme) rendered directly to static HTML/CSS, alongside GitHub Flavored Markdown tables. |
| **Taxonomies, Pagination & Navigation** | Paginated Home (`/`, `/page/[page]/`), Posts Archive (`/post/`), Category & Tag term pages, post dates/category links, tag badges, and Previous/Next post navigation. |
| **Sidebar Widgets** | Google site-search HTML form, Recent Posts (latest 10), Categories with post counts, and Tags cloud. |
| **`@astrojs/rss` & `@astrojs/sitemap`** | Automated RSS 2.0 feed (`/index.xml`), XML sitemap (`/sitemap-index.xml`), `robots.txt`, canonical `<link>` tags, and custom `404.html`. |
| **[Netlify](https://www.netlify.com/) (`netlify.toml`)** | Continuous static deployment triggered on push to `main` using Node.js 24. |

---

## How to Compile & Run

### Prerequisites
- **Node.js `>= 22.23.4`** (Node.js **24** recommended, matching `netlify.toml`)
- **npm**

### Commands

```powershell
# 1. Install exact locked dependencies
npm ci

# 2. Start the local development server with live reload
npm run dev

# 3. Run TypeScript & Astro diagnostics only
npm run check

# 4. Type-check and compile the static HTML/CSS site into dist/
npm run build

# 5. Preview the compiled static dist/ folder locally
npm run preview
```

### Running with Docker

A multi-stage `Dockerfile` (Node 24 build → NGINX runtime) and `docker-compose.yml` are included to build and serve the static site locally on port `8000`:

```powershell
# Build the container image
docker compose build

# When you add a new post
docker compose up -d --build --force-recreate

# Start the container in the background (available at http://localhost:8000)
docker compose up -d

# Stop and remove the container
docker compose down
```

### Project Structure

```text
alanrobson.au/
├── public/
│   ├── images/              # Static blog images referenced as /images/...
│   ├── apple-touch-icon.png
│   ├── favicon.ico
│   └── robots.txt
├── src/
│   ├── components/          # Header, Footer, Sidebar, PostMeta, PostSummary, PostTags, Pagination, PostPager
│   ├── content/
│   │   ├── pages/           # Standalone Markdown pages (about.md)
│   │   └── post/            # Blog posts in Markdown (*.md)
│   ├── layouts/             # BaseLayout.astro
│   ├── pages/               # File-based static routes (Home, /post/, /categories/, /tags/, /about/, 404, RSS)
│   ├── styles/
│   │   └── mainroad.css     # Standalone CSS-only Mainroad theme
│   ├── utils/
│   │   └── blog.ts          # Post sorting, taxonomy normalization, excerpts, date formatting, pagination
│   ├── config.ts            # Site title, subtitle, URL, pagination & nav settings
│   └── content.config.ts    # Astro Content Layer Zod schemas
├── .dockerignore            # Excludes node_modules, dist, .astro, and .git from Docker context
├── astro.config.mjs         # Static output, Shiki & sitemap config
├── docker-compose.yml       # Local NGINX container service on port 8000
├── Dockerfile               # Multi-stage Node 24 build + NGINX static server
├── netlify.toml             # Netlify build command, publish dir (dist), and Node version
├── nginx.conf               # Static site routing and custom 404 handling
├── package.json
└── tsconfig.json
```

---

## How to Add a New Blog Post

1. **Create a Markdown file** inside `src/content/post/`, using a URL-friendly filename (e.g., `src/content/post/my-new-post.md`). The filename automatically determines the published URL: `/post/my-new-post/`.
2. **Add YAML frontmatter** at the top of the file:

   ```markdown
   ---
   title: "My New Post Title"
   description: "A brief summary for meta tags and the RSS feed."
   date: 2026-12-14T12:00:00+11:00
   draft: false
   categories:
     - "Programming"
   tags:
     - "TypeScript"
     - "Astro"
   ---

   Write your post content here in Markdown.
   ```

   **Frontmatter fields** (validated by `src/content.config.ts`):

   | Field | Required | Type | Notes |
   | :--- | :---: | :--- | :--- |
   | `title` | Yes | `string` | Post heading and `<title>`. |
   | `date` | Yes | `date` | ISO-8601 timestamp (e.g., `2026-12-14T12:00:00+11:00`); posts sort newest-first. |
   | `description` | No | `string \| null` | Used for `<meta name="description">` and RSS item descriptions (falls back to auto-excerpt). |
   | `draft` | No | `boolean` | Defaults to `false`. Set `true` to exclude from builds, feeds, and taxonomies. |
   | `categories` | No | `string[]` | Defaults to `[]`. Generates `/categories/<slug>/` pages and post metadata links. |
   | `tags` | No | `string[]` | Defaults to `[]`. Generates `/tags/<slug>/` pages and footer tag pills. |
   | `lead` | No | `string` | Optional italic subtitle shown under the post title. |

3. **Include images and code blocks:**
   - Place images in `public/images/` and reference them with root-relative paths:
     ```markdown
     ![Screenshot description](/images/my-screenshot.png "Screenshot title")
     ```
   - Use standard fenced code blocks with a language identifier for Shiki highlighting:
     ````markdown
     ```powershell
     Get-ChildItem -Path . -Filter *.md
     ```
     ````
4. **Preview and publish:**
   - Preview locally with `npm run dev` and verify the production build with `npm run build`.
   - Commit and push to `main`—Netlify automatically builds and deploys the updated site:
     ```powershell
     git add src/content/post/my-new-post.md public/images/
     git commit -m "Add post: My New Post Title"
     git push origin main
     ```

---

## Technical Highlights

- **Zero Client-Side JavaScript:** The compiled `dist/` output contains **0 `<script>` tags** across all 84 generated HTML pages. Mainroad's original `menu.js` was replaced with a pure-CSS `#menu-toggle` checkbox + `:checked ~ .menu__list` selector and accessible `:focus-visible` styling.
- **Type-Safe Content Layer:** `src/content.config.ts` uses Astro's `glob()` loader and `astro/zod` to validate every Markdown file's frontmatter at build time, catching missing titles or invalid dates before deployment.
- **Case-Insensitive Taxonomy Normalization:** `src/utils/blog.ts` (`slugify` & `getTaxonomy`) consolidates mixed-case categories and tags (such as `"Programming"` and `"programming"`) under a single canonical URL slug while preferring capitalized display names.
- **Timezone-Safe Date Formatting:** Post dates are formatted using `Intl.DateTimeFormat` pinned to `Australia/Sydney`, preventing `+10:00`/`+11:00` timestamps from rolling back a day on UTC CI/CD servers.
- **Context-Aware Mainroad Sidebar Layout:** Preserves Mainroad's layout behavior across page types—right sidebar on Home, left sidebar on Posts/Categories/Tags listings, and a full-width distraction-free layout on individual posts and `/about/`.
- **Legacy URL & SEO Preservation:** Retains all original Hugo URL paths (`/post/<slug>/`, `/page/2/`, `/categories/<slug>/`, `/tags/<slug>/`, `/about/`, `/index.xml`, `/404.html`) so existing bookmarks, internal links, and search engine results remain unbroken.
