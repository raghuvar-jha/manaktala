import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  ArrowRight,
  Baby,
  BedDouble,
  CalendarCheck,
  CircleDot,
  Clock3,
  Droplets,
  Eye,
  Flower2,
  Gauge,
  Glasses,
  HandHeart,
  HeartPulse,
  Hospital,
  Microscope,
  PhoneCall,
  ScanEye,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { Reveal } from "@/components/motion/Reveal";
import { AwardCard } from "@/components/ui/AwardCard";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { DepartmentPanel } from "@/components/ui/DepartmentPanel";
import { DoctorCard } from "@/components/ui/DoctorCard";
import { FacilityTile } from "@/components/ui/FacilityTile";
import { FeatureItem } from "@/components/ui/FeatureItem";
import { FeedbackCard } from "@/components/ui/FeedbackCard";
import { IconTile } from "@/components/ui/IconTile";
import { Input } from "@/components/ui/Input";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { QuickActionCard } from "@/components/ui/QuickActionCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Select } from "@/components/ui/Select";
import { StatsBand } from "@/components/ui/StatsBand";
import { Tag } from "@/components/ui/Tag";
import { VisitUs } from "@/components/ui/VisitUs";
import { fullAddress, telHref } from "@/lib/contact";
import { seedData } from "@/data";

export const metadata: Metadata = {
  title: "UI playground",
  robots: { index: false },
};

// Facts from docs/CONTENT.md
const { settings } = seedData;
const PHONE = settings.phone;
const ADDRESS = fullAddress(settings.address);
const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`;

const departments = ["eye", "maternity"] as const;

const BOOKING_OPTIONS = {
  doctors: seedData.doctors.map(({ slug, name, department }) => ({
    slug,
    name,
    department,
  })),
  services: seedData.services.map(({ slug, title, department }) => ({
    slug,
    title,
    department,
  })),
};
const CONTACT = {
  phone: settings.phone,
  whatsapp: settings.whatsapp,
  opdHours: settings.opdHours,
};

const doctors = [
  {
    slug: "dr-anil-manaktala",
    name: "Dr. Anil Manaktala",
    department: "eye",
    departmentLabel: "Ophthalmology",
    role: "Founder",
    status: "Eye Care OPD",
  },
  {
    slug: "dr-neelam-manaktala",
    name: "Dr. Neelam Manaktala",
    department: "maternity",
    departmentLabel: "Obstetrics & Gynaecology",
    role: "Co-founder",
    status: "Maternity OPD",
  },
  {
    slug: "dr-karan-bhatia",
    name: "Dr. Karan Bhatia",
    department: "eye",
    departmentLabel: "Ophthalmology · Cornea",
    role: "Senior eye surgeon",
    status: "Eye Care OPD",
    stats: seedData.doctors.find((d) => d.slug === "dr-karan-bhatia")?.stats,
  },
  {
    slug: "dr-ruchita-manaktala-bhatia",
    name: "Dr. Ruchita Manaktala Bhatia",
    department: "eye",
    departmentLabel: "Ophthalmology",
    role: "Ophthalmologist",
  },
] as const;

const eyeServices = [
  {
    title: "Cataract Surgery",
    href: "/eye-care/cataract-surgery",
    icon: ScanEye,
  },
  { title: "Cornea Clinic", href: "/eye-care/cornea-clinic", icon: CircleDot },
  {
    title: "Contoura LASIK",
    href: "/eye-care/lasik-refractive",
    icon: Glasses,
  },
  { title: "Keratoconus", href: "/eye-care/keratoconus", icon: Eye },
  {
    title: "Diabetic Retinopathy",
    href: "/eye-care/diabetic-retinopathy",
    icon: Droplets,
  },
  { title: "Glaucoma Clinic", href: "/eye-care/glaucoma", icon: Gauge },
];

const maternityServices = [
  {
    title: "Prenatal Care",
    href: "/maternity/prenatal-care",
    icon: HeartPulse,
  },
  { title: "Delivery", href: "/maternity/delivery", icon: Baby },
  {
    title: "Postnatal Care",
    href: "/maternity/postnatal-care",
    icon: HandHeart,
  },
  { title: "Gynaecology", href: "/maternity/gynaecology", icon: Flower2 },
  {
    title: "Cancer Screening",
    href: "/maternity/cancer-screening",
    icon: Microscope,
  },
];

export default function DevUiPage() {
  return (
    <main className="container-page space-y-14 py-10 pb-28">
      <h1>UI playground</h1>

      <Demo title="Button">
        <div className="flex flex-wrap gap-3">
          <Button icon={CalendarCheck}>Primary</Button>
          <Button variant="maternity" icon={CalendarCheck}>
            Maternity
          </Button>
          <Button variant="outline" icon={Stethoscope}>
            Outline
          </Button>
          <Button iconEnd={ArrowRight}>Icon at end</Button>
          <Button href="/contact">As a link</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button size="sm">Small primary</Button>
          <Button size="sm" variant="maternity">
            Small maternity
          </Button>
          <Button size="sm" variant="outline">
            Small outline
          </Button>
        </div>
        <div className="flex flex-wrap gap-3 rounded-band bg-linear-to-r from-blue-500 to-blue-700 p-6">
          <Button variant="white" icon={CalendarCheck}>
            White
          </Button>
          <Button variant="glass" icon={PhoneCall} href={telHref(PHONE)}>
            {PHONE}
          </Button>
        </div>
      </Demo>

      <Demo title="Tag, IconTile, Avatar">
        {departments.map((department) => (
          <div key={department} className="flex flex-wrap items-center gap-3">
            <Tag
              department={department}
              icon={department === "eye" ? Eye : Baby}
            >
              {department === "eye" ? "Eye Care" : "Maternity"}
            </Tag>
            <IconTile icon={Microscope} tone={department} size="sm" />
            <IconTile icon={Microscope} tone={department} />
            <IconTile
              icon={Microscope}
              tone={`${department}-solid`}
              size="lg"
            />
            <Avatar
              name={department === "eye" ? doctors[0].name : doctors[1].name}
              department={department}
            />
          </div>
        ))}
        <div className="flex gap-3">
          <IconTile icon={ShieldCheck} tone="award" />
          <IconTile icon={ShieldCheck} tone="nabh" />
          <span className="rounded-card bg-blue-500 p-2">
            <IconTile icon={ShieldCheck} tone="glass" />
          </span>
        </div>
      </Demo>

      <Demo title="SectionHeading">
        {departments.map((department) => (
          <SectionHeading
            key={department}
            department={department}
            tag="Our Departments"
            icon={Hospital}
            title="Specialised care for your eyes and your family"
            lead="Two departments under one roof."
          />
        ))}
        <SectionHeading align="left" tag="Our Doctors" title="Left aligned" />
        <div className="rounded-band bg-navy-900 p-6">
          <SectionHeading
            onDark
            tag="Surgical Care"
            icon={ScanEye}
            title="On a navy section"
            lead="Used for surgical care."
          />
        </div>
      </Demo>

      <Demo title="Input, Select, Card">
        <Card className="grid gap-4 p-5 md:grid-cols-2">
          <Input label="Name" name="name" placeholder="Your name" />
          <Select label="Department" name="department">
            <option>Eye Care</option>
            <option>Maternity</option>
          </Select>
          <Input
            label="Invalid"
            name="invalid"
            aria-invalid
            defaultValue="123"
          />
          <Input label="Disabled" name="disabled" disabled />
        </Card>
      </Demo>

      <Demo title="AppointmentForm: bar">
        <AppointmentForm
          variant="bar"
          source="booking-bar"
          options={BOOKING_OPTIONS}
          contact={CONTACT}
        />
      </Demo>

      <Demo title="AppointmentForm: page (pre-filled for maternity)">
        <Card className="p-5 md:p-8">
          <AppointmentForm
            variant="page"
            source="book-page"
            options={BOOKING_OPTIONS}
            contact={CONTACT}
            prefill={{ department: "maternity" }}
          />
        </Card>
      </Demo>

      <Demo title="QuickActionCard">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-[22px]">
          <QuickActionCard
            solid
            icon={CalendarCheck}
            title="Book Appointment"
            text="Request a visit online."
            href="/book-appointment"
          />
          <QuickActionCard
            icon={Stethoscope}
            title="Find a Doctor"
            text="Meet our eye and maternity specialists."
            href="/doctors"
          />
          <QuickActionCard
            department="maternity"
            icon={PhoneCall}
            title="Call Helpline"
            text={PHONE}
            href={telHref(PHONE)}
          />
          <QuickActionCard
            icon={Clock3}
            title="OPD Timings"
            text="Mon–Fri 9–5 · Sat 10–5 · Sun closed"
            href="/contact"
          />
        </div>
      </Demo>

      <Demo title="DepartmentPanel">
        <div className="grid gap-5 lg:grid-cols-2 lg:gap-[26px]">
          <DepartmentPanel
            department="eye"
            icon={Eye}
            name="Ophthalmology"
            intro="Eye care from routine check-ups to cataract, cornea, LASIK and retina procedures."
            services={eyeServices}
            team="3 eye specialists"
            leadDoctor="Dr. Anil Manaktala"
            href="/eye-care"
          />
          <DepartmentPanel
            department="maternity"
            icon={Baby}
            name="Obstetrics & Gynaecology"
            intro="Care through pregnancy, delivery and beyond, plus women's health."
            services={maternityServices}
            team="Women's health"
            leadDoctor="Dr. Neelam Manaktala"
            href="/maternity"
          />
        </div>
      </Demo>

      <Demo title="StatsBand">
        <StatsBand
          title="Caring for Meerut since 2000"
          stats={[
            { value: 2000, from: 1980, label: "Year established" },
            { value: 25, suffix: "+", label: "Years of service" },
            { value: 4, label: "Specialist doctors" },
            { value: "NABH", label: "Accredited centre" },
          ]}
        />
      </Demo>

      <Demo title="DoctorCard">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[22px]">
          {doctors.map(({ slug, ...doctor }) => (
            <DoctorCard
              key={slug}
              {...doctor}
              profileHref={`/doctors/${slug}`}
              bookHref={`/book-appointment?doctor=${slug}`}
            />
          ))}
        </div>
      </Demo>

      <Demo title="FacilityTile">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {departments.flatMap((department) =>
            [false, true].map((light) => (
              <FacilityTile
                key={`${department}-${light}`}
                department={department}
                light={light}
                icon={
                  light ? BedDouble : department === "eye" ? Microscope : Baby
                }
                title={
                  department === "eye"
                    ? "Ophthalmic surgical suite"
                    : light
                      ? "Recuperation room"
                      : "Labour and delivery room"
                }
                subtitle={light ? "Light gradient" : "Default gradient"}
              />
            )),
          )}
        </div>
      </Demo>

      <Demo title="FeatureItem, inside Reveal">
        <Reveal>
          <div className="grid gap-6 sm:grid-cols-2">
            <FeatureItem
              icon={Microscope}
              title="Diagnostics"
              text="OCT, fundus photography and visual fields."
            />
            <FeatureItem
              department="maternity"
              icon={HandHeart}
              title="Postnatal care"
              text="Care after delivery, with a recuperation room."
            />
          </div>
        </Reveal>
      </Demo>

      <Demo title="AwardCard, FeedbackCard">
        <div className="grid gap-4 md:grid-cols-3 lg:gap-[22px]">
          <AwardCard
            title="Dr. Samir Kumar Ghosh Endowment ACOIN Oration Award"
            recipient={{
              name: "Dr. Karan Bhatia",
              role: "Senior eye surgeon",
              department: "eye",
            }}
          />
          <AwardCard
            title="AIOS IJO Silver Award"
            description="For a sclera-fixated IOL technique."
            recipient={{ name: "Dr. Karan Bhatia", department: "eye" }}
          />
          <FeedbackCard href="/faqs" />
        </div>
      </Demo>

      <Demo title="VisitUs">
        <VisitUs
          title="Hospital location & timings"
          address={ADDRESS}
          hours={[
            { days: "Mon–Fri", time: "9:00 AM – 5:00 PM" },
            { days: "Sat", time: "10:00 AM – 5:00 PM" },
            { days: "Sun", time: "Closed" },
          ]}
          phone={PHONE}
          email={settings.email ?? undefined}
          whatsapp={PHONE}
          directionsHref={DIRECTIONS}
          map={
            <p className="grid size-full place-items-center">Map goes here</p>
          }
        />
      </Demo>

      <Demo title="MobileCtaBar (also fixed at the bottom below md)">
        <MobileCtaBar
          className="static max-w-[375px] md:flex"
          phone={PHONE}
          whatsapp={PHONE}
          bookHref="/book-appointment"
        />
        <MobileCtaBar
          className="static max-w-[375px] md:flex"
          phone={PHONE}
          bookHref="/book-appointment"
        />
      </Demo>
      <MobileCtaBar
        phone={PHONE}
        whatsapp={PHONE}
        bookHref="/book-appointment"
      />
    </main>
  );
}

function Demo({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-5">
      <p className="border-b border-line pb-2 text-label text-muted uppercase">
        {title}
      </p>
      {children}
    </section>
  );
}
