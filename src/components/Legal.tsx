import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "./Chrome";
import { PageTop } from "./PageTop";
import raw from "@/content/data/legal.json";

// Text copied word for word from the current lurnable.com legal pages (Replit client/src/pages/*.tsx). Only the design changes.
type Doc = { title: string; updated: string; description: string; html: string };
const LEGAL = raw as Record<"privacy" | "terms" | "cookies", Doc>;

export function legalMetadata(key: keyof typeof LEGAL): Metadata {
  const d = LEGAL[key];
  return { title: `${d.title} | Lurnable`, description: d.description, alternates: { canonical: `/${key}` } };
}

export function LegalPage({ doc }: { doc: keyof typeof LEGAL }) {
  const d = LEGAL[doc];
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageTop eyebrow="Legal" title={d.title} sub={d.updated} />
        <section className="section">
          <div className="wrap art legal" dangerouslySetInnerHTML={{ __html: d.html }} />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
