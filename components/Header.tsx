import { navLinks } from "@/lib/site-content";
import { whatsappLink } from "@/lib/whatsapp";
import { ArrowIcon } from "./ArrowIcon";
import { HeaderShell } from "./HeaderShell";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

// Opens a WhatsApp chat with a short "let's chat" message.
const cta = { label: "Let's chat", href: whatsappLink("chat") };

// Ids of the sections the nav links point to (besides "top"), in page order.
const sectionIds = navLinks.map((l) => l.href.slice(1)).filter((id) => id !== "top");
const order = ["services", "about", "contact"];
sectionIds.sort((a, b) => order.indexOf(a) - order.indexOf(b));

/** Server-rendered nav; HeaderShell and MobileMenu add the small bits of interactivity. */
export function Header() {
  return (
    <HeaderShell sectionIds={sectionIds}>
      <nav aria-label="Main" className="nav">
        <Logo />
        <div className="nav-links">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="nav-link" data-section={link.href.slice(1)}>
              <span className="nav-link-text">{link.label}</span>
            </a>
          ))}
          <a href={cta.href} className="nav-cta" target="_blank" rel="noopener noreferrer">
            <span className="nav-cta-text">{cta.label}</span>
            <span className="nav-cta-arrow">
              <ArrowIcon />
            </span>
          </a>
        </div>
        <MobileMenu links={navLinks} cta={cta} />
      </nav>
    </HeaderShell>
  );
}
