import Link from "next/link";
import { Icon } from "./Icon";
import { BackToTop } from "./BackToTop";
import { ext } from "@/lib/ext";
import { ask } from "@/lib/ask";

// Header: who it's for ("for" in lower-case italics), then the main action.
const L = (n: { label: string; pre?: boolean }) => n.pre ? <span><i className="for">for</i>&nbsp;{n.label}</span> : n.label;
// Technology and About live in the footer.
const NAV = [
  { href: "/advisory", label: "Advisory" },
  { label: "Institutions", pre: true, items: [
    { href: "/schools-colleges", label: "Schools & Colleges" },
    { href: "/universities", label: "Universities" },
    { href: "/governments-investors", label: "Governments & Investors" },
  ] },
  { href: "/families", label: "Families", pre: true },
  { href: "/students", label: "Students", pre: true },
] as const;

export const CONSULT = ask({ audience: "parent" });

// These sign-in pages stay on the current platform (see ROUTES.md in lurnable-com-replit).
const SIGN_IN = [
  { href: "/student/login", label: "Student", note: "Your Programme & Instruments" },
  { href: "/academy/login", label: "Advisor", note: "Decisions Academy & Your Practice" },
];

export function SiteHeader({ current }: { current?: string }) {
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link href="/" className="brand"><img src="/brand/lurnable-mark.svg" alt="" width={34} height={34} />Lurnable</Link>
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => "items" in n ? (
            <div key={n.label} className="nav-group">
              <button type="button" className="link" aria-haspopup="true">{L(n)} <Icon name="chevron-down" /></button>
              <div className="nav-menu">{n.items.map((i) => <Link key={i.href} href={i.href} aria-current={current === i.href ? "page" : undefined}>{i.label}</Link>)}</div>
            </div>
          ) : (
            <Link key={n.href} href={n.href} className="link" aria-current={current === n.href ? "page" : undefined}>{L(n)}</Link>
          ))}
          <a href={CONSULT} className="btn btn-lime" {...ext(CONSULT)}>Book a Free Consultation</a>
        </nav>
        <details className="mobile-menu">
          <summary className="menu-toggle" aria-label="Open menu"><Icon name="menu" /></summary>
          <div className="menu-panel">
            {NAV.map((n) => "items" in n ? (
              <div key={n.label} className="menu-group"><p className="menu-label">{L(n)}</p>{n.items.map((i) => <Link key={i.href} href={i.href}>{i.label}</Link>)}</div>
            ) : <Link key={n.href} href={n.href}>{L(n)}</Link>)}
            <a href={CONSULT} className="btn btn-lime" {...ext(CONSULT)}>Book a Free Consultation</a>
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

const COLUMNS = [
  { title: "Programmes", links: [
    { href: "/advisory", label: "Advisory" }, { href: "/polymaths", label: "Polymaths" }, { href: "/ucp", label: "UCP" },
    { href: "/uep", label: "UEP" }, { href: "/student-outcomes", label: "Student Outcomes" },
  ] },
  { title: "Who We Help", links: [
    { href: "/families", label: "Families" }, { href: "/students", label: "Students" }, { href: "/schools-colleges", label: "Schools & Colleges" },
    { href: "/universities", label: "Universities" }, { href: "/ladi", label: "Advisors" }, { href: "/governments-investors", label: "Governments & Investors" },
  ] },
  { title: "Lurnable", links: [
    { href: "/about", label: "About" }, { href: "/technology", label: "Technology" }, { href: "/how-we-use-ai", label: "How We Use AI" }, { href: "/decision-intelligence", label: "Decision Intelligence" },
    { href: "/library", label: "Decision Library" }, { href: "/our-work", label: "Our Work" }, { href: "/contact", label: "Contact" },
  ] },
  { title: "Our Platforms", links: SITES },
];

const LEGAL = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/cookies", label: "Cookies" },
  { href: "/safeguarding", label: "Safeguarding" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap foot">
        <div className="foot-top">
          <div className="foot-brand">
            <span className="brand"><img src="/brand/lurnable-mark.svg" alt="" width={30} height={30} />Lurnable</span>
            <span>Decision Intelligence for Education &amp; Careers</span>
            <div className="foot-signin">
              <span>Sign In</span>
              <nav aria-label="Sign in">{SIGN_IN.map((s) => <a key={s.href} href={s.href} className="btn btn-ghost-light">{s.label}</a>)}</nav>
            </div>
          </div>
          {COLUMNS.map((c) => (
            <nav key={c.title} className="foot-col" aria-label={c.title}>
              <p>{c.title}</p>
              <ul>{c.links.map((l) => <li key={l.href}>{/^https?:/.test(l.href) ? <a href={l.href} {...ext(l.href)}>{l.label}</a> : <Link href={l.href}>{l.label}</Link>}</li>)}</ul>
            </nav>
          ))}
        </div>
        <div className="foot-legal">
          <span>© {new Date().getFullYear()} Lurnable Ltd · On the UK Register of Learning Providers, UKPRN 10089493</span>
          <nav className="links" aria-label="Legal">{LEGAL.map((s) => <Link key={s.href} href={s.href}>{s.label}</Link>)}</nav>
        </div>
      </div>
      <BackToTop />
    </footer>
  );
}
