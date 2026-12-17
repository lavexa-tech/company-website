# LAVEXA — Implementation Plan

Implement the complete Stitch design in the existing React + Vite project. Work in phases; each phase should be demoable.

## Prerequisites

- [x] Design exports in `docs/stitch_lavexa_software_agency_website/` (incl. careers desktop/mobile)
- [x] Design system markdown
- [x] Clear Vite default template from `src/`
- [x] Add `react-router-dom`
- [x] Load fonts (Syne, Lato, Spline Sans Mono) + Material Symbols

## Phase 0 — Foundations (½–1 day)

1. Replace default App chrome with empty shell.
2. Add `src/styles/tokens.css` from design system YAML.
3. Add `global.css` (reset, body, focus-visible, tabular-nums).
4. Install router; create `routes.jsx` with 6 routes + `SiteLayout`.
5. Build `Container`, `Button`, `Badge`, `SectionMarker`, `Tag`, `Card`, `Input`, `Textarea`, `CheckboxTile`.
6. Build `Logo`, `Header` (desktop + mobile nav), `Footer`.

**Exit criteria:** All routes render empty main + correct chrome; mobile menu toggles; tokens match design system.

## Phase 1 — Content modules (½ day)

Create `src/content/`:

- `site.js` — brand, nav, footer, contact email/domain
- `metrics.js` — 12+, 85+, 40+, 14
- `industries.js` — 6 domains
- `services.js` — 4 pillars + capabilities + tags
- `process.js` — 4 phases
- `about.js` — ideology, spec rows, why cards
- `pillars.js` — Full-Stack Integrity, Secure AI, Low-Latency (home-only)
- `careers.js` — internship roles, mentorship cards, application form copy

Download Stitch CDN images into `src/assets/images/` (or `public/`).

**Exit criteria:** Content complete; no hardcoded page copy outside modules (except layout chrome labels if preferred).

## Phase 2 — Home (1–2 days)

Implement sections in order, matching `lavexa_home_desktop` / `_mobile`:

1. Hero
2. StatsBar
3. DomainsGrid
4. EngineeringPillars
5. ProcessPhases
6. CapabilitiesPreview
7. ProjectCta

**Exit criteria:** Home desktop + mobile visually aligned to HTML; links wire to routes.

## Phase 3 — Inner pages (1–2 days)

1. **Services** — page header + `ServicePillar` × 4 + bottom CTA
2. **Industries** — header + `IndustryCard` × 6
3. **About** — ideology hero, SpecPanel, WhyGrid

**Exit criteria:** Parity with desktop/mobile HTML; shared content with Home where applicable.

## Phase 4 — Start a Project (½–1 day)

1. ContactChannels left column
2. ProjectIntakeForm (fields per design)
3. Client validation (required name/email/scope; ≥1 track)
4. Submit integration (env-based endpoint)
5. Success / error states (minimal; not in Stitch — keep on-brand)

**Exit criteria:** Form submits successfully in staging; keyboard + focus accessible.

## Phase 5 — Polish & ship (½–1 day)

1. SEO: titles, meta descriptions, OG per page
2. Favicon / brand mark
3. A11y: skip link, focus rings, contrast check
4. Performance: image sizing, font `display=swap`
5. Responsive QA at 390 / 768 / 1280
6. `vite build` + deploy

## Phase 6 — Careers (½–1 day)

1. Organize Stitch exports: `lavexa_careers_desktop` / `lavexa_careers_mobile`
2. Content module `careers.js` (hero, roles, mentorship, form copy)
3. Nav + footer: Careers link; footer Contact shows `careers@lavexa.dev`
4. Route `/careers` + page sections (hero, openings, mentorship, apply form)
5. `InternshipRoleCard`, `MentorshipGrid`, `InternshipApplicationForm`
6. Submit via shared Formspree/demo helper with `formType: 'careers'`
7. Apply CTAs deep-link `#apply-internship` and preselect track

**Exit criteria:** Careers desktop + mobile aligned to Stitch; form validates and submits; chrome links work.

## Phase 7 — Home motion & polish (½–1 day)

1. Flatten Stitch pack under `docs/stitch_lavexa_software_agency_website/`; ship Home/About PNGs to `public/images/`
2. Content `clients.js` for Trusted-By marquee chips
3. Motion CSS + `usePrefersReducedMotion` + `ScrollReveal`
4. Hero: constellation canvas, typewriter phrases, badge ping, hover polish
5. StatsBar count-up animation
6. `ClientsMarquee` dual opposing marquees after stats
7. Scroll reveals + light hover polish on Services / Industries / About / Careers
8. Honor `prefers-reduced-motion: reduce` (static text, no canvas/marquee/counters)

**Exit criteria:** Home matches refreshed Stitch motion; reduced-motion usable; build passes.

## Phase 8 — Vision & Mission (½ day)

1. Organize Stitch exports: `lavexa_vision_mission_desktop` / `lavexa_vision_mission_mobile`
2. Content module `vision.js` (hero, vision/mission cards, principles, CTA)
3. Footer Company: Vision & Mission link (primary nav unchanged)
4. Route `/vision-mission` + page sections
5. `VisionMissionCards`, `PrinciplesGrid`
6. ScrollReveal / lavexa-reveal polish consistent with other inner pages

**Exit criteria:** Vision & Mission desktop + mobile aligned to Stitch; footer link works; build passes.

## Suggested order of PRs / commits

1. Foundations + chrome
2. Content + Home
3. Services + Industries + About
4. Start a Project + form wiring
5. SEO / a11y / deploy
6. Careers page + docs
7. Home motion / Trusted-By / assets
8. Vision & Mission page + docs

## Definition of done

- All 7 routes match Stitch desktop + mobile layouts
- Design tokens from `lavexa_design_system.md` only (no purple Vite defaults)
- Primary conversion path: any page → Start a Project → submit
- Careers conversion path: openings → application form → submit
- Home motion (typewriter, counters, marquee, constellation) with reduced-motion fallbacks
- Lighthouse a11y passable; no layout shift from fonts/images
