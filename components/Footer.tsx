import { contact, navLinks } from "@/lib/site-content";

export function Footer() {
  return (
    <footer className="sec footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-label">Phone</div>
            <a href={contact.phoneHref} className="footer-link">
              {contact.phoneLabel}
            </a>
            <div className="footer-label">Email</div>
            <a href={`mailto:${contact.email}`} className="footer-link">
              {contact.email}
            </a>
          </div>
          <div>
            <div className="footer-label">Corporate office</div>
            <p className="footer-text footer-address">{contact.address}</p>
          </div>
          <div>
            <div className="footer-label">Hours</div>
            {contact.hours.map((h) => (
              <p key={h.days} className="footer-text">
                {h.days}
                <br />
                {h.time}
              </p>
            ))}
          </div>
          <nav aria-label="Footer" className="footer-nav">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="footer-link">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© Bluefish Consultancy</span>
          <span>Website by Ascendry</span>
        </div>
      </div>
    </footer>
  );
}
