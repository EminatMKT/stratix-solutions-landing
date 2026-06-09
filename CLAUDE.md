# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # start dev server (localhost:3000)
pnpm build        # production build
pnpm start        # serve production build
pnpm lint         # ESLint via next lint
```

There are no tests in this project.

## Architecture

**Stack:** Next.js 14 App Router · TypeScript · Tailwind CSS v3 · Framer Motion v11 · Poppins (Google Font via `next/font`)

**Deployment:** Vercel. Production domain: `https://stratixsolutions.us`. External product app: `https://app.stratixsolutions.us` (`APP_URL` constant in `lib/content.ts`). Contact email: `marketing@eminat.net`.

### Single-page layout

The only route is `app/page.tsx`. Section order:

| Component | Background | Anchor |
|---|---|---|
| `Hero` | dark (black → surface gradient) | — |
| `TrustStrip` | cream | — |
| `FeaturesSection` | white (alternating blocks) | `#features` |
| `ModulesGrid` | cream | `#modules` |
| `ParaQuien` | white | `#for-who` |
| `Stats` | dark | — |
| `FinalCTA` | dark | `#contact` |
| `Footer` | black | — |

`app/layout.tsx` wraps everything in `<LanguageProvider>` → `<Navbar>` → `<main>` → `<Footer>`. The `<html>` element gets `lang` attribute synced by the provider on locale change.

### Internationalization (EN / ES)

All user-facing copy is centralized:

- **`lib/content.ts`** — `COPY_RAW` object. Every string is a `LocalizedString` created with the helper `L(en, es)`.
- **`lib/modules.ts`** — `MODULES_RAW` array, same `L()` pattern for the 8 modules.

**`lib/i18n.tsx`** exports:
- `LanguageProvider` — Client Component; resolves the full `COPY_RAW` / `MODULES_RAW` tree into plain strings for the active locale via the recursive `resolve()` function. Persists locale to `localStorage` under key `stratix-solutions-lang`.
- `useLanguage()` — returns `{ t, modules, lang, setLang }` where `t` is fully typed (`LocalizedCopy`) with all strings already resolved.

**Rule:** never hard-code EN/ES strings inside components — always add to `COPY_RAW` / `MODULES_RAW` and consume via `useLanguage()`.

### All components are Client Components

Every component calls `useLanguage()` which requires `'use client'`. The pattern is consistent: components are not async Server Components.

### CSS utility classes (globals.css)

Defined under `@layer components` — use these consistently:

| Class | Description |
|---|---|
| `.container-x` | `mx-auto max-w-container px-6 lg:px-10` — standard horizontal container |
| `.btn-primary` | Filled violet pill button with hover lift |
| `.btn-ghost-light` | Outlined button for dark backgrounds |
| `.btn-ghost-dark` | Outlined button for light backgrounds |
| `.section-tag` | Uppercase violet eyebrow label with `::before` horizontal line (use on dark-text sections) |
| `.section-tag-light` | Same, in `lilac`, for dark-background sections |
| `.section-title` | Large extrabold heading, dark text |
| `.section-title-light` | Same, white text |
| `.section-sub` | Body paragraph below heading, dark |
| `.section-sub-light` | Same, `text-white/80` |

### Animation patterns

All animations respect `useReducedMotion()`.

- **Hero** — direct Framer Motion `animate` (runs on mount, not scroll-triggered). Each element staggers via `delay`.
- **All other sections** — wrap content in `<Reveal>` (`components/Reveal.tsx`), which uses `whileInView` with `viewport={{ once: true, amount: 0.2 }}`. Accepts `delay`, `y`, `as`, `className` props.
- **Stats** — custom `Counter` component with `useInView` + `requestAnimationFrame` cubic-ease counting animation.
- **FeatureBlock** — scroll-linked parallax on the media column via `useScroll` + `useTransform` (y: 40→-40 over scroll range).
- **Hero ProductShot** — looping vertical float (`y: [0, -8, 0]`, 7s, infinite).

### Design tokens (tailwind.config.ts)

| Token | Hex | Usage |
|---|---|---|
| `black` / `black-800` | `#09090B` / `#18181B` | Page bg, dark bands |
| `surface` | `#18181B` | Gradient end, card surfaces |
| `violet` (default) | `#7C3AED` | Primary CTA, accent |
| `violetLight` | `#8B5CF6` | Button hover state |
| `lilac` | `#C4B5FD` | Subtle accent, light-section eyebrows |
| `slate-ink` | `#1F1F33` | Body headings, strong text |
| `slate-mute` | `#6B6B82` | Secondary text, labels |
| `slate-line` | `#E4E4EE` | Borders, dividers |
| `mist` | `#F4F2FB` | Icon bg, input bg |
| `cream` | `#FAFBFD` | Alternate section bg |

Max-width: `max-w-container` = 1240px · `max-w-narrow` = 880px.  
Shadows: `shadow-card`, `shadow-lift`, `shadow-glow`, `shadow-product`.  
Font: `font-sans` / `font-display` → Poppins via CSS var `--font-poppins`.

### ProductShot / DashboardMockup

`ProductShot` renders a browser-chrome frame (macOS-style traffic lights + address bar showing `app.stratixsolutions.us`). It has two states:

1. **No `src` prop** → renders `DashboardMockup` (pure CSS+SVG, no images, fully presentational).
2. **With `src` prop** → renders a `next/image` fill inside the frame.

**To replace mockups with real screenshots:** drop PNG/JPG into `/public/screenshots/`, pass the path as `src` prop on `<ProductShot>`. Recommended: `16/10` aspect ratio, min 1600px width.

`DashboardMockup` has two variants: `'dashboard'` (full sidebar + KPIs + chart + table) and `'module'` (marketing module surface with campaign list).

`next.config.mjs` allows `images.remotePatterns` for `images.unsplash.com` only — add other domains there if needed.

### Navbar

Fixed, `z-50`. On scroll > 16px transitions from `bg-black` to `bg-black/95 backdrop-blur`. Mobile breakpoint is `lg` (1024px); below it a full-screen overlay menu (`z-[60]`) takes over, locking body scroll.

### Adding a new section

1. Add copy to `COPY_RAW` in `lib/content.ts` using `L(en, es)`.
2. Create component in `components/`, call `useLanguage()` for copy.
3. Wrap reveal animations in `<Reveal>` with staggered `delay` props.
4. Import and place in `app/page.tsx`.
5. If the section needs a nav anchor, add an `id` attribute and a link in `Navbar` + `Footer`.
