# PLAN.md — Build Plan

Tick boxes as you go. Each phase ends deployable. Build and check every UI task at 375px first.

## Phase 0 — Setup (Day 1)
- [x] Next.js app (TS strict, App Router, Tailwind v4, ESLint, `src/`, `@/*`)
- [x] Deps: `mongoose zod react-hook-form @hookform/resolvers gsap @gsap/react lucide-react clsx tailwind-merge next-auth bcryptjs resend`
- [x] Dev deps: `vitest tsx prettier prettier-plugin-tailwindcss`
- [x] Scripts: `typecheck`, `test`, `seed`
- [ ] MongoDB Atlas + `.env.local`; GitHub + Vercel previews
- [ ] Open the old inner pages (/team/, /about-us/, /maternity, /awards/, /faqs-feedback/, /happy-patients/) in a browser and copy any extra facts into `docs/CONTENT.md`
- [ ] Send the hospital the "Assets needed" list (CONTENT.md §12) and the open questions below

## Phase 1 — Design system & layout (Days 2–3)
- [x] Tokens, fonts (DESIGN.md §2–4)
- [x] UI primitives + department accent prop (DESIGN.md §5)
- [x] TopBar, Header, MobileNav, Footer, MobileCtaBar
- [x] `/dev/ui` playground
- [x] GSAP helpers: Reveal, CountUp

## Phase 2 — Data (Days 4–5)
- [x] Models + Zod schemas (SPEC.md §4), incl. Equipment and Photo
- [x] photos.json from CONTENT.md §13 (alt, caption, category, peopleVisible, consentConfirmed=false)
- [x] Seed JSON from CONTENT.md: departments, 17 services, 4 doctors, facilities, equipment, 2 awards, settings (no testimonials, no invented FAQs)
- [x] `scripts/seed.ts` (idempotent), `lib/queries.ts`
- [ ] Run `npm run seed` twice against the real database once `MONGODB_URI` is set (the second run should add nothing)

## Phase 3 — Home page (Days 6–8)
- [x] Hero with the real building photo + NABH pill + floating cards
- [x] BookingBar (static shell)
- [x] Quick actions, Departments, Stats band
- [x] Doctors grid / carousel
- [x] Team photo banner
- [x] Advanced diagnostics (8 equipment photo cards + chips)
- [x] Surgical care (OT photo grid, navy)
- [x] Hospital facilities (12 photo cards)
- [x] Awards + feedback card
- [x] Visit us (map embed lazy-loaded), CTA band
- [x] Motion; compare with `home-full.jpg` at all widths

## Phase 4 — Appointments (Days 9–10)
- [x] AppointmentForm variants: bar, sheet (mobile), page
- [x] `POST /api/appointments` (Zod, honeypot, rate limit, save, email without maternity message text)
- [x] Success/error states, analytics
- [x] Pre-fill from doctor / service / department links
- [ ] Send one real request end to end once `MONGODB_URI`, `RESEND_API_KEY` and `APPOINTMENT_NOTIFY_EMAIL` are set (until then the API answers 503 and the form shows the phone number)

## Phase 5 — Inner pages (Days 11–14)
- [x] `/eye-care`, `/maternity` department pages
- [x] `/eye-care/[slug]`, `/maternity/[slug]` service pages ("who it's for" and "what to expect" wait for doctor-approved copy)
- [x] `/doctors`, `/doctors/[slug]` (with old `/team/` anchor ids)
- [x] `/about`, `/facilities`, `/gallery`, `/awards`, `/faqs` (+ feedback API), `/contact`
- [x] `/privacy-policy`, `/disclaimer`, not-found, error
- [ ] Look at every inner page in a browser at 360, 375, 768 and 1440

## Phase 6 — Admin (Days 15–17)
- [ ] Auth + guard + admin seed
- [ ] Appointments (department filter, mobile cards), Feedback inbox
- [ ] (Stretch) content CRUD

## Phase 7 — SEO, QA, launch (Days 18–20)
- [ ] Metadata, JSON-LD (Hospital, Physician, MedicalProcedure, FAQPage), sitemap, robots, OG
- [ ] 301 map; check Search Console for other old URLs
- [ ] Mobile performance budget; Lighthouse (home page first-load JS is 228 KB gz against a 170 KB budget: React + Next ≈ 130 KB, GSAP 45 KB, react-hook-form 13 KB)
- [ ] Accessibility pass
- [ ] Security headers, rate limits, no PII in logs
- [ ] Hospital sign-off on content, privacy policy, claims
- [ ] Domain, analytics, Search Console, Google Business Profile updated with the same NAP

## Open questions for the hospital
1. ~~Official name~~ → **Manaktala Eye & Maternity Home** (confirmed). ~~Address~~ → **110 Arya Nagar, Sardhana Road, Kanker Khera** (confirmed). NABH accredited (confirmed): need certificate number, validity and logo permission.
2. Primary email: info@manaktalahospital.in or manaktalahospital@gmail.com?
3. Original full-resolution photos (the PDF copies are small), plus maternity photos (labour room, delivery suite, postnatal room).
4. Is +91 94560 40399 on WhatsApp?
5. 24×7 maternity / emergency cover? (Only shown if confirmed.)
6. Qualifications and photos for all four doctors?
7. IVF, neonatology, paediatrics: in-house or visiting/referral?
8. Delivery: normal and C-section both offered?
9. Hospital-wide numbers they'd like shown?
10. Do they have their own social pages, or should we use Dr. Karan's?
11. Should appointments go to one inbox or one per department?
12. Written consent for photos showing patients or staff (CONTENT.md §13)?
13. Individual doctor portraits, and who is who in the team photo?
14. How to describe the Dr Lal PathLabs collection centre?