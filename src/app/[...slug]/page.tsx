import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader, SiteFooter } from "@/components/Chrome";
import { RenderPage } from "@/components/Render";
import { PAGES } from "@/content/pages";
import { WHO_PAGES } from "@/content/pages-who";
import { PROOF_PAGES } from "@/content/pages-proof";
import { INSTITUTIONAL_PAGES } from "@/content/pages-institutional";
import { DI_PAGES } from "@/content/pages-di";
import type { Page } from "@/content/types";
import { askForPage, withFrontDesk } from "@/lib/ask";

const ALL: Page[] = [...PAGES, ...WHO_PAGES, ...INSTITUTIONAL_PAGES, ...PROOF_PAGES, ...DI_PAGES];
const find = (slug: string[]) => ALL.find((p) => p.path === slug.join("/"));

export const dynamicParams = false;
export function generateStaticParams() {
  return ALL.map((p) => ({ slug: p.path.split("/") }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const p = find((await params).slug);
  if (!p) return {};
  return {
    title: p.metaTitle,
    description: p.description,
    alternates: { canonical: `/${p.path}` },
    robots: p.noindex ? { index: false, follow: false } : undefined,
    openGraph: { title: p.metaTitle, description: p.description, url: `/${p.path}`, siteName: "Lurnable", type: "website" },
  };
}

export default async function Route({ params }: { params: Promise<{ slug: string[] }> }) {
  const page = find((await params).slug);
  if (!page) notFound();
  const faq = page.blocks.find((b) => b.k === "faq");
  const ld = [
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lurnable.com/" },
      ...(page.path.startsWith("decision-intelligence/") ? [{ "@type": "ListItem", position: 2, name: "Decision Intelligence", item: "https://www.lurnable.com/decision-intelligence" }] : []),
      { "@type": "ListItem", position: page.path.startsWith("decision-intelligence/") ? 3 : 2, name: page.crumb, item: `https://www.lurnable.com/${page.path}` },
    ] },
    ...(page.ld ?? []),
    ...(faq && faq.k === "faq" ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }] : []),
  ];
  return (
    <>
      <SiteHeader current={page.nav} />
      <main id="main"><RenderPage page={withFrontDesk(page, askForPage(page.path))} /></main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
