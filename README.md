# Hertwave — Studio Website

Marketing site for **Hertwave**, a premium web studio. Built as a showcase of
modern front-end engineering: real-time WebGL shaders, a 3D portfolio carousel,
fully internationalized content (PT/EN), and a hardened contact pipeline — all on
the Next.js App Router with React Server Components.

**Live demo:** https://hertwave.com

---

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, React Server Components) |
| UI runtime | React 19 |
| Language | TypeScript 5 (strict) |
| Styling | Tailwind CSS v4 (`@theme` tokens in CSS, no JS config) |
| Components | shadcn/ui on Base UI |
| 3D / WebGL | Three.js + React Three Fiber + Drei, custom GLSL shaders |
| Animation | Framer Motion |
| Charts | Recharts |
| Email | Resend (contact form) |
| Icons | Lucide |
| Fonts | Self-hosted variable fonts (Fraunces, General Sans, Geist Mono) via `next/font` |
| Tooling | pnpm, ESLint, Prettier |

## Technical highlights

- **GLSL hero.** The hero renders a flowing topographic/water field driven by a
  hand-written GLSL fragment shader (`src/components/sections/hero/hillsShaders.ts`),
  mounted through a single persistent Three.js context.
- **Kinetic WebGL services section.** A second custom shader field
  (`src/components/sections/services/kineticShaders.ts`) lights up the active
  service band on scroll, with the canvas frameloop paused out of view and a full
  no-JS editorial fallback for accessibility and crawlers.
- **3D portfolio carousel.** A circular R3F carousel with drag/snap navigation and
  3D image cards (`src/components/sections/portfolio/`).
- **Internationalization.** Locale-segmented routing (`src/app/[locale]/`) with
  typed PT/EN dictionaries (`src/i18n/`) and a language switcher.
- **Hardened contact form.** The API route
  (`src/app/api/contact/route.ts`) does in-memory rate limiting, a honeypot field,
  input sanitization + HTML escaping, and sends mail via Resend. Recipient and
  sender are configurable through environment variables.
- **Server-first.** Components default to Server Components; `"use client"` is
  opt-in only where interactivity or browser APIs are needed.
- **Motion that respects users.** Animations honor `prefers-reduced-motion`, and
  WebGL scenes degrade to static fallbacks.

## Running locally

Requires Node.js 20+ and [pnpm](https://pnpm.io).

```bash
pnpm install

# Set up environment variables
cp .env.example .env.local
# .env.local needs a Resend API key for the contact form to send mail.
# A placeholder value is enough to build and browse the site.

pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

```bash
pnpm dev          # Dev server
pnpm build        # Production build
pnpm start        # Serve the production build
pnpm lint         # ESLint
pnpm type-check   # tsc --noEmit
pnpm format       # Prettier
```

### Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | yes (for sending) | Resend API key used by the contact form |
| `RESEND_TO` | no | Override the contact-form recipient address |
| `RESEND_FROM` | no | Override the contact-form sender address |
| `NEXT_PUBLIC_GTM_ID` | no | Google Tag Manager container ID |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | no | Google Analytics measurement ID |

## Project structure

```
src/
├── app/
│   ├── [locale]/        # Locale-segmented routes (home, sobre, servicos, ...)
│   └── api/contact/     # Contact form endpoint (Resend)
├── components/
│   ├── sections/        # Page sections (hero, services, portfolio, pricing, ...)
│   ├── ui/              # shadcn/ui components
│   ├── layout/          # Header, Footer, Container
│   └── shared/          # Reusable building blocks
├── content/             # Static content (navigation, portfolio, contact, legal)
├── i18n/                # Dictionaries (PT/EN) and locale config
├── hooks/ · lib/        # Hooks and utilities
public/                  # Fonts, images, icons
```

## License

© Hertwave. All rights reserved. Published for portfolio and reference purposes.
