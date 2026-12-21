import Link from "next/link";
import { Icon } from "./Icon";
import { BackToTop } from "./BackToTop";

const NAV = [
  { href: "/advisory", label: "Advisory" },
  { href: "/technology", label: "Technology" },
  { href: "/about", label: "About" },
  { href: "/schools-colleges", label: "For Schools" },
];

export const CONSULT = "/contact";

// These sign-in pages stay on the current platform (see ROUTES.md in lurnable-com-replit).
const SIGN_IN = [
  { href: "/student/login", label: "Student", note: "Your Programme & Instruments" },
  { href: "/parent-portal/login", label: "Parent", note: "Your Child's Progress" },
  { href: "/academy/login", label: "Advisor", note: "LADI & Your Practice" },
];

export function SiteHeader({ current }: { current?: string }) {
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link href="/" className="brand"><img src="/brand/lurnable-mark.svg" alt="" width={34} height={34} />Lurnable</Link>
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="link" aria-current={current === n.href ? "page" : undefined}>{n.label}</Link>
          ))}
          <details className="signin">
            <summary className="link">Sign In <Icon name="chevron-down" /></summary>
            <div className="signin-panel">
              {SIGN_IN.map((s) => <a key={s.href} href={s.href}><strong>{s.label}</strong><span>{s.note}</span></a>)}
            </div>
          </details>
          <Link href={CONSULT} className="btn btn-lime">Book a Free Consultation</Link>
        </nav>
        <details className="mobile-menu">
          <summary className="menu-toggle" aria-label="Open menu"><Icon name="menu" /></summary>
          <div className="menu-panel">
            {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
            <p className="menu-label">Sign In</p>
            <div className="menu-signin">{SIGN_IN.map((s) => <a key={s.href} href={s.href}>{s.label}</a>)}</div>
            <Link href={CONSULT} className="btn btn-lime">Book a Free Consultation</Link>
          </div>
        </details>
      </div>
    </header>
  );
}

const SITES = [
  { href: "https://lurnable.app", label: "lurnable.app" },
  { href: "https://lurnable.ai", label: "lurnable.ai" },
  { href: "https://clued.media", label: "Clued" },
  { href: "https://linkuble.com", label: "Linkuble" },
  { href: "https://skilluble.com", label: "Skilluble" },
];
const LEGAL = [
  { href: "/decision-intelligence", label: "Decision Intelligence" },
  { href: "/our-work", label: "Our Work" },
  { href: "/student-outcomes", label: "Student Outcomes" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/cookies", label: "Cookies" },
  { href: "/safeguarding", label: "Safeguarding" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap" style={{ padding: "40px 20px 32px", display: "flex", flexDirection: "column", gap: 20 }}>
        <div className="rowx">
          <div style={{ display: "flex", flexDirection: "column", gap: 6, maxWidth: "40ch" }}>
            <span className="brand"><img src="/brand/lurnable-mark.svg" alt="" width={30} height={30} />Lurnable</span>
            <span>Decision Intelligence for Education &amp; Careers</span>
          </div>
          <nav className="links" aria-label="Our platforms">{SITES.map((s) => <a key={s.href} href={s.href}>{s.label}</a>)}</nav>
        </div>
        <div className="rowx legal">
          <span>© {new Date().getFullYear()} Lurnable Ltd · On the UK Register of Learning Providers, UKPRN 10089493</span>
          <nav className="links" aria-label="Legal">{LEGAL.map((s) => <Link key={s.href} href={s.href}>{s.label}</Link>)}</nav>
        </div>
      </div>
      <BackToTop />
    </footer>
  );
}
