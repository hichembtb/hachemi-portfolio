---
name: portfolio-ui
description: Visual and frontend changes in this portfolio - layout, styling, responsiveness, animation, accessibility, components. Use when changing how any page or section looks or behaves.
---

# Portfolio UI

1. Read the target section and its neighbours before editing.
2. Reuse what exists:
   - `src/components/ui/`: `Button`, `Badge`, `SectionHeading`, `Icons`.
   - `src/app/globals.css`: `fg` / `canvas` / `ink` / `paper` / `signal` colours (themes override them); `.display`, `.btn` (`-signal`, `-line`, `-ink`), `.field`, `.link-rule`, `.reveal`.
   - Two themes: `src/themes/` (see CLAUDE.md). Add `ui-*` hook classes for Playful styling; check both themes.
   - Editorial style: square corners, 1px rules instead of cards, no gradients, glows or blur, no small red text on black.
   - Page container: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`; inner pages add `pt-28 pb-20 md:pt-36 md:pb-28`.
3. Animate with Tailwind/CSS (`transition-*`, `group-hover:*`). Use Framer Motion only if CSS cannot do it, in a small client component, and say why.
4. Change only the requested section. No redesigns unless asked. Shared components and `globals.css` affect every page, so check their other uses first.
5. Verify at mobile, tablet (`md`) and desktop (`lg`) widths in a running browser. Check keyboard focus, `aria-label` on icon-only controls, and reduced motion. If you could not view it, say so.
