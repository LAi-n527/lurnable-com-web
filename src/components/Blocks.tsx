import Link from "next/link";
import { ext } from "@/lib/ext";
import type { ReactNode } from "react";
import { Icon, Tick, type IconName } from "./Icon";
import { title as formatTitle } from "@/lib/text";

export type Tone = "indigo" | "gold" | "coral" | "lime";

/** Four paths from one point, echoing the logo. Decorative. */
export function Routes() {
  return (
    <svg className="routes" aria-hidden="true" viewBox="0 0 1200 640" preserveAspectRatio="none">
      <path d="M-40 560 C 260 560, 380 340, 720 270 S 1120 160, 1260 100" fill="none" stroke="#6366f1" strokeWidth="2" />
      <path d="M-40 560 C 300 560, 420 420, 760 400 S 1100 340, 1260 300" fill="none" stroke="#c8f560" strokeWidth="2" />
      <path d="M-40 560 C 320 560, 470 510, 780 510 S 1100 500, 1260 490" fill="none" stroke="#c9a352" strokeWidth="2" />
      <path d="M-40 560 C 330 570, 500 640, 800 640 S 1110 660, 1260 680" fill="none" stroke="#e8473f" strokeWidth="2" />
    </svg>
  );
}

export function Eyebrow({ children, dark, center }: { children: string; dark?: boolean; center?: boolean }) {
  return <p className={`eyebrow${dark ? " on-dark" : ""}${center ? " center" : ""}`}>{formatTitle(children)}</p>;
}

export function Head({ eyebrow, title, lede, dark }: { eyebrow: string; title: string; lede?: string; dark?: boolean }) {
  return (
    <div className="head">
      {eyebrow.trim().toLowerCase() !== title.trim().toLowerCase() && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <h2>{formatTitle(title)}</h2>
      {lede && <p className="lede">{lede}</p>}
    </div>
  );
}

export function Section({ children, tint, id, narrow }: { children: ReactNode; tint?: boolean; id?: string; narrow?: boolean }) {
  return (
    <section id={id} className={`section${tint ? " tint" : ""}`}>
      <div className="wrap stack" style={narrow ? { gap: 24 } : undefined}>{children}</div>
    </section>
  );
}

type Btn = { label: string; href: string; kind?: "lime" | "ghost" | "ink" | "white" };
export function Hero({ eyebrow, title, tagline, sub, buttons, side, children }:
  { eyebrow: string; title: ReactNode; tagline?: string; sub: string; buttons: Btn[]; side?: ReactNode; children?: ReactNode }) {
  return (
    <section className="hero">
      <Routes />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <Eyebrow dark>{eyebrow}</Eyebrow>
          <h1>{title}</h1>
          {tagline && <p className="tagline">{tagline}</p>}
          <p className="sub">{sub}</p>
          <div className="btns">
            {buttons.map((b) => {
              const cls = `btn ${b.kind === "ghost" ? "btn-ghost-dark" : b.kind === "white" ? "btn-white" : "btn-lime"}`;
              return /^(https?:|mailto:)/.test(b.href)
                ? <a key={b.label} href={b.href} className={cls} {...ext(b.href)}>{formatTitle(b.label)}</a>
                : <Link key={b.label} href={b.href} className={cls}>{formatTitle(b.label)}</Link>;
            })}
          </div>
          {children}
        </div>
        {side}
      </div>
    </section>
  );
}

const GLANCE_ICON: Record<string, IconName> = { For: "person", Length: "calendar", Time: "clock", Rhythm: "clock", "You Get": "award", Price: "tag", "Working Since": "calendar", "Deepest Experience": "globe", Markets: "globe", Countries: "globe", Engagements: "clock", "Every Scope": "notes", "Selected Engagements": "folder", "Practice Areas": "briefcase", "The Deal": "check" };
/** At a Glance, upgraded (v2): a tile per fact, price on lime. */
export function Glance({ facts }: { facts: [string, string][] }) {
  return (
    <dl className="glance" aria-label="At a Glance">
      {facts.map(([label, value]) => {
        const cls = label === "Price" ? "t price" : value.length > 22 ? "t wide" : "t";
        return (
          <div key={label} className={cls}>
            <dt className="top"><span className="i"><Icon name={GLANCE_ICON[label] ?? "award"} size={18} /></span><span className="l">{label}</span></dt>
            <dd className="v" style={{ margin: 0 }}>{formatTitle(value)}</dd>
          </div>
        );
      })}
    </dl>
  );
}

export function Chip({ tone, children }: { tone: Tone | "dark"; children: string }) {
  return <span className={`chip ${tone}`}>{formatTitle(children)}</span>;
}

export function IconBadge({ name, tone }: { name: IconName; tone: Tone }) {
  return <span className={`icon ${tone}`} aria-hidden="true"><Icon name={name} size={24} /></span>;
}

export function Card({ title, body, tone, icon, chip, href, more }:
  { title: string; body: string; tone?: Tone; icon?: IconName; chip?: string; href?: string; more?: string }) {
  const inner = (
    <>
      {icon && tone && <IconBadge name={icon} tone={tone} />}
      {chip && tone && <Chip tone={tone}>{chip}</Chip>}
      <h3>{formatTitle(title)}</h3>
      <p>{formatTitle(body)}</p>
      {more && <span className="more" style={{ color: tone ? `var(--${tone === "lime" ? "lime-ink" : tone + "-ink"})` : undefined }}>{formatTitle(more)} →</span>}
    </>
  );
  const cls = `card${tone && !icon ? ` top-${tone}` : ""}`;
  return href ? (/^https?:/.test(href) ? <a href={href} className={cls} {...ext(href)}>{inner}</a> : <Link href={href} className={cls}>{inner}</Link>) : <div className={cls}>{inner}</div>;
}

export function Frame({ src, phoneSrc, alt }: { src: string; phoneSrc: string; alt: string }) {
  return (
    <>
      <div className="frame desk"><div className="bar" aria-hidden="true"><i /><i /><i /></div><img src={src} alt={alt} loading="lazy" /></div>
      <div className="frame phone"><img src={phoneSrc} alt={alt} loading="lazy" /></div>
    </>
  );
}

export function Showcase({ eyebrow, title, body, ticks, screen, alt, link, flip }:
  { eyebrow: string; title: string; body: string; ticks: string[]; screen: string; alt: string; link?: Btn; flip?: boolean }) {
  return (
    <div className={`showcase${flip ? " flip" : ""}`}>
      <div className="txt">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h3>{formatTitle(title)}</h3>
        <p className="lede" style={{ fontSize: 17 }}>{body}</p>
        <ul className="ticks">{ticks.map((t) => <li key={t}><Tick />{formatTitle(t)}</li>)}</ul>
        {link && (/^https?:/.test(link.href) ? <a href={link.href} className="more" {...ext(link.href)}>{formatTitle(link.label)} →</a> : <Link href={link.href} className="more">{formatTitle(link.label)} →</Link>)}
      </div>
      <div>
        <Frame src={`/screens/${screen}.jpg`} phoneSrc={`/screens/${screen}_m.jpg`} alt={alt} />
        <p className="caption">Real screen from lurnable.ai, with a demo student and school.</p>
      </div>
    </div>
  );
}

export type Logo = { file: string; name: string; tint: string; shape?: "round" | "block" };
export function LogoGrid({ title, logos, kind, more }: { title: string; logos: Logo[]; kind: "supported" | "orgs"; more?: boolean }) {
  return (
    <div className="stack" style={{ gap: 20 }}>
      <Eyebrow center>{title}</Eyebrow>
      <ul className={`logos ${kind}`} style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {logos.map((l) => (
          <li key={l.file} className={`logo-tile${l.shape ? " " + l.shape : ""}`} style={{ background: l.tint }}>
            <img src={`/logos/${l.file}.png`} alt={l.name} loading="lazy" />
          </li>
        ))}
      </ul>
      {more && <p className="many">&amp; Many More</p>}
    </div>
  );
}

export function Faq({ items }: { items: ([string, string] | [string, string, string])[] }) {
  return (
    <div className="faq">
      {items.map(([q, a, href]) => (
        <details key={q}><summary>{formatTitle(q)}</summary><p>{a}{href ? <> <a href={href} {...ext(href)}>Read More →</a></> : null}</p></details>
      ))}
    </div>
  );
}

export function Cta({ title, line, label = "Book a Free Consultation", href = "https://lurnable.ai/ask?source=lurnable.com&audience=parent" }: { title: string; line: string; label?: string; href?: string }) {
  return (
    <section className="section" style={{ paddingTop: 16 }}>
      <div className="wrap">
        <div className="cta">
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <h2 style={{ fontSize: "clamp(28px, 3.4vw, 40px)" }}>{formatTitle(title)}</h2>
            <p style={{ fontSize: 17, maxWidth: "48ch" }}>{line}</p>
          </div>
          <div className="btns"><Link href={href} className="btn btn-ink">{formatTitle(label)}</Link></div>
        </div>
      </div>
    </section>
  );
}
