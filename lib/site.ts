/**
 * Site-wide facts used for metadata, the sitemap and structured data.
 * Everything here must also be visible somewhere on the site.
 */

export const SITE_URL = "https://bluefishconsultancy.com";
export const SITE_NAME = "Bluefish Consultancy";

/** Stable JSON-LD ids, so every page describes the same business and person. */
export const BUSINESS_ID = `${SITE_URL}/#business`;
export const FOUNDER_ID = `${SITE_URL}/about-us#founder`;

/**
 * When each page's content last changed (YYYY-MM-DD). Update the date
 * whenever a page's text changes; the sitemap reports these as-is.
 */
export const pageUpdated = {
  "/": "2026-12-24",
  "/about-us": "2026-12-24",
  "/our-services": "2026-12-24",
  "/contact": "2026-12-24",
  "/services/pf-registration-and-filing": "2026-12-24",
  "/services/pf-claim-problems": "2026-12-24",
  "/services/esi-and-payroll": "2026-12-24",
  "/services/labour-law-advisory": "2026-12-24",
  "/services/sez-compliance": "2026-12-24",
} as const;

export type SitePath = keyof typeof pageUpdated;

/** Profile URLs for sameAs (Google Business Profile, LinkedIn...). Add only ones the client supplies. */
export const sameAs: readonly string[] = [];
