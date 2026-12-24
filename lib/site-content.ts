import { claimIcons, serviceIcons, steps as stepArt, type PixelArtData } from "./pixel-art";

export type NavLink = { label: string; href: string };

export const navLinks: readonly NavLink[] = [
  { label: "Home", href: "#top" },
  { label: "About us", href: "#about" },
  { label: "Our services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const contact = {
  phoneLabel: "+91 97104 05200",
  phoneHref: "tel:+919710405200",
  email: "rvijayanand79@gmail.com",
  address: "13/22, Chinnaswamy St, Agaram, Perambur, Chennai\u00a0600082",
  hours: [
    { days: "Monday to Friday", time: "9 AM to 6 PM" },
    { days: "Saturday", time: "10 AM to 4 PM" },
  ],
} as const;

export const hero = {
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

export type Service = { title: string; text: string; icon: PixelArtData };

export const services: readonly Service[] = [
  { title: "PF registration and filing", text: "PF setup and monthly compliance.", icon: serviceIcons.pf },
  { title: "Payroll and ESI management", text: "End-to-end payroll and ESI support.", icon: serviceIcons.payroll },
  { title: "Labour law advisory", text: "Practical guidance on labour compliance.", icon: serviceIcons.labour },
  { title: "Factory and Shops Act", text: "Compliance support under both Acts.", icon: serviceIcons.factory },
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
