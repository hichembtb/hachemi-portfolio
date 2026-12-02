---
name: portfolio-seo
description: SEO and discoverability work in this portfolio - page titles, descriptions, metadata, Open Graph, Twitter cards, canonical URLs, sitemap, robots.txt. Use when changing or auditing any of these, or adding a route.
---

# Portfolio SEO

Read the metadata guide in `node_modules/next/dist/docs/` before editing.

## Where it lives
- Defaults, title template, Open Graph, Twitter: `src/app/layout.tsx`
- Page metadata: `src/app/{about,contact,experience}/page.tsx`
- Case studies: `generateMetadata` in `src/app/projects/[slug]/page.tsx`
- `src/app/sitemap.ts`, `src/app/robots.ts`
- Home and `/projects` have no own metadata (`projects/page.tsx` is a client component, so it cannot export it).

## Checks
- Site URL is `NEXT_PUBLIC_SITE_URL`, falling back to `https://hachemibtb.netlify.app`, repeated in `layout.tsx`, `sitemap.ts` and `robots.ts`. Keep them consistent.
- No canonical URLs exist today. Add them only when asked, per page, not one root value inherited by every route.
- The layout title template appends the name; page titles should not repeat it.
- A page-level `openGraph` replaces the layout's object rather than deep-merging it, so check for lost fields.
- New static routes must be added to `sitemap.ts` by hand.

## Verify
Run `npm run build`, then `npm run start` and inspect the rendered `<head>`, `/sitemap.xml` and `/robots.txt`.
