# SPEC.md — Functional & Technical Specification

## 1. Goals
1. More appointment requests and calls for both departments, mostly from mobile users.
2. Make the two departments (Eye Care, Maternity) and their doctors easy to find.
3. Show timings, location and contact clearly, and fix the old site's conflicting details.
4. Keep SEO from the old site (301s) and rank locally for "eye hospital Meerut", "maternity hospital Meerut", "cataract surgery Meerut", "gynaecologist Arya Nagar Meerut".
5. Simple admin for staff to handle appointment requests and feedback.

**Non-goals (v1):** online payments, real-time slots, patient login, telemedicine, lab reports, blog.

## 2. Users
Patients (eye care: often older or booking for parents; maternity: expectant mothers and families), referring doctors, and hospital staff (admin).

## 3. Sitemap
| Route | Purpose | Data |
|---|---|---|
| `/` | Home (DESIGN.md §7) | DB + static |
| `/about` | History (est. 2000, founders), mission, values | static |
| `/eye-care` | Ophthalmology department | `Department`, `Service`, `Doctor` |
| `/eye-care/[slug]` | Eye service page | `Service` |
| `/maternity` | Obs & Gynae department | same |
| `/maternity/[slug]` | Maternity service page | `Service` |
| `/doctors` | All doctors | `Doctor` |
| `/doctors/[slug]` | Doctor profile | `Doctor` |
| `/facilities` | Diagnostics, OT, wards, emergency, pharmacy, optical, pathology | `Facility`, `Equipment`, `Photo` |
| `/gallery` | Photos | `Photo` |
| `/awards` | Awards | `Award` |
| `/faqs` | FAQs by department + feedback form | `Faq`, `Feedback` |
| `/contact` | Address, timings, map, contact form | `SiteSettings` |
| `/book-appointment` | Full booking page | `Department`, `Doctor`, `Service` |
| `/privacy-policy`, `/disclaimer` | Legal | static |
| `/admin/*` | Dashboard | all |

### 301 redirect map (`next.config.ts`)
```
/about-us/                     → /about
/team/                         → /doctors      (anchors can't redirect: add id="Dr-Anil" etc. on /doctors cards)
/services/                     → /eye-care
/services-2/                   → /maternity
/maternity                     → /maternity
/cataract-surgery/             → /eye-care/cataract-surgery
/cornea-clinic/                → /eye-care/cornea-clinic
/keratoconus/                  → /eye-care/keratoconus
/lasik-refractive/             → /eye-care/lasik-refractive
/diabetic-eye-care/            → /eye-care/diabetic-retinopathy
/glaucoma-diagnose-management/ → /eye-care/glaucoma
/refraction/                   → /eye-care/refraction
/photo-gallery/                → /gallery
/awards/                       → /awards
/faqs-feedback/                → /faqs
/contact-us/                   → /contact
/appointment/                  → /book-appointment
/happy-patients/               → /awards      (until a /patient-stories page exists)
```

## 4. Data models (Mongoose)
All with `timestamps`. Content models have `isPublished` and `order`.

**Department** `{ key: "eye"|"maternity", name, slug, shortName, intro, accent: "blue"|"rose", icon, heroText, leadDoctor: ObjectId<Doctor> }`

**Service** `{ department: "eye"|"maternity", slug, title, icon, shortDescription, details: string[] /* from CONTENT.md */, whoItsFor?: string, whatToExpect?: markdown /* draft, needs review */, faqs: {q,a}[], needsReview: boolean, seo: {title, description}, featured: boolean }`

**Doctor** `{ slug, name, department, role /* Founder, Co-founder… */, shortBio?, qualifications?: string[], experienceYears?: number, specialities: string[], stats?: {label, value}[] /* Dr. Karan only */, awards: ObjectId<Award>[], photoUrl?, externalUrl? /* drkaranbhatia.com */, opdNote?, anchorId /* "Dr-Anil" for old /team/ anchors */ }`

**Appointment** `{ name, phone /* /^[6-9]\d{9}$/ */, email?, department, doctor?: ObjectId|null /* "Any available" */, service?: ObjectId|null, preferredDate /* Mon–Sat only, today..+60d */, preferredSlot?: "morning"|"afternoon", message? (max 500, optional), consent: true, status: "new"|"contacted"|"confirmed"|"completed"|"cancelled"|"no-show", notes?, source: "booking-bar"|"doctor-card"|"service-page"|"book-page"|"contact", utm? }`
Indexes: `{status:1, createdAt:-1}`, `{department:1, preferredDate:1}`, `{phone:1}`.

**Facility** `{ title, slug, description, category: "patient-area"|"ward"|"emergency"|"service"|"surgical", department?: "eye"|"maternity"|"both", photo?: ObjectId<Photo>, order }`
**Equipment** `{ name, slug, purpose /* patient-friendly line */, photo?: ObjectId<Photo>, services: string[] /* service slugs it supports */, featured: boolean, order }`
**Photo** `{ file /* /images/hospital/xxx.jpg */, alt, caption, category: "hospital"|"opd"|"diagnostics"|"ot"|"wards"|"services"|"team", peopleVisible: "none"|"doctor"|"staff"|"patient", consentConfirmed: boolean, isPublished /* auto false if peopleVisible=patient and !consentConfirmed */, focalPoint?: string /* CSS object-position */ }`
**Award** `{ title, organisation?, year?, description?, recipient: ObjectId<Doctor>, imageUrl? }`
**Testimonial** `{ name, department, treatment?, rating, quote, consentOnFile: boolean, ... }` publishable only with consent
**Faq** `{ question, answer, department: "eye"|"maternity"|"general", needsReview: boolean }`
**Feedback** `{ name, phone?, email?, department?, rating?, message, status }`
**SiteSettings** (single) `{ name: "Manaktala Eye & Maternity Home", accreditation: "NABH Accredited Centre", phone, whatsapp?, email, address, addressLandmark?, mapUrl?, opdHours: {days, open, close}[], socials?, stats: {value, suffix?, label}[] }`
**AdminUser** `{ email, passwordHash, name, role: "admin"|"staff" }`

## 5. Appointment flow
1. Patient uses the booking bar (home), a doctor card "Book" (pre-fills doctor + department), a service page (pre-fills service), or `/book-appointment`.
2. Department is required; Doctor list filters by department ("Any available" allowed); Date picker disables Sundays.
3. `POST /api/appointments`: Zod → honeypot → rate limit (5 / 10 min / IP) → save → notify.
4. Notification email to the hospital inbox with name, phone, department, doctor, date, and a link to the admin record. **For maternity requests, don't include the free-text message in the email**; staff read it in the admin.
5. Success: "Request received. Our team will call you on 98xxxxxx12 during OPD hours to confirm." Never say "confirmed". Show Call and WhatsApp buttons.

## 6. Admin
Auth.js credentials + bcrypt; middleware guards `/admin/**`. Appointments table (mobile-friendly cards on small screens): filter by department, doctor, status, date; search name/phone; status + notes; tel: links; CSV export. Feedback inbox. Stretch: CRUD for Doctors, Services, Facilities, Awards, FAQs, Gallery, Testimonials, Settings with `revalidatePath`.

## 7. SEO
- Titles: `Cataract Surgery in Meerut | Manaktala Eye & Maternity Home`, `Maternity Hospital in Arya Nagar, Meerut | Manaktala`.
- JSON-LD: `Hospital` (also `MedicalClinic`) with name "Manaktala Eye & Maternity Home", address "110 Arya Nagar, Sardhana Road, Kanker Khera, Meerut 250001", `image` (building photo), `hasCredential`/description mentioning NABH accreditation, phone, `openingHoursSpecification` (Mon–Fri 09:00–17:00, Sat 10:00–17:00), `medicalSpecialty: ["Ophthalmology","Obstetrics","Gynecology"]`, `foundingDate: "2000"`; `Physician` per doctor; `MedicalProcedure` per service; `FAQPage`; `BreadcrumbList`.
- sitemap, robots (disallow /admin, /api), OG images per department.
- Fix the old title typo ("Ophthalmologist"); avoid "Best" in titles.
- Use one name, one address and one email everywhere (NAP consistency for Google): Manaktala Eye & Maternity Home, 110 Arya Nagar, Sardhana Road, Kanker Khera, Meerut 250001.

### Images
- Source photos live in `public/images/hospital/` (JPG). `next/image` serves AVIF/WebP. Hero `priority`; everything else lazy.
- Every `<Image>` has fixed width/height or `fill` inside an aspect-ratio box (no CLS).
- Photos with `peopleVisible: "patient"` and no confirmed consent are never rendered on public pages.

## 8. Mobile-first & performance
- Every component built mobile-first (DESIGN.md §7, §10).
- Budgets (mid-range Android, 4G): LCP < 2.5s · INP < 200ms · CLS < 0.05 · first-load JS < 170 KB gz. The hero photo is the LCP element: keep the served file < 120 KB (AVIF/WebP) and preload it with `priority`.
- Booking form: 16px inputs, `autocomplete="name"`, `autocomplete="tel"` + `inputmode="numeric"`, native date input.
- MobileCtaBar on all public pages below `md`. PWA manifest (theme `#1D6FE0`).

## 9. Non-functional
- Lighthouse mobile ≥ 90 performance, ≥ 95 accessibility / SEO / best practices.
- Security: Zod, rate limiting, honeypot, security headers, secrets server-side only.
- Privacy (India DPDP Act 2023): consent checkbox, privacy policy (what's collected, why, how long it's kept, how to ask for deletion). Maternity data is especially sensitive; keep only what's needed. The hospital must approve the policy text. This spec is not legal advice.
- Medical advertising: NMC rules limit how doctors promote themselves. The hospital should approve testimonials, stats and claims before launch.
- Analytics events: `appointment_submit` (with department), `call_click`, `whatsapp_click`, `directions_click`.

## 10. Environment variables
```
MONGODB_URI=
AUTH_SECRET=
AUTH_URL=http://localhost:3000
RESEND_API_KEY=
APPOINTMENT_NOTIFY_EMAIL=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_GA_ID=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
ADMIN_SEED_EMAIL=
ADMIN_SEED_PASSWORD=
```

## 11. Definition of done
Matches the reference at 360, 375, 768, 1024 and 1440 · keyboard accessible, AA contrast · build, lint, typecheck and test pass · no invented content · reduced motion respected · PLAN.md ticked.