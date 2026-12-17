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
| `/start-a-project` | Start a Project |

## Contact form

Set `VITE_FORMSPREE_ENDPOINT` (see `.env.example`) for live submissions. Without it, the form runs in demo mode and logs to the console.

## Design sources

Stitch exports and docs live under `docs/`:

- `docs/architecture.md`
- `docs/implementation-plan.md`
- `docs/project-details.md`
- `docs/stitch_lavexa_software_agency_website/`
