// Every enquiry goes to the Front Desk on lurnable.ai (founder, 22 Dec 2026): one place to track them.
const BASE = "https://lurnable.ai/ask?source=lurnable.com";

export function ask(opts: { programme?: "ucp" | "uep" | "polymaths" | "advisory"; audience?: "parent" | "student" | "school" } = {}): string {
  if (opts.programme) return `${BASE}&programme=${opts.programme}`;
  return `${BASE}&audience=${opts.audience ?? "parent"}`;
}

/** The right Front Desk link for a content page, from its path. */
export function askForPage(path: string): string {
  const top = path.split("/")[0];
  if (top === "ucp" || top === "uep" || top === "polymaths" || top === "advisory") return ask({ programme: top });
  if (top === "schools-colleges" || top === "universities" || path === "decision-intelligence/for-schools" || path === "decision-intelligence/for-universities") return ask({ audience: "school" });
  if (top === "students" || path === "decision-intelligence/for-students") return ask({ audience: "student" });
  return ask({ audience: "parent" });
}

/** Swap every "/contact" link inside a page's content for its Front Desk link. */
export function withFrontDesk<T>(value: T, href: string): T {
  if (Array.isArray(value)) return value.map((v) => withFrontDesk(v, href)) as T;
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) out[k] = k === "href" && v === "/contact" ? href : withFrontDesk(v, href);
    return out as T;
  }
  return value;
}
