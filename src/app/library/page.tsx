import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/Chrome";
import { PageTop } from "@/components/PageTop";
import { Cta } from "@/components/Blocks";
import { ARTICLES, byCategory } from "@/content/library";

// Wording from the live Library page (Replit client/src/pages/library.tsx); "Written by CDI™ certified advisors" dropped from the
// description, as marketing asked (inbox, 21 Dec 2026).
export const metadata: Metadata = {
  title: { absolute: "Decision Library — Career & Education Insights by Lurnable" },
  description: "120+ expert articles on Decision Intelligence, career clarity, subject choices, university decisions, future of work, and family guidance, covering GCSE, A-Levels, IB, CBSE, and more.",
  alternates: { canonical: "/library" },
  openGraph: { title: "Decision Library", url: "/library", siteName: "Lurnable", type: "website" },
};

const SHOW = 6;

export default function LibraryPage() {
  const groups = byCategory();
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageTop
          eyebrow="Decision Library"
          title="Decision Library"
          sub="Your curated source of scholarships, guidance, super-curricular insights, visa updates, and global education pathways."
        >
          <p className="page-top-note">{ARTICLES.length} articles · <Link href="/decision-intelligence">New to Decision Intelligence? The structured process behind every article in this library, explained.</Link></p>
        </PageTop>

        <section className="section" style={{ paddingBottom: 8 }}>
          <div className="wrap">
            <nav className="lib-cats" aria-label="Library topics">
              {groups.map((g) => <a key={g.id} href={`#${g.id}`}>{g.category} <span>{g.articles.length}</span></a>)}
            </nav>
          </div>
        </section>

        {groups.map((g) => (
          <section key={g.id} id={g.id} className="section lib-group">
            <div className="wrap stack" style={{ gap: 20 }}>
              <h2 className="lib-h">{g.category} <span>{g.articles.length}</span></h2>
              <ul className="lib-grid">{g.articles.slice(0, SHOW).map((a) => <ArticleCard key={a.slug} a={a} />)}</ul>
              {g.articles.length > SHOW && (
                <details className="lib-more">
                  <summary>Show All {g.articles.length}</summary>
                  <ul className="lib-grid">{g.articles.slice(SHOW).map((a) => <ArticleCard key={a.slug} a={a} />)}</ul>
                </details>
              )}
            </div>
          </section>
        ))}

        <Cta title="Not Sure Where to Start?" line="Book a free consultation to find the right next step. The programmes are paid, and we say so up front." />
      </main>
      <SiteFooter />
    </>
  );
}

function ArticleCard({ a }: { a: (typeof ARTICLES)[number] }) {
  return (
    <li>
      <Link href={`/library/${a.slug}`} className="lib-card">
        <b>{a.title}</b>
        <span className="lib-desc">{a.meta_description}</span>
        <span className="lib-meta">{a.reading_time}</span>
      </Link>
    </li>
  );
}
