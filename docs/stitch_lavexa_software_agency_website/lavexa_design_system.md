---
name: "LAVEXA — Swiss Editorial & Forest Emerald"
description: "A crisp, light-mode architectural design system for LAVEXA, pairing warm paper surfaces and deep forest emerald with Syne display typography and structural 1px borders."
---

## Overview

LAVEXA's design system embodies high-integrity software engineering: disciplined, transparent, and built to last. The aesthetic blends **Swiss Editorial** grid rigor with **Corporate Modern** clarity on a warm paper-white canvas (`#F9FAF8`). Rather than relying on dark-mode terminal clichés or decorative gradients, LAVEXA communicates technical authority through generous negative space, crisp 1px structural borders, tabular metrics, and high-contrast Forest Emerald (`#004532`) paired with warm Amber (`#D97707`) accents.

Target audience: CTOs, VPs of Engineering, and founders in FinTech, Healthcare, Logistics, Retail, PropTech, and B2B SaaS seeking a senior, accountable software engineering partner.

## Colors

The palette anchors on a warm alabaster paper surface (`#F9FAF8`) and crisp white card containers (`#FFFFFF`), contrasted against deep Forest Emerald (`#004532` / `#065F46`) for primary actions and Warm Amber (`#D97707` / `#904D00`) for selective status and highlight accents. Every foreground-background pair meets WCAG AA contrast (>= 4.5:1 for body text).

- **Primary (`#004532`) & Primary Container (`#065F46`):** Commands primary CTAs, active navigation states, and key architectural highlights.
- **Secondary (`#904D00`) & Accent (`#D97707`):** Used sparingly for status indicators, diagnostic highlights, and metric callouts.
- **Surfaces (`#F9FAF8` to `#E1E3E1`):** Tonal neutral steps separate page sections without heavy drop shadows.
- **Outlines (`#BEC9C2` / `#6F7973`):** Crisp 1px structural grid lines define card boundaries and technical specification tables.

```yaml
colors:
  primary: "#004532"
  on-primary: "#FFFFFF"
  primary-container: "#065F46"
  on-primary-container: "#8BD6B7"
  secondary: "#904D00"
  on-secondary: "#FFFFFF"
  secondary-container: "#FE932C"
  on-secondary-container: "#663500"
  accent: "#D97707"
  tertiary: "#652925"
  on-tertiary: "#FFFFFF"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#93000A"
  background: "#F9FAF8"
  on-background: "#191C1B"
  surface: "#F9FAF8"
  surface-dim: "#D9DAD8"
  surface-bright: "#FFFFFF"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F3F4F2"
  surface-container: "#EDEEEC"
  surface-container-high: "#E7E8E6"
  surface-container-highest: "#E1E3E1"
  on-surface: "#191C1B"
  surface-variant: "#DAE5DE"
  on-surface-variant: "#3F4944"
  outline: "#6F7973"
  outline-variant: "#BEC9C2"
  inverse-surface: "#2E3130"
  inverse-on-surface: "#F0F1EF"
  inverse-primary: "#8BD6B6"
```

## Typography

A three-family hierarchy balances architectural character with technical precision:
- **Syne** (`display-*`, `headline-*`): Wide, geometric display letterforms give hero statements and section headings unmistakable editorial presence.
- **Lato** (`title-*`, `body-*`, `label-*`): Humanist sans-serif proportions ensure effortless legibility across dense capability matrices, forms, and mobile viewports.
- **Spline Sans Mono** (`mono-*`): Crisp monospace for system diagnostics, section markers (`// 01`), API tags, and tabular metrics.

```yaml
typography:
  display-lg:
    fontFamily: "Syne"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 62px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Syne"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Syne"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 50px
    letterSpacing: -0.8px
  display-md-mobile:
    fontFamily: "Syne"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Syne"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Syne"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Syne"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Syne"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Lato"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Lato"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.2px
  label-md:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.3px
  label-sm:
    fontFamily: "Lato"
    fontSize: 11px
    fontWeight: 700
    lineHeight: 14px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

Desktop layouts use a **Fixed-Max-Width 12-Column Grid** (`max-w-7xl` / `1280px` container with `24px` gutters and `32px` page margins). Mobile layouts (`390px`) collapse to a single-column **Fluid Grid** with `16px` page margins and `16px` gutters.

All spacing adheres to a strict `4px` / `8px` base unit. Section vertical rhythm is generous (`64px`–`96px` on desktop, `48px` on mobile) to give complex engineering content room to breathe.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 80px
  page-margin-mobile: 16px
  page-margin-desktop: 32px
```

## Elevation & Depth

LAVEXA uses a **Swiss Grid Sharp** flat tonal hierarchy:
- **Zero drop shadows** on standard cards, buttons, and navigation bars.
- Depth is conveyed through **tonal surface stepping** (`surface` `#F9FAF8` → `surface-container-low` `#F3F4F2` → `surface-container-lowest` `#FFFFFF`) paired with crisp `1px` `outline-variant` (`#BEC9C2`) structural borders.
- Sticky headers use an opaque `surface` background with a bottom `1px` `outline-variant` border (no backdrop blur or glassmorphism).

## Shapes

Sharp, architectural corners reinforce precision engineering:
- Buttons, inputs, and capability cards use a crisp `4px` radius (`DEFAULT`).
- Technical tags, diagnostic badges, and code chips use `2px` (`sm`) or `4px` (`DEFAULT`).
- Pill shapes (`full`) are reserved strictly for live status dots and small inline indicators, never large cards or primary buttons.

```yaml
rounded:
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, mechanical, and restrained. Interactive controls (buttons, links, cards) respond in `120ms` with color or border-color transitions. Page-level panels or drawers enter over `220ms` with an ease-out deceleration curve. Nothing bounces, loops, or animates layout geometry.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, senior, accountable, and plain-spoken. Avoid marketing buzzwords ("Reimagine", "Seamlessly", "Elevate", "Next-gen"). Speak in concrete engineering outcomes: deterministic systems, observable transactions, senior-only pods, zero-trust architecture.
- **Capitalisation:** Sentence case for headlines and body copy; uppercase monospace (`// 01`) only for section index markers.
- **Button labels:** Action-oriented verb phrases (`Start a Project`, `Explore Services`, `Request Technical Assessment`, `Submit Project Specifications`).
- **Numbers & metrics:** Always use `tabular-nums` for engineering stats (`12+ Years Engineering`, `85+ Products Shipped`, `40+ Senior Engineers`, `14 Countries Served`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
