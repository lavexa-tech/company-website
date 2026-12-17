# LAVEXA — Implementation Plan

Implement the complete Stitch design in the existing React + Vite project. Work in phases; each phase should be demoable.

## Prerequisites

- [x] Design exports in `docs/stitch_lavexa_software_agency_website/`
- [x] Design system markdown
- [x] Clear Vite default template from `src/`
- [x] Add `react-router-dom`
- [x] Load fonts (Syne, Lato, Spline Sans Mono) + Material Symbols

## Phase 0 — Foundations (½–1 day)

1. Replace default App chrome with empty shell.
2. Add `src/styles/tokens.css` from design system YAML.
3. Add `global.css` (reset, body, focus-visible, tabular-nums).
4. Install router; create `routes.jsx` with 5 routes + `SiteLayout`.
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

## Suggested order of PRs / commits

1. Foundations + chrome
2. Content + Home
3. Services + Industries + About
4. Start a Project + form wiring
5. SEO / a11y / deploy

## Definition of done

- All 5 routes match Stitch desktop + mobile layouts
- Design tokens from `lavexa_design_system.md` only (no purple Vite defaults)
- Primary conversion path: any page → Start a Project → submit
- Lighthouse a11y passable; no layout shift from fonts/images
