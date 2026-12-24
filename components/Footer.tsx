import { contact, navLinks } from "@/lib/site-content";
import { reveal } from "@/lib/reveal";

export function Footer() {
  return (
    <footer className="sec footer">
      <div className="container">
        <div className="footer-grid">
          <div {...reveal("up", 0)}>
            <div className="footer-label">Phone</div>
            <a href={contact.phoneHref} className="footer-link">
              {contact.phoneLabel}
            </a>
            <div className="footer-label">Email</div>
            <a href={`mailto:${contact.email}`} className="footer-link">
              {contact.email}
            </a>
          </div>
          <div {...reveal("up", 0.08)}>
            <div className="footer-label">Corporate office</div>
            <p className="footer-text footer-address">{contact.address}</p>
          </div>
          <div {...reveal("up", 0.16)}>
            <div className="footer-label">Hours</div>
            {contact.hours.map((h) => (
              <p key={h.days} className="footer-text">
                {h.days}
                <br />
                {h.time}
              </p>
            ))}
          </div>
          <nav aria-label="Footer" className="footer-nav" {...reveal("up", 0.24)}>
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="footer-link">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="footer-bottom" {...reveal("up", 0.1)}>
          <span>© Bluefish Consultancy</span>
          <span>Website by Ascendry</span>
        </div>
      </div>
    </footer>
  );
}
