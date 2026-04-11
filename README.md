# Aavishkaar Labs — Landing Page

A production-ready, SEO-optimized landing page built with **Next.js 15**, **TypeScript**, and **Tailwind CSS**. Designed as the digital front door for Aavishkaar Labs — a technology umbrella brand hosting multiple digital products.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
open http://localhost:3000
```

## Production Build

```bash
npm run build
npm start
```

## Project Structure

```
aavishkaar-labs/
├── app/
│   ├── globals.css          # Tailwind directives + custom utilities
│   ├── layout.tsx           # Root layout (fonts, metadata, JSON-LD)
│   ├── page.tsx             # Home page (assembles all sections)
│   ├── not-found.tsx        # Custom 404 page
│   ├── sitemap.ts           # Dynamic sitemap generation
│   └── robots.ts            # Robots.txt generation
├── components/
│   ├── logo.tsx             # LogoIcon + LogoFull (SVG components)
│   ├── navbar.tsx           # Responsive navbar with scroll effects
│   ├── hero.tsx             # Hero section with animated entrance
│   ├── section-header.tsx   # Reusable section header component
│   ├── about.tsx            # About section with etymology
│   ├── products.tsx         # Product cards (scalable grid)
│   ├── features.tsx         # Feature grid (6 items)
│   ├── cta.tsx              # Call-to-action section
│   └── footer.tsx           # Footer with links + social
├── lib/
│   ├── site-config.ts       # Centralized site metadata
│   └── utils.ts             # Helpers (cn, JSON-LD generators)
├── public/
│   ├── icon.svg             # SVG favicon
│   └── site.webmanifest     # PWA manifest
├── tailwind.config.ts       # Brand design tokens
├── next.config.ts           # Next.js configuration
├── tsconfig.json            # TypeScript configuration
└── package.json
```

## Architecture Decisions

### Design System

All brand tokens are defined in `tailwind.config.ts`:

| Token             | Value       | Usage                          |
| ----------------- | ----------- | ------------------------------ |
| `brand-900`       | `#0a1628`   | Primary dark background        |
| `cyan-electric`   | `#00e5ff`   | Primary accent, CTAs           |
| `cyan-glow`       | `#00b8d4`   | Secondary accent               |
| `spark`           | `#fbbf24`   | Highlight / spark moments      |
| `surface-primary` | `#030b1a`   | Page background                |
| `surface-card`    | `#0c2244`   | Card backgrounds               |

**Typography stack:**
- **Display:** Outfit — geometric sans with character
- **Body:** Plus Jakarta Sans — clean, highly readable
- **Mono:** JetBrains Mono — technical labels and badges

### SEO Implementation

- **Metadata API**: Title templates, OG/Twitter cards via `layout.tsx`
- **JSON-LD**: Organization + WebSite schema injected in `<head>`
- **Sitemap**: Auto-generated at `/sitemap.xml` via `app/sitemap.ts`
- **Robots**: Auto-generated at `/robots.txt` via `app/robots.ts`
- **Semantic HTML**: Proper heading hierarchy, landmarks, ARIA labels
- **Performance**: Font `display: swap`, optimized loading order

### Accessibility

- Skip-to-content link
- ARIA labels on interactive elements
- Keyboard-navigable mobile menu with `aria-expanded`
- Semantic landmarks (`<header>`, `<main>`, `<footer>`, `<section>`, `<nav>`)
- Color contrast ratios meet WCAG AA standards
- Reduced motion support via Tailwind's `motion-reduce` utilities

### Performance Optimizations

- **Fonts**: Google Fonts via `next/font` with `display: swap` (no layout shift)
- **Client Components**: Only `navbar.tsx` uses `"use client"` (scroll + menu state)
- **CSS**: Tailwind purges unused styles in production
- **Images**: `next/image` ready (add images to `/public/` and use `<Image>`)
- **Security Headers**: X-Frame-Options, X-Content-Type-Options, Referrer-Policy

## Adding a New Product

Edit the `products` array in `components/products.tsx`:

```tsx
{
  name: "YourProduct",
  tagline: "Short tagline",
  description: "What it does in 1-2 sentences.",
  status: "coming-soon",  // "live" | "beta" | "coming-soon"
  accentColor: "#yourColor",
  icon: (
    <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8">
      {/* Your icon paths */}
    </svg>
  ),
}
```

## Pre-Launch Checklist

Before deploying to production:

- [ ] Replace placeholder URLs in `lib/site-config.ts` with real domain
- [ ] Generate and add favicon files (`favicon.ico`, `apple-touch-icon.png`, `android-chrome-*.png`)
- [ ] Create and add `/public/og-image.png` (1200×630px)
- [ ] Add real social media URLs
- [ ] Replace `hello@aavishkaarlabs.com` with real contact email
- [ ] Add analytics (Vercel Analytics, Plausible, or PostHog)
- [ ] Set up error monitoring (Sentry)
- [ ] Test with Lighthouse (target: 95+ on all metrics)
- [ ] Validate structured data at https://search.google.com/test/rich-results
- [ ] Submit sitemap to Google Search Console
- [ ] Test OG tags at https://www.opengraph.xyz

## Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

### Docker

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
```

## Tech Stack

| Layer       | Technology             |
| ----------- | ---------------------- |
| Framework   | Next.js 15 (App Router)|
| Language    | TypeScript 5.7         |
| Styling     | Tailwind CSS 3.4       |
| Fonts       | next/font (Google)     |
| Deployment  | Vercel / Docker        |

## License

Proprietary — Aavishkaar Labs. All rights reserved.
