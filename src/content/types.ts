import type { Tone } from "@/components/Blocks";
import type { IconName } from "@/components/Icon";

export type Btn = { label: string; href: string; kind?: "lime" | "ghost" | "ink" };
export type Item = { title: string; text?: string; href?: string; link?: string; chip?: string; tone?: Tone; icon?: IconName; age?: string };

export type Hero = {
  eyebrow: string; title: string; strike?: [string, string]; tagline?: string; lead: string; buttons: Btn[];
  glance?: [string, string][]; side?: { title: string; items: string[] };
};

export type Block =
  | { k: "cards"; eyebrow: string; title: string; intro?: string; items: Item[]; min?: number; button?: Btn; tint?: boolean; style?: "top" | "icon" | "plain" }
  | { k: "route"; eyebrow: string; title: string; intro?: string; items: Item[]; button?: Btn; tint?: boolean }
  | { k: "steps"; eyebrow: string; title: string; intro?: string; items: Item[]; button?: Btn; tint?: boolean; numbered?: boolean; id?: string }
  | { k: "bullets"; eyebrow: string; title: string; text?: string; items: string[]; button?: Btn; tint?: boolean }
  | { k: "text"; eyebrow: string; title: string; text: string; button?: Btn; link?: Btn; tint?: boolean }
  | { k: "logos"; supported?: boolean; orgs?: boolean; line?: string }
  | { k: "panel"; eyebrow: string; title: string; text?: string; stats?: { n: string; l: string }[]; chips?: string[]; items?: Item[]; button?: Btn; foot?: string }
  | { k: "showcase"; eyebrow: string; title: string; body: string; ticks: string[]; screen: "decide" | "atri" | "staff"; alt: string; link?: Btn; tint?: boolean; flip?: boolean }
  | { k: "timeline"; eyebrow: string; title: string; items: { year: string; title: string; text: string; tone?: Tone }[] }
  | { k: "table"; eyebrow: string; title: string; cols: string[]; rows: string[][]; id?: string }
  | { k: "platforms"; title: string }
  | { k: "atri" }
  | { k: "fit"; eyebrow: string; title: string; yes: string[]; no: { text: string; link?: Btn }[] }
  | { k: "alerts"; items: { title: string; text: string; tone: Tone }[] }
  | { k: "years"; eyebrow: string; title: string; intro?: string; items: { tone: Tone; kicker: string; chip: string; title: string; groups: { label: string; chips?: string[]; text?: string }[]; foot: string }[] }
  | { k: "example"; eyebrow: string; title: string; note: string; items: { title: string; fit: string; tone: Tone; forText: string; against: string }[] }
  | { k: "chips"; title: string; items: Btn[]; current?: string }
  | { k: "faq"; title: string; eyebrow?: string; items: [string, string][] }
  | { k: "cta"; title: string; line?: string; button: Btn; secondary?: Btn }
  | { k: "note"; text: string }
  | { k: "cases"; eyebrow: string; title: string; intro?: string; tint?: boolean; id?: string; items: Case[] }
  | { k: "quotes"; eyebrow: string; title: string; items: { quote: string; who: string }[]; tint?: boolean }
  | { k: "sides"; eyebrow: string; title: string; intro?: string; centre: string; centreSub?: string; items: Item[]; tint?: boolean }
  | { k: "process"; eyebrow: string; title: string; intro?: string; items: Item[]; tint?: boolean; button?: Btn }
  | { k: "defs"; eyebrow: string; title: string; intro?: string; items: [string, string][]; tint?: boolean }
  | { k: "books"; eyebrow: string; title: string; items: { title: string; subtitle?: string; author: string; cover: string; href: string }[]; tint?: boolean }
  | { k: "unis"; logos?: [string, string][]; eyebrow: string; title: string; intro?: string; items: { region: string; names: string[] }[]; foot?: string; tint?: boolean };

/** An anonymised engagement: client named by type only, never by name. */
export type Case = { title: string; client: string; time: string; where: string; situation: string; approach: string; impact?: string; link?: { label: string; href: string }; tone?: Tone };

export type Page = {
  path: string; metaTitle: string; description: string; nav?: string; crumb: string;
  hero: Hero; blocks: Block[]; noindex?: boolean; ld?: Record<string, unknown>[];
};
