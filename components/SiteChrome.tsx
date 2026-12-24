import { site } from "@/lib/site";
import JoinButton from "./JoinButton";
import Logo from "./Logo";

// Plain <a> links on purpose: the 3D opening starts once per page load (see START-HERE).

export function Header() {
  return (
    <header className="topbar">
      <a href="/" className="topbar-logo" aria-label="NFC Co. home">
        <Logo height={24} />
      </a>
      <JoinButton variant="navy" className="btn-small" />
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <a href="/" aria-label="NFC Co. home">
        <Logo height={22} />
      </a>
      <nav aria-label="Footer">
        <ul>
          <li>
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <path d="M16.9 7.1h.01" />
              </svg>
              {site.instagram.handle}
            </a>
          </li>
          {site.contact && (
            <li>
              <a href={site.contact.href}>{site.contact.label}</a>
            </li>
          )}
          <li>
            <a href="/privacy">Privacy policy</a>
          </li>
        </ul>
      </nav>
      <p className="footer-small">© NFC Co.</p>
    </footer>
  );
}
