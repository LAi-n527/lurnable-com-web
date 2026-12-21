import type { MetadataRoute } from "next";
import { PAGES } from "@/content/pages";
import { WHO_PAGES } from "@/content/pages-who";
import { PROOF_PAGES } from "@/content/pages-proof";
import { INSTITUTIONAL_PAGES } from "@/content/pages-institutional";
import { DI_PAGES } from "@/content/pages-di";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.lurnable.com";
  return [{ url: `${base}/`, priority: 1 }, ...[...PAGES, ...WHO_PAGES, ...INSTITUTIONAL_PAGES, ...PROOF_PAGES, ...DI_PAGES].filter((p) => !p.noindex).map((p) => ({ url: `${base}/${p.path}`, priority: 0.8 }))];
}
