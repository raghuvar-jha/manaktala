# PROMPTS.md — Prompt Sequence for Claude Code

Run in order, one task at a time. Review the diff and check the app on your phone (`npm run dev -- -H 0.0.0.0`) before moving on. Attach `docs/reference/home-full.jpg` for any visual task.

---

## Setup

### P0 — Scaffold
```
Read CLAUDE.md and docs/PLAN.md Phase 0. Scaffold Next.js (latest, App Router, TypeScript
strict, Tailwind v4, ESLint, src/, @/*) in this folder without overwriting CLAUDE.md,
README.md, .env.example or docs/. Install the deps and dev deps from PLAN.md. Add scripts
typecheck, test (vitest), seed (tsx scripts/seed.ts). Create the folder structure from
CLAUDE.md with minimal placeholders so the build passes. Run build, lint, typecheck.
```

### P1 — Tokens & fonts
```
Read DESIGN.md §2–4 and open docs/reference/home-prototype.html for exact values.
Set up Tailwind v4 @theme tokens (colours, radii, shadows), Plus Jakarta Sans + Inter via
next/font, cn() helper, lang="en-IN", focus ring, skip link. Mobile-first type scale.
```

### P2 — UI primitives
```
Build the components in DESIGN.md §5 under components/ui. Department-specific components take
department: "eye" | "maternity" and switch blue/rose accents. Buttons 48px on mobile.
Hover only in @media (hover:hover). Create /dev/ui showing every variant in both departments.
Match the prototype HTML styling exactly.
```

### P3 — Layout shell
```
Build TopBar (desktop only, rose Helpline pill), Header (desktop nav with About and
Departments dropdowns, call box, Book button, shadow after scroll; mobile 64px with call
icon and menu), MobileNav drawer, Footer (5 columns / mobile accordions) and MobileCtaBar.
All contact data comes from SiteSettings seed / CONTENT.md. Check 360, 375, 768, 1440.
```

### P4 — Motion helpers
```
Create components/motion/gsap.ts, <Reveal> and <CountUp> per DESIGN.md §9 (CountUp supports
a "from" value so 2000 counts up from 1980). Reduced motion = final state. Visible without JS.
```

## Data

### P5 — Models & seed
```
Read SPEC.md §4 and docs/CONTENT.md. Create Mongoose models, Zod schemas in lib/validators.ts,
and seed JSON in src/data/ using ONLY facts in CONTENT.md:
- departments.json (eye, maternity)
- services.json (all services in CONTENT.md §4 with details[]; squint and refraction
  needsReview: true)
- doctors.json (4 doctors; anchorId Dr-Anil / Dr-Neelam / Dr-Karan / Dr-Ruchita; Dr. Karan's
  personal stats and externalUrl; qualifications left empty)
- facilities.json, awards.json (Dr. Karan's two awards), settings.json (phone, address,
  OPD hours, stats 2000 / 25+ / 4 / 14+)
- testimonials.json and faqs.json as empty arrays
Then an idempotent scripts/seed.ts and typed cached getters in lib/queries.ts.
List every ⚠/❌ item you skipped.
```

## Home page

### P6 — Hero with the real photo
```
Attach docs/reference/home-hero.jpg. Build the Hero per DESIGN.md §6–7 using the REAL photo
public/images/hospital/building-exterior.jpg (no SVG illustration, no AI or stock images).
- next/image with priority, fill inside a rounded 32px panel, object-position 40% 35%,
  bottom navy gradient with the address "110 Arya Nagar, Sardhana Road / Kanker Khera, Meerut"
- above the H1: green "NABH Accredited Centre" pill + blue "Trusted in Meerut since 2000" pill
- floating cards exactly as DESIGN.md §6 (Dr. Karan Bhatia / NABH Accredited / Safe & gentle deliveries)
- mobile: text → photo 4:3 → full-width CTAs; only the NABH card shows, as a pill on the photo
Add the hero GSAP intro (photo scale 1.04 → 1, cards stagger in). Check 360/375/768/1440.
```

### P6b — Photo library
```
Read CONTENT.md §13 and SPEC.md §4 (Photo model). Create src/data/photos.json with one entry
per file in public/images/hospital/: file, alt (descriptive, from §13), caption, category,
peopleVisible, consentConfirmed: false, focalPoint. Exclude rebound-tonometer.jpg and
indirect-ophthalmoscope-retinoscope.jpg (manufacturer images). Add the Photo model, seed it,
and a getPhotos({ category, publicOnly }) query that never returns patient photos without
consent. Build components/media/PhotoCard (image + title + one-line caption, fixed aspect
ratio, lazy) and PhotoGrid.
```

### P7 — Booking bar & quick actions
```
Build BookingBar (Department, Doctor filtered by department, Date with Sundays disabled,
Mobile, Book Now): one row on desktop overlapping the hero, a stacked card on mobile. Static
submit for now. Then QuickActions (4 cards; 2×2 on mobile) per DESIGN.md §5 and §7.
```

### P8 — Remaining home sections
```
Attach docs/reference/home-full.jpg and use docs/reference/home-prototype.html for exact
markup. Build, using lib/queries and the Photo library:
- Departments (two panels with service chips, lead doctor, View Department)
- StatsBand: 2000 · 25+ · 4 · NABH (CountUp on numbers)
- TeamBanner: team-of-doctors.jpg left, navy panel right ("Two generations of specialists")
- DoctorsGrid: 4 cards (gradient silhouettes until portraits arrive; Dr. Karan's card shows his
  personal stats); snap carousel on mobile
- Diagnostics: 8 equipment PhotoCards (IOL Master 700, OCT & Fundus Photo, Corneal Topography,
  Visual Field Perimeter, YAG Laser, Slit Lamp with Imaging [use opd-2.jpg], A-Scan,
  Synoptophore) + "Also available" chips
- SurgicalCare: navy section, OT photo tall left, Cataract Surgery, Corneal Transplantation,
  Surgery Recording System
- Facilities: 12 PhotoCards per DESIGN.md §7 row 11 (6 + "View all" on mobile)
- AwardsAndFeedback, VisitUs (building photo + OPD table + lazy map), CtaBand
Wrap in <Reveal>. Compare with the reference and list differences.
```

### P9 — Assemble + metadata
```
Assemble app/(site)/page.tsx. Add metadata and JSON-LD (Hospital/MedicalClinic with opening
hours and specialties, Physician per doctor). revalidate = 3600. Check SPEC.md §8 budgets
and report first-load JS from the build.
```

## Appointments

### P10 — Form + API
```
Read SPEC.md §5. Build AppointmentForm (RHF + shared Zod): department (required), doctor
(filtered, "Any available"), service (optional), date (no Sundays, up to 60 days), slot,
name, phone, email optional, message optional, consent, honeypot. Variants: bar, sheet
(mobile bottom sheet opened by any Book button), page. Pre-fill from ?department=, ?doctor=,
?service=.
POST /api/appointments: Zod, honeypot, rate limit, save, Resend email. For maternity
requests leave the message out of the email and include an admin link instead. Success copy
must not say "confirmed". Fire analytics events.
```

## Inner pages

### P11 — Department & service pages
```
Build /eye-care and /maternity (DESIGN.md §8) and /eye-care/[slug], /maternity/[slug] with
generateStaticParams and metadata. Show details[] from the seed as chips. Any "what to expect"
copy is a clearly marked draft (needsReview) and hidden in production until approved.
Breadcrumbs, related services, department doctors, Book pre-filled.
```

### P12 — Doctors, about, facilities, contact & others
```
Build /doctors (cards with id anchors Dr-Anil, Dr-Neelam, Dr-Karan, Dr-Ruchita for old
links), /doctors/[slug] (show qualifications only if present; Dr. Karan links to
drkaranbhatia.com), /about (est. 2000, founders, mission from CONTENT.md), /facilities,
/gallery (all published photos, category filter, lightbox with captions), /awards, /faqs (department filter + FeedbackForm → /api/feedback; hide
the FAQ list if empty), /contact, /privacy-policy and /disclaimer ("Pending hospital
approval"), not-found, error.
```

### P13 — Redirects, sitemap, robots, PWA
```
Add the 301 map from SPEC.md §3 (trailing slashes handled), sitemap.ts, robots.ts, OG images
per department, security headers, PWA manifest (theme #1D6FE0).
```

## Admin

### P14 — Auth + appointments
```
Read SPEC.md §6. Auth.js credentials + bcrypt, admin seed, middleware. /admin/appointments:
filters (department, doctor, status, date), search, inline status, notes, tel: links, CSV
export; cards on mobile. Feedback inbox. Server actions with Zod.
```

### P15 — Content CRUD (stretch)
```
Admin CRUD for Doctors, Services, Facilities, Awards, FAQs, Gallery, Testimonials (publish
only with consentOnFile), SiteSettings. revalidatePath after changes.
```

## QA

### P16 — QA pass
```
QA against SPEC.md §8–11 and DESIGN.md §10–11: every page at 360/375/414/768/1024/1440,
keyboard, contrast, alt text, reduced motion, Lighthouse mobile, broken links, JSON-LD,
redirects. Grep for TODO(content), ⚠ and needsReview and produce a table of what the
hospital still needs to provide. Remove /dev/ui.
```

---

## Mini-prompts
- **Match the design:** "Compare this section with docs/reference/home-full.jpg and home-prototype.html. List differences, then fix them."
- **Mobile check:** "Review at 360 and 375px against DESIGN.md §10. Fix overflow, tap targets, font sizes, and anything under the MobileCtaBar."
- **New content arrived:** "I've added new facts to docs/CONTENT.md §X. Update the seed JSON, re-run seed, and show which pages changed."
- **Content audit:** "List every ⚠ VERIFY and ❌ in CONTENT.md and every TODO(content) in code as a checklist for the hospital."
- **Service copy draft:** "Draft patient-friendly copy for {service} using only CONTENT.md facts plus general, widely accepted information. No guarantees or numbers. Mark it DRAFT — needs doctor review and set needsReview: true."
- **New photos arrived:** "I've added new photos to public/images/hospital/. Add them to photos.json with alt, caption, category and peopleVisible, re-seed, and tell me where each one appears."
- **Originals arrived:** "The hospital sent full-resolution originals with the same filenames. Replace the files in public/images/hospital/, check focal points still work, and report the new hero LCP size."