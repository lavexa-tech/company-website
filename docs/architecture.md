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
/vision-mission   Vision & Mission (footer Company)
/case-studies     Case Studies (hash #fintech…#saas; footer Company + Home section)
/careers          Careers (internships)
/start-a-project  Start a Project (footer: Contact)
```

Primary nav: Home · Services · Industries · About · Careers  
Footer Company also: Vision & Mission · Case Studies  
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
    VisionMission.jsx
    Careers.jsx
    CaseStudies.jsx
    StartProject.jsx
  components/
    chrome/                 # Logo, Header, Footer, MobileNav, ScrollToTop
    ui/                     # Button, Badge, Card, Input, Textarea, Tag, SectionMarker, Container
    sections/               # Home compositions (Hero, StatsBar, ClientsMarquee, CaseStudiesPreview, …)
    motion/                 # ScrollReveal
    services/               # ServicePillar
    industries/             # IndustryCard
    caseStudies/            # CaseStudyTabs, dossier sections, CaseStudyCard
    about/                  # SpecPanel, WhyGrid
    vision/                 # VisionMissionCards, PrinciplesGrid
    careers/                # InternshipRoleCard, MentorshipGrid, InternshipApplicationForm
    contact/                # ContactChannels, ProjectIntakeForm
  content/                  # Typed JS modules, including caseStudies.js, careers.js, clients.js, vision.js
  hooks/                    # usePrefersReducedMotion, useCaseStudyHash
  styles/                   # motion.css (imported from index.css)
  assets/images/
  lib/                      # contactApi.js, analytics.js (optional)
```

## 5. Shared chrome

- **Header:** sticky, opaque `surface`, 1px bottom `outline-variant`; logo mark + LAVEXA; active nav = primary + bottom border; desktop full links; mobile CTA + hamburger drawer.
- **Footer:** brand · Company (incl. Vision & Mission, Careers) · Services · Contact (`hello@lavexa.dev`, `careers@lavexa.dev`, `lavexa.dev`) · © 2026 + `Environment: Production / Stable`.

## 6. Page compositions

### Home

Hero (constellation + typewriter) → Stats (count-up) → Trusted-By clients marquee → Domains → Engineering pillars → Process (Phase 01–04) → Capabilities preview → Case Studies preview → Project CTA → Footer

### Services

Page header → 4 service pillars (each: code, title, body, tags, 4 capability tiles) → bottom CTA

### Industries

Page header → 6 domain cards (compliance strip + Discuss CTA)

### About

Ideology hero + image → Spec panel (`lavexa_spec.yaml`) → Why LAVEXA (4 cards)

### Start a Project

Left: channels + SLA · Right: intake form (name, email, track checkboxes, scope, submit)

### Careers

Page header (openings badge + program card) → Current openings (2 internship role cards) → Mentorship model (3 cards) → Apply form (name, email, track select, portfolio URL, notes, submit) → Footer

### Vision & Mission

Hero (badge + north-star card) → Vision & Mission cards → Principles in Practice (4) → Bottom CTA (Start a Project / About)

### Case Studies

Tab strip (hash deep-links) → 5 dossier pages (Overview → Problems → Architecture → Implementation → Outcomes) → prev/next + CTA

## 7. Design token layer

Implement from `lavexa_design_system.md`:

- Colors: primary `#004532`, primary-container `#065F46`, secondary `#904D00`, accent `#D97707`, background/surface `#F9FAF8`, surfaces stepping to white, outlines `#BEC9C2` / `#6F7973`
- Type scale: display / headline (Syne), title / body / label (Lato), mono (Spline Sans Mono) + mobile variants
- Layout: max-width 1280px (`max-w-7xl`), gutter 16–24, page margin 32 desktop / 16 mobile, section 80 / 48
- Elevation: **no drop shadows**; depth via tonal surfaces + 1px borders
- Radius: 4px default, 2px tags; pills only for status dots
- Motion: 120ms state-change; 220ms surface-enter; Home adds reveal/scroll-in, marquee, typewriter, constellation; all gated by `prefers-reduced-motion`

## 8. Content & data flow

```
content/*.js  →  pages compose sections  →  static HTML
ProjectIntakeForm / InternshipApplicationForm → validate → POST contact provider → success/error UI
```

Shared content modules drive Home previews and full pages (e.g. `industries.js`, `services.js`, `careers.js`, `caseStudies.js`). Both forms post through `contactApi.js` (Formspree or demo mode), tagged with `formType`. `caseStudies.js` drives both Home cards and the dossier page.

## 9. Responsive strategy

Single responsive app. Desktop HTML = `md+` reference; mobile HTML (~390px) = default. Breakpoints align with design system (mobile type tokens, 2×2 stats, stacked hero/form).

## 10. Non-goals (v1)

Blog, dark mode, CMS, auth, glassmorphism, decorative gradients, heavy animation.
