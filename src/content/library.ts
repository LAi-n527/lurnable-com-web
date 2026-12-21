// The Decision Library: the 127 published articles from the current lurnable.com (Replit server/data/articles.json),
// copied word for word. Only the design changes; addresses stay /library/<slug>.
import raw from "./data/library.json";

export type Section =
  | { type: "intro" | "paragraph" | "callout"; content: string }
  | { type: "heading"; level?: number; content: string }
  | { type: "list"; style?: string; items: string[] };

export interface Article {
  id: string;
  slug: string;
  title: string;
  category: string;
  target_audience: string[] | string;
  reading_time: string;
  meta_description: string;
  publish_date: string;
  sections: Section[];
  key_takeaways: string[] | null;
  faqs: { question: string; answer: string }[];
}

export const ARTICLES = raw as unknown as Article[];

/** The live Library's category order; any other category goes last. */
export const CATEGORIES = [
  "Decision Intelligence",
  "Career Clarity & Identity",
  "Subject Choices & School Decisions",
  "Courses, Degrees & University Decisions",
  "Careers, Jobs & Future of Work",
  "Systems & Decision-Making",
  "Parents, Emotions & Family Dynamics",
];

export function byCategory() {
  const cats = [...CATEGORIES, ...new Set(ARTICLES.map((a) => a.category).filter((c) => !CATEGORIES.includes(c)))];
  return cats
    .map((c) => ({ category: c, id: c.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""), articles: ARTICLES.filter((a) => a.category === c) }))
    .filter((g) => g.articles.length);
}

export const audiences = (a: Article) =>
  (Array.isArray(a.target_audience) ? a.target_audience : String(a.target_audience || "").split(/[,;]/))
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => s[0].toUpperCase() + s.slice(1));
