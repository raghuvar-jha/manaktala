# Manaktala Eye & Maternity Home: website

Next.js (App Router), TypeScript, Tailwind CSS v4, MongoDB and GSAP.
Project rules are in [CLAUDE.md](CLAUDE.md), and the plan is in
[docs/PLAN.md](docs/PLAN.md).

## Start

```bash
npm install
cp .env.example .env.local   # optional for local work
npm run dev                  # http://localhost:3000
```

Without `MONGODB_URI`, the pages use the seed data in `src/data/`.
To test on a phone on the same network: `npm run dev -- -H 0.0.0.0`.

## Commands

| Command             | What it does                                         |
| ------------------- | ---------------------------------------------------- |
| `npm run dev`       | Development server, with the playground at `/dev/ui` |
| `npm run build`     | Production build                                     |
| `npm run lint`      | ESLint                                               |
| `npm run typecheck` | Route types, then TypeScript                         |
| `npm run test`      | Vitest                                               |
| `npm run seed`      | Writes `src/data/` to MongoDB (needs `MONGODB_URI`)  |

## Content

Facts come only from [docs/CONTENT.md](docs/CONTENT.md). Photos of patients stay
unpublished until their written consent is confirmed.
