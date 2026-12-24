import { contact, founder } from "./site-content";
import type { ServiceContent } from "./services-content";
import { BUSINESS_ID, FOUNDER_ID, SITE_NAME, SITE_URL, sameAs } from "./site";

/**
 * schema.org JSON-LD builders. Only facts that are visible on the page
 * that uses them; no ratings, reviews or prices.
 */

const url = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

/** "+91 97104 05200" -> "+91-97104-05200" */
const telephone = contact.phoneLabel.replace(/\s+/g, "-");

const founderName = founder.name.replace(/^Mr\.\s*/, "").replace(/,$/, "");

/** The business. `withFounder` only where the founder is shown on the page. */
export function businessJsonLd({ withFounder = false }: { withFounder?: boolean } = {}) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": BUSINESS_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/bluefish-logo.png`,
    image: `${SITE_URL}/bluefish-logo.png`,
    telephone,
    email: contact.email,
    address: { "@type": "PostalAddress", ...contact.addressParts },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "16:00" },
    ],
    areaServed: { "@type": "Country", name: "India" },
    ...(withFounder ? { founder: { "@id": FOUNDER_ID, "@type": "Person", name: founderName } } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function founderJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: founderName,
    honorificPrefix: "Mr.",
    jobTitle: founder.role,
    description: founder.bio,
    image: `${SITE_URL}/founder.jpg`,
    url: url("/about-us"),
    worksFor: { "@id": BUSINESS_ID, "@type": "ProfessionalService", name: SITE_NAME },
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: readonly Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: url(c.path),
    })),
  };
}

export function serviceJsonLd(service: ServiceContent) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url(service.path)}#service`,
    name: service.name,
    serviceType: service.serviceType,
    description: service.answer.join(" "),
    url: url(service.path),
    provider: { "@id": BUSINESS_ID, "@type": "ProfessionalService", name: SITE_NAME },
    areaServed: { "@type": "Country", name: "India" },
  };
}
