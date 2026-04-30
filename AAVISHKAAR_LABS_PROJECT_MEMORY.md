# Aavishkaar Labs — Project Memory

> Persistent context document for AI coding assistants. Last updated: April 10, 2026.

---

## Project Overview

Aavishkaar Labs is a **technology umbrella brand** that hosts multiple digital products and apps. This repository contains its primary **landing page and brand identity system** — the public-facing front door for the entire product ecosystem.

"Aavishkaar" (आविष्कार) is a Sanskrit word meaning **invention, innovation, discovery**. This meaning is central to all branding and messaging decisions.

---

## Goals

- Establish a premium, globally appealing brand identity
- Build a production-ready, SEO-optimized landing page
- Create a scalable design system that extends to sub-products
- Achieve top-tier Core Web Vitals scores (Lighthouse 95+)
- Maintain clean, composable architecture for long-term iteration

---

## Tech Stack

| Layer      | Choice                                                                                                                 |
| ---------- | ---------------------------------------------------------------------------------------------------------------------- |
| Framework  | Next.js 15 (App Router)                                                                                                |
| Language   | TypeScript 5.7                                                                                                         |
| Styling    | Tailwind CSS 3.4                                                                                                       |
| Fonts      | Outfit (display), Plus Jakarta Sans (body), JetBrains Mono (mono) — loaded via `next/font/google` with `display: swap` |
| Deployment | Vercel (primary) or Docker                                                                                             |
| Linting    | ESLint with `next/core-web-vitals`                                                                                     |

Additional dependencies: `next-themes` (v0.x) for dark/light mode switching. All other UI is CSS-only; no shadcn, Radix, or Framer Motion.

---

## Architecture / Code Decisions

### Folder Structure

```
aavishkaar-labs/
├── app/
│   ├── globals.css            # Tailwind directives + custom utilities
│   ├── layout.tsx             # Root layout: fonts, metadata, JSON-LD, skip-link
│   ├── page.tsx               # Home — assembles section components
│   ├── not-found.tsx          # Custom 404
│   ├── sitemap.ts             # Dynamic sitemap generation
│   └── robots.ts              # Dynamic robots.txt
├── components/
│   ├── logo.tsx               # LogoIcon (standalone) + LogoFull (icon + wordmark)
│   ├── navbar.tsx             # Only client component ("use client") — scroll + mobile menu
│   ├── hero.tsx               # Hero with animated badge, logo, headline, CTAs
│   ├── section-header.tsx     # Reusable section header (label, divider, title, description)
│   ├── about.tsx              # Etymology, stats, geometric visual
│   ├── products.tsx           # Scalable product card grid
│   ├── features.tsx           # 6-item feature grid with numbered items
│   ├── cta.tsx                # Contact / call-to-action
│   └── footer.tsx             # Links, social, branding
├── lib/
│   ├── site-config.ts         # Centralized metadata (name, URLs, keywords, social links)
│   └── utils.ts               # cn() helper, JSON-LD schema generators
├── public/
│   ├── icon.svg               # SVG favicon (prism + spark)
│   └── site.webmanifest       # PWA manifest
├── tailwind.config.ts         # Full brand design token system
├── next.config.ts             # Security headers, image optimization
├── tsconfig.json              # Strict mode, bundler resolution, path aliases (@/*)
└── postcss.config.js
```

### Key Decisions

- **Client components**: `navbar.tsx`, `theme-provider.tsx`, and `theme-toggle.tsx` use `"use client"`. Everything else is a Server Component.
- **Path alias**: `@/*` maps to project root (configured in `tsconfig.json`).
- **No `src/` directory**: Flat structure with `app/`, `components/`, `lib/` at root.
- **cn() utility**: Custom class-merge function in `lib/utils.ts` (no `clsx`/`tailwind-merge` dependency — just a simple filter-join).
- **Logo as component**: `LogoIcon` and `LogoFull` are SVG React components with configurable `size`, `animated`, and `className` props. Not image files.
- **Product data**: Defined as a typed array in `components/products.tsx`. To add a product, push to the `products` array with `name`, `tagline`, `description`, `status` (`"live" | "beta" | "coming-soon"`), `accentColor`, and `icon` (JSX SVG).

---

## Brand Identity System

### Logo Concept — "The Circuit Tree"

A single **root node** (filled circle with "A") at the bottom sends a **vertical trunk** upward that branches into **three levels of terminal nodes** (product endpoints), using horizontal and diagonal strokes. Inspired by circuit board schematics and tree data structures — structured technology that grows naturally. The mark is entirely geometric with no decorative flourishes.

The SVG uses **`currentColor` throughout** for all strokes and fills (except the "A" glyph in the root which is always `fill="white"`). Control the logo color by setting a `text-*` class on `<LogoIcon>` or `<LogoFull>`. The default for all site usages is `text-cyan-electric`.

### Color Palette

| Token                 | Hex                    | Role                             |
| --------------------- | ---------------------- | -------------------------------- |
| `brand-900`           | `#0a1628`              | Primary dark background          |
| `brand-800`           | `#0f2341`              | Elevated surfaces                |
| `cyan-electric`       | `#00e5ff`              | Primary accent, CTAs, highlights |
| `cyan-glow`           | `#00b8d4`              | Secondary accent                 |
| `cyan-soft`           | `#80f0ff`              | Hover states                     |
| `spark` / `spark-hot` | `#fbbf24` / `#f59e0b`  | Spark accent, warmth             |
| `surface-primary`     | `#030b1a`              | Page background                  |
| `surface-elevated`    | `#081b36`              | Cards, overlays                  |
| `surface-card`        | `#0c2244`              | Product cards                    |
| `surface-border`      | `rgba(0,229,255,0.08)` | Subtle borders                   |

### Typography

- **Display** (`font-display`): Outfit — geometric sans with rounded terminals
- **Body** (`font-body`): Plus Jakarta Sans — clean, highly readable
- **Mono** (`font-mono`): JetBrains Mono — labels, badges, code

### Custom CSS Utilities (defined in `globals.css`)

- `.text-gradient` — cyan gradient text
- `.text-gradient-warm` — amber gradient text
- `.glow-cyan` — cyan box-shadow glow
- `.glow-line` — horizontal gradient line separator
- `.noise-overlay` — subtle noise texture via pseudo-element
- `.border-glow` / `.border-glow-hover` — glowing border with hover transition

### Tailwind Animations (defined in `tailwind.config.ts`)

- `animate-fade-in`, `animate-fade-up`, `animate-slide-right`
- `animate-pulse-glow`, `animate-spin-slow`, `animate-float`

---

## Features Implemented

- [x] Full landing page with 6 sections (Hero, About, Products, Features, CTA, Footer)
- [x] Responsive navbar with scroll-aware background and mobile hamburger menu
- [x] Brand logo as reusable SVG components (icon + full lockup)
- [x] SVG favicon
- [x] SEO metadata (title templates, OG, Twitter cards)
- [x] JSON-LD structured data (Organization + WebSite schemas)
- [x] Dynamic sitemap.xml and robots.txt
- [x] Skip-to-content accessibility link
- [x] ARIA labels, semantic landmarks, keyboard navigation
- [x] Security headers (X-Frame-Options, X-Content-Type-Options, Referrer-Policy)
- [x] PWA web manifest
- [x] Custom 404 page
- [x] CSS-only animations (no JS animation libraries)
- [x] Dark theme throughout (deep blue palette)
- [x] Standalone HTML preview file for design reference

---

## Pending Tasks

### High Priority

- [ ] Generate raster favicon files (`favicon.ico`, `apple-touch-icon.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png`) from the SVG source
- [ ] Create OG image (`/public/og-image.png`, 1200×630px)
- [ ] Replace placeholder URLs in `lib/site-config.ts` with production domain
- [ ] Replace placeholder email (`hello@aavishkaarlabs.com`) if different
- [ ] Add real social media URLs
- [ ] Add analytics (Vercel Analytics, Plausible, or PostHog)

### Medium Priority

- [ ] Add scroll-triggered reveal animations (Intersection Observer) for sections
- [ ] Add mouse-follow glow effect on product cards (track `--mouse-x`, `--mouse-y` CSS vars)
- [ ] Build individual product pages (`/products/prism`, `/products/forge`, etc.)
- [ ] Add a blog section or route (`/blog`)
- [ ] Add a careers page
- [ ] Implement contact form (with server action or API route)
- [ ] Add error monitoring (Sentry)
- [ ] Self-host fonts (download Outfit, Plus Jakarta Sans, JetBrains Mono to `/public/fonts/`) for zero external requests

### Low Priority

- [x] Add dark/light theme toggle — implemented via `next-themes` with system preference + manual toggle
- [ ] Add i18n support
- [ ] Add page transition animations
- [ ] Create a Storybook or component showcase
- [ ] Add E2E tests (Playwright)

---

## Constraints / Preferences

- **Design direction**: Dark theme, deep blue + electric cyan, minimal, geometric, tech-focused, subtly futuristic. No gradients-on-white, no purple, no generic SaaS aesthetic.
- **No unnecessary dependencies**: Avoid adding libraries for things CSS can handle. No Framer Motion unless complex orchestration is truly needed. No UI component libraries unless building a complex app section.
- **Performance**: Target Lighthouse 95+ on all metrics. Minimize client-side JS. Prefer Server Components.
- **Accessibility**: WCAG AA minimum. All interactive elements keyboard-accessible. Semantic HTML always.
- **Mobile-first**: All layouts designed mobile-first, scaled up with breakpoints.
- **Typography**: Never use Inter, Roboto, Arial, or system-ui as primary fonts. The chosen stack (Outfit / Plus Jakarta Sans / JetBrains Mono) is intentional and should not be changed without discussion.

---

## Important Context

1. **Umbrella brand model**: Aavishkaar Labs is not a single product. It's a studio/holding structure. The landing page must communicate "ecosystem" — multiple products under one roof. The product card system is designed to scale; new products should be trivial to add.

2. **Active products**: The ecosystem section currently lists **one product** — a finance app using the placeholder name **"Dekodd"** (Sanskrit for _wealth/prosperity_, fits the brand's naming philosophy). Status is `coming-soon`. All previous illustrative placeholders (Prism, Forge, Meridian, Cortex) have been removed. Update the `name`, `tagline`, and `description` fields in `components/products.tsx` (lines 15–19) once the real product name is confirmed.

3. **Brand identity artifacts exist**: A separate brand identity guide was created earlier in the conversation (HTML file with logo variants, color palette, typography, app icon scaling, and design rationale). That file used slightly different color values (older palette with `#3B82F6` blues and Sora font). The **Next.js project is the canonical source** — it uses the refined palette (`#00e5ff` cyan-electric) and Outfit font. Defer to the Next.js `tailwind.config.ts` for all token values.

4. **No backend yet**: The project is a static landing page. No database, no auth, no API routes. When backend features are needed (contact form, blog CMS), prefer Next.js Server Actions or API routes with lightweight solutions.

5. **Hindi/Sanskrit script**: The About section includes Devanagari text (आविष्कार). Ensure any font changes still support this script, or load a fallback that does.

---

## Instructions for AI Assistant

When continuing work on this project in VS Code:

1. **Read `tailwind.config.ts` first** before writing any styled component. All brand tokens are there. Never hardcode colors — use the token classes (`text-cyan-electric`, `bg-surface-card`, `border-surface-border`, etc.).

2. **Follow the existing component pattern**: Each section is a self-contained component in `components/`. It exports a named function, uses `SectionHeader` for consistency, and receives no props (data is co-located). Keep this pattern unless building truly reusable/shared components.

3. **Minimize client components**: Default to Server Components. Only add `"use client"` when you need hooks, event handlers, or browser APIs. If only a small part of a component needs interactivity, extract that part into a separate client component.

4. **Use the `cn()` helper** from `lib/utils.ts` for conditional classes. It's intentionally simple — if you need more power, consider adding `clsx` but not `tailwind-merge` (our classes don't conflict).

5. **When adding new pages**: Use `app/[route]/page.tsx`. Add SEO metadata using the `metadata` export. Add the route to `app/sitemap.ts`.

6. **When adding new products**: Edit the `products` array in `components/products.tsx`. Follow the existing `Product` interface (`name`, `tagline`, `description`, `status`, `accentColor`, `icon`). Currently one product exists (finance app, `coming-soon`). When a second product is added, change the wrapping `div` from `flex justify-center` back to `grid sm:grid-cols-2 gap-6 lg:gap-8` and remove `max-w-xl` from the article. Choose an accent color that doesn't clash with the existing cyan-electric (`#00e5ff`).

7. **Keep animations CSS-only** unless building something that genuinely requires JS orchestration (e.g., scroll-linked parallax, complex staggered sequences).

8. **Commit messages**: Use conventional commits (`feat:`, `fix:`, `chore:`, `docs:`, `style:`, `refactor:`).

9. **Don't break the existing design language**. When in doubt about a design decision, reference the color palette and typography section above. The aesthetic is: _precise, geometric, premium, minimal, dark_.

10. **Test responsively**. Every component must work at 320px (mobile), 768px (tablet), and 1280px+ (desktop). The existing breakpoints in Tailwind are standard (`sm`, `md`, `lg`, `xl`).

---

## Session Changelog

### April 10, 2026 — Session 1

- **Products section overhauled**: Removed all 4 illustrative placeholder products (Prism, Forge, Meridian, Cortex).
- **Finance app added**: Single `coming-soon` product card added in `components/products.tsx`. Placeholder name "Dekodd" (Sanskrit: _wealth/prosperity_) — to be replaced when real name is confirmed.
- **Layout adjusted**: Products grid changed from `sm:grid-cols-2` to `flex justify-center` with `max-w-xl` on the card, appropriate for a single-item listing. Revert this when a second product is added (see instruction #6 above).
- **Section description updated**: Copy changed to reflect a single upcoming launch rather than a multi-product ecosystem.

### April 10, 2026 — Session 3: Dark / Light Mode

**Architecture:**

- `next-themes` installed; `tailwind.config.ts` set to `darkMode: "class"`.
- `components/theme-provider.tsx` (NEW): thin `"use client"` wrapper around `NextThemesProvider`. Configured with `attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange`.
- `components/theme-toggle.tsx` (NEW): Sun/Moon toggle button; uses `resolvedTheme` + a `mounted` guard to prevent hydration mismatch. Placed in Navbar (desktop + mobile).
- `app/layout.tsx`: `<body>` sets base light/dark Tailwind classes (`bg-slate-50 dark:bg-[#030b1a]`); viewport `themeColor` now has separate light/dark entries.

**Color strategy — light mode palette:**

- Backgrounds: `bg-slate-50` (page) · `bg-white` (cards) · `bg-slate-100` (elevated / footer)
- Text: `text-slate-900` (headings) · `text-slate-700` (body) · `text-slate-600` (secondary) · `text-slate-500` (muted) · `text-slate-400` (very muted)
- Borders: `border-slate-200` (everywhere `border-surface-border` was used)
- Accent text (standalone): `text-cyan-muted` (#006d77) in light, `text-cyan-electric` in dark — ensures WCAG AA contrast on white
- Accent buttons: `bg-cyan-electric` is kept in both modes (button contrast is fine)

**Custom CSS utilities updated (`globals.css`):**

- `.glow-line`: light → `rgba(0,0,0,0.08)` solid; dark → cyan gradient (override via `.dark .glow-line`)
- `.border-glow`: light → `rgba(0,0,0,0.08)`; dark → `rgba(0,229,255,0.08)` (override via `.dark .border-glow`)
- `.border-glow-hover:hover`: light → subtle shadow; dark → cyan glow shadow

**Files updated:** tailwind.config.ts, globals.css, layout.tsx, logo.tsx, navbar.tsx, hero.tsx, section-header.tsx, about.tsx, products.tsx, features.tsx, cta.tsx, footer.tsx

### April 10, 2026 — Session 2

- **Logo replaced**: Old "Prism of Invention" SVG replaced with "The Circuit Tree" (Concept 3 from `aavishkaar-labs-logo-concepts.html`). New logo: root node → vertical trunk → 3 branching levels → terminal nodes.
- **All logo colors → `currentColor`**: The SVG no longer hardcodes any hex colors. Pass `className="text-cyan-electric"` (or any `text-*`) to control the color. The "A" glyph in the root circle is permanently `fill="white"`. ViewBox is `0 0 180 210`; width is auto-calculated from the `size` prop.
- **`<a>` → `<Link>` across all components**: Fixed Next.js lint error `@next/next/no-html-link-for-pages`. Files changed: `logo.tsx` (home link), `navbar.tsx` (all nav + CTA links), `footer.tsx` (footer link columns), `cta.tsx` (Explore Products hash link). External links (`mailto:`, social URLs with `target="_blank"`) correctly remain as `<a>`.
- **Footer Products updated**: Removed old placeholder product links; now shows "Dekodd — Coming Soon" pointing to `#products`.
