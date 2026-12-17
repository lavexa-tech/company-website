# LAVEXA — Architecture

> Source of truth: `docs/stitch_lavexa_software_agency_website/`  
> Design system: `lavexa_design_system.md` (Swiss Editorial & Forest Emerald)

## 1. Product

Static marketing site for LAVEXA, a high-integrity product engineering agency. Audience: CTOs, VPs of Engineering, and founders in FinTech, Healthcare, Logistics, Retail, PropTech, and B2B SaaS.

No auth, CMS, or app backend in v1. Contact is a client-side intake form that posts to an email/API provider.

## 2. Stack...

| Layer | Choice |
|-------|--------|
| Runtime | React 19 + Vite 8 (existing scaffold) |
| Routing | `react-router-dom` |
| Styling | CSS design tokens + component CSS (or Tailwind themed from design system) |
| Fonts | Syne, Lato, Spline Sans Mono (Google Fonts) |
| Icons | Material Symbols Outlined |
| Forms | Controlled React form + validation; submit via Formspree / Resend / custom endpoint |
| Deploy | Static `vite build` → Vercel / Netlify / Cloudflare Pages |

## 3. Information architecture

```
/                 Home
/services         Services
/industries       Industries
/about            About
/start-a-project  Start a Project (footer: Contact)
```

Primary nav: Home · Services · Industries · About  
Global CTA: Start a Project → `/start-a-project`

## 4. Application structure

```
src/
  app/
    App.jsx
    routes.jsx
  layouts/
    SiteLayout.jsx          # Header + Outlet + Footer
  pages/
    Home.jsx
    Services.jsx
    Industries.jsx
    About.jsx
    StartProject.jsx
  components/
    chrome/                 # Logo, Header, Footer, MobileNav
    ui/                     # Button, Badge, Card, Input, Textarea, Tag, SectionMarker, Container
    sections/               # Home compositions (Hero, StatsBar, …)
    services/               # ServicePillar
    industries/             # IndustryCard
    about/                  # SpecPanel, WhyGrid
    contact/                # ContactChannels, ProjectIntakeForm
  content/                  # Typed JS modules (copy + structure)
  styles/                   # tokens.css, global.css
  assets/images/
  lib/                      # contactApi.js, analytics.js (optional)
```

## 5. Shared chrome

- **Header:** sticky, opaque `surface`, 1px bottom `outline-variant`; logo mark + LAVEXA; active nav = primary + bottom border; desktop full links; mobile CTA + hamburger drawer.
- **Footer:** brand · Company · Services · Contact (`hello@lavexa.dev`, `lavexa.dev`) · © 2026 + `Environment: Production / Stable`.

## 6. Page compositions

### Home

Hero → Stats → Domains → Engineering pillars → Process (Phase 01–04) → Capabilities preview → Project CTA → Footer

### Services

Page header → 4 service pillars (each: code, title, body, tags, 4 capability tiles) → bottom CTA

### Industries

Page header → 6 domain cards (compliance strip + Discuss CTA)

### About

Ideology hero + image → Spec panel (`lavexa_spec.yaml`) → Why LAVEXA (4 cards)

### Start a Project

Left: channels + SLA · Right: intake form (name, email, track checkboxes, scope, submit)

## 7. Design token layer

Implement from `lavexa_design_system.md`:

- Colors: primary `#004532`, primary-container `#065F46`, secondary `#904D00`, accent `#D97707`, background/surface `#F9FAF8`, surfaces stepping to white, outlines `#BEC9C2` / `#6F7973`
- Type scale: display / headline (Syne), title / body / label (Lato), mono (Spline Sans Mono) + mobile variants
- Layout: max-width 1280px (`max-w-7xl`), gutter 16–24, page margin 32 desktop / 16 mobile, section 80 / 48
- Elevation: **no drop shadows**; depth via tonal surfaces + 1px borders
- Radius: 4px default, 2px tags; pills only for status dots
- Motion: 120ms state-change; 220ms surface-enter; no bounce/loop

## 8. Content & data flow

```
content/*.js  →  pages compose sections  →  static HTML
ProjectIntakeForm → validate → POST contact provider → success/error UI
```

Shared content modules drive Home previews and full pages (e.g. `industries.js`, `services.js`).

## 9. Responsive strategy

Single responsive app. Desktop HTML = `md+` reference; mobile HTML (~390px) = default. Breakpoints align with design system (mobile type tokens, 2×2 stats, stacked hero/form).

## 10. Non-goals (v1)

Case-study detail routes, blog, dark mode, CMS, auth, glassmorphism, decorative gradients, heavy animation.
