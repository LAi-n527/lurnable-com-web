import type { Logo, Tone } from "@/components/Blocks";
import type { IconName } from "@/components/Icon";

/** Logos supplied by the founder (21 Dec 2026). Order keeps the two EDUCATE logos apart. */
export const SUPPORTED: Logo[] = [
  { file: "iuk", name: "Innovate UK", tint: "#f7eaf7" },
  { file: "ucle", name: "UCL EDUCATE", tint: "#fef3e8" },
  { file: "setsq", name: "SETsquared Partnership", tint: "#fbe9ec" },
  { file: "nwa", name: "NatWest Accelerator", tint: "#f1ebf6", shape: "block" },
  { file: "ev", name: "EDUCATE Ventures Research", tint: "#eceef6" },
];

/** Round crests alternate with wordmarks so no row is all one shape. */
export const ORGS: Logo[] = [
  { file: "nocn", name: "NOCN Group", tint: "#e6eff8", shape: "round" },
  { file: "isa", name: "Independent Schools Association", tint: "#f8eaef" },
  { file: "aicte", name: "AICTE", tint: "#fef6e1", shape: "round" },
  { file: "ncc", name: "NCC Education", tint: "#e7f0fa" },
  { file: "wcg", name: "Warwickshire College Group", tint: "#fdeceb" },
  { file: "faw", name: "Football Association of Wales", tint: "#fdefe9", shape: "round" },
  { file: "ccg", name: "Chichester College Group", tint: "#f1f1f0" },
  { file: "cran", name: "Cranfield University", tint: "#e9eef3", shape: "round" },
  { file: "nttf", name: "NTTF", tint: "#e8f3fa" },
  { file: "tip", name: "The Indian Public School", tint: "#f5f0e9", shape: "round" },
  { file: "aalam", name: "Aalam International School", tint: "#fef6e4" },
  { file: "chs", name: "Cleve House School", tint: "#ecedf3", shape: "round" },
];

export type Programme = {
  slug: string; tone: Tone; verb: string; name: string; age: string; line: string;
  length: string; get: string; price: string;
};

export const PROGRAMMES: Programme[] = [
  { slug: "polymaths", tone: "indigo", verb: "Explore", name: "Polymaths", age: "Ages 12+",
    line: "Real-World Problems, Many Subjects, Many Careers, with Skills Credentials Earned Through Projects",
    length: "Up to Three Years", get: "Project Folios, Skills Credentials & Real Career Exposure", price: "£1,500 a Year" },
  { slug: "ucp", tone: "gold", verb: "Decide", name: "UCP · Ultimate Career Pathway", age: "Ages 13+",
    line: "Find the Careers, Subjects & Courses That Fit, & Test Them Before Choosing",
    length: "12+ Weeks, One 45-Minute Session a Week", get: "Clear Decisions on Careers, Subjects & Courses, with the Evidence", price: "£950" },
  { slug: "uep", tone: "coral", verb: "Prove", name: "UEP · Ultimate Education Pathway", age: "Ages 15+",
    line: "Build an Authentic Story from Who They Are, Not a List of Unrelated Achievements",
    length: "One Intensive Year, or Two", get: "A Signature Project, a Stronger Profile & Confident Applications", price: "£2,000 One Year, or £1,500 a Year Over Two" },
];

export const WHO: { icon: IconName; tone: Tone; title: string; body: string; more: string; href: string }[] = [
  { icon: "family", tone: "indigo", title: "Families", body: "Personal Advisory for Every Big Decision", more: "For Families", href: "/families" },
  { icon: "student", tone: "lime", title: "Students", body: "Free Tools for Every Big Decision, on lurnable.app", more: "For Students", href: "/students" },
  { icon: "school", tone: "gold", title: "Schools & Colleges", body: "Guidance Every Student Uses, on lurnable.ai", more: "For Schools", href: "/schools-colleges" },
  { icon: "university", tone: "coral", title: "Universities", body: "Reach Students Who Have Chosen with Care", more: "For Universities", href: "/universities" },
  { icon: "advisor", tone: "indigo", title: "Advisors", body: "Train in Our Method with the Lurnable Academy", more: "For Advisors", href: "/ladi" },
  { icon: "building", tone: "gold", title: "Governments & Investors", body: "Education Strategy, Market Entry & Acquisitions Since 2005", more: "Work with Us", href: "/governments-investors" },
];

/** Figures shown publicly. Routes count only founder-approved routes (school build agent, 21 Dec 2026). */
export const COUNTS = { careerFields: "130", careers: "4,200+", routes: "900+", systems: "4" };
