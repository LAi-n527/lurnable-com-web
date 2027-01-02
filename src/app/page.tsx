import Link from "next/link";
import { SiteHeader, SiteFooter, CONSULT } from "@/components/Chrome";
import { Hero, Frame, Head, Section, Showcase, LogoGrid, Card, IconBadge, Cta, Eyebrow, Chip } from "@/components/Blocks";
import { SUPPORTED, ORGS, PROGRAMMES, WHO, COUNTS } from "@/content/site";
import { title as formatTitle } from "@/lib/text";
import { HeroJourney, HeroEvidence } from "@/components/HeroArt";

// The hero art takes turns: Evidence for one week, then Journey for the next, switching every ROTATE_DAYS days.
// Add ?hero=journey or ?hero=evidence to the address to see one on demand. Without scripts, Evidence shows.
const ROTATE_DAYS = 7;
const ROTATE = `(function(){var q=location.search.match(/hero=(journey|evidence)/);var n=Math.floor(Date.now()/864e5/${ROTATE_DAYS});document.documentElement.setAttribute("data-hero",q?q[1]:(n%2?"journey":"evidence"));})();`;

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero
          eyebrow="Decision Intelligence for Education & Careers"
          title="Choose a Future That Fits Who You Are"
          sub="From subjects and courses to universities and careers, we help young people make each big decision with real evidence, one small step at a time, with an experienced advisor alongside."
          buttons={[{ label: "Explore Our Programmes", href: "#programmes" }, { label: "Book a Free Consultation", href: CONSULT, kind: "white" }]}
          side={<div className="ha-rotate"><script dangerouslySetInnerHTML={{ __html: ROTATE }} /><HeroEvidence /><HeroJourney /></div>}
        >
          <div className="hero-stats">
            <div><b>2005</b><span>Guiding Decisions Since</span></div>
            <div><b>25,000</b><span>Students &amp; Parents Reached</span></div>
            <div><b>50+</b><span>Institutions Where We&apos;ve Spoken</span></div>
          </div>
        </Hero>
        <div className="after-hero" />

        <section className="section" style={{ paddingTop: 24, paddingBottom: 40 }}>
          <div className="wrap"><LogoGrid title="Supported By" logos={SUPPORTED} kind="supported" /></div>
        </section>

        <Section id="programmes">
          <Head eyebrow="Personal Advisory" title="One Journey, Three Programmes" lede="Join at the stage your child is at. Each programme builds on the last, with the same advisor and the same evidence." />
          <div className="journey">
            <span className="journey-line" aria-hidden="true" />
            <div className="grid" style={{ ["--min" as string]: "300px", gap: 24 }}>
              {PROGRAMMES.map((p) => (
                <div key={p.slug} className="prog">
                  <div className="stop" style={{ color: `var(--${p.tone})` }}>
                    <span className="dot" aria-hidden="true" />
                    <b className="verb" style={{ color: `var(--${p.tone}-ink)` }}>{p.verb}</b>
                    <span className="age" style={{ background: `var(--${p.tone}-tint)`, color: `var(--${p.tone}-ink)` }}>{p.age}</span>
                  </div>
                  <div className={`card top-${p.tone}`} style={{ flex: 1, gap: 12 }}>
                    <h3>{p.name}</h3>
                    <p style={{ fontSize: 16 }}>{formatTitle(p.line)}</p>
                    <dl className="facts" style={{ margin: "4px 0 0" }}>
                      <div><dt>Length</dt><dd>{formatTitle(p.length)}</dd></div>
                      <div><dt>You Get</dt><dd>{formatTitle(p.get)}</dd></div>
                      <div className="price"><dt>Price</dt><dd>{p.price}</dd></div>
                    </dl>
                    <Link href={`/${p.slug}`} className="more" style={{ color: `var(--${p.tone}-ink)` }}>About {p.verb === "Explore" ? "Polymaths" : p.slug.toUpperCase()} →</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="btns" style={{ alignItems: "center" }}>
            <a href={CONSULT} className="btn btn-lime" target="_blank" rel="noopener noreferrer">Book a Free Consultation</a>
            <span style={{ color: "var(--ink-soft)" }}>Not sure which fits? The consultation is free, and we’ll tell you honestly.</span>
          </div>
        </Section>

        <Section tint>
          <Head eyebrow="See It Working" title="The Platform Behind Every Programme" lede="Every student works in Lurnable between sessions, and their advisor sees the same evidence. These are real screens." />
          <div className="stack" style={{ gap: 72 }}>
            <Showcase eyebrow="For Students" title="Every Big Decision, Read From What They Do" screen="decide" alt="A student’s Decisions page in Lurnable"
              body="Lurnable starts the big decision of each stage for them, then shows where they’re leaning as they explore, with the school deadline in view."
              ticks={["Where They’re Leaning, Across Every Route", "Deadlines From School, Always in View", "Nothing Here Decides for Them"]} />
            <Showcase flip eyebrow="Atri, Lurnable's AI Coach" title="Atri Asks Questions, & Never Writes for Them" screen="atri" alt="Atri asking a question on a student’s personal statement"
              body="On a personal statement, Atri asks the question that makes a student think harder. A teacher or advisor approves every question first."
              ticks={["Every Atri Question Approved by a Teacher or Advisor", "The Student Is the Only Person Who Writes", "Every Version Kept, So Progress Shows"]}
              link={{ label: "Meet Atri", href: "/technology" }} />
            <Showcase eyebrow="For Schools & Colleges" title="Teachers See What Needs Them First" screen="staff" alt="A teacher’s home page in Lurnable"
              body="Schools use the same platform for every student, with the work to check and the students who’ve gone quiet at the top."
              ticks={["Work to Check, Most Urgent First", "Students Who’ve Gone Quiet, Spotted Early", "Evidence for the Gatsby Benchmarks & NEP 2020"]}
              link={{ label: "Visit lurnable.ai", href: "https://lurnable.ai" }} />
          </div>
        </Section>

        <section className="section panel" id="technology">
          <div className="wrap grid" style={{ ["--min" as string]: "420px", gap: 48, alignItems: "center" }}>
            <div className="stack" style={{ gap: 18 }}>
              <Eyebrow dark>Our Technology</Eyebrow>
              <h2>Decision Intelligence, Built In-House</h2>
              <p className="lede">Most guidance stops at a test result. Ours keeps going: every activity, project and session becomes evidence, and each student sees their strongest options with the reasons for and against. Their advisor approves every step.</p>
              <div className="btns" style={{ gap: 8 }}>{["PRISM™", "Career Decision Fit™", "LIRA™", "DECIDE™", "4-P"].map((c) => <Chip key={c} tone="dark">{c}</Chip>)}</div>
              <Link href="/technology" className="more" style={{ color: "var(--lime)" }}>How Our Technology Works →</Link>
            </div>
            <div className="stats">
              <div className="stat"><b style={{ color: "var(--lime)" }}>{COUNTS.careerFields}</b><span>Career Fields Mapped</span></div>
              <div className="stat"><b style={{ color: "#a5b4fc" }}>{COUNTS.careers}</b><span>Careers Placed in Fields</span></div>
              <div className="stat"><b style={{ color: "var(--gold-soft)" }}>{COUNTS.routes}</b><span>Approved Study &amp; Training Routes</span></div>
              <div className="stat"><b style={{ color: "#f8b4b0" }}>2009</b><span>Building Our Own Data Since</span></div>
            </div>
          </div>
        </section>

        <Section>
          <div className="grid" style={{ ["--min" as string]: "360px", gap: 40, alignItems: "center" }}>
            <div className="atri-art">
              <img src="/brand/atri.webp" alt="Atri, Lurnable’s AI coach, waving" width={456} height={565} />
              <span className="bubble q">What surprised you most?</span>
              <span className="bubble a">Shall we test it with a taster?</span>
            </div>
            <div className="stack" style={{ gap: 16 }}>
              <Eyebrow>Meet Atri</Eyebrow>
              <h2>Your Guide to Better Decisions</h2>
              <p className="lede">Atri, Lurnable's AI Coach, helps students slow down, ask better questions, compare options and take the next step with confidence. Atri doesn’t decide for them; Atri helps them think until they can.</p>
              <div className="btns" style={{ gap: 8 }}><Chip tone="indigo">Asks Better Questions</Chip><Chip tone="gold">Explains the Evidence</Chip><Chip tone="lime">Advisor Approved</Chip></div>
              <Link href="/technology" className="more">Meet Atri →</Link>
            </div>
          </div>
        </Section>

        <section className="section" style={{ paddingTop: 24 }}>
          <div className="wrap"><LogoGrid title="Organisations We’ve Worked With" logos={ORGS} kind="orgs" more /></div>
        </section>

        <Section>
          <Head eyebrow="Who We Help" title="Find Your Way In" />
          <div className="grid" style={{ ["--min" as string]: "320px" }}>
            {WHO.map((w) => (
              <Link key={w.href} href={w.href} className="card who">
                <IconBadge name={w.icon} tone={w.tone} />
                <span className="txt">
                  <h3>{formatTitle(w.title)}</h3>
                  <span style={{ color: "var(--ink-soft)", fontSize: 15 }}>{formatTitle(w.body)}</span>
                  <b style={{ color: `var(--${w.tone === "lime" ? "lime-ink" : w.tone + "-ink"})`, fontSize: 15, marginTop: 4 }}>{formatTitle(w.more)} →</b>
                </span>
              </Link>
            ))}
          </div>
        </Section>

        <section className="section tint" style={{ padding: "56px 0" }}>
          <div className="wrap grid" style={{ ["--min" as string]: "300px", gap: 28 }}>
            {([
              ["noFee", "coral", "No Commissions, Ever", "We Take No Fees From Universities, So Every Recommendation Is Made for Your Child Alone"],
              ["shield", "indigo", "Safeguarding First", "Trained Advisors, Safe Online Sessions & a Clear Way to Raise Any Concern"],
              ["up", "lime", "Your Child Decides", "Advisors Approve Every Suggestion; the Final Choice Is Always Your Child’s"],
            ] as const).map(([icon, tone, t, d]) => (
              <div key={t} className="trust"><IconBadge name={icon} tone={tone} /><div><h3>{t}</h3><p>{formatTitle(d)}</p></div></div>
            ))}
          </div>
        </section>

        <Cta title="Not Sure Where to Start?" line="Book a free consultation to find the right next step. The programmes are paid, and we say so up front." />
      </main>
      <SiteFooter />
    </>
  );
}
