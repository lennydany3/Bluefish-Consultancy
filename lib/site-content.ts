import { claimIcons, serviceIcons, steps as stepArt, type PixelArtData } from "./pixel-art";

/** `section` keys the active-link highlight in the navbar. */
export type NavLink = { label: string; href: string; section: string };

export const navLinks: readonly NavLink[] = [
  { label: "Home", href: "/", section: "home" },
  { label: "About us", href: "/about-us", section: "about" },
  { label: "Our services", href: "/our-services", section: "services" },
  { label: "Contact", href: "/contact", section: "contact" },
];

/** Which nav section a URL belongs to. */
export function sectionForPath(pathname: string): string {
  if (pathname.startsWith("/about")) return "about";
  if (pathname.startsWith("/our-services") || pathname.startsWith("/services")) return "services";
  if (pathname.startsWith("/contact")) return "contact";
  return pathname === "/" ? "home" : "";
}

export const contact = {
  phoneLabel: "+91 97104 05200",
  phoneHref: "tel:+919710405200",
  email: "rvijayanand79@gmail.com",
  address: "3/22, Chinnaswamy St, Agaram, Perambur, Chennai, Tamil Nadu\u00a0600082",
  /** Parts of the address, for structured data (must match `address`). */
  addressParts: {
    streetAddress: "3/22, Chinnaswamy St, Agaram, Perambur",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    postalCode: "600082",
    addressCountry: "IN",
  },
  hours: [
    { days: "Monday to Friday", time: "9 AM to 6 PM" },
    { days: "Saturday", time: "10 AM to 4 PM" },
  ],
} as const;

/** Google Maps search for the office. */
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Bluefish Consultancy, ${contact.address}`)}`;

export const hero = {
  eyebrow: "PF and ESI consultants in Chennai",
  titleLines: ["PF and labour", "compliance,"],
  highlight: "made clear.",
  text: "We handle PF, ESI, payroll and labour law for businesses across India, so you can get on with running yours.",
} as const;

export type Stat = { value: string; label: string };

export const stats: readonly Stat[] = [
  { value: "15+", label: "years of experience" },
  { value: "200+", label: "businesses served" },
  { value: "1,000+", label: "filings completed" },
  { value: "Pan-India", label: "service" },
];

export type Service = { title: string; text: string; icon: PixelArtData; href: string };

export const services: readonly Service[] = [
  {
    title: "PF registration and filing",
    text: "PF setup and monthly compliance.",
    icon: serviceIcons.pf,
    href: "/services/pf-registration-and-filing",
  },
  {
    title: "Payroll and ESI management",
    text: "End-to-end payroll and ESI support.",
    icon: serviceIcons.payroll,
    href: "/services/esi-and-payroll",
  },
  {
    title: "Labour law advisory",
    text: "Practical guidance on labour compliance.",
    icon: serviceIcons.labour,
    href: "/services/labour-law-advisory",
  },
  {
    title: "Factory and Shops Act",
    text: "Compliance support under both Acts.",
    icon: serviceIcons.factory,
    href: "/services/labour-law-advisory#factory-and-shops-act",
  },
];

export type Claim = { label: string; icon: PixelArtData };

const claimLabels = [
  "Account mismatches",
  "Dual or multiple UANs",
  "Date of birth or name discrepancies",
  "Unclaimed PF accounts",
  "Missing contribution histories",
];

export const claims: readonly Claim[] = claimLabels.map((label, i) => ({ label, icon: claimIcons[i] }));

export const founder = {
  name: "Mr. Joseph Vijay Anand,",
  role: "Founder & Chief Consultant",
  bio: "Joseph has spent over 15 years working in PF, ESI and labour law advisory, helping businesses across India stay compliant.",
  /** Photo in /public. Set to null to show the placeholder box instead. */
  photo: "/founder.jpg" as string | null,
  /** Which part of the photo stays in frame when it is cropped (CSS object-position). */
  photoFocus: "56% 30%",
} as const;

export type Step = { text: string; art: PixelArtData };

const stepTexts = [
  "Tell us what you need.",
  "We review your records and explain the next steps.",
  "We handle the work and keep you updated.",
];

export const howItWorks: readonly Step[] = stepTexts.map((text, i) => ({ text, art: stepArt[i] }));
