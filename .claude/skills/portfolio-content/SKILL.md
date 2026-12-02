---
name: portfolio-content
description: Portfolio content changes - add or update a project or case study, professional experience, skills, social links, contact details, or project images. Use for any change to what the site says or shows.
---

# Portfolio content

## Where it lives
- Projects: `src/data/projects.ts` (`Project` type in `src/types/index.ts`)
- Experience: `src/data/experience.ts`
- Skills: `src/data/skills.ts`
- Name, bio, links, nav, stats: `src/data/siteConfig.ts`

Some text is hardcoded in `Hero.tsx`, `about/page.tsx`, other components, `layout.tsx` metadata and `README.md`. Search for the old value before finishing, and report copies you did not change.

## Rules
- Use only facts the user provided or that are already in the repo. Ask when something is missing; do not fill optional fields with guesses.
- Keep descriptions concise. Do not present academic or personal work as professional.
- Keep existing slugs, routes and external links unless asked to change them.

## Adding a project
- Fill the `Project` type; the case study route and sitemap entry follow from the data.
- Images go in `public/images/projects/`.
- `featured: true` selects the large card layout.
- `status` is required and shown on the case study. Confirm the classification with the user (client, academic, open source, live product); never infer it.
- A new `category` also needs the type union, the filter lists in `FeaturedProjects.tsx` and `projects/page.tsx`, and the color map in `ProjectCard.tsx`.

## Images
`coverImage` (cards, case study header, Open Graph) and `galleryImages` (screenshots) are separate. Updating a cover must not replace screenshots. Some galleries repeat the cover path, and some files may be shared, so ask before overwriting a file in place or changing a gallery entry.

## Verify
Check the home page, `/projects` and each affected `/projects/<slug>`, then run `npm run build`.
