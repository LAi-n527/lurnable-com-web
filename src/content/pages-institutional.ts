import type { Block, Page } from "./types";
import { ENTRY_INVESTMENT, PARTNERSHIPS, INTERNATIONALISATION, SPORT } from "./pages-proof";

/**
 * Governments, Investors and the hub that the Home card opens (founder, 21 Dec 2026).
 * Copy from the marketing deck (institutions-governments, investors) plus the founder's
 * "every side of the decision" brief. Data & AI steps checked against the lurnable-2027 code:
 * only what runs today is claimed (country figures weekly from the World Bank, OECD & WIPO).
 */

const SIDES = (tint?: boolean): Block => ({
  k: "sides", eyebrow: "Every Side of the Decision", title: "Every Side of the Decision", tint,
  intro: "An education market is many decisions at once. We look at each side before we recommend a route.",
  centre: "Your Decision", centreSub: "Enter, Invest, Partner or Build",
  items: [
    { title: "Students", text: "What They Want to Study, Where & Why.", icon: "student", tone: "indigo" },
    { title: "Parents", text: "What Families Weigh: Cost, Safety, Outcomes & Reputation.", icon: "family", tone: "gold" },
    { title: "Institutions", text: "Where to Recruit, What to Offer & Which Partners to Choose.", icon: "university", tone: "coral" },
    { title: "Investors", text: "Which Assets Hold Value, & What Regulation Puts at Risk.", icon: "briefcase", tone: "indigo" },
    { title: "Governments", text: "Policy, Education Spending as a Share of GDP, & Skills Priorities.", icon: "building", tone: "gold" },
    { title: "Between Countries", text: "Approvals, Recognition & the Bureaucracy of Cross-Border Partnerships.", icon: "globe", tone: "coral" },
  ],
});

/** The page's one navy panel. */
const DATA_AI: Block = {
  k: "panel", eyebrow: "How We Use Data & AI", title: "Evidence First, Then Judgement",
  text: "Every recommendation rests on several sources. Technology helps us gather and summarise them; an experienced consultant decides.",
  items: [
    { title: "What Families Actually Weigh", text: "We advise students and families every week across the UK, India, the UAE and beyond, so we hear first-hand what drives their choices." },
    { title: "Country Figures, Refreshed Weekly", text: "Growth, graduate unemployment and research spending for every country, refreshed weekly from the World Bank, OECD and WIPO." },
    { title: "Our Own Data Since 2009", text: "Careers, courses, routes and institutions, built and checked by our team, including LIRA™, our institution ranking." },
    { title: "AI Drafts, Consultants Decide", text: "AI helps us summarise research and draft findings faster. A consultant checks every finding and signs off every recommendation." },
    { title: "Twenty Years on the Ground", text: "Relationships with awarding bodies, institutions, governments and embassies turn analysis into approvals and partnerships." },
  ],
};

const PROCESS: Block = {
  k: "process", eyebrow: "How It Runs", title: "How an Engagement Runs", items: [
    { title: "A First Conversation", text: "What you're trying to achieve, and by when." },
    { title: "A Written Scope", text: "What we'll look at, what you'll receive and what it costs." },
    { title: "Evidence First", text: "Data, regulation and the views of the learners you want to reach." },
    { title: "A Plan You Can Act On", text: "Clear options, the trade-offs and a recommended route, with support through delivery." },
  ],
};

const pick = <T extends { title: string }>(list: T[], titles: string[]) => titles.map((t) => list.find((c) => c.title === t)!).filter(Boolean);

export const INSTITUTIONAL_PAGES: Page[] = [
  // To confirm: FAQ 3 "we don't act as a recruitment agent" (marketing deck note).
  {
    path: "governments", crumb: "Governments", metaTitle: "Education Strategy for Governments & Education Bodies",
    description: "Education strategy, internationalisation & market entry for governments, awarding bodies and education bodies, from our work in the UK and India since 2005.",
    hero: { eyebrow: "For Governments & Education Bodies", title: "Education Strategy That Starts with the Learner",
      lead: "Since 2005 we've helped governments, awarding bodies, colleges, schools and sports bodies plan new programmes, open in new countries and build international partnerships.",
      buttons: [{ label: "Talk to Us", href: "/contact?topic=governments" }, { label: "Read Our Work", href: "/our-work", kind: "ghost" }],
      glance: [["Working Since", "2005"], ["Deepest Experience", "UK & India"], ["Engagements", "1 Week to 1 Year"], ["Every Scope", "Priced Up Front"]] },
    blocks: [
      { k: "cards", eyebrow: "What We Do", title: "Where We Help", style: "icon", min: 230, items: [
        { title: "Market Entry", text: "Demand, regulation and partners tested before you open in a new country.", icon: "globe", href: "/our-work#entry", link: "See Engagements" },
        { title: "Internationalisation", text: "Policies, offices and partnerships, so international work is built in.", icon: "building", href: "/our-work#international", link: "See Engagements" },
        { title: "Programme Design & Recognition", text: "Qualifications shaped for learners and employers, and endorsed where it counts.", icon: "certificate", href: "/our-work#partnerships", link: "See Engagements" },
        { title: "Sport Within Education", text: "Football pathways that come with a qualification, from grassroots up.", icon: "award", href: "/our-work#sport", link: "See Engagements" },
      ] },
      SIDES(true),
      { k: "cases", eyebrow: "Selected Engagements", title: "Selected Engagements", intro: "Clients stay confidential, so each is described by type, not name.",
        items: pick([...PARTNERSHIPS, ...SPORT, ...INTERNATIONALISATION], ["British Endorsement for Vocational Diplomas", "Grassroots Football Academy Development", "Central International Students Office"]) },
      DATA_AI,
      PROCESS,
      { k: "logos", orgs: true, line: "Lurnable Ltd is on the UK Register of Learning Providers (UKPRN 10089493)." },
      { k: "faq", title: "Questions We're Asked", items: [
        ["Which Countries Do You Work In?", "Mostly the UK and India, and also the UAE, with experience across the US, Singapore and Australia."],
        ["Do You Work with Governments Directly?", "Yes, with government bodies and embassies, on education programmes and capability."],
        ["Is This Linked to Your Student Programmes?", "It's separate work, but it draws on what we learn every year from students and families making real decisions."],
        ["How Are Engagements Priced?", "Each one is scoped and priced in writing before it starts."],
      ] },
      { k: "cta", title: "Tell Us Where You Want to Go Next", button: { label: "Talk to Us", href: "/contact?topic=governments" }, secondary: { label: "For Education Investors", href: "/investors" } },
    ],
  },

  // To confirm: FAQ 1 and "supported" in the first proof line (marketing deck note).
  {
    path: "investors", crumb: "Education Investors", metaTitle: "For Education Investors: Acquisitions & Builds",
    description: "Advice for investors on education acquisitions in the UK and India, and hands-on help building UK education companies from scratch, team included.",
    hero: { eyebrow: "For Education Investors", title: "Invest in Education with Someone Who Has Built It",
      lead: "We advise investors on buying education businesses and help them build new UK education companies from the ground up, from licences and teams to the first learners.",
      buttons: [{ label: "Talk to Us", href: "/contact?topic=investors" }, { label: "Read Our Work", href: "/our-work#entry", kind: "ghost" }],
      glance: [["Working Since", "2005"], ["Markets", "UK & India"], ["The Deal", "Before, During & After"], ["Every Scope", "Priced Up Front"]] },
    blocks: [
      { k: "cards", eyebrow: "The Risks", title: "Where Education Deals Go Wrong", items: [
        { title: "The Numbers Hide the Regulation", text: "Funding rules, registrations and inspection history can matter more than this year's revenue." },
        { title: "Quality Is Hard to See From Outside", text: "Learner outcomes and staff strength rarely show up in a data room." },
        { title: "A New Company Needs More Than Capital", text: "Without the right approvals, partners and people, a well-funded start-up stalls." },
      ] },
      { k: "process", eyebrow: "How We Help", title: "Before, During & After the Deal", tint: true, items: [
        { title: "Find the Opportunity", text: "Market research and shortlists across schools, colleges and education services." },
        { title: "Look Beneath the Numbers", text: "Provision, compliance, reputation and learners, alongside your financial due diligence." },
        { title: "Build or Buy", text: "Structure, approvals, partners and the team to run it." },
        { title: "Settle & Grow", text: "Helping new owners settle the team, the programmes and the plan for growth." },
      ] },
      SIDES(),
      { k: "cases", eyebrow: "Selected Engagements", title: "Selected Engagements", tint: true, intro: "Clients stay confidential, so each is described by type, not name.",
        items: pick(ENTRY_INVESTMENT, ["Independent School Acquisition, London", "UK Education Investment Assessment", "British School Franchise Feasibility, India"]) },
      DATA_AI,
      { k: "faq", title: "Questions Investors Ask", items: [
        ["Which Kinds of Education Business Do You Look At?", "Colleges, training providers, schools and education services, mainly in the UK and India."],
        ["Can You Name Past Clients?", "Not on this page. Client work is confidential, and we can talk through relevant experience in a meeting."],
        ["Do You Replace Our Lawyers & Accountants?", "No. We work alongside them on the education side: provision, regulation, people and learners."],
        ["How Is the Work Priced?", "Each engagement is scoped and priced in writing first."],
      ] },
      { k: "cta", title: "Talk to Us Before You Commit", button: { label: "Talk to Us", href: "/contact?topic=investors" }, secondary: { label: "Our Work with Governments", href: "/governments" } },
    ],
  },

  {
    path: "governments-investors", crumb: "Governments & Investors", metaTitle: "Governments & Education Investors",
    description: "Education strategy and market entry for governments and education bodies, and acquisition and company-build advice for education investors, since 2005.",
    hero: { eyebrow: "Governments & Investors", title: "Twenty Years of Building Education, Not Just Advising on It",
      lead: "Since 2005 we've helped governments and education bodies plan programmes and enter new countries, and helped investors buy and build education companies.",
      buttons: [{ label: "Talk to Us", href: "/contact?topic=governments-investors" }, { label: "Read Our Work", href: "/our-work", kind: "ghost" }],
      glance: [["Selected Engagements", "18"], ["Practice Areas", "5"], ["Working Since", "2005"], ["Deepest Experience", "UK & India"]] },
    blocks: [
      { k: "route", eyebrow: "Choose Your Route", title: "Who Are You?", items: [
        { chip: "Strategy", title: "Governments & Education Bodies", text: "Market entry, internationalisation, programme design and recognition, and sport within education.", href: "/governments", link: "For Governments", tone: "indigo" },
        { chip: "Capital", title: "Education Investors", text: "Advice before you buy, hands-on help building a new UK education company, and support after the deal.", href: "/investors", link: "For Education Investors", tone: "gold" },
      ] },
      SIDES(true),
      DATA_AI,
      { k: "logos", orgs: true },
      { k: "cta", title: "Tell Us What You're Planning", button: { label: "Talk to Us", href: "/contact?topic=governments-investors" }, secondary: { label: "Read Our Work", href: "/our-work" } },
    ],
  },
];
