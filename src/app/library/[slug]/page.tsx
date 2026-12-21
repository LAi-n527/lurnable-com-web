import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader, SiteFooter } from "@/components/Chrome";
import { PageTop } from "@/components/PageTop";
import { Cta } from "@/components/Blocks";
import { ARTICLES, audiences, type Section } from "@/content/library";

const SITE = "https://www.lurnable.com";
const find = (slug: string) => ARTICLES.find((a) => a.slug === slug);

export const dynamicParams = false;
export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = find((await params).slug);
  if (!a) return {};
  return {
    title: `${a.title} · Lurnable`,
    description: a.meta_description,
    alternates: { canonical: `/library/${a.slug}` },
    openGraph: { title: a.title, description: a.meta_description, url: `/library/${a.slug}`, siteName: "Lurnable", type: "article" },
  };
}

function Block({ s }: { s: Section }) {
  switch (s.type) {
    case "intro": return <p className="art-intro">{s.content}</p>;
    case "paragraph": return <p>{s.content}</p>;
    case "heading": return s.level === 3 ? <h3>{s.content}</h3> : <h2>{s.content}</h2>;
    case "callout": return <blockquote className="art-callout">{s.content}</blockquote>;
    case "list": return s.style === "numbered" ? <ol>{s.items.map((i) => <li key={i}>{i}</li>)}</ol> : <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>;
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = find((await params).slug);
  if (!a) notFound();
  const related = ARTICLES.filter((x) => x.category === a.category && x.slug !== a.slug).slice(0, 3);
  const ld = [
    {
      "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.meta_description,
      datePublished: a.publish_date, author: { "@type": "Organization", name: "Lurnable" },
      publisher: { "@type": "Organization", name: "Lurnable", url: SITE }, mainEntityOfPage: `${SITE}/library/${a.slug}`,
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Decision Library", item: `${SITE}/library` },
        { "@type": "ListItem", position: 3, name: a.title, item: `${SITE}/library/${a.slug}` },
      ],
    },
    ...(a.faqs.length ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: a.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) }] : []),
  ];
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageTop eyebrow={a.category} title={a.title} crumbs={[{ href: "/library", label: "← Decision Library" }]}>
          <p className="page-top-note">{[a.reading_time, ...audiences(a)].filter(Boolean).join(" · ")}</p>
        </PageTop>

        <article className="section">
          <div className="wrap art">
            {a.sections.map((s, i) => <Block key={i} s={s} />)}

            {a.key_takeaways && a.key_takeaways.length > 0 && (
              <aside className="art-take">
                <h2>Key Takeaways</h2>
                <ul>{a.key_takeaways.map((t) => <li key={t}>{t}</li>)}</ul>
              </aside>
            )}

            {a.faqs.length > 0 && (
              <div className="art-faq">
                <h2>Frequently Asked Questions</h2>
                <div className="faq">{a.faqs.map((f) => <details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div>
              </div>
            )}
          </div>
        </article>

        {related.length > 0 && (
          <section className="section tint">
            <div className="wrap stack" style={{ gap: 20 }}>
              <h2 className="lib-h">More in {a.category}</h2>
              <ul className="lib-grid">
                {related.map((r) => (
                  <li key={r.slug}><Link href={`/library/${r.slug}`} className="lib-card"><b>{r.title}</b><span className="lib-desc">{r.meta_description}</span><span className="lib-meta">{r.reading_time}</span></Link></li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <Cta title="Not Sure Where to Start?" line="Book a free consultation to find the right next step. The programmes are paid, and we say so up front." />
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
