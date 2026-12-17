# LAVEXA

High-integrity product engineering agency marketing site.

## Stack

- React 19 + Vite 8
- React Router
- Tailwind CSS 4 (Forest Emerald design tokens from Stitch)

## Requirements

Node.js **20+** (Vite 8 / Tailwind Oxide).

```bash
nvm use 20
npm install
npm run dev
```

## Routes

| Path | Page |
|------|------|
| `/` | Home |
| `/services` | Services |
| `/industries` | Industries |
| `/about` | About |
| `/vision-mission` | Vision & Mission |
| `/careers` | Careers |
| `/start-a-project` | Start a Project |

## Contact forms

Set `VITE_FORMSPREE_ENDPOINT` (see `.env.example`) for live submissions. Without it, forms run in demo mode and log to the console. Project intake and careers internship applications share the same endpoint and are distinguished by a `formType` field.

## Motion

Home includes constellation canvas, typewriter headline, stat counters, and a Trusted-By client marquee. Entrance/scroll reveals also apply lightly on inner pages. All of these disable under `prefers-reduced-motion: reduce`.

## Design sources

Stitch exports and docs live under `docs/`:

- `docs/architecture.md`
- `docs/implementation-plan.md`
- `docs/project-details.md`
- `docs/stitch_lavexa_software_agency_website/`
