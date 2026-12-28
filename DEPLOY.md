# Deploying COCOFELON

This site is a **fully static** Astro build. There is no server, no database, and
no runtime — the entire deployable is a folder of plain HTML/CSS/JS/images.

If you can copy a folder to a host, you can deploy this.

---

## TL;DR for a deploying agent

```bash
# 1. Install and build (Node >= 22.12)
npm install
npm run build          # validates content, then builds

# 2. Deploy the output folder
#    The build writes everything to ./dist  — that folder IS the website.
```

`npm run build` produces **`dist/`** (33 pages, ~49 files, ~1.8 MB). Copy the
**contents** of `dist/` to the web root of any static host (nginx, Apache,
GitHub Pages, Netlify, Cloudflare Pages, S3, Vercel, a plain
`python3 -m http.server`). Nothing else is needed at runtime.

---

## What "ready" means

| Thing | Status |
|---|---|
| Source | `src/` — committed on branch `redesign/field-manual` |
| Build | `npm run build` → `dist/`, **33 pages, 0 errors** |
| Deployable artifact | `dist/` (and a packed `dist.tgz` at repo root, ~1.8 MB) |
| Auto-deploy | `.github/workflows/deploy.yml` publishes `dist/` to GitHub Pages on push to `main` |
| Live domain | `public/CNAME` = `cocofelon.lol`; `astro.config.mjs` `site` = `https://cocofelon.lol` |

---

## Architecture — folder by folder

```
cocofelon-v2/
├── astro.config.mjs         # site URL + sitemap integration
├── package.json             # scripts (see below) + deps
├── public/                  # copied verbatim into dist/ (CNAME, images, favicons)
├── scripts/
│   ├── content-validator.js # runs before every build; FAILS the build on bad frontmatter
│   └── new-post.js          # `npm run new:post -- "Title"` scaffolds a blog post
├── src/
│   ├── layouts/
│   │   └── Layout.astro      # the page shell (topbar, chapter rail, footer)
│   ├── components/           # BaseHead.astro, Footer.astro, ProjectList.astro
│   ├── styles/
│   │   └── global.css        # the whole design system (plain CSS, no framework)
│   ├── data/
│   │   ├── projects.ts       # ALL project copy — one entry per project page
│   │   └── releases.ts       # Mizpah release artifacts + download base URL
│   ├── content/
│   │   ├── config.ts         # blog frontmatter schema
│   │   └── blog/<slug>/index.md   # one folder per post (images live beside it)
│   └── pages/                # ROUTES — file path == URL (Astro file-based routing)
│       ├── index.astro             # /
│       ├── about/index.astro       # /about
│       ├── projects/index.astro    # /projects
│       ├── projects/[slug].astro   # /projects/<slug>   (per-project deep dive)
│       ├── blog/index.astro        # /blog
│       ├── blog/[slug].astro       # /blog/<slug>
│       ├── capabilities/index.astro# /capabilities
│       ├── contact/index.astro     # /contact
│       ├── releases/mizpah.astro   # /releases/mizpah  (downloads)
│       └── experience/index.astro  # redirects to /about
└── dist/                     # BUILD OUTPUT — the deployable website
```

**Mental model:** `src/pages/**` decides the URLs. `src/data/*.ts` holds the
content for projects and releases. `src/content/blog/**` holds the blog. Everything
else (`layouts`, `components`, `styles`) is presentation. `dist/` is generated —
never edit it by hand.

---

## Package scripts

| Script | What it does |
|---|---|
| `npm run dev` | Local dev server at http://localhost:4321 |
| `npm run build` | `validate:content` then `astro build` → `dist/` |
| `npm run preview` | Serves the built `dist/` locally |
| `npm run validate:content` | Frontmatter gate (also runs inside `build`) |
| `npm run new:post -- "Title"` | Scaffolds `src/content/blog/<slug>/index.md` |

---

## Deploy options

### A. GitHub Pages (already wired — the live site)
Push the branch to `main`. `.github/workflows/deploy.yml` installs, builds, and
publishes `dist/` automatically. `public/CNAME` points Pages at `cocofelon.lol`.

### B. Any static host
Upload the **contents of `dist/`** to the web root. That's it. The site has no
server-side requirements.

### C. Internal demo VM (current staging)
The demo currently runs on the Parrot VM:

```bash
# on the VM, in ~/cocofelon-demo
rm -rf dist && mkdir dist
tar -xzf dist.tgz -C dist      # dist.tgz is built from inside dist/
python3 -m http.server 4321    # serves dist/ at http://<vm-ip>:4321
```

To build the tarball locally: `cd dist && tar -czf ../dist.tgz .`

---

## Notes / caveats

- **Node:** requires `>= 22.12` (`package.json` engines).
- **No SPA:** every page is a real URL. Keep it that way — no client-side router.
- **Content gate:** a broken blog frontmatter block fails the build by design.
  Fix the Markdown, don't bypass the validator.
- **Mizpah downloads:** URLs live in `src/data/releases.ts`, currently on a
  Cloudflare R2 **dev** host (`pub-…r2.dev`). Works, but rate-limited — swap the
  `R2` base constant for a custom domain (e.g. `downloads.cocofelon.lol`) when ready.
- **`dist/` and `dist.tgz` are build artifacts** — they can be deleted and
  regenerated any time with `npm run build`.
