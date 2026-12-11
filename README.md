# GREENSCAPE — Innovating a Green World.

A premium corporate website for a landscape design, gardening, agricultural and green-solutions company. It is built as a **demonstration site**: all business details, projects and testimonials are sample content, clearly labelled as such, and easy to replace with a real client's information.

> **Status:** Phase 1 (project foundation) complete. See [Project phases](#project-phases).

## Tech stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 16 (App Router, Cache Components) | Static prerendering for fast pages, built-in SEO metadata, sitemap/robots, image optimisation |
| Language | TypeScript (strict) | Type-safe content models and components |
| Styling | Tailwind CSS 4 | Design tokens via `@theme`, no runtime CSS cost |
| Icons | lucide-react | Tree-shaken SVG icons |
| Forms | React Hook Form + Zod | Shared validation schema on client and server |
| Backend | Next.js Route Handler (`/api/contact`, Phase 8) | Removes the need for a separate Express server |

There is **no database**: content lives in typed data files, and enquiries are delivered by email (configured in Phase 8).

## Requirements

- Node.js 20.9 or later (developed on Node 24)
- npm 10 or later

## Getting started

```bash
npm install
cp .env.example .env.local   # then edit values
npm run dev                  # http://localhost:3000
```

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript type check |
| `npm run check` | Lint, type-check and build in one step |

## Folder structure

```
src/
  app/                 Routes (App Router): pages, layouts, API routes, sitemap, robots
  components/
    layout/            Header, footer, announcement bar, mobile nav       (Phase 2)
    ui/                Buttons, section headings, cards, accordion        (Phase 2)
    sections/          Page sections composed from ui components         (Phase 3+)
  config/
    site.ts            ALL business details: name, contact, address, social
    navigation.ts      Header and footer navigation
  data/                Services, projects, testimonials content          (Phase 3+)
  lib/                 Helpers: class names, absolute URLs, tel/mailto/WhatsApp links
  types/               Shared content types (Service, Project, Testimonial…)
public/                Static assets
```

## Replacing demo content with a real client's details

1. **Business details:** edit `src/config/site.ts` (name, phone, WhatsApp, email, address, hours, social links, map embed URL). Every page reads from this file.
2. **Site URL:** set `NEXT_PUBLIC_SITE_URL` in `.env.local` or in the hosting provider's environment settings.
3. **Services, projects, testimonials:** edit the files in `src/data/` (added in later phases).
4. Set `isDemo: false` in `site.ts` once all sample content has been replaced.

## Images

Photography is loaded from Unsplash (Unsplash License, free for commercial use) through `next/image`, which serves AVIF/WebP at responsive sizes. Allowed remote hosts are configured in `next.config.ts` under `images.remotePatterns`. To use the client's own photography, place it in `public/images/` or add their CDN host to `remotePatterns`.

## Project phases

1. ✅ Project analysis & foundation
2. Brand identity & design system
3. Homepage
4. About Us
5. Services (overview + 10 detail pages)
6. Projects & portfolio
7. Process & sustainability
8. Contact & lead generation
9. SEO & performance
10. Testing & final polish

Deployment instructions and the testing report are added in Phases 9–10.
