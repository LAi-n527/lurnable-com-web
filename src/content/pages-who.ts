import type { Block, Page } from "./types";

const BOOK = { label: "Book a Free Consultation", href: "/contact" };
const TOOLS = { label: "Explore Free Tools", href: "https://lurnable.app/tools" };

const SIDES: Block = { k: "cards", eyebrow: "Every Side of the Decision", title: "Every Side of the Decision",
  intro: "An education market is many decisions at once. We look at each side before we recommend a route.", style: "icon", min: 260, items: [
  { title: "Students", text: "What They Want to Study, Where & Why.", icon: "student", tone: "indigo" },
  { title: "Parents", text: "What Families Weigh: Cost, Safety, Outcomes & Reputation.", icon: "family", tone: "gold" },
  { title: "Institutions", text: "Where to Recruit, What to Offer & Which Partners to Choose.", icon: "university", tone: "coral" },
  { title: "Investors", text: "Which Assets Hold Value, & What Regulation Puts at Risk.", icon: "briefcase", tone: "indigo" },
  { title: "Governments", text: "Policy, Education Spending as a Share of GDP, & Skills Priorities.", icon: "building", tone: "gold" },
  { title: "Between Countries", text: "Approvals, Recognition & the Bureaucracy of Cross-Border Partnerships.", icon: "globe", tone: "coral" },
] };

/* Checked against the lurnable-2027 code, 21 Dec 2026: country figures sync weekly (packages/data country_map);
   anonymised cross-platform demand data and education-spend figures are not built yet, so not claimed. */
const DATA_AI: Block = { k: "steps", eyebrow: "How We Use Data & AI", title: "How We Use Data & AI", tint: true,
  intro: "Every recommendation rests on evidence from several sources. Technology helps us gather and summarise it; an experienced consultant decides.", items: [
  { title: "What Families Actually Weigh", text: "We advise students and families every week across the UK, India, the UAE and beyond, so we hear first-hand what drives their choices: cost, outcomes, safety and reputation." },
  { title: "Country Figures, Refreshed Weekly", text: "Our platform refreshes economic and labour-market figures for every country each week from the World Bank, OECD and WIPO, including growth, graduate unemployment and research spending." },
  { title: "Our Own Data Since 2009", text: "Careers, courses, routes and institutions, built and checked by our team, including LIRA™, our institution ranking." },
  { title: "AI Drafts, Consultants Decide", text: "AI helps us summarise research and draft findings faster. A consultant checks every finding and signs off every recommendation." },
  { title: "Twenty Years on the Ground", text: "Working relationships with awarding bodies, institutions, governments and embassies turn the analysis into approvals and partnerships." },
] };

/**
 * From the marketing agent's copy decks (docs/marketing/copy/lurnable-com, PR 411, 21 Dec 2026).
 * Founder-to-confirm items from the decks are noted beside each page and left out until confirmed.
 */
export const WHO_PAGES: Page[] = [
  // Families. Not shown until confirmed: "Your Own Sign-In" card (deck §5).
  {
    path: "families", crumb: "Families", metaTitle: "Advisory for Families: Polymaths, UCP & UEP",
    description: "Personal advisory for families with children aged 12 to 21. Make subject, course, university and career choices with evidence and an advisor alongside.",
    hero: { eyebrow: "For Families", title: "Help Your Child Choose a Future That Fits",
      lead: "Subjects at 14, a course at 17, a career after that. We sit alongside your child for each of these choices, so they decide with evidence and you can support them without having to know every answer.",
      buttons: [BOOK],
      side: { title: "What Every Programme Gives You", items: ["An advisor who gets to know your child", "A clear Proposal & Invoice before anything starts", "Written next steps after every session", "Decisions your child owns, with the reasons written down"] } },
    blocks: [
      { k: "cards", eyebrow: "Sound Familiar?", title: "When Families Come to Us", items: [
        { title: "Your Child Says \"I Don't Know\"", text: "Not knowing at 13 or 15 is normal. It becomes a problem only when a deadline forces a guess." },
        { title: "The Advice Doesn't Agree", text: "A relative, a ranking table and a friend's child each point a different way, and none of them knows your child." },
        { title: "You Want to Help Without Taking Over", text: "You care about the outcome, but the choice has to be theirs if they're going to stick with it." },
      ] },
      { k: "route", eyebrow: "Find the Right Programme", title: "Start Where Your Child Is", intro: "Three programmes, each for a different moment. Your child can join at any of them.", tint: true, button: BOOK, items: [
        { chip: "Explore", title: "Polymaths", age: "12+", text: "Real problems across many subjects, with visits and tasters out in the world. A 60-minute session with an advisor every fortnight.", href: "/polymaths", link: "About Polymaths", tone: "indigo" },
        { chip: "Decide", title: "UCP · Ultimate Career Pathway", age: "13+", text: "Over 12+ weeks, your child narrows careers, subjects and courses down to choices they can explain. £950.", href: "/ucp", link: "About UCP", tone: "gold" },
        { chip: "Prove", title: "UEP · Ultimate Education Pathway", age: "15+", text: "Your child builds an authentic story from what they already care about, through a Signature Project and well-planned applications. £2,000 for one year, or £1,500 a year over two.", href: "/uep", link: "About UEP", tone: "coral" },
      ] },
      { k: "steps", eyebrow: "How It Works", title: "How It Works for Your Family", items: [
        { title: "A Free Consultation", text: "You tell us where your child is now. We listen first." },
        { title: "One Honest Recommendation", text: "We suggest the programme that fits, or tell you plainly if none does yet." },
        { title: "Your Proposal & Invoice", text: "The programme, the dates and the fee, in writing, before anything begins." },
        { title: "Weekly Work, Small Steps", text: "Your child meets their advisor and does short activities between sessions." },
        { title: "A Decision They Can Explain", text: "Each programme ends with written work your child keeps, showing what they chose and why." },
      ] },
      { k: "showcase", eyebrow: "What Your Child Sees", title: "A Clear View of Every Big Decision", screen: "decide", alt: "A student’s Decisions page in Lurnable",
        body: "Between sessions your child works in Lurnable, with their decisions, the evidence behind them and the next deadline in one place.",
        ticks: ["Where They’re Leaning, Across Every Route", "Deadlines From School in View", "Nothing Decides for Them"] },
      { k: "cards", eyebrow: "Peace of Mind", title: "What You See as a Parent", style: "icon", min: 240, items: [
        { title: "Written Next Steps", text: "After sessions, a short note of what was covered and what your child is doing next.", icon: "notes" },
        { title: "Your Child Reflects First", text: "Your child gives their own view before parents are asked for theirs, so the decision stays theirs.", icon: "person" },
        { title: "Private Where It Should Be", text: "Results from our assessment instruments are seen by your child's advisor, not shared widely.", icon: "lock" },
        { title: "No Surprises on Fees", text: "Everything you pay is set out in your Proposal & Invoice before you agree to it.", icon: "tag" },
        { title: "No Commissions, Ever", text: "We take no commissions or referral fees from universities. The only person we work for is your child.", icon: "noFee", tone: "coral" },
        { title: "Safeguarding First", text: "Trained advisors, safe online sessions and a clear way to raise any concern.", icon: "shield", href: "/safeguarding", link: "Our Safeguarding" },
      ] },
      { k: "bullets", eyebrow: "Proof", title: "Why Families Trust Us", tint: true, items: [
        "Working with students and families since 2006.",
        "Talks at 50+ institutions to about 25,000 students and parents.",
        "Families join online from the UK, India, the UAE and beyond, with routes for each country's system.",
        "Our students have received offers from every Russell Group university, and from leading universities across Europe, Asia and Australasia.",
      ], button: { label: "See Student Outcomes", href: "/student-outcomes", kind: "ink" } },
      { k: "panel", eyebrow: "Start Free", title: "Not Ready to Talk Yet?", text: "Our free tools on lurnable.app are a good place to start: careers to explore, Oxford & Cambridge college selectors and chances calculators.", button: TOOLS },
      { k: "faq", title: "Questions Parents Ask", items: [
        ["How Much Does It Cost?", "The consultation is free. UCP is £950. UEP is £2,000 for one year, or £1,500 a year over two. Polymaths is £1,500 a year. You'll see the exact fee in your Proposal & Invoice before anything starts."],
        ["My Child Has No Idea What They Want. Is That a Problem?", "No. Polymaths and UCP are built for exactly that. We start with who your child is, not with a list of jobs."],
        ["Can You Get My Child into a Particular University?", "No one honestly can, and we don't promise it. We help your child make a well-reasoned choice and present themselves truthfully and well. We take no commissions from universities, so we have no reason to steer your child towards any of them."],
        ["Is It All Online?", "Yes. Sessions are online, so families take part from wherever they live."],
        ["Does This Replace Careers Advice at School?", "No. It works alongside school, with more time on your child and their questions."],
        ["How Involved Should I Be?", "As involved as your child is comfortable with. We'll ask for your view at the right moments, after your child has given theirs."],
      ] },
      { k: "cta", title: "Start with a Conversation", line: "Tell us your child's age and what's on their mind. We'll suggest one next step.", button: BOOK },
    ],
  },

  // Students
  {
    path: "students", crumb: "Students", metaTitle: "For Students: Work Out What's Next",
    description: "Free tools for students aged 11 to 21: explore careers, check your chances, compare colleges and countries. Then get an advisor if you want one.",
    hero: { eyebrow: "For Students", title: "Your Future, Worked Out One Step at a Time",
      lead: "You don't need a five-year plan. You need the next good step. Our free tools help you find it, and you can ask for an advisor whenever you want one.",
      buttons: [TOOLS] },
    blocks: [
      { k: "cards", eyebrow: "Sound Like You?", title: "Sound Like You?", items: [
        { title: "Everyone Keeps Asking What You Want to Be", text: "And \"I'm not sure\" never seems to be an allowed answer. It is." },
        { title: "You've Picked a Goal but Can't Tell If It's Realistic", text: "Grades, entry requirements and competition are hard to read on your own." },
        { title: "There Are Too Many Options", text: "Thousands of careers and courses, and no way to tell which ones are worth your time." },
      ] },
      { k: "cards", eyebrow: "Free on lurnable.app", title: "Pick the Decision You're Facing", intro: "Each one opens a free tool on lurnable.app.", tint: true, items: [
        { title: "Find Careers That Suit You", text: "Browse 130 career fields and more than 4,200 careers, with what the work is like and how people get there.", href: "https://lurnable.app/careers", link: "Explore Careers" },
        { title: "Choose Your Subjects", text: "See which subjects keep which doors open.", href: "https://lurnable.app/subject-builder", link: "Subject Builder" },
        { title: "Aim for Oxford or Cambridge", text: "Find colleges that suit you and see how admissions work.", href: "https://lurnable.app/oxford-college-selector", link: "College Selectors" },
        { title: "Thinking About Medicine", text: "Check your chances and what medical schools look for.", href: "https://lurnable.app/medicine-chances", link: "Medicine Chances" },
        { title: "Study in Another Country", text: "Compare countries starting with why you'd go.", href: "https://lurnable.app/study-destination", link: "Study Destination" },
        { title: "Work Out the Money", text: "Student finance, the cost of living and funding you can apply for.", href: "https://lurnable.app/student-finance-calculator", link: "Student Finance" },
      ] },
      { k: "route", eyebrow: "When You Want a Person, Not a Tool", title: "When You Want a Person, Not a Tool",
        intro: "Tools are a strong start. Some decisions go better with someone who knows you and asks the questions you hadn't thought of. That's what our programmes are for. If you're under 18, ask a parent or guardian to book with you.",
        button: BOOK, items: [
          { chip: "Explore", title: "Polymaths", age: "12+", text: "Try out real problems, subjects and industries before you choose anything.", href: "/polymaths", link: "About Polymaths", tone: "indigo" },
          { chip: "Decide", title: "UCP", age: "13+", text: "Narrow careers, subjects and courses down to choices you can explain.", href: "/ucp", link: "About UCP", tone: "gold" },
          { chip: "Prove", title: "UEP", age: "15+", text: "Build an application around something you genuinely care about.", href: "/uep", link: "About UEP", tone: "coral" },
        ] },
      { k: "cards", eyebrow: "Our Promises", title: "What We Will & Won't Do", style: "icon", min: 240, items: [
        { title: "We Show the Evidence", text: "Every suggestion comes with what it's based on, so you can disagree with it.", icon: "eye" },
        { title: "You Make the Call", text: "We help you weigh things up. The choice and the reasons are yours.", icon: "up" },
        { title: "We Coach, We Never Write", text: "Your personal statement and essays stay in your own words.", icon: "notes" },
        { title: "No Pretend Promises", text: "No one can honestly promise a place or a job, so we won't.", icon: "check" },
        { title: "Nobody Pays Us to Send You Anywhere", text: "Universities don't pay us commissions or referral fees, so every suggestion is about you.", icon: "noFee", tone: "coral" },
      ] },
      { k: "text", eyebrow: "Proof", title: "Built on Real Data", tint: true, text: "Career fields, careers and routes are checked by people and read straight from our database, so the numbers you see are the numbers we have today." },
      { k: "faq", title: "Questions Students Ask", items: [
        ["Are the Tools Really Free?", "Yes. The tools on lurnable.app are free to use, and you can save results with a free account."],
        ["I'm 12. Is This for Me?", "Yes. Start with careers and subjects on lurnable.app. Polymaths starts at 12 if you want more."],
        ["Will You Tell Me What Career to Choose?", "No. We'll help you find options that fit you and test them, but the choice is yours."],
        ["Can You Write My Personal Statement?", "No. We'll coach you through it, and every word stays yours."],
        ["My School Uses Lurnable. Is This the Same?", "Your school's version is on lurnable.ai, set up by your school. Sign in there with your school account."],
      ] },
      { k: "cta", title: "Start with One Decision", line: "Pick the one that's on your mind this week.", button: TOOLS },
    ],
  },

  // Schools & Colleges. To confirm with the school build agent: the curricula list in "Find Your Setting".
  {
    path: "schools-colleges", nav: "/schools-colleges", crumb: "Schools & Colleges", metaTitle: "For Schools & Colleges: Lurnable on lurnable.ai",
    description: "Decision intelligence for schools, UK FE colleges and schools in India and the UAE. See what Lurnable does for your students and staff on lurnable.ai.",
    hero: { eyebrow: "For Schools & Colleges", title: "Guidance Your Students Act On, Evidence Your Leaders Can Show",
      lead: "Lurnable gives every student a calm, step-by-step way through their big decisions, and gives your careers team a clear record of the work. It runs on lurnable.ai.",
      buttons: [{ label: "See Lurnable for Schools", href: "https://lurnable.ai/schools" }] },
    blocks: [
      { k: "cards", eyebrow: "The Challenge", title: "What Careers Leads Tell Us", items: [
        { title: "One Adviser, Hundreds of Students", text: "Personal guidance time runs out long before every student has had enough of it." },
        { title: "Students Don't Come Back", text: "A one-off careers quiz is forgotten by the next term." },
        { title: "Inspection Wants Evidence", text: "Leaders need to show what each student did, not just that a programme exists." },
      ] },
      { k: "cards", eyebrow: "On lurnable.ai", title: "What Your School Gets", style: "icon", min: 240, tint: true, button: { label: "See Lurnable for Schools", href: "https://lurnable.ai/schools" }, items: [
        { title: "Lurnable Decide", text: "Each student works through subjects, courses and careers in small weekly steps.", icon: "student" },
        { title: "Lurnable Skills", text: "Projects and skills students build up over time, with Level Certificates included in every licence.", icon: "award" },
        { title: "Lurnable Opportunities", text: "Funding, internships and apprenticeships matched to each student's plans.", icon: "briefcase" },
        { title: "Staff Stay in Charge", text: "Atri drafts suggestions; your counsellors approve them before a student sees them.", icon: "shield" },
      ] },
      { k: "showcase", eyebrow: "For Staff", title: "Teachers See What Needs Them First", screen: "staff", alt: "A teacher’s home page in Lurnable", tint: false,
        body: "The same platform for every student, with the work to check and the students who’ve gone quiet at the top.",
        ticks: ["Work to Check, Most Urgent First", "Students Who’ve Gone Quiet, Spotted Early", "Evidence for the Gatsby Benchmarks & NEP 2020"] },
      { k: "cards", eyebrow: "Three Ways In", title: "Find Your Setting", items: [
        { title: "UK Schools", text: "Built with the Gatsby Benchmarks in mind.", href: "https://lurnable.ai/schools", link: "UK Schools" },
        { title: "UK FE Colleges", text: "Placements, host checks, T Levels and apprenticeships alongside guidance.", href: "https://lurnable.ai/colleges-universities", link: "FE Colleges" },
        { title: "Schools in India & the UAE", text: "Routes and entrance exams for each country's system.", href: "https://lurnable.ai/schools", link: "India & the UAE" },
      ] },
      { k: "logos", orgs: true, line: "We've also given talks at 50+ institutions to about 25,000 students and parents." },
      { k: "faq", title: "Questions Schools Ask", items: [
        ["How Is Lurnable Priced for Schools?", "With one flat licence for the institution, not a charge per student. lurnable.ai shows the details and lets you request a quote."],
        ["Who Sees Students' Assessment Results?", "Advisors, counsellors and safeguarding leads who work with the student. Not every teacher, and not parents."],
        ["Does It Replace Our Careers Adviser?", "No. It gives your adviser more time for the conversations only a person can have."],
        ["Does Atri Talk to Students on Its Own?", "Atri drafts; your staff approve. Atri always says it's an AI, and anything worrying goes to your safeguarding lead."],
        ["Can We See It Working Before We Decide?", "Yes. Book a demo on lurnable.ai."],
      ] },
      { k: "cta", title: "See It with Your Own Students in Mind", button: { label: "Book a Demo", href: "https://lurnable.ai/demo" } },
    ],
  },

  // Universities. To confirm: whether paid university profiles are live (deck note).
  {
    path: "universities", crumb: "Universities", metaTitle: "For Universities: Work With Lurnable",
    description: "Support your own students' placements and next steps, and reach future students who chose their course with care. Labelled clearly, never paid ranking.",
    hero: { eyebrow: "For Universities", title: "Students Who Know Why They Chose You",
      lead: "We help students choose courses for reasons they can explain. For universities, that means better-matched applicants, and tools for the students you already have.",
      buttons: [{ label: "Talk to Us", href: "/contact?topic=universities" }] },
    blocks: [
      { k: "cards", eyebrow: "The Challenge", title: "Where Universities Feel It", items: [
        { title: "Applicants Who Chose on Name Alone", text: "A student who picked a course for its ranking can lose interest by the second term." },
        { title: "Placement & Outcome Work Is Scattered", text: "Drives, offers and mentoring sit in different spreadsheets and inboxes." },
        { title: "Outreach That Doesn't Reach", text: "Open days and brochures find the students who were already looking." },
      ] },
      { k: "cards", eyebrow: "Two Ways In", title: "Two Ways to Work with Us", tint: true, min: 360, button: { label: "Talk to Us", href: "/contact?topic=universities" }, items: [
        { title: "For Your Students Now", text: "Placement drives, offers, faculty mentoring and outcome reports by batch, on lurnable.ai. Built first for colleges and universities in India.", href: "https://lurnable.ai/colleges-universities", link: "See Lurnable for Colleges & Universities", tone: "indigo" },
        { title: "For Students Choosing Their Next Step", text: "A clear profile on the Lurnable platforms, labelled as yours, for students exploring your subjects. Profiles never change what we recommend to a student, and never buy a place in LIRA™, our institution ranking.", tone: "gold" },
      ] },
      { k: "cards", eyebrow: "Our Rules", title: "How We Keep It Fair", style: "icon", min: 240, items: [
        { title: "No Commissions or Referral Fees", text: "We never take a fee for sending a student to a university. Our programmes work for students, and only for students.", icon: "noFee", tone: "coral" },
        { title: "Labelled, Always", text: "Anything a university pays for is marked as such wherever it appears.", icon: "tag" },
        { title: "Recommendations Stay Independent", text: "What we suggest to a student depends on the student, not on who has a profile.", icon: "eye" },
        { title: "Students Choose to Connect", text: "Contact between a student and a university happens only with consent, and a parent's for under-18s. This is switched on only after our legal review.", icon: "lock" },
      ] },
      { k: "bullets", eyebrow: "Proof", title: "Why Talk to Us", tint: true, items: [
        "Advising universities and colleges on internationalisation and partnerships since 2005.",
        "Our own data on courses, careers and routes, built and checked since 2009.",
      ] },
      { k: "faq", title: "Questions Universities Ask", items: [
        ["Can We Pay to Be Recommended to Students?", "No. You can have a labelled profile, but recommendations depend only on the student, and we take no commissions or referral fees for students who apply or enrol."],
        ["Will We Receive Student Data?", "Not today. Student connections stay switched off until our legal review is complete, and then only with the student's consent (and a parent's for under-18s)."],
        ["What Is LIRA™?", "Our institution ranking. It's ours alone, and no university can pay to be placed in it."],
        ["Do You Work with Universities Outside India & the UK?", "Yes. Tell us where you are and who you want to reach."],
        ["Can You Advise on International Recruitment or Partnerships?", "Yes. See our work with governments and education bodies on the Governments page."],
      ] },
      { k: "cta", title: "Tell Us What You're Trying to Change", button: { label: "Talk to Us", href: "/contact?topic=universities" }, secondary: { label: "Our Work with Governments", href: "/governments" } },
    ],
  },

  // Advisors (LADI). Stage names left out until the founder confirms them.
  {
    path: "ladi", crumb: "Advisors", metaTitle: "LADI: Lurnable Academy for Decision Intelligence",
    description: "Free training for career and education advisors in Lurnable's decision method. Earn credentials in stages, each signed off by a person, safeguarding first.",
    hero: { eyebrow: "For Advisors · LADI", title: "Advise with Evidence, Not Just Experience",
      lead: "The Lurnable Academy for Decision Intelligence (LADI) trains career and education advisors in the method we use with our own students. Learning and credentials are free.",
      buttons: [{ label: "Start Learning", href: "/academy" }] },
    blocks: [
      { k: "cards", eyebrow: "The Challenge", title: "What Advisors Tell Us", items: [
        { title: "Good Instincts, Hard to Explain", text: "You know a suggestion is right, but a parent asks why, and the answer is \"experience\"." },
        { title: "Every Student Starts From Scratch", text: "Without a shared method, each new student means rebuilding your approach." },
        { title: "Credentials That Prove Little", text: "Certificates bought, not earned, don't help families tell a strong advisor from a weak one." },
      ] },
      { k: "steps", eyebrow: "The Academy", title: "How the Academy Works", tint: true, button: { label: "Start Learning", href: "/academy" }, items: [
        { title: "Learn the Method", text: "Short modules on Lurnable Decision Intelligence: how to gather evidence, weigh options and help a student decide." },
        { title: "Safeguarding From the Start", text: "Working closely with young people comes with duties. They're part of the first stage, not an add-on." },
        { title: "Show Your Work", text: "Assessments, supervised practice and case work, depending on the stage." },
        { title: "A Person Signs It Off", text: "No credential is issued automatically; someone on our academy team reviews each one." },
        { title: "Families Can Check", text: "Every credential can be checked on our verify page." },
      ] },
      { k: "cards", eyebrow: "Who It's For", title: "Who It's For", style: "icon", items: [
        { title: "Independent Advisors", text: "Add a method families can follow and a credential they can check.", icon: "advisor" },
        { title: "School & College Staff", text: "Bring a consistent approach to your guidance conversations.", icon: "school" },
        { title: "Parents", text: "A separate, short Parent Guide helps you support your own child. It's a certificate of completion, not a professional credential.", icon: "family" },
      ] },
      { k: "bullets", eyebrow: "Proof", title: "Built on Our Own Practice", tint: true, items: [
        "The method is the one we use in our UCP and UEP programmes.",
        "Credentials are free: we grow the number of good advisors, not a fee list.",
      ] },
      { k: "faq", title: "Questions Advisors Ask", items: [
        ["What Does It Cost?", "Learning and credentials are free."],
        ["Do I Need a Qualification to Start?", "No. Each stage sets out what you need to show before you move on."],
        ["Can I Run My Own Practice with Lurnable?", "That's where we're heading. Tell us you're interested and we'll keep you updated."],
        ["How Do Families Know a Credential Is Real?", "They can check it on our verify page, using the details on the certificate."],
        ["Is There a Safeguarding Requirement?", "Yes. Safeguarding is part of the first stage, and working with under-18s needs more checks."],
      ] },
      { k: "cta", title: "Learn the Method We Use Every Day", button: { label: "Start Learning", href: "/academy" }, secondary: { label: "Already Have a Credential? Check One", href: "/verify" } },
    ],
  },

  // Governments (from the Institutions & Governments deck, retitled per the founder, 21 Dec 2026).
  // To confirm: FAQ 3 "we don't act as a recruitment agent".
  {
    path: "governments", crumb: "Governments", metaTitle: "Education Strategy for Governments & Education Bodies",
    description: "Education strategy, internationalisation & market entry for governments, awarding bodies and education bodies, from our work in the UK and India since 2005.",
    hero: { eyebrow: "For Governments", title: "Education Strategy That Starts with the Learner",
      lead: "Since 2005 we've helped governments, awarding bodies, colleges, schools and sports bodies plan new programmes, open in new countries and build international partnerships.",
      buttons: [{ label: "Talk to Us", href: "/contact?topic=governments" }] },
    blocks: [
      { k: "cards", eyebrow: "The Questions We're Asked", title: "The Questions We're Asked", items: [
        { title: "Should We Enter This Market?", text: "A new country looks promising on paper. Its rules, students and partners are another matter." },
        { title: "How Do We Go International Properly?", text: "An international office is more than a recruitment target: it needs a policy, people and partners." },
        { title: "Will This Programme Find Its Learners?", text: "A qualification or course can be well designed and still miss what students and employers need." },
      ] },
      { k: "cards", eyebrow: "What We Do", title: "What We Do", style: "icon", tint: true, button: { label: "Talk to Us", href: "/contact?topic=governments" }, items: [
        { title: "Market Entry", text: "Testing demand, regulation and partners before an education provider opens in a new country, with the UK and India our deepest experience.", icon: "globe" },
        { title: "Internationalisation", text: "Designing policies, offices and partnerships so international work is built in, not bolted on.", icon: "building" },
        { title: "Programme Design", text: "Shaping qualifications and courses around what learners and employers need, including sport within the curriculum.", icon: "notes" },
        { title: "New Schools & Colleges", text: "Planning how a new school, college or centre is set up in the UK or India.", icon: "school" },
        { title: "Programme Capability with Governments", text: "Working with government bodies and embassies to build education programmes that last.", icon: "shield" },
      ] },
      SIDES, DATA_AI,
      { k: "steps", eyebrow: "How It Runs", title: "How an Engagement Runs", items: [
        { title: "A First Conversation", text: "What you're trying to achieve and by when." },
        { title: "A Written Scope", text: "What we'll look at, what you'll receive and what it costs." },
        { title: "Evidence First", text: "Data, regulation and the views of the learners you want to reach." },
        { title: "A Plan You Can Act On", text: "Clear options, the trade-offs and a recommended route." },
      ] },
      { k: "text", eyebrow: "Our Work", title: "See What We've Delivered", text: "Eighteen selected engagements across market entry, accreditation, internationalisation, teacher development and sport, each described without naming the client.", link: { label: "Read Our Work", href: "/our-work" } },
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

  // Education Investors. To confirm: FAQ 1 and "supported" in the first proof line.
  {
    path: "investors", crumb: "Education Investors", metaTitle: "For Education Investors: Acquisitions & Builds",
    description: "Advice for investors on education acquisitions in the UK and India, and hands-on help building UK education companies from scratch, team included.",
    hero: { eyebrow: "For Education Investors", title: "Invest in Education with Someone Who Has Built It",
      lead: "We advise investors on buying education businesses and help them build new UK education companies from the ground up, from licences and teams to the first learners.",
      buttons: [{ label: "Talk to Us", href: "/contact?topic=investors" }] },
    blocks: [
      { k: "cards", eyebrow: "The Risks", title: "Where Education Deals Go Wrong", items: [
        { title: "The Numbers Hide the Regulation", text: "Funding rules, registrations and inspection history can matter more than this year's revenue." },
        { title: "Quality Is Hard to See From Outside", text: "Learner outcomes and staff strength rarely show up in a data room." },
        { title: "A New Company Needs More Than Capital", text: "Without the right approvals, partners and people, a well-funded start-up stalls." },
      ] },
      { k: "cards", eyebrow: "How We Help", title: "How We Help", style: "icon", tint: true, button: { label: "Talk to Us", href: "/contact?topic=investors" }, items: [
        { title: "Before You Buy", text: "Looking at a target's provision, compliance, reputation and learners, alongside your financial due diligence.", icon: "eye" },
        { title: "Building From Scratch", text: "Setting up a new UK education company: structure, approvals, partners and the team to run it.", icon: "building" },
        { title: "After the Deal", text: "Helping new owners settle the team, the programmes and the plan for growth.", icon: "up" },
      ] },
      SIDES, { ...DATA_AI, tint: false } as Block,
      { k: "bullets", eyebrow: "Proof", title: "What We've Done", tint: true, items: [
        "Set up a new UK education company for an investor in 2017–18, built its team, and supported its acquisition of a college.",
        "Built UK education companies from scratch.",
        "Worked with UK awarding bodies, colleges and schools, and with education bodies in India, since 2005.",
      ], button: { label: "Read Our Work", href: "/our-work#entry", kind: "ink" } },
      { k: "faq", title: "Questions Investors Ask", items: [
        ["Which Kinds of Education Business Do You Look At?", "Colleges, training providers, schools and education services, mainly in the UK and India."],
        ["Can You Name Past Clients?", "Not on this page. Client work is confidential, and we can talk through relevant experience in a meeting."],
        ["Do You Replace Our Lawyers & Accountants?", "No. We work alongside them on the education side: provision, regulation, people and learners."],
        ["How Is the Work Priced?", "Each engagement is scoped and priced in writing first."],
      ] },
      { k: "cta", title: "Talk to Us Before You Commit", button: { label: "Talk to Us", href: "/contact?topic=investors" }, secondary: { label: "Our Work with Governments", href: "/governments" } },
    ],
  },

  // Hub for the single Home card.
  {
    path: "governments-investors", crumb: "Governments & Investors", metaTitle: "Governments & Education Investors",
    description: "Education strategy and market entry for governments and education bodies, and acquisition and company-build advice for education investors, since 2005.",
    hero: { eyebrow: "Governments & Investors", title: "Twenty Years of Building Education, Not Just Advising on It",
      lead: "Since 2005 we've helped governments and education bodies plan programmes and enter new countries, and helped investors buy and build education companies.",
      buttons: [{ label: "Talk to Us", href: "/contact?topic=governments-investors" }] },
    blocks: [
      { k: "cards", eyebrow: "Choose Your Route", title: "Who Are You?", min: 360, items: [
        { title: "Governments & Education Bodies", text: "Market entry, internationalisation, programme design and new schools & colleges, with the UK and India our deepest experience.", href: "/governments", link: "For Governments", tone: "indigo" },
        { title: "Education Investors", text: "Advice before you buy, hands-on help building a new UK education company, and support after the deal.", href: "/investors", link: "For Education Investors", tone: "gold" },
      ] },
      { k: "text", eyebrow: "Our Work", title: "Eighteen Engagements, No Client Names", text: "From a London school acquisition to British endorsement for diplomas in India, read how each engagement ran and what it delivered.", link: { label: "Read Our Work", href: "/our-work" } },
      { k: "logos", orgs: true },
      { k: "cta", title: "Tell Us What You're Planning", button: { label: "Talk to Us", href: "/contact?topic=governments-investors" } },
    ],
  },

  // Technology
  {
    path: "technology", nav: "/technology", crumb: "Technology", metaTitle: "Our Technology: Lurnable Decision Intelligence & Atri",
    description: "The technology behind Lurnable: our decision method, Atri, the Lurnable Atlas and our own education data, built since 2009 and running on lurnable.ai.",
    hero: { eyebrow: "Our Technology", title: "Technology That Helps Young People Decide, Not Just Search",
      lead: "Searching gives you a thousand options. Deciding means narrowing them to one you can explain. Everything we build is aimed at the second.",
      buttons: [{ label: "See It on lurnable.ai", href: "https://lurnable.ai" }] },
    blocks: [
      { k: "cards", eyebrow: "Why We Built Our Own", title: "Why We Built Our Own", items: [
        { title: "A Quiz Is Not a Decision", text: "A one-off test hands out a list of jobs and stops there." },
        { title: "Facts Go Out of Date", text: "Entry requirements, routes and costs change every year, in every country." },
        { title: "AI Can Sound Sure & Be Wrong", text: "A fluent answer isn't the same as a checked one, especially for a 15-year-old." },
      ] },
      { k: "cards", eyebrow: "What Powers Lurnable", title: "What Powers Lurnable", style: "icon", tint: true, min: 260, button: { label: "See It on lurnable.ai", href: "https://lurnable.ai" }, items: [
        { title: "Lurnable Decision Intelligence (LDI)", text: "Our method for big education and career choices, covering PRISM™, Career Decision Fit™, LIRA™, DECIDE™ and 3-P.", icon: "eye" },
        { title: "Atri", text: "Our AI coach. Atri drafts, nudges and explains; a person approves what matters.", icon: "ai" },
        { title: "Lurnable Atlas", text: "The set of instruments a student completes, from interests and values to how they handle setbacks.", icon: "globe" },
        { title: "Our Own Data", text: "Careers, courses, routes and institutions, built and checked by our team since 2009.", icon: "notes" },
        { title: "lurnable.ai", text: "The engine behind everything: one platform built for schools, colleges, families and advisors.", icon: "screen" },
      ] },
      { k: "cards", eyebrow: "The Frameworks", title: "The Frameworks in One Line Each", intro: "We publish what each framework is for, not how it scores.", min: 200, items: [
        { title: "PRISM™", text: "The dimensions we look at to understand a student." },
        { title: "Career Decision Fit™", text: "How well a career fits a student's evidence." },
        { title: "LIRA™", text: "Our ranking of institutions." },
        { title: "DECIDE™", text: "The steps from an open question to a choice a student can stand behind." },
        { title: "3-P", text: "Purpose, Post-study plans and Place: how we think about studying abroad." },
      ] },
      { k: "panel", eyebrow: "The Numbers Today", title: "The Numbers Today", stats: [{ n: "130", l: "Career Fields" }, { n: "4,200+", l: "Careers, Each Placed in a Field" }, { n: "900+", l: "Approved Routes into Careers" }],
        foot: "We've used our own datasets since 2009 and AI in our work since 2019." },
      { k: "showcase", eyebrow: "On lurnable.ai", title: "Every Big Decision, Read From What They Do", screen: "decide", alt: "A student’s Decisions page in Lurnable",
        body: "Lurnable starts the big decision of each stage, then shows where a student is leaning as they explore, with the school deadline in view.",
        ticks: ["Where They’re Leaning, Across Every Route", "A Person Approves What Matters", "Nothing Decides for Them"] },
      { k: "cards", eyebrow: "Where You'll Find It", title: "Where You'll Find It", items: [
        { title: "Free Tools", text: "Careers, college selectors and calculators for anyone.", href: "https://lurnable.app", link: "lurnable.app" },
        { title: "Schools & Colleges", text: "The full platform, set up for your students and staff.", href: "https://lurnable.ai", link: "lurnable.ai" },
        { title: "Our Programmes", text: "Polymaths, UCP and UEP students use it with their advisor.", href: "/advisory", link: "Our Programmes" },
      ] },
      { k: "faq", title: "Questions About Our Technology", items: [
        ["Is Atri Just a Chatbot?", "No. Atri works inside our own method and data, and a person approves what reaches a student."],
        ["How Do Your Frameworks Work?", "We publish what each one is for. How they score stays ours, so it can't be gamed or copied."],
        ["Where Does Your Data Come From?", "From official sources and from datasets our team has built and checked since 2009. Our data sources page on lurnable.app lists the official ones."],
        ["Does a Computer Decide My Child's Future?", "No. The technology organises evidence. People, starting with the student, make the decisions."],
      ] },
      { k: "cta", title: "See the Platform for Yourself", button: { label: "See It on lurnable.ai", href: "https://lurnable.ai" } },
    ],
  },

  // How We Use AI: held until the founder confirms (deck note, blocking). Built, not linked, not indexed.
  {
    path: "how-we-use-ai", crumb: "How We Use AI", noindex: true, metaTitle: "How We Use AI: Atri & Our Safeguards",
    description: "How Lurnable uses AI with young people: Atri drafts and a person approves, names are removed before AI sees anything, and safeguarding always comes first.",
    hero: { eyebrow: "Trust", title: "How We Use AI, in Plain Words",
      lead: "AI helps us do careful work for more young people. These are the rules we hold ourselves to, written so a parent, a student or a school leader can check them.",
      buttons: [{ label: "Read Our Privacy Policy", href: "/privacy" }] },
    blocks: [
      { k: "cards", eyebrow: "The Worries We Hear", title: "The Worries We Hear", items: [
        { title: "\"Is a Machine Advising My Child?\"", text: "No. AI drafts; a person decides what reaches your child." },
        { title: "\"Where Does My Child's Information Go?\"", text: "As little as possible leaves us, and never with their name on it." },
        { title: "\"What If My Child Says Something Worrying?\"", text: "That's handled by fixed rules and real people, not by an AI improvising." },
      ] },
      { k: "steps", eyebrow: "Our Rules", title: "Our Rules", tint: true, items: [
        { title: "A Person Approves", text: "Atri's suggestions about a student reach the student or their parents only after an advisor or counsellor has approved them." },
        { title: "Atri Always Says It's an AI", text: "It never pretends to be a person and never uses pressure." },
        { title: "Names Come Out First", text: "Before anything is sent to an AI provider, names, emails, phone numbers and links are removed. School names and support needs are never sent." },
        { title: "No Training on Your Child", text: "We use OpenAI and Anthropic through their business services, which both state are not used to train their models by default. Using approved work to improve Atri would need consent, and a parent's for under-18s." },
        { title: "Facts From Sources", text: "When Atri states a fact, it comes from our data or an official source, with the source and date." },
        { title: "No Work Written for Students", text: "Atri doesn't write essays, statements or assessed work." },
        { title: "No Promises", text: "Atri never promises a place, a grade or a job." },
        { title: "A Record of Every Draft", text: "We keep which AI wrote a draft, what a person changed and why." },
      ] },
      { k: "text", eyebrow: "Safeguarding", title: "Safeguarding Comes First", text: "Every message to Atri is checked for risk before any reply. If something suggests a young person may be at risk, Atri gives a fixed, carefully written response (never one made up on the spot), and the safeguarding contacts are alerted." },
      { k: "cards", eyebrow: "Privacy", title: "Who Sees What", style: "icon", min: 240, tint: true, items: [
        { title: "Assessment Results", text: "Seen by the advisors, counsellors and safeguarding leads who work with the student. Not by every teacher, and not by parents.", icon: "lock" },
        { title: "Atri Conversations", text: "Private to the student and deleted after 12 months.", icon: "ai" },
        { title: "What a Student Browses", text: "Not recorded for under-18s unless they choose to turn it on.", icon: "eye" },
        { title: "Voice", text: "Available from age 13 only. Audio is turned into text and not kept.", icon: "mic" },
      ] },
      { k: "faq", title: "Questions About AI", items: [
        ["Which AI Do You Use?", "Models from OpenAI and Anthropic, chosen for each task. Neither receives your child's name."],
        ["Can I See What Atri Drafted About My Child?", "You'll see what your child's advisor approved and shares with you. Ask us if you'd like to know more."],
        ["Can My Child Use Atri Without an Adult Involved?", "Students can chat with Atri, but suggestions about their choices go through an advisor or counsellor first, and safeguarding checks run on every message."],
        ["Does AI Choose My Child's Career?", "No. It helps organise the evidence. Your child makes the choice, with an advisor."],
        ["How Do I Raise a Concern?", "Contact us and we'll reply."],
      ] },
      { k: "cta", title: "Questions About AI & Your Child?", button: { label: "Contact Us", href: "/contact" } },
    ],
  },

  // Safeguarding (general wording; founder to confirm each point is true for every advisor).
  {
    path: "safeguarding", crumb: "Safeguarding", metaTitle: "Safeguarding at Lurnable",
    description: "How Lurnable keeps young people safe: a Designated Safeguarding Lead, trained advisors, safe online sessions, and a clear way to raise a concern.",
    hero: { eyebrow: "Safeguarding", title: "Keeping Young People Safe Comes First",
      lead: "We work with young people, many of them under 18. This page explains how we keep them safe, the standards every advisor follows, and how to raise a concern.",
      buttons: [{ label: "Raise a Concern", href: "#concern" }] },
    blocks: [
      { k: "cards", eyebrow: "Our Commitments", title: "How We Protect Every Student", style: "icon", min: 240, items: [
        { title: "A Designated Safeguarding Lead", text: "Our Designated Safeguarding Lead oversees every concern and reviews this policy every year. Contact info@lurnable.com.", icon: "shield" },
        { title: "Trained & Checked Advisors", text: "Everyone who works with students completes safeguarding training. Where the law allows, they also have a criminal record check: a DBS check in the UK, or the local equivalent elsewhere.", icon: "person" },
        { title: "Safe Online Sessions", text: "Sessions take place on our platform or an approved video service, never through personal social media or private numbers.", icon: "screen" },
        { title: "Consent & Privacy", text: "For students under 18, a parent or guardian agrees before we start. Personal data is handled under UK GDPR and the Data Protection Act 2018.", icon: "lock" },
      ] },
      { k: "steps", eyebrow: "Code of Conduct", title: "The Standards Every Advisor Follows", tint: true, items: [
        { title: "Professional Boundaries", text: "Advisors keep every conversation focused on the student’s education and career decisions." },
        { title: "Parents Kept Informed", text: "Families of students under 18 receive notes on progress after sessions." },
        { title: "Agreed Channels Only", text: "All contact happens through Lurnable’s platform or approved channels, never in private." },
        { title: "Records Kept Securely", text: "Notes and concerns are recorded, stored securely and seen only by those who need them." },
        { title: "Concerns Always Passed On", text: "If a student shares something worrying, the advisor must pass it to the Safeguarding Lead. It is never kept secret." },
      ] },
      { k: "steps", id: "concern", eyebrow: "Raise a Concern", title: "If You’re Worried About a Student", items: [
        { title: "Tell Us", text: "Email info@lurnable.com with “Safeguarding” in the subject line, or tell your advisor." },
        { title: "We Act Quickly", text: "The Safeguarding Lead reviews every concern promptly and keeps you informed." },
        { title: "We Involve the Right People", text: "Where needed, we refer to local safeguarding services or the police." },
      ] },
      { k: "alerts", items: [
        { title: "In an Emergency", text: "If a young person is in immediate danger, call 999 in the UK, 112 in India, 999 in the UAE or 911 in the US.", tone: "coral" },
        { title: "Someone to Talk To", text: "Young people can call Childline free on 0800 1111 in the UK, or 1098 in India.", tone: "indigo" },
      ] },
      { k: "cards", eyebrow: "Policies", title: "Read the Detail", tint: true, min: 240, items: [
        { title: "Privacy Policy", text: "How we collect and protect personal data.", href: "/privacy", link: "Read" },
        { title: "Terms of Service", text: "The terms for our website and services.", href: "/terms", link: "Read" },
        { title: "Cookie Policy", text: "The cookies we use and why.", href: "/cookies", link: "Read" },
      ] },
      { k: "cta", title: "Questions About Safeguarding?", line: "Our Safeguarding Lead is happy to talk any family or school through how we work.", button: { label: "Email info@lurnable.com", href: "mailto:info@lurnable.com?subject=Safeguarding" } },
    ],
  },
];
