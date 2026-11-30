# Aswin D. — Portfolio

Personal portfolio of Aswin D., UI/UX & Visual Designer.
Creative direction: **Annotated Editorial** — editorial layout with a light
design-tool annotation layer (frame labels, selection boxes, redlines).

## Stack

React 19 · Vite · Tailwind CSS v4 · Motion (Framer Motion) · Lenis · React Router · Lucide

```bash
npm install
npm run dev      # local development
npm run build    # production build → dist/
npm run lint
```

## Adding or replacing project screenshots

All project content and **every image path** live in one file:
[`src/data/projects.js`](src/data/projects.js). No component hardcodes a path.

1. Put the file in `public/Projects/<project-slug>/`.
2. Add an `asset(...)` entry to that project's `media` list:

   ```js
   mobile: [
     asset('pinnacle/pinnacle-mobile-home.webp', 'Describe the screen', 1170, 2532, { frame: 'phone' }),
   ],
   ```

   - `width` / `height`: the image's real pixel size.
   - `frame`: `'mockup'` (already in a device), `'browser'` (raw desktop
     screenshot), `'phone'` (raw mobile screenshot) or `'none'`.
3. Placeholders for that slot disappear automatically.

Visual design collection items also take a `category`
(`posters`, `marketing`, `logos`, `presentations`, `videos`). Videos use
`{ type: 'video', poster: '...' }`.

Case-study context text: set `context` on a project to show a "Context" section.
Contact email: set `links.email` in [`src/data/site.js`](src/data/site.js).

### Image guidelines

- Prefer raw 2× Figma exports without device frames — frames are drawn in code.
- WebP, ~1600–2400px wide, under ~400 KB. Videos: H.264 MP4 under 10 MB with a poster.
- kebab-case file names.

## Structure

```
src/
  app/          App shell + routes
  components/   layout/ (Navbar, Footer, Section) · motion/ (Reveal, Parallax, …) · ui/
  sections/     Home page sections (Hero, About, work/, …)
  case-study/   Case study page building blocks
  pages/        Home, CaseStudy, NotFound
  data/         projects.js · site.js · profile.js  ← all content
  hooks/  lib/
```

## Deploying

Case studies live at `/work/<slug>`, so the host must serve `index.html` for
unknown paths (SPA fallback) — e.g. a rewrite rule on Vercel or Netlify.
