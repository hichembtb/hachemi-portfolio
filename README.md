# Hachemi Boutalbi — Developer Portfolio

**Mobile App Developer & Software Engineer.** The source of my portfolio: my profile, professional experience, project case studies and technical work, in a black, white and red editorial design.

**[Visit the live site →](https://hachemibtb.netlify.app/)**

![Portfolio homepage on desktop: the name Hachemi Boutalbi in large type over a red band](docs/screenshots/homepage-desktop.png)

## Preview

### Project wheel

![Circular project wheel with the selected project's cover and summary](docs/screenshots/projects-desktop.png)

### Experience

![Experience page with a timeline of roles](docs/screenshots/experience-desktop.png)

### Mobile

<img src="docs/screenshots/homepage-mobile.png" alt="Portfolio homepage on a phone" width="300">

## Features

- **Two themes**, chosen from the navigation and remembered: Editorial (default) and Playful, a neo-brutalist look.
- **3D companion** in the Playful theme that follows the cursor, with reduced-motion and no-WebGL fallbacks.
- **Responsive layout** for desktop, tablet and mobile.
- **Circular project wheel** on large screens, turned with buttons or arrow keys.
- **Project gallery** with category filters, plus text search on the Projects page.
- **Case study** for each project, generated statically from one data file, with a screenshot lightbox.
- **Experience and skills** sections, and an About page.
- **Contact form** handled by Netlify Forms, with a honeypot field against spam.
- **Restrained motion:** CSS reveals that respect reduced-motion settings, and view transitions between a project cover and its case study.
- **SEO basics:** page metadata, Open Graph and Twitter cards, sitemap and robots rules.

## Work shown

The portfolio keeps professional, independent and academic work distinct.

- **YasHome** is a professional project, not a product of mine. I work on its iOS and Android apps as a Flutter developer at Signature Consulting, having taken over applications that were already published.
- **Other case studies** cover POPO Grocery Delivery, Product Manager (SARL SAFIOR), TeaClass, NOTEMY, NOTER and TROUVEX (a university project).

Each case study states the role and scope.

## Tech stack

| Area | Used |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4, configured in CSS |
| Typography | Archivo; Bricolage Grotesque and DM Sans (Playful), via `next/font` |
| 3D | Three.js, loaded only in the Playful theme |
| Icons | Lucide React and custom SVG icons |
| Hosting | Netlify |

## Getting started

**Prerequisites:** Node.js 20.9 or later, npm and Git.

```bash
git clone https://github.com/hichembtb/hachemi-portfolio.git
cd hachemi-portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type check |

No environment variables are required. `NEXT_PUBLIC_SITE_URL` optionally overrides the site URL used in metadata, the sitemap and robots rules.

## Project structure

```text
src/
  app/          Routes, layout, metadata, sitemap, robots, global styles
  components/   home, layout, projects, contact and ui components
  data/         Projects, experience, skills and site configuration
  types/        Shared TypeScript types
public/
  images/       Brand and project imagery
  __forms.html  Form definition detected by Netlify
docs/
  screenshots/  Images used in this README
```

Content lives in `src/data/`, so most updates need no component changes.

## Deployment

The site is hosted on [Netlify](https://www.netlify.com/). The repository has no `netlify.toml`, so build settings are not version-controlled here.

The contact form depends on Netlify Forms, so submissions do not work on a local server. Its fields in `src/components/contact/ContactForm.tsx` must match `public/__forms.html`.

## Contact

- **Portfolio:** [hachemibtb.netlify.app](https://hachemibtb.netlify.app/) ([contact page](https://hachemibtb.netlify.app/contact))
- **LinkedIn:** [linkedin.com/in/hachemi-boutalbi](https://www.linkedin.com/in/hachemi-boutalbi/)
- **GitHub:** [github.com/hichembtb](https://github.com/hichembtb)

## License

No license is specified for this repository. All rights reserved.
