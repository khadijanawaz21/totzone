# tot.zone

> *teach a thing. learn a thing. both, on one login.*

A mobile-first Progressive Web App for tutors and students across the South Asian subcontinent. One profile, two modes. This repo contains the public homepage.

The original brand documents ([tot-zone-brand-identity.md](tot-zone-brand-identity.md), [tot-zone-brand-guidelines.md](tot-zone-brand-guidelines.md)) describe a warm amber/terracotta direction. The current build uses a cool blue palette (#384959 / #6A89A7 / #88BDF2 / #BDDDFC) and editorial typography. The brand docs are kept for reference; the live tokens are in [tailwind.config.ts](tailwind.config.ts).

---

## Stack

| | |
|---|---|
| Framework | Next.js 14, App Router |
| Language | TypeScript, strict mode, `noUncheckedIndexedAccess` |
| Styling | Tailwind CSS with custom tokens |
| Fonts | Fraunces variable + Plus Jakarta Sans, via `next/font/google` |
| Animation | Framer Motion, respects `prefers-reduced-motion` |
| Icons | Lucide React |
| PWA | `next-pwa` |

No external UI libraries. Every primitive is built in-repo.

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
npm run typecheck  # tsc --noEmit
npm run lint
```

---

## Project structure

```
src/
├── app/
│   ├── layout.tsx          Root layout, fonts, metadata
│   ├── page.tsx            Homepage composition
│   ├── globals.css         Tailwind + base + utilities (.scribble, .grain)
│   └── offline/page.tsx    PWA offline fallback
├── components/
│   ├── layout/             Nav, Footer, MobileBottomNav
│   ├── sections/           Hero, TrustBar, HowItWorks, FeaturedTutors,
│   │                       WhySection, SubjectCategories, SocialProof, FinalCTA
│   └── ui/                 Button, Card, Tag, Avatar, Dot, Logo, HeroVisual
└── lib/
    └── data.ts             Tutors, testimonials, subjects, steps

public/
├── manifest.json
├── favicon.svg
└── icons/                  PWA icons (SVG)
```

---

## Color tokens

All tokens live in [tailwind.config.ts](tailwind.config.ts). Don't hard-code hex in components.

| Name | Hex | Tailwind | Used for |
|---|---|---|---|
| paper | `#BDDDFC` | `bg-paper` | Page background |
| paper-deep | `#A7CBED` | `bg-paper-deep` | Section accent (Why) |
| sky | `#88BDF2` | `bg-sky` `text-sky` | The dot, accent fills, highlights |
| sky-soft | `#D6E9FA` | `bg-sky-soft` | Soft fills |
| slate | `#6A89A7` | `text-slate` | Secondary text, soft strokes |
| ink | `#384959` | `bg-ink` `text-ink` | Primary text, primary CTA, dark sections |
| ink-soft | `#4F657A` | `text-ink-soft` | De-emphasized headlines |
| line | `#9BC1E5` | `border-line` | Subtle blue borders |
| note1/2/3 | warm pastels | `bg-note1` etc | Sticky-note testimonials |

---

## Typography

Two faces, used with restraint.

- `font-display` is Fraunces, variable, with `opsz` and `SOFT` axes wired up. Used for headlines and editorial moments. Italic carries weight: it shows up on emotional words and on the `t.` of the app icon.
- `font-sans` is Plus Jakarta Sans. All UI, body, buttons.

Scale lives in the Tailwind config: `text-mega`, `text-display`, `text-h1`, `text-h2`, `text-h3`, `text-h4`, `text-body-lg`, `text-body`, `text-small`, `text-label`.

The headline pattern is editorial: each line behaves differently. Italic, weight, size, and tracking are pushed to dramatize the contrast. Don't tame it.

---

## Sections

Composed in [src/app/page.tsx](src/app/page.tsx) in this order:

1. **Nav** ([Nav.tsx](src/components/layout/Nav.tsx)). Sticky. Logo, link row, an animated "live in 11 cities" pill on desktop, a hamburger drawer on mobile.
2. **Hero** ([Hero.tsx](src/components/sections/Hero.tsx)). Three-line stacked headline (mixed sizes, mixed weight, italic on line two). Editorial stats credit row. A floating margin annotation on desktop. Visual is a sticker-pack composition ([HeroVisual.tsx](src/components/ui/HeroVisual.tsx)).
3. **TrustBar** ([TrustBar.tsx](src/components/sections/TrustBar.tsx)). Full-width ink section running a kinetic Fraunces-italic marquee.
4. **HowItWorks** ([HowItWorks.tsx](src/components/sections/HowItWorks.tsx)). Pill tabs (learn/teach). Each step has a massive faded numeral behind a small live numeral, in classic magazine style.
5. **FeaturedTutors** ([FeaturedTutors.tsx](src/components/sections/FeaturedTutors.tsx)). Three cards, *three different layouts*: profile, pull-quote on ink, stats-forward transit ticket. Slight vertical offset between cards on desktop.
6. **WhySection** ([WhySection.tsx](src/components/sections/WhySection.tsx)). Magazine pull-quote spread on a paper-deep wash, with a rotated rail label, a giant headline, and a two-column body block.
7. **SubjectCategories** ([SubjectCategories.tsx](src/components/sections/SubjectCategories.tsx)). A wall of subject pills with subtly varied sizes, rotations, and tones. Reads like a sticker wall.
8. **SocialProof** ([SocialProof.tsx](src/components/sections/SocialProof.tsx)). Three testimonials styled as pinned sticky notes, rotated and in three pastel tones.
9. **FinalCTA** ([FinalCTA.tsx](src/components/sections/FinalCTA.tsx)). Oversized closing headline. Two confident buttons. A trailing all-caps disclaimer line.
10. **Footer** ([Footer.tsx](src/components/layout/Footer.tsx)). Ink-on-paper sign-off line, then the link grid, social, and locale pins.
11. **MobileBottomNav** ([MobileBottomNav.tsx](src/components/layout/MobileBottomNav.tsx)). Fixed at the bottom on mobile. Home / Search / Sessions / Profile.

---

## PWA

- [manifest.json](public/manifest.json): `display: standalone`, theme color `#384959`, background `#BDDDFC`
- Service worker generated by `next-pwa` at build time
- Offline fallback at [/offline](src/app/offline/page.tsx)
- App icon: deep ink circle with italic `t.` in sky blue

For iOS home-screen install, generate PNG copies from [icon.svg](public/icons/icon.svg) at 192 and 512 px and add the entries back to `manifest.json`.

---

## Security

- Strict CSP, X-Frame-Options DENY, X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin, Permissions-Policy disabling camera/mic/geolocation. All in [next.config.js](next.config.js).
- No `dangerouslySetInnerHTML`.
- All external links use `rel="noopener noreferrer"`.
- `poweredByHeader: false`.

---

## Build output

```
Route (app)                              Size     First Load JS
┌ ○ /                                    ~45 kB         ~140 kB
└ ○ /offline                             ~0.2 kB        ~96 kB
```

Static prerender, no server-side work, no third-party scripts.

---

## What is intentionally not here

- No login, no auth.
- No mock backend. Data lives in [src/lib/data.ts](src/lib/data.ts).
- No video on homepage.
- No analytics. Add deliberately when needed.
