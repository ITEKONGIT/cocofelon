# COCOFELON — Field Manual

Personal site for **Emmanuel Awe (COCOFELON)** — offensive security engineer.
A static, multi-page editorial site (no SPA) built with **Astro**. Light "field
manual" theme: numbered chapters, a spec-sheet grid, and a strict light palette.

---

## Stack

- **Astro** (static site generation, real URLs, no client-side router)
- **Content collections** for the blog (Markdown + validated frontmatter)
- Plain CSS design system in `src/styles/global.css` (no UI framework)
- Fonts: Bricolage Grotesque, Inter Tight, IBM Plex Mono

## Routes

| URL | Page |
|---|---|
| `/` | Home — hero, selected work, recent writing |
| `/about` | Chapter 01 · Dossier |
| `/projects` | Chapter 02 · Work — repository index |
| `/projects/<slug>` | Per-project deep dive (content in `src/data/projects.ts`) |
| `/blog` | Chapter 03 · Writing — Start here, Series, Archive |
| `/blog/<slug>` | A single post |
| `/capabilities` | Chapter 04 · Method |
| `/contact` | Chapter 05 · Contact |
| `/releases/mizpah` | Mizpah downloads (content in `src/data/releases.ts`) |

---

## Publishing a post

Posts live in `src/content/blog/<slug>/index.md` (one folder per post, so images
sit beside the post).

**1. Scaffold a new post**

```bash
npm run new:post -- "Your Post Title"
```

This creates `src/content/blog/your-post-title/index.md` with valid frontmatter
and `status: draft`.

**2. Write the Markdown body**, drop any images in the same folder, and
reference them as `![alt](./image.png)`.

**3. Preview and publish**

```bash
npm run dev      # live preview at http://localhost:4321
```

Flip `status: draft` → `status: published` when ready. **Drafts are excluded
from the build**, so they never appear on the site.

### Frontmatter reference

| Field | Required | Notes |
|---|---|---|
| `slug` | yes | URL becomes `/blog/<slug>` (kebab-case) |
| `title` | yes | Post title |
| `date` | yes | `YYYY-MM-DD` |
| `description` | yes* | One-line summary; used in lists and SEO. *Required once published |
| `category` | yes | `security` · `engineering` · `fintech` · `ai` · `notes` |
| `tags` | no | `["API Security", "..."]` |
| `status` | no | `draft` · `published` (default `published`) |
| `featured` | no | `true` adds it to **Start here** on `/blog` |
| `series` | no | Groups posts, e.g. `"Repository Architecture"` |
| `part` | no | Order within a series (`1`, `2`, …) |
| `difficulty` | no | Free-form, e.g. `"Advanced"` |

### Validation

`npm run build` runs `npm run validate:content` first. The validator
(`scripts/content-validator.js`) checks every post for a title, slug, date,
category, and array tags, rejects unresolved `[image:]` / `[code:]` placeholders
in published posts, and fails the build on any error. Drafts are held to a
lighter standard (a description can be added later).

---

## Adding or editing a project

All project copy lives in **`src/data/projects.ts`**. Each entry renders a row on
`/projects` and a deep-dive page at `/projects/<slug>`.

| Field | Purpose |
|---|---|
| `name` / `slug` | Display name and URL |
| `description` | Lede on the project page |
| `language` / `role` | Kicker and list metadata |
| `href` | GitHub URL — omit if the repo is private (no button is shown) |
| `website` | Live site URL — omit if there is none |
| `release` | `{ label, href }` — adds a download button (e.g. Mizpah) |
| `note` | One-line summary for lists |
| `featured` | `true` shows it under **Selected work** on Home |
| `overview` | Opening paragraphs |
| `sections` | Headed blocks, optionally with a `list` of term/definition rows |
| `maturity` | The "Where it stands" callout |
| `posts` | Links to related writing |

## Releases

Download pages are driven by **`src/data/releases.ts`**. To cut a new version,
update the version, `released_at`, artifact URLs, sizes, and SHA256 hashes.

---

## Local development

```bash
npm install
npm run dev        # dev server
npm run build      # validate content + static build into dist/
npm run preview    # preview the built site
npm run new:post -- "Title"   # scaffold a blog post
```

## Deploying

`npm run build` produces a fully static `dist/` folder — deploy it to any static
host (the live site runs behind nginx; project domains such as `mizpah.cam` are
hosted separately).
