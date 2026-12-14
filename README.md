# Mohsen Jahangiri — Developer Portfolio

A fast, accessible single-page portfolio presenting my frontend experience, selected projects (with case studies, live demos and source links), technical toolkit, education and contact details.

**Live site:** https://resume-beryl-mu-26.vercel.app/  
**Source:** https://github.com/mohsenjahangir/resume

## Features

- Hero with an optimised, responsive portrait (WebP, `srcset`, explicit dimensions, high fetch priority).
- Experience timeline, education and a grouped technical toolkit.
- Project showcase with framework filter, search, saved projects (persisted locally) and a stack comparison table.
- Case-study dialog per project: challenge, implementation decisions, key features, stack, live demo and source code.
- Quick-navigation command palette (`Ctrl/⌘ + K`), active-section highlighting, reading-progress bar and a responsive mobile menu.
- Downloadable résumé (PDF) and one-click email copy, with a mail-client fallback.
- Project screenshots degrade gracefully to a typographic card if the screenshot service is unavailable.
- SEO: title/description, canonical URL, Open Graph and Twitter cards with a 1200×630 share image, JSON-LD `Person`, `robots.txt` and `sitemap.xml`.
- Accessibility: skip link, landmarks, focus-trapped dialogs that restore focus, `aria-pressed`/`aria-expanded` state, visible focus rings and reduced-motion support.

## Tech stack

React 19 · TypeScript (strict) · Vite · plain CSS · Vitest · Testing Library · Playwright · ESLint

This project was migrated from Create React App (React 17, Bootstrap, react-helmet — all unused or deprecated). Content is unchanged; it now lives in typed data modules.

## Run locally

```bash
npm install
npm run dev
```

## Environment variables

None.

## Development commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run lint` | ESLint |
| `npm run typecheck` | Strict TypeScript check |
| `npm test` | Vitest unit and component tests |
| `npm run e2e` | Playwright journeys on desktop and a 390px mobile viewport |
| `npm run build` / `npm run preview` | Production build (`dist/`) and local preview |

First-time e2e setup: `npx playwright install chromium`, or `PW_CHANNEL=chrome npm run e2e` to use an installed Chrome.

## Testing

- **Unit tests:** project filtering, search, saved-only view, counts, comparison data and data integrity (unique ids, https demo links, GitHub source links).
- **Component tests:** headline and sections, optimised portrait attributes, project cards and links, filters and empty state, saved projects persisting across remounts, case-study dialog with Escape, `Ctrl+K` palette, clipboard copy, screenshot-failure fallback.
- **End-to-end tests:** no console errors and no horizontal overflow, optimised image actually served, filters and dialog, fallback cards, link safety (`target`/`rel`), résumé PDF and share image served, mobile menu.

## Architecture

```text
src/
  data/         Typed content: profile and links, experience, education, skills, projects
  lib/          Pure project filtering and helpers (unit tested)
  hooks/        useLocalStorage, useModalBehavior, useScrollProgress, useActiveSection, useCopyEmail
  components/   One component per section, plus dialogs and the project card
public/images/  Optimised portrait (460/920 px WebP) and the Open Graph image
e2e/            Playwright specs
```

- **Content is data.** Editing a project, role or skill never touches layout code.
- **The portrait went from a 14.5 MB, 6000×4000 original to a 43 KB (460 px) / 127 KB (920 px) WebP**, cropped to the frame it is displayed in.
- Scroll progress uses `useSyncExternalStore`; persisted state is hydration-safe.

## Deployment

Deployed on Vercel from the `master` branch (`vercel.json` declares the Vite build and `dist` output).

## Notes

Project preview images are live screenshots from [thum.io](https://www.thum.io/) of each deployed project, so they always reflect the current deployment. They require network access to that service.
