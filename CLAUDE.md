# CLAUDE.md — Manaktala Eye & Maternity Home Website

Read this first in every session, then the doc for your task:

| Doc | Read when |
|---|---|
| `docs/SPEC.md` | Building any feature, page, API or model |
| `docs/DESIGN.md` | Writing any UI, styles or animation |
| `docs/CONTENT.md` | Writing copy or seed data. **The only source of facts.** |
| `docs/PLAN.md` | Deciding what to build next; tick boxes when done |
| `docs/PROMPTS.md` | Human-facing prompt sequence |
| `docs/reference/` | `home-hero.jpg`, `home-full.jpg` (approved design with real photos), `home-prototype.html` (exact HTML/CSS of the design) |
| `public/images/hospital/` | 34 real hospital photos. Which photo goes where, and which need consent: CONTENT.md §13 |

## Project in one paragraph
Redesign and rebuild of https://manaktalahospital.in, the site of **Manaktala Eye & Maternity Home**, a **NABH accredited**, family-run centre at 110 Arya Nagar, Sardhana Road, Kanker Khera, Meerut, established in 2000, with two departments: **Ophthalmology** (Dr. Anil Manaktala, Dr. Karan Bhatia, Dr. Ruchita Manaktala Bhatia) and **Obstetrics & Gynaecology** (Dr. Neelam Manaktala). The new site is a clean, modern hospital design (white + medical blue, rose for maternity) built around **real photos** of the building, team, equipment, OT and wards. Goal: **more appointment requests and calls, mostly from mobile users**, and a clear split between the two departments.

Sister project: drkaranbhatia.com (Dr. Karan's personal site) uses the same stack in a separate repo. Don't copy its teal theme or 3D eye here.

## Stack (don't swap without asking)
Next.js (App Router, latest stable) + TypeScript strict · Tailwind CSS v4 (`@theme` tokens) · MongoDB Atlas + Mongoose · GSAP + `@gsap/react` + ScrollTrigger (light use) · Zod · React Hook Form · Auth.js (admin only) · Resend · lucide-react · Vitest · Vercel

## Folder structure
```
src/
  app/
    (site)/
      page.tsx                         # home
      about/  doctors/  doctors/[slug]/
      eye-care/  eye-care/[slug]/      # ophthalmology department + service pages
      maternity/  maternity/[slug]/    # obs & gynae department + service pages
      facilities/  gallery/  awards/  faqs/  contact/  book-appointment/
      privacy-policy/  disclaimer/
    admin/
    api/  appointments/  feedback/  auth/[...nextauth]/
    dev/                               # /dev/ui playground (blocked in production)
    layout.tsx globals.css sitemap.ts robots.ts manifest.ts
  components/
    ui/        # Button, Input, Select, Card, Tag, IconTile, SectionHeading…
    layout/    # TopBar, Header, MobileNav, Footer, MobileCtaBar
    sections/  # Hero, BookingBar, QuickActions, Departments, StatsBand, TeamBanner,
               # DoctorsGrid, Diagnostics, SurgicalCare, Facilities, Awards, VisitUs, CtaBand
    media/     # PhotoCard, PhotoGrid, Lightbox
    hero/      # HeroPhoto, FloatingCards, NabhBadge
    forms/     # AppointmentForm (bar / panel / sheet / page), FeedbackForm
    motion/    # gsap.ts, Reveal, CountUp
  lib/  models/  data/
scripts/seed.ts
docs/
```

## Commands
```bash
npm run dev          # add -- -H 0.0.0.0 to test on your phone
npm run build        # must pass before a task is done
npm run lint
npm run typecheck
npm run test
npm run seed
```

## Rules
1. **Mobile-first.** Base styles for 375px; `md:`/`lg:` for larger. Check 360, 375, 768 and 1440. Inputs 16px on mobile, tap targets ≥ 48px.
2. **Facts come only from `docs/CONTENT.md` or the database.** Items marked ❌ or ⚠ must not be guessed. Render them only if the data exists; otherwise hide the element or show `{/* TODO(content): … */}` in dev. **No sample reviews, no made-up numbers, qualifications or timings.**
3. **Dr. Karan Bhatia's personal stats (45,000+ surgeries etc.) appear only on his doctor card and profile**, never as hospital totals.
4. **Two departments, two accents:** Ophthalmology uses `blue`, Maternity uses `rose`. Every department-specific component takes a `department` prop that sets its accent.
5. Server Components by default; `"use client"` only for interactivity, forms and GSAP.
6. GSAP only in `components/motion/` or client components with `useGSAP({ scope })`. Honour `prefers-reduced-motion`. Set hidden states from JS.
7. No hardcoded colours, radii or shadows. Use the tokens from DESIGN.md.
8. No superlatives or guarantees ("best", "100% safe", "painless guaranteed"). "No-injection cataract surgery" is a factual service name and is fine.
9. Phones are `tel:+919456040399` links. The MobileCtaBar (Call · WhatsApp · Book) appears on every public page below `md`.
10. Validate every API input with Zod; rate-limit public POSTs; never leak DB errors.
11. Personal data only with a consent checkbox linking to `/privacy-policy`. Never log it in production. Maternity enquiries are sensitive health data: keep the message field optional and don't email its contents in plain text to shared inboxes (send a link to the admin instead).
12. Old URLs keep working via the 301 map in `next.config.ts` (SPEC.md §3).
13. Accessibility: landmarks, labels, focus rings, AA contrast, alt text, `lang="en-IN"`.
14. `next/image` for images, `next/font` for fonts.
15. Small commits, conventional messages.
16. **Real photos only.** Use files from `public/images/hospital/`. No AI-generated, stock or illustrated images of the hospital, doctors or patients. Never publish a photo marked "patient ⚠" in CONTENT.md §13 unless `consentConfirmed` is true.
17. **Done means:** build, lint, typecheck and test pass; checked at mobile widths; PLAN.md box ticked; summary lists changes and any TODO(content).