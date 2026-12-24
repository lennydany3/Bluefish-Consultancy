import type { Metadata, Viewport } from "next";
import { Inter, Urbanist } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { BackToTop } from "@/components/BackToTop";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SmoothScroll } from "@/components/SmoothScroll";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

// Search Console / Bing Webmaster verification codes, from environment
// variables (read at build time). Nothing is output when they are unset.
const google = process.env.GOOGLE_SITE_VERIFICATION;
const bing = process.env.BING_SITE_VERIFICATION;

// Defaults for every page; each page sets its own title, description,
// canonical and Open Graph data (lib/page-metadata.ts).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  applicationName: SITE_NAME,
  twitter: { card: "summary_large_image" },
  ...(google || bing
    ? { verification: { ...(google ? { google } : {}), ...(bing ? { other: { "msvalidate.01": bing } } : {}) } }
    : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1B4A",
};

// Runs before first paint. The intro loader plays once per browser tab, on
// the home page, and never with reduced motion. Otherwise data-intro="skip".
const introScript = `(function(){try{var d=document.documentElement;if(location.pathname!=="/"||matchMedia("(prefers-reduced-motion: reduce)").matches||sessionStorage.getItem("bf-intro")){d.setAttribute("data-intro","skip")}else{sessionStorage.setItem("bf-intro","1")}}catch(e){}})()`;

// Shared by every page: header, footer and the small client pieces
// (smooth scrolling, scroll reveals, back-to-top). Pages render <main>.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${urbanist.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <div id="top" className="site">
          <div className="scroll-progress" aria-hidden="true" />
          <Header />
          {children}
          <Footer />
          <BackToTop />
        </div>
        <SmoothScroll />
        <ScrollReveal />
        <Analytics />
      </body>
    </html>
  );
}
