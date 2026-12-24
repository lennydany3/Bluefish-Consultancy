import type { Metadata } from "next";
import { SITE_NAME } from "./site";

/**
 * The branded share image (app/opengraph-image.tsx). Set explicitly: a page
 * that defines its own openGraph does not inherit the root file image.
 */
const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Bluefish Consultancy: PF, ESI, payroll and labour law compliance in Chennai",
};

/**
 * Title, description, self-referencing canonical and Open Graph data for a
 * page, with the shared Open Graph image.
 * `title` is used as-is (it already ends with the brand, or gets it here).
 */
export function pageMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE_NAME,
      locale: "en_IN",
      title: fullTitle,
      description,
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [shareImage] },
  };
}
