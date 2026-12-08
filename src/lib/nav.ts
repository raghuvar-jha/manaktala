export type NavLink = { label: string; href: string };
export type NavGroup = { label: string; links: NavLink[] };
export type NavItem = NavLink | NavGroup;

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Awards", href: "/awards" },
      { label: "Gallery", href: "/gallery" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
  {
    label: "Departments",
    links: [
      { label: "Eye Care", href: "/eye-care" },
      { label: "Maternity", href: "/maternity" },
    ],
  },
  { label: "Doctors", href: "/doctors" },
  { label: "Facilities", href: "/facilities" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: NavGroup[] = [
  {
    label: "Eye Care",
    links: [
      { label: "Cataract Surgery", href: "/eye-care/cataract-surgery" },
      { label: "Cornea Clinic", href: "/eye-care/cornea-clinic" },
      { label: "Contoura LASIK", href: "/eye-care/lasik-refractive" },
      { label: "Glaucoma", href: "/eye-care/glaucoma" },
      { label: "Diabetic Retinopathy", href: "/eye-care/diabetic-retinopathy" },
    ],
  },
  {
    label: "Maternity",
    links: [
      { label: "Prenatal Care", href: "/maternity/prenatal-care" },
      { label: "Delivery", href: "/maternity/delivery" },
      { label: "Postnatal Care", href: "/maternity/postnatal-care" },
      { label: "Gynaecology", href: "/maternity/gynaecology" },
      { label: "Cancer Screening", href: "/maternity/cancer-screening" },
    ],
  },
  {
    label: "Hospital",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Doctors", href: "/doctors" },
      { label: "Facilities", href: "/facilities" },
      { label: "Gallery", href: "/gallery" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
];

/** True for the link's own page and, except for home, anything below it. */
export function isActive(href: string, pathname: string | null) {
  if (!pathname) return false;
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

/** `aria-current` is "page" for the exact page and true for its section. */
export function ariaCurrent(href: string, pathname: string | null) {
  if (pathname === href) return "page" as const;
  return isActive(href, pathname) || undefined;
}
