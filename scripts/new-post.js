import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

// Usage: npm run new:post -- "Your Post Title"
const title = process.argv.slice(2).join(' ').trim();

if (!title) {
  console.error('Usage: npm run new:post -- "Your Post Title"');
  process.exit(1);
}

const slug = title
  .toLowerCase()
  .replace(/['"]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

if (!slug) {
  console.error('Could not derive a slug from that title.');
  process.exit(1);
}

const dir = join(process.cwd(), 'src', 'content', 'blog', slug);

if (existsSync(dir)) {
  console.error(`A post already exists at src/content/blog/${slug}/`);
  process.exit(1);
}

mkdirSync(dir, { recursive: true });

const date = new Date().toISOString().slice(0, 10);
const safeTitle = title.replace(/"/g, '\\"');

const body = `---
slug: ${slug}
title: "${safeTitle}"
date: "${date}"
description: ""
category: notes
tags: []
status: draft
---

Write the post here.

<!--
  FRONTMATTER REFERENCE
  ---------------------
  slug         URL becomes /blog/<slug>            (required, kebab-case)
  title        Post title                          (required)
  date         YYYY-MM-DD                          (required)
  description  One-line summary (lists + SEO)      (required once published)
  category     security | engineering | fintech | ai | notes   (required)
  tags         ["API Security", "..."]             (optional)
  status       draft | published                   (default: published)
  featured     true | false                        (adds it to "Start here")
  series       "Repository Architecture"           (optional; groups parts)
  part         1                                    (optional; order in a series)
  difficulty   "Beginner" | "Advanced"             (optional)

  IMAGES   Drop image files next to this index.md and reference them as
           ![alt text](./image.png)

  DRAFTS   status: draft keeps the post out of the build. Flip to published
           when the description is filled in and any placeholders are resolved.
-->

`;

writeFileSync(join(dir, 'index.md'), body);

console.log(`[+] Created src/content/blog/${slug}/index.md  (status: draft)`);
console.log('    Edit it, then run: npm run dev');
