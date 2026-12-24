import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { PageSection } from "@/components/PageSection";
import { navLinks } from "@/lib/site-content";
import { serviceContent } from "@/lib/services-content";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

/** Shown for any unknown URL, with a real 404 status. */
export default function NotFound() {
  return (
    <main>
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Page not found", path: "/404" },
        ]}
        title="We couldn't find that page"
        lead={<p>The page may have moved. These links should get you where you need to go.</p>}
      />
      <PageSection title="Popular pages">
        <ul className="related">
          {[...navLinks.map((l) => ({ href: l.href, name: l.label })), ...serviceContent.map((s) => ({ href: s.path, name: s.name }))].map(
            (l) => (
              <li key={l.href}>
                <Link href={l.href} className="related-link">
                  <span className="related-name">{l.name}</span>
                </Link>
              </li>
            ),
          )}
        </ul>
      </PageSection>
    </main>
  );
}
