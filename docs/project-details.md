# LAVEXA — Project Details

## Overview

| Item | Detail |
|------|--------|
| Name | LAVEXA |
| Tagline / hero | We engineer software that survives contact with the real world. |
| Positioning | High-integrity product engineering partner — secure architecture, AI, cloud — senior engineers accountable after launch |
| Aesthetic | Swiss Editorial & Forest Emerald (light mode, paper surface, 1px structural borders) |
| Domain | lavexa.dev |
| Email | hello@lavexa.dev |
| Response SLA | Clear technical assessment within 1 business day |
| Copyright | © 2026 LAVEXA Technologies |

## Design sources

```
docs/stitch_lavexa_software_agency_website/
  lavexa_design_system.md
  lavexa_home_{desktop,mobile}/code.html
  lavexa_services_{desktop,mobile}/code.html
  lavexa_industries_{desktop,mobile}/code.html
  lavexa_about_{desktop,mobile}/code.html
  lavexa_start_a_project_{desktop,mobile}/code.html
```

## Brand

| Token | Value |
|-------|-------|
| Primary | `#004532` |
| Primary container | `#065F46` |
| Secondary / amber | `#904D00` / `#D97707` |
| Background / surface | `#F9FAF8` |
| On-surface | `#191C1B` |
| Display font | Syne |
| Body font | Lato |
| Mono font | Spline Sans Mono |
| Logo | Square mark “L” + wordmark LAVEXA |

Voice: direct, senior, accountable. Avoid buzzwords. Prefer concrete engineering outcomes. Button labels are verb phrases (Start a Project, Explore Services, Submit Project Specifications).

## Pages & sections

### Home (`/`)

- Badge: HIGH-INTEGRITY SYSTEMS
- CTAs: Start a Project, Explore Services
- Stats: 12+ Years · 85+ Products · 40+ Senior Engineers · 14 Countries
- Domains: FinTech, Healthcare, Logistics, Retail, PropTech, B2B SaaS
- Pillars: Full-Stack Integrity, Secure AI Pipelines, Low-Latency Systems
- Process: Discover & Architect → Design & Prototype → Build & Integrate → Launch & Scale
- Capabilities preview (4 services)
- Closing CTA + hello@lavexa.dev

### Services (`/services`)

1. Application Engineering (SaaS, React, Node, iOS/Android)
2. AI & Intelligent Automation (GenAI, LLMs, Automation, Python)
3. Cloud & DevOps Infrastructure (AWS, Terraform, Docker, CI/CD)
4. Secure-by-Design Software (Zero Trust, SecOps, Pen-Testing, Compliance)

### Industries (`/industries`)

Same six domains with compliance tags (PCI-DSS, HIPAA, MQTT/Kafka, Headless/CDN, PostGIS/IoT, Multi-tenant/SSO) and “Discuss …” CTAs.

### About (`/about`)

- Ideology: We build digital products, not just temporary scripts.
- Spec: senior-only pods, weekly releases, zero-trust, 100% client IP
- Why: Senior-Only Pods, Security From Day Zero, Transparent Delivery, Built to Last

### Start a Project (`/start-a-project`)

Form fields:

- Your Name / Organization
- Email Address
- Primary Engineering Track (multi-select checkboxes for the four services)
- Project Scope & Engineering Requirements
- Submit: Submit Project Specifications

## Metrics (canonical)

| Value | Label |
|-------|-------|
| 12+ | Years Engineering |
| 85+ | Products Shipped |
| 40+ | Senior Engineers |
| 14 | Countries Served |
| 99.98% | Uptime SLA (hero diagnostic strip) |

## Repo status

Current app is the default Vite + React template. Implementation replaces it with the architecture in `architecture.md` per `implementation-plan.md`.
