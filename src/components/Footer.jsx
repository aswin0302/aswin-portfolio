import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { contact, navLinks, profile, services } from "../data/navigation";
import Logo from "./Logo";
import "./Footer.css";

const YEAR = new Date().getFullYear();

/* lucide-react has no brand logos, so LinkedIn and Behance use
   lettermarks in the same icon tile as the Mail icon. */
function ConnectIcon({ children }) {
  return (
    <span className="connect-icon" aria-hidden="true">
      {children}
    </span>
  );
}

function ConnectLink({ href, icon, label, value }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className="connect-item"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <ConnectIcon>{icon}</ConnectIcon>
      <span className="connect-text">
        <span className="connect-label">{label}</span>
        <span className="connect-value">{value}</span>
      </span>
      <ArrowUpRight className="connect-arrow" size={16} aria-hidden="true" />
    </a>
  );
}

function scrollToTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <span className="footer-glow" aria-hidden="true" />

        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <Logo />
            <p className="footer-name">{profile.name}</p>
            <p className="footer-role">{profile.role}</p>
            <p className="footer-description">{profile.description}</p>
          </div>

          {/* Quick links */}
          <nav className="footer-col" aria-labelledby="footer-links-heading">
            <h2 id="footer-links-heading" className="footer-heading">
              Quick Links
            </h2>
            <ul className="footer-list">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="footer-link">
                    <span>{link.label}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div className="footer-col">
            <h2 className="footer-heading">Services</h2>
            <ul className="footer-list footer-services">
              {services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="footer-col footer-connect">
            <h2 className="footer-heading">Connect</h2>
            <ul className="footer-list">
              <li>
                {contact.email ? (
                  <ConnectLink
                    href={`mailto:${contact.email}`}
                    icon={<Mail size={16} />}
                    label="Email"
                    value={contact.email}
                  />
                ) : (
                  <div className="connect-item is-placeholder">
                    <ConnectIcon>
                      <Mail size={16} />
                    </ConnectIcon>
                    <span className="connect-text">
                      <span className="connect-label">Email</span>
                      <span className="connect-value">Coming soon</span>
                    </span>
                  </div>
                )}
              </li>
              <li>
                <ConnectLink
                  href={contact.linkedin.href}
                  icon="in"
                  label={contact.linkedin.label}
                  value={contact.linkedin.handle}
                />
              </li>
              <li>
                <ConnectLink
                  href={contact.behance.href}
                  icon="Bē"
                  label={contact.behance.label}
                  value={contact.behance.handle}
                />
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {YEAR} {profile.fullName} All rights reserved.
          </p>
          <p className="footer-note">Designed &amp; developed with care.</p>
          <button type="button" className="back-to-top" onClick={scrollToTop}>
            Back to top
            <span className="back-to-top-icon" aria-hidden="true">
              <ArrowUp size={15} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
