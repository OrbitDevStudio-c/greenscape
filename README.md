# GREENSCAPE — Innovating a Green World.

A premium corporate website for a company that combines **landscape design** (gardens, lawns, outdoor living) with **agricultural technology** (smart agriculture, vertical farming, greenhouses, smart irrigation, plantation). It is a **demonstration site**: all business details, projects, testimonials and figures are sample content, clearly labelled as such, and easy to replace with a real client's information.

> **Status:** Phases 1–2 complete (foundation, brand identity & design system). See [Project phases](#project-phases).

## Brand system

| | |
| --- | --- |
| Palette | Deep Green `#092A1C`, Forest `#153D2B`, Leaf `#6B9B54`, Electric Lime `#B7F34A` (CTAs/highlights on dark only), Muted Sage `#A6B49A`, Warm Beige `#F2EFE5`, Paper `#F7F6F0`, Earth Brown `#987653` |
| Type | Space Grotesk (headings), Inter (body), Playfair Display italic (one or two accent words per heading, written as `<em>`) |
| Signature | Leaf logo cut by contour lines; topographic contour texture on dark sections; numbered "(01) ── Label" eyebrows |
| Tokens | All defined in `src/app/globals.css` (`@theme`), used as Tailwind utilities such as `bg-ink`, `text-lime`, `font-display`, `rounded-card`, `ease-brand` |
| Reference | `/design-system` renders every token and component (not linked, `noindex`) |

Small text on light backgrounds uses `leaf-ink` / `earth-ink` variants, which meet WCAG AA contrast.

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
    layout/            Header + announcement bar, mobile menu, footer, back-to-top, skip link
    ui/                Button, TextLink, Logo, Section, SectionHeading, Reveal, PageHero,
                       Breadcrumbs (+ JSON-LD), Badge / DemoLabel, ContourPattern
    sections/          Page sections composed from ui components         (Phase 3+)
  config/
    site.ts            ALL business details: name, contact, address, social
    navigation.ts      Header and footer navigation
  data/                images.ts (vetted photo library); solutions, projects, insights (Phase 3+)
  lib/                 fonts.ts, utils.ts (class names, absolute URLs, tel/mailto/WhatsApp links)
  types/               Shared content types (Service, Project, Testimonial…)
public/                Static assets
```

## Replacing demo content with a real client's details

1. **Business details:** edit `src/config/site.ts` (name, phone, WhatsApp, email, address, hours, social links, map embed URL). Every page reads from this file.
2. **Site URL:** set `NEXT_PUBLIC_SITE_URL` in `.env.local` or in the hosting provider's environment settings.
3. **Solutions, projects, insights, testimonials:** edit the files in `src/data/` (added in later phases).
4. **Photography:** replace entries in `src/data/images.ts`.
5. Set `isDemo: false` in `site.ts` once all sample content has been replaced.

## Images

Photography is loaded from Unsplash (Unsplash License, free for commercial use) through `next/image`, which serves AVIF/WebP at responsive sizes. Allowed remote hosts are configured in `next.config.ts` under `images.remotePatterns`. To use the client's own photography, place it in `public/images/` or add their CDN host to `remotePatterns`.

## Project phases

1. ✅ Project analysis & foundation
2. ✅ Brand identity & design system
3. Homepage
4. About
5. Solutions (overview + 12 solution pages)
6. Innovation & technologies
7. Projects & case studies
8. Process, sustainability & insights
9. Contact & lead generation
10. SEO, testing & final optimisation

Deployment instructions and the testing report are added in Phases 9–10.
