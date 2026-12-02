@AGENTS.md

# Portfolio (Hachemi Boutalbi)

Personal developer portfolio: projects, professional experience, skills and contact. The Flutter/Dart preferences in global instructions describe the content, not this codebase.

## Stack
- Next.js 16 App Router (`src/app`), React 19, TypeScript, `@/*` imports.
- Tailwind CSS v4, configured in CSS (`src/app/globals.css`); there is no `tailwind.config`.
- Icons: `lucide-react` and `src/components/ui/Icons.tsx`.
- `framer-motion` is installed but not imported anywhere; motion is Tailwind/CSS.
- Static-first: no API routes or server runtime logic.
- Deployed on Netlify (no `netlify.toml`). The README's Vercel section is outdated.
- Contact form uses Netlify Forms: fields in `src/components/contact/ContactForm.tsx` must match `public/__forms.html`.

## Layout
- Content: `src/data/{projects,experience,skills,siteConfig}.ts`; types in `src/types/index.ts`.
- Case studies: `src/app/projects/[slug]/page.tsx`, generated from `projects.ts`.
- Components: `src/components/{home,layout,projects,contact,ui}`.
- Assets: `public/images/projects/`.

## Commands
`npm run dev`, `npm run build`, `npm run lint`, `npx tsc --noEmit`. There are no tests.

## Development
- Simple, readable code. No new layers or abstractions without a concrete reason.
- Reuse existing components and conventions. Keep changes minimal; no unrelated refactoring.
- No new dependencies unless necessary.

## Frontend
- Keep the visual identity (dark only, English only): existing typography, spacing, colors and patterns.
- Responsive on desktop, tablet and mobile. Preserve accessibility.
- No unnecessary animations or effects.

## Content
- Never invent experience, technologies, responsibilities, statistics or results.
- Keep professional work distinct from academic and personal projects.
- Provided images and screenshots are final; edit them only when asked.

## SEO and performance
- Preserve metadata, Open Graph/Twitter tags, `sitemap.ts` and `robots.ts`.
- No canonical URLs are configured yet; preserve any that get added.
- Optimize delivery with `next/image` without modifying original assets.
- Avoid unnecessary client-side JavaScript (`"use client"` only where needed).

## Git
- Never work directly on `main`; one branch per task. Conventional commit messages.
- Run `npm run build` and review the diff before committing.
- Push and prepare a PR only when requested.
- Never merge, deploy, force-push or delete branches.
- Never modify another repository without explicit authorization.
