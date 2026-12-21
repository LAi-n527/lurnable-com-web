import Link from "next/link";
import type { ReactNode } from "react";
import { Routes, Eyebrow } from "./Blocks";

/** A short navy band for reading pages (Library, legal): title and one line, no side art. */
export function PageTop({ eyebrow, title, sub, crumbs, children }: { eyebrow: string; title: string; sub?: string; crumbs?: { href: string; label: string }[]; children?: ReactNode }) {
  return (
    <section className="hero page-top">
      <Routes />
      <div className="wrap page-top-in">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="crumbs">
            {crumbs.map((c) => <Link key={c.href} href={c.href}>{c.label}</Link>)}
          </nav>
        )}
        <Eyebrow dark>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        {sub && <p className="sub">{sub}</p>}
        {children}
      </div>
    </section>
  );
}
