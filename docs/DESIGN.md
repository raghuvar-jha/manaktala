# DESIGN.md — Visual System

**Approved design:** `docs/reference/home-hero.jpg` and `docs/reference/home-full.jpg`.
**Exact values:** `docs/reference/home-prototype.html` has the CSS and markup (it loads the real photos from `public/images/hospital/`). When a number here and the prototype disagree, the prototype wins.
**Photos:** all real hospital photos are in `public/images/hospital/`. See CONTENT.md §13 for which photo goes where and which ones need consent.

Style: a **modern, trustworthy hospital**. Clean white, medical blue, deep navy, and a soft rose for maternity. Rounded cards, generous spacing, practical quick actions. It should feel like a well-run private hospital, not a boutique clinic or a template.

## 1. Principles
1. **Clarity first.** Patients find the department, doctor, timings and phone in seconds.
2. **Two departments, clearly told apart.** Blue = Eye Care, Rose = Maternity, used consistently.
3. **Booking is everywhere:** header button, hero booking bar, quick actions, doctor cards, CTA band, mobile bar.
4. **Real content and real photos only.** No AI images, illustrations or stock photos of other hospitals. If something isn't in CONTENT.md or the photo library, the design leaves it out.
6. **NABH accreditation is the top trust signal.** Show it in the hero, the stats band and the footer.
5. **Calm motion.** Gentle fade-ups and counters; nothing flashy.

## 2. Colour tokens
```css
@theme {
  --color-navy-900: #0A2540;  /* headings, top bar, stats band, footer */
  --color-navy-700: #123A63;
  --color-blue-600: #155BC0;  /* hover */
  --color-blue-500: #1D6FE0;  /* primary: buttons, links, Eye Care accent */
  --color-blue-100: #D6E6FF;
  --color-blue-50:  #EAF2FF;
  --color-sky:      #F5F9FF;  /* hero + alternate section bg */
  --color-rose-500: #E2557A;  /* Maternity accent, helpline pill */
  --color-rose-100: #F8D3DD;
  --color-rose-50:  #FDEBF0;
  --color-green:    #16A34A;  /* "open now" dots */
  --color-nabh:     #15803D;  --color-nabh-bg: #E7F6EC;  /* NABH badge */
  --color-award:    #C98A00;  --color-award-bg: #FFF7E0;
  --color-ink:      #1E293B;
  --color-muted:    #64748B;
  --color-line:     #E3EAF3;
}
```
- Headline: navy, with department words coloured ("Expert **Eye Care** & **Maternity** under one roof").
- Eye components: `blue-500` / `blue-50`. Maternity components: `rose-500` / `rose-50`.
- Small blue text on `blue-50` must use `blue-600` (AA).

## 3. Typography
Plus Jakarta Sans 600/700/800 for headings; Inter 400/500/600 for body (`next/font`).
| Token | Mobile | Desktop | Use |
|---|---|---|---|
| `display` | 38px / 1.1 | 58px / 1.07, -0.03em | Hero H1 |
| `h2` | 28px | 42px / 1.15, -0.02em | Section titles (centred) |
| `h3` | 20px | 28–30px | Department titles |
| `card-title` | 17px | 17–19px | Cards |
| `stat` | 32px | 44px, 800 | Stats band |
| `body` | 15–16px | 15–16.5px | Text |
| `label` | 12.5px uppercase, 0.06em | same | Booking bar labels, department eyebrows |
Inputs are 16px on mobile.

## 4. Layout
- Container 1280px; `px-5 md:px-8`.
- Section padding `py-14 md:py-24`. Section headers are **centred**: tag pill, h2, one-line lead.
- Radii: inputs 10px · buttons 12px · cards 18px · department panels 26px · stats band and CTA 28px · hero panel 32px.
- Shadows: `card` `0 1px 2px rgba(10,37,64,.04), 0 8px 24px rgba(10,37,64,.06)` · `float` `0 20px 50px rgba(10,37,64,.14)` · `blue-btn` `0 8px 20px rgba(29,111,224,.3)`.

## 5. Components
| Component | Spec |
|---|---|
| Button | `primary` (blue), `maternity` (rose), `outline` (white, line border), `white` (on blue), `glass` (on blue). 50px desktop / 48px mobile, 12px radius, optional icon |
| Tag | pill, `blue-50` bg, `blue-600` text, 13px 600, icon |
| IconTile | 52px, 14px radius, accent-50 bg, accent icon |
| BookingBar | white card, radius 22px, `float` shadow; fields Department · Doctor · Date · Mobile with uppercase labels and dividers; big primary "Book Now" |
| QuickActionCard | IconTile + title + one line; first card is solid blue; helpline card uses rose icon |
| DepartmentPanel | gradient tint (blue or rose), 64px accent IconTile, "Department of" label, title, intro, 2-column grid of service chips (white, icon + name), footer with lead doctor + "View Department" button |
| StatsBand | navy, intro text + 4 stats with dividers; numbers via CountUp |
| DoctorCard | photo area (accent gradient until a portrait exists), status pill, department label (accent), name, one-line role, Profile + Book buttons (Book in the department accent) |
| FacilityTile | photo tile with gradient overlay, icon, title, subtitle |
| FeatureItem | 46px IconTile + bold title + muted text (Why Manaktala grid) |
| AwardCard | amber IconTile, title, description, recipient row |
| FeedbackCard | navy card with "Share your experience" and a feedback button (shown until real reviews exist) |
| VisitUs | info column (address, OPD timings table, phone/email, Directions + WhatsApp) + map |
| MobileCtaBar | fixed bottom: Call · WhatsApp · Book, safe-area padding |

Icons (lucide-react): Eye `Eye` · Cataract `ScanEye` · Cornea `CircleDot` · LASIK `Glasses` · Retina `Droplets` · Glaucoma `Gauge` · Maternity `Baby` · Prenatal `HeartPulse` · Postnatal `HandHeart` · Gynae `Flower2` · Screening `Microscope` · IVF `Sparkles` · Facilities `Microscope`/`BedDouble` · Booking `CalendarCheck` · Helpline `PhoneCall` · Timings `Clock3` · Location `MapPin` · Directions `Navigation`. Logo mark: white medical cross on a blue→navy rounded square (until the real logo arrives).

## 6. Hero (real building photo)
The hero image is **`/images/hospital/building-exterior.jpg`**, the real building with its sign. The old AI-style SVG illustration is removed.
- Panel: rounded 32px, `float` shadow, `object-fit: cover`, `object-position: 40% 35%` so the sign stays in view. Bottom gradient `linear-gradient(180deg, transparent 55%, rgba(10,37,64,.55))` with the address in white: **110 Arya Nagar, Sardhana Road** / Kanker Khera, Meerut.
- Tags above the H1: green **NABH Accredited Centre** pill + blue **Trusted in Meerut since 2000** pill.
- Floating cards: **Dr. Karan Bhatia · Eye OPD Mon–Sat** (top left), **NABH Accredited · Quality & patient safety** (right, green icon), **Safe & gentle deliveries · Prenatal to postnatal care** (bottom right).
- `next/image` with `priority`, `sizes="(min-width:1024px) 640px, 100vw"`. The current file is only 541×407px, so it looks soft on large screens. Swap in the original as soon as the hospital sends it (same filename). Until then, keep the panel no wider than ~680px.
- Mobile: photo full-width at 4:3 under the text, floating cards hidden except the NABH card (as a pill over the photo).

## 6b. Photo treatment
- All photos: `rounded-[18px]` (cards) or `rounded-[22px]` (feature tiles), `object-fit: cover`, set `object-position` per photo so equipment or faces aren't cut.
- Light, consistent colour: apply a very subtle CSS filter (`saturate(1.05) contrast(1.03)`) to all hospital photos so they feel like one set. No heavy filters.
- Caption on every photo (title + one line) from CONTENT.md §5.
- Lazy-load everything except the hero. Generate AVIF/WebP via `next/image`.
- Never use a photo marked **patient ⚠** in CONTENT.md §13 without confirmed consent.

## 7. Homepage sections (see `home-full.jpg`)
| # | Section | Desktop | Mobile |
|---|---|---|---|
| 1 | Top bar | address · timings · email … rose "Helpline" pill | hidden |
| 2 | Header | logo ("Manaktala / Eye & Maternity Home"), nav (About ▾, Departments ▾, Doctors, Facilities, Contact), call box, Book button | 64px: logo, call icon, menu |
| 3 | Hero | text left (NABH + since-2000 pills, H1, lead, 2 CTAs, doctor avatars row) · real building photo right with 3 floating cards | text → photo (4:3) → CTAs full width |
| 4 | Booking bar | overlaps hero bottom; 4 fields + button | stacked card |
| 5 | Quick actions | 4 cards | 2×2 |
| 6 | Departments | 2 panels side by side | stacked |
| 7 | Stats band | navy: 2000 · 25+ · 4 · NABH | 2×2 |
| 8 | Doctors | **team photo banner** (`team-of-doctors.jpg`, left) + navy text panel (right), then 4 doctor cards | banner stacked (photo on top), cards as snap carousel |
| 9 | Advanced diagnostics | sky bg; 8 photo cards (IOL Master 700, OCT & Fundus, Corneal Topography, Visual Field Perimeter, YAG Laser, Slit Lamp with Imaging, A-Scan, Synoptophore) + "Also available" chips (Auto-Refractometer, Auto-Keratometer, Lensometer, Rebound Tonometer, Indirect Ophthalmoscope, Retinoscope) | 2-column grid, chips wrap |
| 10 | Surgical care | navy bg; OT photo (tall, left) + Cataract Surgery + Corneal Transplantation + Surgery Recording System (wide) | stacked 16:10 tiles |
| 11 | Hospital facilities | 12 photo cards: Reception, Waiting Area, Consultation OPDs, Private Ward, General Ward, Emergency Care, Pharmacy, Optical Shop, Pathology Collection, Refraction Room, Investigation Room, Modern Eye Chairs; "View full photo gallery" button | 2-column grid, show 6 + "View all" |
| 12 | Awards & feedback | 2 award cards + feedback card | stacked |
| 13 | Visit us | info + map | stacked |
| 14 | CTA band | blue gradient | stacked |
| 15 | Footer | 5 columns + NABH badge under the logo | accordions |

Doctor cards keep the gradient silhouette until each doctor sends an individual portrait. Don't crop faces out of the team photo unless the hospital confirms who is who.

## 8. Inner page templates
- **Department page** (`/eye-care`, `/maternity`): tinted hero in the department colour with title, intro and Book button; service chips grid; department doctors; facilities used; FAQs filtered by department; CTA.
- **Service page** (`/eye-care/[slug]`, `/maternity/[slug]`): breadcrumb, title, the treatments/details from CONTENT.md as chips, "Who it's for", what to expect (draft, for doctor review), related services, the department's doctors, Book (pre-selects department + service).
- **Doctor page** (`/doctors/[slug]`): portrait, name, department, role, qualifications (only if provided), services, OPD timings, Book. Dr. Karan's page also shows his stats and awards and links to drkaranbhatia.com.
- **Facilities page** (`/facilities`): sections for Diagnostics, Surgical care, Wards & emergency, Patient services (pharmacy, optical, pathology), each with the photo cards from §7.
- **Gallery** (`/gallery`): all approved photos from CONTENT.md §13, filter chips (Hospital, OPD, Diagnostics, OT, Wards, Services), accessible lightbox with captions.
- **Service pages** show the matching equipment photo (e.g. IOL Master 700 on Cataract Surgery, Corneal Topography on Keratoconus/LASIK, Visual Field Perimeter on Glaucoma, Synoptophore on Squint).
- **Contact, Awards, FAQs**: reuse the cards and section headers above. Contact shows the building photo next to the map.

## 9. Motion (GSAP, light)
| Where | What |
|---|---|
| Hero text | stagger up (y 24→0, fade), 0.8s `power3.out` |
| Hero photo | fade + scale 1.04→1 (slow 1.2s settle); floating cards drift in one after another, then a slow ±6px float (CSS, disabled under reduced motion) |
| Photo grids | cards fade up with a 0.05s stagger; images fade in on load (no layout shift: fixed aspect ratio) |
| Booking bar | rises in 0.2s after the hero |
| Sections | `<Reveal>` fade-up on scroll, once |
| Stats | `<CountUp>` (2000 counts from 1980, not from 0) |
| Header | shadow after 40px scroll |
No parallax, no pinning, no scroll-jacking.

## 10. Mobile checklist
No horizontal overflow at 360px · tap targets ≥ 48px · inputs 16px · phones are `tel:` links · carousels use CSS scroll-snap with a peek · content clear of the MobileCtaBar · images use `sizes` · hover effects only in `@media (hover:hover)` · test on a real Android and an iPhone.

## 11. Accessibility
AA contrast · focus ring `ring-2 ring-blue-500 ring-offset-2` · skip link · real labels on booking bar fields · `aria-expanded` on menus and accordions · every photo has a descriptive `alt` (from CONTENT.md §13) · `lang="en-IN"`.