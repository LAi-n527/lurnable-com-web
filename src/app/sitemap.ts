import type { MetadataRoute } from "next";
import { PAGES } from "@/content/pages";
import { WHO_PAGES } from "@/content/pages-who";
import { PROOF_PAGES } from "@/content/pages-proof";
import { INSTITUTIONAL_PAGES } from "@/content/pages-institutional";
import { DI_PAGES } from "@/content/pages-di";
import { ARTICLES } from "@/content/library";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.lurnable.com";
  return [{ url: `${base}/`, priority: 1 }, ...[...PAGES, ...WHO_PAGES, ...INSTITUTIONAL_PAGES, ...PROOF_PAGES, ...DI_PAGES].filter((p) => !p.noindex).map((p) => ({ url: `${base}/${p.path}`, priority: 0.8 })),
    { url: `${base}/library`, priority: 0.7 },
    ...ARTICLES.map((a) => ({ url: `${base}/library/${a.slug}`, priority: 0.5 })),
    ...["privacy", "terms", "cookies"].map((k) => ({ url: `${base}/${k}`, priority: 0.2 })),
    // Public pages that stay on the current platform
    ...["contact", "advisors", "academy"].map((k) => ({ url: `${base}/${k}`, priority: 0.6 })),
  ];
}
