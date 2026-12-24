import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { serviceContent, type ServiceContent } from "@/lib/services-content";
import {
  breadcrumbJsonLd,
  serviceJsonLd,
  type Crumb,
} from "@/lib/structured-data";
import { reveal } from "@/lib/reveal";
import { contact } from "@/lib/site-content";
import { whatsappLink } from "@/lib/whatsapp";
import { Contact } from "./Contact";
import { JsonLd } from "./JsonLd";
import { PageHero } from "./PageHero";
import { PageSection, PixelList } from "./PageSection";
import { PillButton } from "./PillButton";

type Tone = "white" | "mist";

/** Long date for the review byline, e.g. "24 December 2026". */
function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  return `${d} ${months[m - 1]} ${y}`;
}

/**
 * Template for every service page: a direct answer first, then the
 * problems handled, who it is for, documents, how we work, questions and
 * a contact button. Server-rendered; all text is in the HTML.
 */
export function ServicePage({ service }: { service: ServiceContent }) {
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Our services", path: "/our-services" },
    { name: service.name, path: service.path },
  ];
  const related = service.related
    .map((slug) => serviceContent.find((s) => s.slug === slug))
    .filter((s): s is ServiceContent => Boolean(s));

  // Sections in order; null ones are skipped. Backgrounds alternate and the
  // last one is white, so it meets the white edge of the contact wave.
  const { issues, extra, facts } = service;
  const sections: { key: string; render: (tone: Tone) => ReactNode }[] = [];
  sections.push({
    key: "s0",
    render: (tone) => (
      <PageSection tone={tone} title="What we handle">
        <div className="page-two">
          <div>
            <h3 className="page-h3" {...reveal("up")}>
              Problems we take care of
            </h3>
            <PixelList items={service.problems} />
          </div>
          <div>
            <h3 className="page-h3" {...reveal("up")}>
              Who needs it
            </h3>
            <PixelList items={service.whoNeedsIt} />
          </div>
        </div>
      </PageSection>
    ),
  });
  if (issues)
    sections.push({
      key: "s1",
      render: (tone) => (
        <PageSection
          tone={tone}

          title="Why PF claims get stuck, and how we fix them"
          intro="Each of these problems needs a different fix. Find the one that matches your situation."
        >
          <div className="issues">
            {issues.map((issue, i) => (
              <article
                key={issue.id}
                id={issue.id}
                className="issue"
                {...reveal("up", (i % 2) * 0.08)}
              >
                <h3 className="issue-title">{issue.title}</h3>
                <dl className="issue-body">
                  <dt>What it looks like</dt>
                  <dd>{issue.looksLike}</dd>
                  <dt>Why it happens</dt>
                  <dd>{issue.why}</dd>
                  <dt>How we help</dt>
                  <dd>{issue.how}</dd>
                </dl>
              </article>
            ))}
          </div>
        </PageSection>
      ),
    });
  if (extra)
    sections.push({
      key: "s2",
      render: (tone) => (
        <PageSection
          tone={tone}
          id={extra.id}
          title={extra.title}
        >
          <div className="prose">
            {extra.paragraphs.map((p) => (
              <p key={p} {...reveal("up")}>
                {p}
              </p>
            ))}
          </div>
        </PageSection>
      ),
    });
  if (facts)
    sections.push({
      key: "s3",
      render: (tone) => (
        <PageSection tone={tone} title="Key facts from official sources">
          <ul className="facts">
            {facts.map((f) => (
              <li key={f.text} className="fact" {...reveal("up")}>
                <p>{f.text}</p>
                <a
                  href={f.source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fact-source"
                >
                  Source: {f.source.label}
                </a>
              </li>
            ))}
          </ul>
        </PageSection>
      ),
    });
  sections.push({
    key: "s4",
    render: (tone) => (
      <PageSection
        tone={tone}

        title="Documents usually needed"
        intro="The exact list depends on your case. We will tell you what applies after a first look."
      >
        <PixelList items={service.documents} columns={2} />
      </PageSection>
    ),
  });
  sections.push({
    key: "s5",
    render: (tone) => (
      <PageSection tone={tone} title="How we work">
        <ol className="work-steps">
          {service.process.map((step, i) => (
            <li
              key={step.title}
              className="work-step"
              {...reveal("up", i * 0.12)}
            >
              <span className="work-step-num">{i + 1}</span>
              <h3 className="work-step-title">{step.title}</h3>
              <p className="work-step-text">{step.text}</p>
            </li>
          ))}
        </ol>
      </PageSection>
    ),
  });
  sections.push({
    key: "s6",
    render: (tone) => (
      <PageSection tone={tone} title="Common questions">
        <div className="faqs">
          {service.faqs.map((faq) => (
            <details key={faq.q} className="faq" {...reveal("up")}>
              <summary className="faq-q">
                <span>{faq.q}</span>
                <span className="faq-icon" aria-hidden="true" />
              </summary>
              <p className="faq-a">{faq.a}</p>
            </details>
          ))}
        </div>
      </PageSection>
    ),
  });
  sections.push({
    key: "s7",
    render: (tone) => (
      <PageSection tone={tone} title="Related services">
        <ul className="related">
          {related.map((r) => (
            <li key={r.slug} {...reveal("up")}>
              <Link href={r.path} className="related-link">
                <span className="related-name">{r.name}</span>
                <span className="related-text">{r.answer[0]}</span>
              </Link>
            </li>
          ))}
        </ul>
        {service.sources.length ? (
          <div className="official" {...reveal("up")}>
            <h3 className="page-h3">Official resources</h3>
            <ul>
              {service.sources.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </PageSection>
    ),
  });

  return (
    <main>
      <JsonLd data={[serviceJsonLd(service), breadcrumbJsonLd(crumbs)]} />
      <PageHero
        crumbs={crumbs}
        title={service.h1}
        lead={
          <>
            <p>{service.answer[0]}</p>
            <p>{service.answer[1]}</p>
          </>
        }
      >
        <PillButton href={whatsappLink("consultation")} external>
          Book a free consultation
        </PillButton>
        <a href={contact.phoneHref} className="link-light">
          Call {contact.phoneLabel}
        </a>
      </PageHero>

      {service.reviewed ? (
        <p className="reviewed">
          Reviewed by Joseph Vijay Anand, Founder &amp; Chief Consultant, on{" "}
          <time dateTime={service.reviewed}>
            {formatDate(service.reviewed)}
          </time>
        </p>
      ) : null}

      {sections.map((section, i) => (
        <Fragment key={section.key}>
          {section.render(
            (sections.length - 1 - i) % 2 === 0 ? "white" : "mist",
          )}
        </Fragment>
      ))}

      <Contact />
    </main>
  );
}
