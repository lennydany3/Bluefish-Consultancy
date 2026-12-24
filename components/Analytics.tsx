import Script from "next/script";
import { ContactClickTracking } from "./ContactClickTracking";

/**
 * Google Analytics 4, loaded only when NEXT_PUBLIC_GA_ID is set (e.g.
 * "G-XXXXXXXXXX"). Without it nothing is added to the page. The value is
 * read at build time, so rebuild after setting it.
 */
export function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID;
  if (!id || !/^G-[A-Z0-9]+$/i.test(id)) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${id}');`}
      </Script>
      <ContactClickTracking />
    </>
  );
}
