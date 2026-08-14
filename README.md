# Novel Technologies

Marketing site for a dual-mission technology company: mentor-led training and
placement for individuals, and consulting, cloud, software and data services
for enterprises.

The design brief was that the duality has to be legible within seconds without
reading as two unrelated businesses. That is carried structurally rather than
decoratively — a two-door hero, an audience-split services mega menu, audience
badges on every service, and a dual closing CTA — under one restrained visual
system.

## Stack

| | |
|---|---|
| Framework | Next.js 16.3 (App Router, Turbopack) |
| Language | TypeScript 5.9, strict |
| Styling | Tailwind CSS 4 (CSS-first `@theme` config) |
| Fonts | Inter + JetBrains Mono via `next/font` (self-hosted at build) |
| Rendering | Fully static — every route prerendered |
| Dependencies | React, React DOM, Next. No UI, icon, or utility libraries. |

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
```

```bash
npm run build      # production build
npm start          # serve the production build
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
```

## Pages

All 24 routes are statically prerendered.

| Route | Notes |
|---|---|
| `/` | Dual-audience hero, services by practice, proof points, testimonials, FAQ |
| `/about` | Story, mission, six values, 8-entry timeline, leadership |
| `/services` | All 8 services grouped into 3 practices |
| `/services/[slug]` | 8 detail pages — offerings, process, outcomes, stack, FAQs |
| `/industries` | 8 sectors with challenges, capabilities, compliance, example |
| `/careers` | Dual tab: our team / placement opportunities |
| `/blog` | Article listing |
| `/blog/category/[category]` | 4 statically generated category views |
| `/blog/[slug]` | 3 long-form articles with contents sidebar |
| `/contact` | Routed form, direct contacts, audience-split FAQ |
| `/privacy`, `/terms` | Legal, with contents sidebar |
| `/sitemap.xml`, `/robots.txt` | Generated from content |

## Architecture

Content is separated from presentation. Everything the site says lives in
`src/content/` as typed modules; pages are templates over that data. Adding a
ninth service is a data change, not a new page.

```
src/
├─ app/                     route segments, metadata, server action
├─ components/
│  ├─ layout/               Header (mega menu, drawer), Footer, Logo
│  ├─ sections/             composed page sections
│  ├─ seo/                  JSON-LD emitters
│  └─ ui/                   Button, Card, Section, Icon, Accordion, Tabs
├─ content/                 services, industries, company, blog, careers, faqs, legal
└─ lib/                     site config, utilities
```

### Design tokens

The palette, type scale, shadows and easing are defined once in
`src/app/globals.css` under `@theme`. Notes on the colour system are inline
there; the important constraint is below.

### Colour and contrast

The brand palette is used with one deliberate restriction. `#00A0E0` measures
**2.96:1** against white — below the 4.5:1 body-text minimum and below even the
3:1 large-text floor. It is therefore scoped to decoration, and three separate
gradient utilities exist so the rule is enforced by which class you reach for:

| Utility | Ramp | Use |
|---|---|---|
| `.brand-gradient` | navy → accent → bright | Decorative surfaces only — rules, washes, logo. No text. |
| `.brand-gradient-cta` | navy → accent | Anything carrying white text. Worst case 5.5:1. |
| `.brand-gradient-text` | navy → accent → `#0098D6` | Display text ≥30px only. 3.25:1. |

`.brand-gradient-cta` stops at `accent` for a second reason: percentage stops
resolve against each element's own box, so a three-stop ramp makes a narrow
button and a wide one look like different components.

All text pairings measured: ink `#0A1526` 17.1:1, muted `#4A5568` 7.5:1,
accent `#0868C4` 5.5:1 — all AA or better.

### Accessibility

- Skip link, semantic landmarks, one `<h1>` per page (verified across all routes)
- Tabs implement the WAI-ARIA pattern with manual activation and roving tabindex
- FAQs use native `<details>`/`<summary>` — correct semantics, zero JavaScript
- Form errors are associated via `aria-describedby`, with server-side validation authoritative
- Visible focus ring on every interactive element
- `prefers-reduced-motion` collapses transitions rather than removing state feedback
- No `<img>` elements — all imagery is inline SVG, so there is no alt-text debt

### SEO

Per-page metadata and canonicals, Open Graph and Twitter cards, generated
sitemap and robots, and JSON-LD for Organization, Service, BlogPosting,
FAQPage and BreadcrumbList.

Note that blog category filtering uses real prerendered routes rather than
client-side state. A client filter behind a Suspense boundary would leave the
listing absent from the served HTML — this was caught and changed during the
build. The careers tabs render **both** panels into the DOM and hide the
inactive one, for the same reason.

---

## Before launch

These are the deliberate gaps. Nothing here is broken; all of it is
placeholder content or an integration point that needs your decision.

### Required

1. **Wire up the contact form.** `src/app/contact/actions.ts` validates
   submissions fully and then logs them. It does not send anything anywhere.
   Replace the marked block with your email provider or CRM. **Until this is
   done, form submissions reach nobody** while telling the user they succeeded.

2. **Set the production URL.** `site.url` in `src/lib/site.ts` drives
   canonicals, sitemap and Open Graph.

3. **Replace placeholder identity.** Phone, address, email addresses and social
   handles in `src/lib/site.ts`.

4. **Have counsel review the legal pages.** `src/content/legal.ts` is a
   structurally complete plain-English starting point for a US training and
   consulting business. It has not been reviewed by a lawyer and does not
   account for your actual data flows or sub-processors.

### Content to replace

| What | Where |
|---|---|
| Statistics (3,400+, 87%, 140+) | `src/lib/site.ts` — use audited figures |
| Leadership names and bios | `src/content/company.ts` |
| Testimonials | `src/content/company.ts` — need attribution and permission |
| Job listings | `src/content/careers.ts` — or wire to your ATS |
| Industry examples | `src/content/industries.ts` — written as composites |

### Worth considering

- **Analytics.** None is installed. The privacy policy currently states that
  only strictly necessary cookies are used — update it if that changes.
- **Open Graph images.** Metadata is in place; no image is set. Add
  `opengraph-image.tsx` per route, or a static asset.
- **Photography.** The site currently uses no raster imagery by design. If you
  add photos, `next/image` is configured for AVIF/WebP.

## Deployment

Every route is static, so this deploys anywhere that runs Node. On Vercel it
needs no configuration. For a fully static host, add `output: 'export'` to
`next.config.mjs` — but note the contact server action requires a Node runtime,
so a static export would need the form pointed at an external endpoint instead.

Security headers (`X-Content-Type-Options`, `Referrer-Policy`,
`X-Frame-Options`, `Permissions-Policy`) are set in `next.config.mjs`.
