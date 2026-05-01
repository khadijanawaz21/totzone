# tot.zone

> *In the zone — teach and be taught.*

A mobile-first Progressive Web App for tutors and students across the South Asian subcontinent. One profile, two modes — teach what you know, learn what you don't. This repo contains the **public homepage**.

The brand is the spec. Every visual and structural decision in this codebase traces back to:

- [tot-zone-brand-identity.md](tot-zone-brand-identity.md)
- [tot-zone-brand-guidelines.md](tot-zone-brand-guidelines.md)

If something in the code looks ambiguous, those documents win.

---

## Stack

| | |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict mode, `noUncheckedIndexedAccess`) |
| Styling | Tailwind CSS with custom brand tokens |
| Fonts | Fraunces + Plus Jakarta Sans via `next/font/google` |
| Animation | Framer Motion (respects `prefers-reduced-motion`) |
| Icons | Lucide React |
| PWA | `next-pwa` — manifest, service worker, offline fallback |

No external UI libraries. Every primitive is built to brand spec.

---

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # strict tsc --noEmit
npm run lint
```

---

## Project structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata
│   ├── page.tsx            # Homepage — composes the sections in order
│   ├── globals.css         # Tailwind + base styles + utilities
│   └── offline/page.tsx    # PWA offline fallback
├── components/
│   ├── layout/             # Nav, Footer, MobileBottomNav
│   ├── sections/           # Hero, TrustBar, HowItWorks, FeaturedTutors,
│   │                       # WhySection, SubjectCategories, SocialProof, FinalCTA
│   └── ui/                 # Button, Card, Tag, Avatar, Dot, Logo, HeroVisual
└── lib/
    └── data.ts             # Featured tutors, testimonials, subject list, steps

public/
├── manifest.json
├── favicon.svg
└── icons/                  # PWA app icons (SVG, scalable)
```

---

## Brand tokens

All tokens live in [tailwind.config.ts](tailwind.config.ts) and are referenced by name throughout the code. Never hard-code a hex value in a component.

### Colors

| Name | Hex | Tailwind class | Used for |
|---|---|---|---|
| Cream | `#FDF8F4` | `bg-cream` `text-cream` | Page background, default surface |
| Blush | `#F5C4B3` | `bg-blush` | Tags, avatars, secondary fills |
| Light Terracotta | `#F0997B` | `bg-terracotta-light` | Hover states, decorative |
| Terracotta | `#D85A30` | `bg-terracotta` `text-terracotta` | Primary brand color, links, secondary buttons |
| Deep Terracotta | `#993C1D` | `text-terracotta-deep` | Pressed states, emphasis |
| Deep Brown | `#3D1A08` | `text-brown` | All text, the `tot` and `zone` in the logo |
| Amber Light | `#FAC775` | `bg-amber-light` | Tags, badges, highlights |
| Amber | `#EF9F27` | `bg-amber` | The logo dot, primary CTA buttons — used with restraint |
| Border | `#F0D9CE` | `border-border` | Card borders, dividers |
| Muted | `#8C4A2F` | `text-muted` | Placeholder text |

### Typography

| Class | Font | Usage |
|---|---|---|
| `font-display` | Fraunces (variable, with `opsz` + `SOFT` axes) | Headlines, brand moments |
| `font-sans` | Plus Jakarta Sans | All UI, body text, buttons, labels |
| `text-display` | clamp(2.25rem → 4rem) Fraunces | Hero |
| `text-h1` | clamp(1.875rem → 2.5rem) Fraunces | Section titles |
| `text-h2` | clamp(1.625rem → 2rem) Fraunces | Sub-sections |
| `eyebrow` (utility) | Plus Jakarta Sans 11px / 0.1em / uppercase | Section labels |

Italic Fraunces is reserved for emotionally weighted words and the slogan.

### Components

- **Button** — `<Button variant="primary|secondary|ghost" size="sm|md|lg" />`. Supports both `<button>` and `<Link>` via the `href` prop.
- **Card** — Cream background, 0.5px border, 10px radius. Depth comes from borders, never shadows.
- **Tag** — Blush or amber-light, uppercase, 11px, 0.05em tracking.
- **Avatar** — Initials in a Blush or Amber-light circle. No images.
- **Dot** — The amber dot motif, available at any size for use as bullet, divider, or decorative accent.
- **Logo** — Always `tot` + amber `.` + `zone` in Fraunces 500.

---

## Homepage sections

Composed in [src/app/page.tsx](src/app/page.tsx) in this order:

1. **Nav** — Sticky. Hamburger on mobile, link row on desktop. Cream with a subtle border that appears only on scroll.
2. **Hero** — Asymmetric two-column. Italic Fraunces emphasis on *teach* and *taught*. SVG composition of two intersecting circles meeting at a small amber dot — the visual translation of the brand truth.
3. **TrustBar** — Single line, terracotta on cream. Animated marquee on mobile, static centered row on desktop.
4. **HowItWorks** — Tabbed. Pill toggle between *I want to learn* and *I want to teach*. Each step is large amber number + Fraunces title + Plus Jakarta body.
5. **FeaturedTutors** — Three real-feeling tutor cards. Horizontal snap-scroll on mobile, grid on desktop. South Asian names, subjects, PKR rates.
6. **WhySection** — The emotional core. Terracotta background, cream type. The Facebook-group founding truth, given a frame.
7. **SubjectCategories** — Pill-shaped subject tags. Horizontal scroll on mobile, wrapping flex on desktop.
8. **SocialProof** — Parent, student, tutor — three voices, slightly offset for rhythm.
9. **FinalCTA** — Quiet, confident, two buttons.
10. **Footer** — Cream with a blush top border. Logo, three nav columns, social icons, copyright, region marks.
11. **MobileBottomNav** — Fixed at the bottom on mobile only. Home / Search / Sessions / Profile.

---

## PWA

- [manifest.json](public/manifest.json) — `display: standalone`, theme color terracotta, background cream
- Service worker generated at build time by `next-pwa`
- Offline fallback page at [/offline](src/app/offline/page.tsx) — branded, calm copy
- App icon is an amber circle with `t.` in Deep Brown Fraunces ([icon.svg](public/icons/icon.svg)) plus a maskable variant ([icon-maskable.svg](public/icons/icon-maskable.svg))

> **Note on icons.** The PWA ships SVG icons, which work in modern browsers including Chrome on Android. iOS Safari (the home-screen install path) prefers PNG. When you're ready to ship to iOS, generate PNG copies at 192px and 512px from `icon.svg` (e.g. via `rsvg-convert` or any browser-based SVG-to-PNG tool) and re-add the PNG entries to the manifest.

---

## Security baseline

- Strict CSP, X-Frame-Options DENY, X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin, Permissions-Policy disabling camera/mic/geolocation — all configured in [next.config.js](next.config.js)
- No `dangerouslySetInnerHTML` anywhere
- All external links use `rel="noopener noreferrer"`
- `poweredByHeader: false`
- TypeScript strict mode prevents whole classes of runtime errors

---

## Performance

- Static prerendering for the homepage
- Google Fonts loaded via `next/font` with `display=swap` — no FOIT, no extra DNS round-trips
- Framer Motion is used sparingly and respects `prefers-reduced-motion` (handled globally in [globals.css](src/app/globals.css))
- No drop shadows, no expensive filters
- Hero visual is SVG, not an image

Build output (production):

```
Route (app)                              Size     First Load JS
┌ ○ /                                    ~43 kB         ~140 kB
└ ○ /offline                             ~0.2 kB        ~96 kB
```

---

## What's intentionally not here

- No login, no authenticated routes — this build is the public homepage.
- No mock backend, no API routes — the data lives in [src/lib/data.ts](src/lib/data.ts).
- No video — homepage is static for now.
- No analytics, no third-party scripts — keeps the CSP tight and the bundle lean. Add deliberately when needed.

---

## When the brand and the code disagree

The brand wins. Reread the two markdown documents at the top of this README, then redo the section.
