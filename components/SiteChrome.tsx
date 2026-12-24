import { site } from "@/lib/site";
import BarReveal from "./BarReveal";
import Icon from "./Icon";
import JoinButton from "./JoinButton";
import Logo from "./Logo";
import { Bow, Snowy } from "./Winter";

// Plain <a> links on purpose: the 3D opening starts once per page load (see START-HERE).
// "/#how" style links work from the privacy page too, and only scroll when already on the home page.

export function Header() {
  return (
    <header className="topbar">
      <BarReveal />
      <a href="/" className="topbar-logo" aria-label="NFC Co. home">
        <Logo height={40} />
        <Bow />
      </a>
      <div className="topbar-right">
        <nav className="topbar-links" aria-label="Main">
          <a href="/#how">How it works</a>
          <a href="/#faq">FAQ</a>
        </nav>
        <Snowy>
          <JoinButton variant="navy" className="btn-small" />
        </Snowy>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <a href="/" aria-label="NFC Co. home" className="footer-logo">
            <Logo height={38} />
          </a>
          <p>NFC cards and stickers, made simple.</p>
        </div>

        <nav aria-labelledby="footer-explore" className="footer-col">
          <h2 id="footer-explore" className="footer-head">Explore</h2>
          <ul>
            <li><a href="/#products">Products</a></li>
            <li><a href="/#how">How it works</a></li>
            <li><a href="/#faq">FAQ</a></li>
          </ul>
        </nav>

        <nav aria-labelledby="footer-help" className="footer-col">
          <h2 id="footer-help" className="footer-head">Help</h2>
          <ul>
            <li>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="with-icon">
                <Icon name="instagram" size={18} />
                {site.instagram.handle}
              </a>
            </li>
            {site.contact && (
              <li>
                <a href={site.contact.href}>{site.contact.label}</a>
              </li>
            )}
            <li><a href="/privacy">Privacy policy</a></li>
          </ul>
        </nav>
      </div>

      <div className="footer-bottom">
        <p className="footer-small">© NFC Co.</p>
        <a href="#top" className="back-top">
          Back to top
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19V5M6 11l6-6 6 6" />
          </svg>
        </a>
      </div>
    </footer>
  );
}
