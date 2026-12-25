import Link from "next/link";
import { ext } from "@/lib/ext";
import { Fragment } from "react";
import { Hero as HeroBlock, Glance, Head, Section, Showcase, LogoGrid, Card, IconBadge, Cta, Eyebrow, Chip, Faq, type Tone } from "./Blocks";
import { Tick } from "./Icon";
import { SUPPORTED, ORGS } from "@/content/site";
import { title as t } from "@/lib/text";

/** Short card descriptions in Title Case (founder, 21 Dec 2026); longer, multi-sentence ones stay as sentences. */
// Card descriptions: Title Case (founder rule, 21 Dec 2026) for anything up to 22 words; longer policy text stays as sentences.
const d = (x: string) => (x.split(/\s+/).length <= 22 ? t(x.replace(/,\s+and\s+/g, " and ")) : x);
import type { Block, Btn, Hero, Item, Page } from "@/content/types";

const TONES: Tone[] = ["indigo", "gold", "coral", "lime"];
const ink = (tone: Tone) => (tone === "lime" ? "var(--lime-ink)" : `var(--${tone}-ink)`);
const isExternal = (href: string) => /^(https?:|mailto:)/.test(href);

function A({ b, cls }: { b: Btn; cls?: string }) {
  const className = cls ?? `btn ${b.kind === "ghost" ? "btn-ghost-dark" : b.kind === "ink" ? "btn-ink" : "btn-lime"}`;
  return isExternal(b.href) ? <a href={b.href} className={className} {...ext(b.href)}>{t(b.label)}</a> : <Link href={b.href} className={className}>{t(b.label)}</Link>;
}

function HeroView({ h }: { h: Hero }) {
  const title = h.strike
    ? <>{h.strike[0]} <s style={{ textDecorationThickness: 4, textDecorationColor: "var(--coral)", color: "#a9a3cc" }}>{h.strike[1]}</s> <span style={{ color: "var(--lime)" }}>You</span> {h.title}</>
    : t(h.title);
  const side = h.glance ? <Glance facts={h.glance} /> : h.side ? (
    <div className="glance" style={{ gridTemplateColumns: "1fr" }}>
      <div className="t wide"><span className="l">{t(h.side.title)}</span>
        <ul className="ticks" style={{ marginTop: 6 }}>{h.side.items.map((i) => <li key={i} style={{ color: "#fff" }}><Tick />{i}</li>)}</ul>
      </div>
    </div>
  ) : undefined;
  return <HeroBlock eyebrow={h.eyebrow} title={title} tagline={h.tagline} sub={h.lead} buttons={h.buttons} side={side} />;
}

function ItemCard({ it, i, style }: { it: Item; i: number; style: "top" | "icon" | "plain" }) {
  const tone = it.tone ?? TONES[i % 4];
  const body = (
    <>
      {style === "icon" && <IconBadge name={it.icon ?? "check"} tone={tone} />}
      {it.chip && <Chip tone={tone}>{it.chip}</Chip>}
      <h3>{t(it.title)}</h3>
      {it.text && <p>{d(it.text)}</p>}
      {it.href && <span className="more" style={{ color: ink(tone) }}>{t(it.link ?? "Find Out More")} →</span>}
    </>
  );
  const cls = `card${style === "top" ? ` top-${tone}` : ""}`;
  if (!it.href) return <div className={cls}>{body}</div>;
  return isExternal(it.href) ? <a href={it.href} className={cls} {...ext(it.href)}>{body}</a> : <Link href={it.href} className={cls}>{body}</Link>;
}

function BlockView({ b }: { b: Block }) {
  switch (b.k) {
    case "cards":
      return (
        <Section tint={b.tint}>
          <Head eyebrow={b.eyebrow} title={b.title} lede={b.intro} />
          <div className="grid" style={{ ["--min" as string]: `${b.min ?? 280}px` }}>{b.items.map((it, i) => <ItemCard key={it.title} it={it} i={i} style={b.style ?? "top"} />)}</div>
          {b.button && <div className="btns"><A b={b.button} /></div>}
        </Section>
      );
    case "route":
      return (
        <Section tint={b.tint}>
          <Head eyebrow={b.eyebrow} title={b.title} lede={b.intro} />
          <div className="grid" style={{ ["--min" as string]: "290px", gap: 24 }}>
            {b.items.map((it, i) => {
              const tone = it.tone ?? TONES[i % 4];
              return (
                <div key={it.title} className="prog">
                  <div className="stop" style={{ color: `var(--${tone === "lime" ? "lime-ink" : tone})` }}>
                    <span className="dot" aria-hidden="true" />
                    <b className="verb" style={{ color: ink(tone) }}>{t(it.chip ?? "")}</b>
                    {it.age && <span className="age" style={{ background: `var(--${tone}-tint)`, color: ink(tone) }}>Ages {it.age}</span>}
                  </div>
                  <ItemCard it={{ ...it, chip: undefined }} i={i} style="top" />
                </div>
              );
            })}
          </div>
          {b.button && <div className="btns"><A b={b.button} /></div>}
        </Section>
      );
    case "steps":
      return (
        <Section tint={b.tint} id={b.id}>
          <Head eyebrow={b.eyebrow} title={b.title} lede={b.intro} />
          <ol className="steps">
            {b.items.map((it, i) => (
              <li key={it.title}>
                <span className={`step-n ${it.chip ? "chip " + (it.tone ?? TONES[i % 4]) : ""}`}>{it.chip ? t(it.chip) : i + 1}</span>
                <div><h3>{t(it.title)}</h3>{it.text && <p>{d(it.text)}</p>}</div>
              </li>
            ))}
          </ol>
          {b.button && <div className="btns"><A b={b.button} /></div>}
        </Section>
      );
    case "bullets":
      return (
        <Section tint={b.tint}>
          <Head eyebrow={b.eyebrow} title={b.title} lede={b.text} />
          <ul className="ticks big">{b.items.map((i) => <li key={i}><Tick />{i}</li>)}</ul>
          {b.button && <div className="btns"><A b={b.button} /></div>}
        </Section>
      );
    case "text":
      return (
        <Section tint={b.tint}>
          <Head eyebrow={b.eyebrow} title={b.title} lede={b.text} />
          {b.link && <A b={b.link} cls="more" />}
          {b.button && <div className="btns"><A b={b.button} /></div>}
        </Section>
      );
    case "logos":
      return (
        <section className="section" style={{ paddingTop: 32, paddingBottom: 40 }}>
          <div className="wrap stack" style={{ gap: 40 }}>
            {b.supported && <LogoGrid title="Supported By" logos={SUPPORTED} kind="supported" />}
            {b.orgs && <LogoGrid title="Organisations We’ve Worked With" logos={ORGS} kind="orgs" more />}
            {b.line && <p className="many" style={{ marginTop: -16 }}>{b.line}</p>}
          </div>
        </section>
      );
    case "panel":
      return (
        <section className="section panel">
          <div className="wrap stack">
            <Head eyebrow={b.eyebrow} title={b.title} lede={b.text} dark />
            {b.chips && <div className="btns" style={{ gap: 8 }}>{b.chips.map((c) => <Chip key={c} tone="dark">{c}</Chip>)}</div>}
            {b.items && (
              <div className="grid" style={{ ["--min" as string]: b.items.length === 5 ? "190px" : "260px" }}>
                {b.items.map((it) => (
                  <div key={it.title} className="stat"><b style={{ fontSize: 18, fontFamily: "var(--font-body)", color: "#fff" }}>{t(it.title)}</b>{it.text && <span>{d(it.text)}</span>}{it.chip && <span className="chip lime" style={{ marginTop: 4 }}>{t(it.chip)}</span>}</div>
                ))}
              </div>
            )}
            {b.stats && (
              <div className="grid" style={{ ["--min" as string]: "180px", gap: 14 }}>
                {b.stats.map((s, i) => <div key={s.l} className="stat"><b style={{ color: ["var(--lime)", "#a5b4fc", "var(--gold-soft)", "#f8b4b0"][i % 4] }}>{s.n}</b><span>{t(s.l)}</span></div>)}
              </div>
            )}
            {b.foot && <p className="lede">{b.foot}</p>}
            {b.button && <div className="btns"><A b={b.button} /></div>}
          </div>
        </section>
      );
    case "showcase":
      return (
        <Section tint={b.tint ?? true}>
          <Showcase eyebrow={b.eyebrow} title={b.title} body={b.body} ticks={b.ticks} screen={b.screen} alt={b.alt} link={b.link} flip={b.flip} />
        </Section>
      );
    case "timeline":
      return (
        <Section>
          <Head eyebrow={b.eyebrow} title={b.title} />
          <ol className="timeline">
            {b.items.map((it, i) => (
              <li key={it.year}><b className="year" style={{ color: ink(it.tone ?? TONES[i % 4]) }}>{it.year}</b><div><h3>{t(it.title)}</h3><p>{t(it.text)}</p></div></li>
            ))}
          </ol>
        </Section>
      );
    case "table":
      return (
        <Section id={b.id}>
          <Head eyebrow={b.eyebrow} title={b.title} />
          <div className="table-wrap" tabIndex={0} role="region" aria-label={t(b.title)}>
            <table className="compare">
              <thead><tr><td />{b.cols.map((c, i) => <th key={c} scope="col" style={{ color: ink(TONES[i]) }}>{c}</th>)}</tr></thead>
              <tbody>{b.rows.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th>{r.slice(1).map((c, i) => <td key={i}>{t(c)}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </Section>
      );
    case "platforms":
      return (
        <Section>
          <Head eyebrow="Our Platforms" title={b.title} />
          <div className="grid" style={{ ["--min" as string]: "300px", gap: 14 }}>
            {[
              { href: "https://lurnable.app", bg: "var(--indigo-tint)", c: "var(--indigo-ink)", name: "lurnable.app", d: "Free Tools, Careers & Guides for Students & Families" },
              { href: "https://lurnable.ai", bg: "var(--gold-tint)", c: "var(--gold-ink)", name: "lurnable.ai", d: "Decision Intelligence for Schools & Colleges" },
              { href: "https://clued.media", bg: "#e4f5f3", c: "#0f8a82", img: "clued", h: 44, d: "Clear Stories About the Choices Young People Face" },
              { href: "https://linkuble.com", bg: "#fbeee6", c: "#b23f14", img: "linkuble", h: 30, d: "Scholarships & Funding You Can Actually Apply For" },
              { href: "https://skilluble.com", bg: "var(--lime-tint)", c: "#161e3d", img: "skilluble", h: 36, d: "Learning Around School, at Home" },
            ].map((p) => (
              <a key={p.href} href={p.href} className="platform" style={{ background: p.bg }} {...ext(p.href)}>
                <span className="ptop">
                  {p.img ? <img src={`/logos/${p.img}.png`} alt={p.img[0].toUpperCase() + p.img.slice(1)} style={{ height: p.h, width: "auto", maxWidth: "78%" }} />
                    : <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}><img src="/brand/lurnable-mark.svg" alt="" width={40} height={40} style={{ borderRadius: 11 }} /><b style={{ font: "800 21px var(--font-body)", color: p.c }}>{p.name}</b></span>}
                  <span aria-hidden="true" style={{ color: p.c, fontWeight: 800, fontSize: 20 }}>→</span>
                </span>
                <span>{t(p.d)}</span>
              </a>
            ))}
          </div>
        </Section>
      );
    case "atri":
      return (
        <Section>
          <div className="grid" style={{ ["--min" as string]: "360px", gap: 40, alignItems: "center" }}>
            <div className="atri-art">
              <img src="/brand/atri.webp" alt="Atri, Lurnable’s AI coach, waving" width={456} height={565} loading="lazy" />
              <span className="bubble q">What surprised you most?</span>
              <span className="bubble a">Shall we test it with a taster?</span>
            </div>
            <div className="stack" style={{ gap: 16 }}>
              <Eyebrow>Meet Atri</Eyebrow>
              <h2>Your Guide to Better Decisions</h2>
              <p className="lede">Atri, our AI coach, helps students slow down, ask better questions, compare options and take the next step with confidence. Atri doesn’t decide for them; Atri helps them think until they can.</p>
              <div className="btns" style={{ gap: 8 }}><Chip tone="indigo">Asks Better Questions</Chip><Chip tone="gold">Explains the Evidence</Chip><Chip tone="lime">Advisor Approved</Chip></div>
            </div>
          </div>
        </Section>
      );
    case "fit":
      return (
        <Section>
          <Head eyebrow={b.eyebrow} title={b.title} />
          <div className="grid" style={{ ["--min" as string]: "320px" }}>
            <div className="card"><Chip tone="lime">A Great Fit</Chip><ul className="ticks">{b.yes.map((y) => <li key={y}><Tick />{t(y)}</li>)}</ul></div>
            <div className="card"><Chip tone="indigo">A Better Fit Elsewhere</Chip>
              <ul className="plain">{b.no.map((n) => <li key={n.text}>{n.text}{n.link && <> <Link href={n.link.href}>{n.link.label}</Link></>}</li>)}</ul></div>
          </div>
        </Section>
      );
    case "alerts":
      return (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap grid" style={{ ["--min" as string]: "280px", gap: 12 }}>
            {b.items.map((a) => <div key={a.title} className="alert" style={{ background: `var(--${a.tone}-tint)` }}><b style={{ color: ink(a.tone) }}>{t(a.title)}</b><span>{a.text}</span></div>)}
          </div>
        </section>
      );
    case "years":
      return (
        <Section tint>
          <Head eyebrow={b.eyebrow} title={b.title} lede={b.intro} />
          <div className="grid" style={{ ["--min" as string]: "300px" }}>
            {b.items.map((y) => (
              <div key={y.title} className={`card top-${y.tone}`} style={{ gap: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}><Eyebrow>{y.kicker}</Eyebrow><Chip tone={y.tone}>{y.chip}</Chip></div>
                <h3 style={{ font: "800 28px/1.1 var(--font-display)" }}>{y.title}</h3>
                {y.groups.map((g) => (
                  <div key={g.label} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: "var(--ink-soft)" }}>{g.label}</span>
                    {g.chips && <div className="btns" style={{ gap: 6 }}>{g.chips.map((c) => <Chip key={c} tone={y.tone}>{c}</Chip>)}</div>}
                    {g.text && <p>{d(g.text)}</p>}
                  </div>
                ))}
                <p style={{ marginTop: "auto", paddingTop: 12, borderTop: "1.5px solid var(--line)", fontWeight: 700, color: "var(--ink)" }}>{t(y.foot)}</p>
              </div>
            ))}
          </div>
        </Section>
      );
    case "example":
      return (
        <Section>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 12, flexWrap: "wrap" }}>
            <Head eyebrow={b.eyebrow} title={b.title} />
            <Chip tone="indigo">{b.note}</Chip>
          </div>
          <div className="grid" style={{ ["--min" as string]: "280px" }}>
            {b.items.map((e) => (
              <div key={e.title} className={`card top-${e.tone}`}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "center" }}><h3>{e.title}</h3><Chip tone={e.tone}>{e.fit}</Chip></div>
                <p><b style={{ color: "var(--ink)" }}>For:</b> {e.forText}</p>
                <p><b style={{ color: "var(--ink)" }}>Against:</b> {e.against}</p>
              </div>
            ))}
          </div>
        </Section>
      );
    case "chips":
      return (
        <Section>
          <Eyebrow>{b.title}</Eyebrow>
          <nav className="btns" style={{ gap: 8 }} aria-label={b.title}>
            {b.items.map((c) => <Link key={c.href} href={c.href} className={`chip ${c.href === b.current ? "lime" : "indigo"}`} style={{ minHeight: 40, padding: "0 14px", textDecoration: "none" }} aria-current={c.href === b.current ? "page" : undefined}>{t(c.label)}</Link>)}
          </nav>
        </Section>
      );
    case "faq":
      return (
        <Section>
          <Head eyebrow={b.eyebrow ?? "Questions"} title={b.title} />
          <Faq items={b.items} />
        </Section>
      );
    case "cta":
      return (
        <section className="section" style={{ paddingTop: 16 }}>
          <div className="wrap">
            <div className="cta">
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <h2 style={{ fontSize: "clamp(28px, 3.4vw, 40px)" }}>{t(b.title)}</h2>
                {b.line && <p style={{ fontSize: 17, maxWidth: "48ch" }}>{b.line}</p>}
                {b.secondary && <A b={b.secondary} cls="more" />}
              </div>
              <div className="btns"><A b={{ ...b.button, kind: "ink" }} /></div>
            </div>
          </div>
        </section>
      );
    case "cases":
      return (
        <Section tint={b.tint} id={b.id}>
          <Head eyebrow={b.eyebrow} title={b.title} lede={b.intro} />
          <div className="cases">
            {b.items.map((c, i) => {
              const tone = c.tone ?? TONES[i % 4];
              return (
                <article key={c.title} className={`case top-${tone}`}>
                  <div className="case-meta"><Chip tone={tone}>{c.client}</Chip><span>{c.where} · {c.time}</span></div>
                  <h3>{t(c.title)}</h3>
                  <dl>
                    <div><dt>Situation</dt><dd>{c.situation}</dd></div>
                    <div><dt>What We Did</dt><dd>{c.approach}</dd></div>
                    {c.impact ? <div className="impact" style={{ borderColor: ink(tone) }}><dt style={{ color: ink(tone) }}>Impact</dt><dd>{c.impact}</dd></div> : null}
                  </dl>
                  {c.link ? <a className="more" href={c.link.href} {...ext(c.link.href)} style={{ color: ink(tone), fontWeight: 800 }}>{t(c.link.label)} →</a> : null}
                </article>
              );
            })}
          </div>
        </Section>
      );
    case "sides": {
      const half = Math.ceil(b.items.length / 2);
      const node = (it: Item, i: number) => {
        const tone = it.tone ?? TONES[i % 4];
        return (
          <li key={it.title} className="side-node">
            <IconBadge name={it.icon ?? "check"} tone={tone} />
            <div><h3>{t(it.title)}</h3>{it.text && <p>{d(it.text)}</p>}</div>
          </li>
        );
      };
      return (
        <Section tint={b.tint}>
          <Head eyebrow={b.eyebrow} title={b.title} lede={b.intro} />
          <div className="sides">
            <ul className="side-col left">{b.items.slice(0, half).map((it, i) => node(it, i))}</ul>
            <div className="side-centre" aria-hidden="false"><b>{t(b.centre)}</b>{b.centreSub && <span>{t(b.centreSub)}</span>}</div>
            <ul className="side-col right">{b.items.slice(half).map((it, i) => node(it, i + half))}</ul>
          </div>
        </Section>
      );
    }
    case "process":
      return (
        <Section tint={b.tint}>
          <Head eyebrow={b.eyebrow} title={b.title} lede={b.intro} />
          <ol className="process">
            {b.items.map((it, i) => (
              <li key={it.title}>
                <span className="process-n" style={{ background: ink(it.tone ?? TONES[i % 4]) }}>{i + 1}</span>
                <h3>{t(it.title)}</h3>{it.text && <p>{d(it.text)}</p>}
              </li>
            ))}
          </ol>
          {b.button && <div className="btns"><A b={b.button} /></div>}
        </Section>
      );
    case "books":
      return (
        <Section tint={b.tint}>
          <Head eyebrow={b.eyebrow} title={b.title} />
          <div className="books">{b.items.map((bk) => (
            <a key={bk.title} className="book" href={bk.href} {...ext(bk.href)}>
              <img src={bk.cover} alt={`Cover of ${bk.title} by ${bk.author}`} width={150} height={230} loading="lazy" />
              <div><h3>{t(bk.title)}</h3>{bk.subtitle && <p className="sub">{t(bk.subtitle)}</p>}<p className="by">By {bk.author}</p><span className="more">See It on Amazon →</span></div>
            </a>
          ))}</div>
        </Section>
      );
    case "defs":
      return (
        <Section tint={b.tint}>
          <Head eyebrow={b.eyebrow} title={b.title} lede={b.intro} />
          <dl className="defs">{b.items.map(([term, def], i) => (
            <div key={term} style={{ borderLeftColor: ink(TONES[i % 4]) }}><dt>{term}</dt><dd>{def}</dd></div>
          ))}</dl>
        </Section>
      );
    case "quotes":
      return (
        <Section tint={b.tint}>
          <Head eyebrow={b.eyebrow} title={b.title} />
          <div className="quotes">{b.items.map((q, i) => (
            <figure key={i} className="quote" style={{ borderColor: ink(TONES[i % 4]) }}>
              <blockquote>“{q.quote}”</blockquote><figcaption>{q.who}</figcaption>
            </figure>))}</div>
        </Section>
      );
    case "unis":
      return (
        <Section tint={b.tint}>
          <Head eyebrow={b.eyebrow} title={b.title} lede={b.intro} />
          {b.logos && <ul className="unilogos" aria-label="Some of the universities our students have received offers from">{b.logos.map(([file, name]) => (
            <li key={file}><img src={`/unis/${file}.png`} alt={name} loading="lazy" /></li>
          ))}</ul>}
          <div className="unis">{b.items.map((g, i) => (
            <div key={g.region} className="uni-group">
              <h3 style={{ color: ink(TONES[i % 4]) }}>{g.region}</h3>
              <ul>{g.names.slice(0, 8).map((n) => <li key={n}>{n}</li>)}</ul>
              {g.names.length > 8 && (
                <details className="uni-more"><summary>Show All {g.names.length}</summary>
                  <ul>{g.names.slice(8).map((n) => <li key={n}>{n}</li>)}</ul></details>
              )}
            </div>))}</div>
          {b.foot && <p className="small-note">{b.foot}</p>}
        </Section>
      );
    case "note":
      return null; // internal reminders stay in the content file, never on the page
  }
}

export function RenderPage({ page }: { page: Page }) {
  return (
    <>
      <HeroView h={page.hero} />
      {page.blocks.map((b, i) => <Fragment key={i}><BlockView b={b} /></Fragment>)}
    </>
  );
}

export { Cta };
