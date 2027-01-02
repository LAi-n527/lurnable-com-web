import type { Page } from "./types";

const BOOK = { label: "Book a Free Consultation", href: "/contact" };
const NO_COMMISSION: [string, string] = ["Do You Take Commissions from Universities?",
  "No, never. We take no commissions or referral fees from universities, so every recommendation is made for your child, not for anyone else."];

/**
 * Page copy. Who We Help, Technology & How We Use AI come from the marketing agent's decks
 * (docs/marketing/copy/lurnable-com, PR 411); programme pages from the approved v2 mockups and the
 * programme agent. Figures follow the claims register in that README.
 */
export const PAGES: Page[] = [
  // ───────────────────────── About
  {
    path: "about", nav: "/about", crumb: "About", metaTitle: "About Lurnable",
    description: "Lurnable is a decision intelligence company for education and careers, helping students, families, schools and colleges decide with evidence since 2005.",
    hero: { eyebrow: "About Lurnable", title: "Helping Every Young Person Choose a Future That Fits Who They Are",
      lead: "Lurnable is a decision intelligence company for education & careers. We combine experienced advisors with our own technology so students, families, schools & colleges can make big decisions with evidence, one step at a time.",
      buttons: [BOOK, { label: "Our Programmes", href: "/advisory", kind: "ghost" }] },
    blocks: [
      { k: "timeline", eyebrow: "Our Story", title: "Twenty Years of Better Decisions", items: [
        { year: "2005", title: "Advising Institutions, Governments & Organisations", text: "Education Strategy, Internationalisation & Market Entry Across the UK, India & Beyond" },
        { year: "2006", title: "Students & Families Join", text: "We Began Guiding Students & Families Through Their Own Education & Career Decisions" },
        { year: "2009", title: "Our First Decision Platform", text: "MonkeyBaba, the First Version of Our Platform, Started Building Our Own Data", tone: "gold" },
        { year: "2019", title: "Decision Intelligence with AI", text: "Our AI Research Began with UCL EDUCATE, Later Backed by Innovate UK", tone: "coral" },
        { year: "Today", title: "One Method, Every Setting", text: "Personal Advisory, lurnable.ai for Schools & Colleges, & Free Decision Tools, All Built on Lurnable Decision Intelligence", tone: "lime" },
      ] },
      { k: "atri" },
      { k: "cards", eyebrow: "What We Do", title: "Advisory, Technology & Free Tools", tint: true, items: [
        { title: "Personal Advisory", text: "Polymaths, UCP & UEP: Advisor-Led Programmes That Take Students from Exploring to Deciding to Applying", href: "/advisory", link: "Our Programmes", tone: "gold" },
        { title: "Technology for Schools & Colleges", text: "lurnable.ai Brings Guidance Every Student Uses, with Evidence for the Gatsby Benchmarks, NEP 2020 & More", href: "https://lurnable.ai", link: "Visit lurnable.ai", tone: "indigo" },
        { title: "Free Decision Tools", text: "College Selectors, Chances Calculators, Careers & Guides on lurnable.app", href: "https://lurnable.app", link: "Visit lurnable.app", tone: "coral" },
      ] },
      { k: "cards", eyebrow: "How We Work", title: "Three Promises", style: "icon", items: [
        { title: "Evidence, Not Guesswork", text: "Every Suggestion Shows What It Rests on & What Counts Against It, Using Official, Dated Data", icon: "eye" },
        { title: "One Step at a Time", text: "Big Choices Are Broken into Small Tasks a Student Can Do This Week", icon: "calendar" },
        { title: "People Decide", text: "Atri Drafts & Nudges, an Advisor or Counsellor Approves, & Students Reflect Before Parents Respond", icon: "person" },
      ] },
      { k: "logos", supported: true },
      { k: "platforms", title: "Where to Find Us" },
      { k: "cta", title: "Talk to Us", line: "Families, schools, colleges & partners: start with a free consultation.", button: BOOK },
    ],
  },

  // ───────────────────────── Advisory
  {
    path: "advisory", nav: "/advisory", crumb: "Advisory", metaTitle: "Personal Advisory: Polymaths, UCP & UEP",
    description: "Three advisory programmes for ages 12 and up: explore with Polymaths, decide with UCP, and apply to university with UEP. Book a free consultation.",
    hero: { eyebrow: "Personal Advisory", title: "Personal Advisory for Every Big Decision",
      lead: "Three programmes, one journey: explore, decide, then prove it. Each one pairs an experienced advisor with our platform, so your child moves forward one step at a time, with evidence behind every choice.",
      buttons: [BOOK, { label: "Compare Programmes", href: "#compare", kind: "ghost" }] },
    blocks: [
      { k: "route", eyebrow: "Which Programme Fits?", title: "Start Where Your Child Is", items: [
        { chip: "Explore", title: "Polymaths", age: "12+", text: "Curious About Lots of Things & Not Ready to Choose?", href: "/polymaths", link: "About Polymaths", tone: "indigo" },
        { chip: "Decide", title: "UCP · Ultimate Career Pathway", age: "13+", text: "Unsure Which Subjects, Courses or Careers Fit?", href: "/ucp", link: "About UCP", tone: "gold" },
        { chip: "Prove", title: "UEP · Ultimate Education Pathway", age: "15+", text: "Know the Direction & Aiming High for University?", href: "/uep", link: "About UEP", tone: "coral" },
      ] },
      { k: "table", id: "compare", eyebrow: "Side by Side", title: "Compare the Programmes", cols: ["Polymaths", "UCP", "UEP"], rows: [
        ["Best For", "Exploring Many Subjects, No Pressure Yet", "Choosing a Direction", "Applying to University"],
        ["Ages", "12+", "13+", "15+"],
        ["Length", "Up to Three Years", "12+ Weeks", "One Year, or Two"],
        ["Time", "A 60-Minute Session Every Fortnight + 1–2 Hours", "A 45-Minute Session a Week + 1–2 Hours of Activities", "Intensive, Planned Around Your Child’s Academic Calendar"],
        ["You Leave With", "Project Folios, Skills Credentials & Career Exposure", "Clear Decisions on Careers, Subjects, Courses & Countries", "An Authentic Signature Project, a Published Outcome & Applications That Tell One Story"],
        ["Price", "£1,500 a Year", "£950", "£2,000 One Year, or £1,500 a Year Over Two"],
      ] },
      { k: "showcase", eyebrow: "Built Into Every Programme", title: "An Advisor, a Platform & Atri", screen: "atri", alt: "Atri asking a question on a student’s personal statement",
        body: "Every programme pairs an experienced advisor with Lurnable. Atri asks questions between sessions, and the advisor approves every one.",
        ticks: ["Advisor-Approved Questions", "Progress You Can See", "Your Child Decides"] },
      { k: "cards", eyebrow: "Every Programme Includes", title: "The Same Care, Whichever You Choose", style: "icon", items: [
        { title: "An Experienced Advisor", text: "Regular Sessions, with Notes Shared After Each One", icon: "person" },
        { title: "The Lurnable Platform", text: "Activities, Projects & Progress in One Place", icon: "screen" },
        { title: "Atri Between Sessions", text: "Lurnable's AI Coach Nudges & Explains; Your Advisor Approves", icon: "ai" },
        { title: "A Clear Proposal & Invoice", text: "Everything Set Out in Writing Before You Agree", icon: "notes" },
        { title: "Milestones You Can See", text: "Badges, Certificates & Interim Insight Reports", icon: "award" },
        { title: "Evidence Behind Every Choice", text: "Lurnable Decision Intelligence, in Plain Words", icon: "eye" },
      ] },
      { k: "panel", eyebrow: "Fees", title: "Clear Prices, No Surprises",
        text: "The consultation is free. After it, you receive a Proposal & Invoice for the programme you choose, setting out exactly what’s included. Specialist experts are optional extras.", button: BOOK },
      { k: "faq", title: "Questions Parents Ask", items: [
        ["Which Programme Should We Start With?", "Book the free consultation. We’ll recommend one programme, or tell you honestly if none fits yet."],
        ["Can My Child Move from One Programme to the Next?", "Yes. Each builds on the last, so evidence and projects carry straight across."],
        ["Is It All Online?", "Yes. Sessions are online, so families join from the UK, India, the UAE and beyond."],
        ["Who Are the Advisors?", "Experienced Lurnable advisors trained in our method. Atri helps between sessions; an advisor approves everything."],
        NO_COMMISSION,
      ] },
      { k: "cta", title: "Not Sure Which Fits?", line: "Tell us where your child is now. We’ll recommend one programme, or tell you honestly if none fits yet.", button: BOOK },
    ],
  },

  // ───────────────────────── UCP
  {
    path: "ucp", nav: "/advisory", crumb: "UCP", metaTitle: "UCP: Ultimate Career Pathway, Ages 13+",
    description: "A 12+ week advisory programme for students aged 13 and up who aren’t sure which subjects, courses or careers suit them. £950, with a free consultation first.",
    hero: { eyebrow: "UCP · Ultimate Career Pathway", title: "Find the Careers That Fit, with Evidence",
      lead: "An advisory programme of 12 weeks or more for students who aren’t sure which subjects, courses or careers suit them. They discover who they are, explore their options one at a time, test a direction with a real project, and finish with clear decisions the whole family can act on.",
      buttons: [BOOK, { label: "See How It Works", href: "#how", kind: "ghost" }],
      glance: [["For", "Ages 13+"], ["Length", "12+ Weeks"], ["Time", "One 45-Minute Advisor Session & 1–2 Hours of Activities a Week"], ["You Get", "Clear Decisions, with the Evidence"], ["Price", "£950"]] },
    blocks: [
      { k: "cards", eyebrow: "What You Leave With", title: "Decisions You Can Stand Behind", intro: "Instead of a test result, clear decisions backed by evidence gathered week by week and explained in plain words.", items: [
        { chip: "Decision 1", title: "Your Path", text: "Employment, Entrepreneurship or Research: the Route That Suits How Your Child Wants to Live & Work" },
        { chip: "Decision 2", title: "Your Career Fields", text: "The Career Fields That Fit Best, Using Career Decision Fit™, with the Evidence for & Against", href: "/ucp/your-career-fields", link: "See What’s Inside" },
        { chip: "Decision 3", title: "Your Subjects & Courses", text: "Which Subjects to Keep, Which Courses They Lead To, & How They Combine" },
        { chip: "Decision 4", title: "Your Universities & Countries", text: "Where to Study, Chosen with the 4-P Method: Purpose, Post-Study Plans, Place & Preparation" },
        { chip: "Evidence", title: "Your Validation Projects", text: "Real Projects That Tested Each Option Before Your Child Committed" },
        { chip: "Next Steps", title: "Your Profile-Building Plan", text: "What to Do Next Term by Term: Activities, Skills & Applications" },
      ] },
      { k: "steps", id: "how", eyebrow: "How It Works", title: "How UCP Works, Step by Step", items: [
        { chip: "Step 1", title: "Free Consultation & Fit Check", text: "A short form about your child’s background and ambitions, then a free call to check UCP is right.", tone: "lime" },
        { chip: "Step 2", title: "Proposal & Invoice, Then Onboarding", text: "You receive a Proposal & Invoice. Once you’re in, the programme is built around your child’s background and goals.", tone: "lime" },
        { chip: "Every Week", title: "A Session & a Task", text: "A 45-minute session with your advisor, one Lurnable Atlas activity, and a task, idea, short research or skill project. Session notes are shared after each call.", tone: "indigo" },
        { chip: "Phase 1", title: "Mirrors: Who Your Child Is", text: "Interests, values, work style, motivation and resilience. Your advisor turns the results into a subject-by-subject and interdisciplinary analysis.", tone: "indigo" },
        { chip: "Phase 2", title: "Windows: Where It Could Lead", text: "Subject workbooks explore where each subject leads, and how subjects combine.", tone: "indigo" },
        { chip: "Validation", title: "Projects That Test Each Option", text: "Real projects test the leading careers, courses, universities and countries before anyone commits.", tone: "gold" },
        { chip: "Milestones", title: "Progress You Can See", text: "A badge or certificate and an interim insight report at each milestone.", tone: "gold" },
        { chip: "Final", title: "Your Decisions & Plan", text: "Path, career fields, subjects, courses, universities and countries, with the evidence, a profile-building plan and a certificate.", tone: "lime" },
      ] },
      { k: "showcase", eyebrow: "Between Sessions", title: "Every Decision, Tracked in One Place", screen: "decide", alt: "A student’s Decisions page in Lurnable",
        body: "Your child works in Lurnable between sessions. Their decisions, the evidence behind them and the next deadline are always in one place.",
        ticks: ["Where They’re Leaning, Across Every Route", "Deadlines in View", "Nothing Decides for Them"] },
      { k: "cards", eyebrow: "Why UCP Is Different", title: "More Than a Careers Test", min: 240, items: [
        { title: "Evidence, Not Guesswork", text: "Every Suggestion Shows What It Rests on & What Counts Against It" },
        { title: "Tested Before Chosen", text: "A Real Project Checks the Direction Before Your Child Commits" },
        { title: "A Person Decides", text: "Your Advisor Approves Everything; Your Child Decides, with Reasons Written Down" },
        { title: "Made for Your Country", text: "Routes, Subjects & Qualifications for the UK, India & the UAE" },
      ] },
      { k: "fit", eyebrow: "Is It Right for You?", title: "Who UCP Is For",
        yes: ["Your Child Is Unsure Which Subjects, Courses or Careers Suit Them", "You Want a Decision Built on Evidence, Not on What Friends or Rankings Say", "You Want a Clear, Written Plan at the End"],
        no: [{ text: "You want someone to choose for your child. We help them choose for themselves." }, { text: "Your child already knows their direction and is applying.", link: { label: "UEP suits them better.", href: "/uep" } }] },
      { k: "panel", eyebrow: "One Price", title: "£950 for the Full Programme",
        text: "It covers everything above, with your advisor throughout. After the free consultation you receive a Proposal & Invoice that sets out exactly what’s included.", button: BOOK },
      { k: "faq", title: "Questions Parents Ask", items: [
        ["Who Runs the Programme?", "An experienced Lurnable advisor runs it. Atri, Lurnable's AI Coach, drafts and nudges between sessions; the advisor approves everything before you see it."],
        ["How Much Time Does It Take Each Week?", "One 45-minute session with your advisor each week, plus one to two hours of activities."],
        ["Can We Do It from Outside the UK?", "Yes. Sessions are online, and routes are adapted for the UK, India and the UAE."],
        ["What Happens After the Programme?", "You keep the report and plan. Students applying to university can continue into UEP."],
        ["Is the Consultation Really Free?", "Yes. The consultation is free; the programme is paid, and the price is shown above."],
        NO_COMMISSION,
      ] },
      { k: "cta", title: "See What UCP Could Do for Your Child", line: "£950 · 12+ weeks · ages 13+. Start with a free consultation.", button: BOOK },
    ],
  },

  // ───────────────────────── UCP outcome: Your Career Fields
  {
    path: "ucp/your-career-fields", nav: "/advisory", crumb: "Your Career Fields", metaTitle: "UCP: Your Career Fields",
    description: "In UCP, your child leaves with three to five career fields that fit, each with the evidence for and against it and the routes in.",
    hero: { eyebrow: "UCP · Decision 2", title: "Your Career Fields",
      lead: "Not one job title, but the three to five career fields that fit your child best, each with the evidence for it, what counts against it, and the routes in, so they can choose with confidence and change course later without starting again.",
      buttons: [BOOK, { label: "Back to UCP", href: "/ucp", kind: "ghost" }] },
    blocks: [
      { k: "example", eyebrow: "An Example", title: "What Your Child Receives", note: "Example Student, Not Real Data", items: [
        { title: "Environmental Engineering", fit: "Strong Fit", tone: "indigo", forText: "Loved the river clean-up project; strong in maths & geography.", against: "No hands-on lab work yet." },
        { title: "Urban Planning", fit: "Good Fit", tone: "gold", forText: "Cares about how places shape lives; enjoys design.", against: "Prefers fast results; planning moves slowly." },
        { title: "Data & Climate Science", fit: "Worth Testing", tone: "coral", forText: "Quick with data; curious about climate.", against: "Not yet tested with a real project." },
      ] },
      { k: "steps", eyebrow: "How We Get There", title: "From Evidence to a Shortlist", items: [
        { title: "Lurnable Atlas", text: "Activities in Mirrors and Windows build your child’s PRISM™ profile." },
        { title: "Subject Analysis", text: "Your advisor maps each subject and how they combine." },
        { title: "Career Decision Fit™", text: "The evidence is matched against 130 career fields, including new and unusual ones." },
        { title: "Tested for Real", text: "The leading field is tested with a validation project." },
      ] },
      { k: "bullets", eyebrow: "Inside This Decision", title: "Everything You Receive", tint: true, items: [
        "A shortlist of 3–5 career fields, ranked, with a plain-words reason for each",
        "The evidence for and against each field, and what would need to change",
        "The roles inside each field, familiar jobs alongside new and up-and-coming ones",
        "University, college, apprenticeship and work routes for your country",
        "A project to test the top choice, set by your advisor and reviewed together",
      ] },
      { k: "cta", title: "See What UCP Could Do for Your Child", line: "£950 · 12+ weeks · ages 13+.", button: BOOK, secondary: { label: "Back to UCP", href: "/ucp" } },
    ],
  },

  // ───────────────────────── UEP
  {
    path: "uep", nav: "/advisory", crumb: "UEP", metaTitle: "UEP: Ultimate Education Pathway, Ages 15+",
    description: "For students aged 15 and up applying to university: one core area, a Signature Project, a published outcome and applications that are genuinely theirs.",
    hero: { eyebrow: "UEP · Ultimate Education Pathway", strike: ["Build a", "Profile"], title: "Universities Remember",
      lead: "Universities don’t remember a list of activities done for the sake of it. They remember a person. UEP helps your child build from who they already are: one area they genuinely care about, a Signature Project that grows from it, and something real they publish. It’s an authentic story, not a checklist.",
      buttons: [BOOK, { label: "See How It Works", href: "#how", kind: "ghost" }],
      glance: [["For", "Ages 15+, Applying to University, UK & Worldwide"], ["Length", "One Intensive Year, or Two"], ["Time", "Intensive, Planned Around Your Child’s Academic Calendar"], ["You Get", "A Signature Project, a Published Outcome & Strong Applications"], ["Price", "£2,000 One Year, or £1,500 a Year Over Two"]] },
    blocks: [
      { k: "cards", eyebrow: "What You Leave With", title: "Proof, Not Promises", intro: "Every piece connects to who your child is, so their application tells one true story.", items: [
        { chip: "Focus", title: "Your Core Area", text: "The One Area Your Child Goes Deep In, Chosen from Their Evidence" },
        { chip: "Centrepiece", title: "Your Signature Project", text: "A Serious, Self-Directed Project, Often Built from Smaller Projects, Planned in Nine Stages" },
        { chip: "Proof", title: "Your Published Outcome", text: "A Book, a Research Article, a Product or a Start-Up: Something Real Others Can See" },
        { chip: "Profile", title: "Your Profile", text: "Super-Curriculars, Competitions & Skills That Grow from the Core Area, Never Added Just to Fill a List" },
        { chip: "Applications", title: "Your Applications", text: "A Shortlist Chosen with LIRA™ & 4-P, & Personal Statement Coaching That Keeps Every Word Their Own" },
        { chip: "Final Choice", title: "Your Offers & Decision", text: "Offers Compared Side by Side, So the Final Choice Fits Who Your Child Is" },
      ] },
      { k: "steps", id: "how", eyebrow: "How It Works", title: "How UEP Works, Step by Step", items: [
        { chip: "Step 1", title: "Free Consultation & Fit Check", text: "UEP is demanding, so we check it’s right for your child before anyone commits.", tone: "lime" },
        { chip: "Step 2", title: "Proposal & Invoice, Then Onboarding", text: "Choose one intensive year or two. The programme is built around your child’s goals.", tone: "lime" },
        { chip: "Core Area", title: "Choose Where to Go Deep", text: "From their interests and evidence, your child picks one core area. UCP results feed straight in.", tone: "indigo" },
        { chip: "Signature Project", title: "Nine Stages, from Idea to Impact", text: "Plan, research, build and reflect, with smaller projects feeding the main one.", tone: "indigo" },
        { chip: "Published Outcome", title: "Make It Public", text: "Publish a book, an article, a product or a start-up, with proof it happened.", tone: "gold" },
        { chip: "Profile", title: "Build the Rest of the Story", text: "Only what grows from the core area: super-curriculars, competitions and recognition that tell the same story.", tone: "gold" },
        { chip: "Applications", title: "Apply with Confidence", text: "We help your child build a shortlist that fits and coach them on the personal statement. We coach; we never write.", tone: "coral" },
        { chip: "Final", title: "Offers & Decision", text: "Compare offers and choose, with the same evidence that started the journey.", tone: "lime" },
      ] },
      { k: "showcase", eyebrow: "Coached, Never Written", title: "Atri Asks Questions, & Never Writes for Them", screen: "atri", alt: "Atri asking a question on a student’s personal statement",
        body: "On the personal statement, Atri asks the question that makes your child think harder. A teacher or advisor approves every question first.",
        ticks: ["Every Question Approved First", "Your Child Is the Only Person Who Writes", "Every Version Kept"] },
      { k: "cards", eyebrow: "Why UEP Is Different", title: "More Than Admissions Help", min: 240, items: [
        { title: "Authentic Over Box-Ticking", text: "One True Story, Built from Who Your Child Is, Beats a Long List of Unrelated Achievements" },
        { title: "Real Work, Real Proof", text: "A Signature Project & a Published Outcome Universities Can Verify" },
        { title: "Coached, Never Written", text: "Every Word in Every Application Stays Your Child’s Own" },
        { title: "Fit Over Prestige", text: "We Look for the Course, University & Country That Fit, Not Just the Famous Name" },
      ] },
      { k: "fit", eyebrow: "Is It Right for You?", title: "Who UEP Is For",
        yes: ["Your Child Knows the Area They Love & Wants to Go Further", "They’re Ready to Commit Real Time to a Serious Project", "They Want Strong Applications That Are Genuinely Theirs"],
        no: [{ text: "Your child isn’t sure of their direction yet.", link: { label: "UCP comes first.", href: "/ucp" } }, { text: "You want someone to write applications for them. We don’t." }, { text: "We don’t promise admissions results; we promise the work that earns them." }] },
      { k: "panel", eyebrow: "Two Ways to Do It", title: "Choose Your Pace", items: [
        { title: "One Year · £2,000", text: "Everything in One Focused Year, Ideal When Applications Are Close", chip: "Intensive" },
        { title: "Two Years · £1,500 a Year", text: "The Same Ground, Spread Out, for a Deeper Project & More Time to Publish", chip: "Steady" },
      ], foot: "After the free consultation you receive a Proposal & Invoice setting out exactly what’s included. Specialist experts are optional extras.", button: BOOK },
      { k: "faq", title: "Questions Parents Ask", items: [
        ["Do You Guarantee a Place at a Top University?", "No. Nobody honestly can. We help your child do the work that makes a strong application, and choose places that fit."],
        ["Will You Write the Personal Statement?", "No. We coach, give feedback and ask the right questions. The words stay your child’s."],
        ["What Counts as a Published Outcome?", "A book, a research article, a product, a start-up or another public piece of work, agreed with your advisor."],
        ["Can My Child Join After UCP?", "Yes. UCP’s decisions and evidence feed straight into choosing the core area."],
        NO_COMMISSION,
        ["Which Countries Do You Cover?", "The UK, the US, India, Europe and beyond, chosen with our 4-P method: purpose, post-study plans, place and preparation."],
      ] },
      { k: "cta", title: "Start with a Conversation", line: "Tell us about your child’s interests and we’ll show you whether UEP fits.", button: BOOK },
    ],
  },

  // ───────────────────────── Polymaths (programme agent's approved design)
  {
    path: "polymaths", nav: "/advisory", crumb: "Polymaths", metaTitle: "Polymaths: Real Problems, Many Subjects, Ages 12+",
    description: "A three-year programme for curious students aged 12 and up: real-world problems, methods to solve them, people who do the work, and skills credentials.",
    hero: { eyebrow: "Personal Advisory · Explore", title: "Polymaths", tagline: "Real-World Problems. Many Subjects. Many Careers.",
      lead: "A three-year programme for curious students aged 12 and up. They tackle real problems, learn the methods to solve them, meet people who do the work, and earn skills credentials along the way.",
      buttons: [BOOK, { label: "See How It Works", href: "#how", kind: "ghost" }],
      glance: [["For", "Ages 12+"], ["Length", "Up to Three Years"], ["Rhythm", "A 60-Minute Advisor Session Every Fortnight, Plus 1–2 Hours Between"], ["You Get", "Folios, Skills Credentials & Year Certificates"], ["Price", "£1,500 a Year"]] },
    blocks: [
      { k: "text", eyebrow: "Why Polymaths", title: "Start From the Problem, Not the Subject",
        text: "The world’s biggest problems, like climate, health, cities and AI, don’t fit inside one school subject. Polymaths starts from the problem, then brings in the subjects and methods needed to work on it. And most young people pick their future from a short list of familiar jobs: half of girls and 44% of boys across OECD countries expect to work in one of just ten jobs (OECD, The State of Global Teenage Career Preparation, 2025). Polymaths widens that list early, with no pressure to choose.",
        link: { label: "Read the OECD Report", href: "https://www.oecd.org/en/publications/the-state-of-global-teenage-career-preparation_d5f8e3f2-en.html" } },
      { k: "cards", eyebrow: "How It Works", title: "Every Term, Four Steps", style: "icon", min: 230, items: [
        { title: "Meet the Problem", text: "Each Term Starts with One Real-World Problem", icon: "globe" },
        { title: "Learn the Methods", text: "Short Self-Paced Modules on lurnable.ai Teach a Method, Such as Asking Better Questions, Creative Thinking, Working with Data or Design Thinking", icon: "notes" },
        { title: "Build a Project", text: "Students Make Something Real (Research, a Model, a Design or an Experiment) with Their Advisor’s Guidance", icon: "briefcase" },
        { title: "Show & Reflect", text: "Students Present Their Work, Earn a Folio & Record What Drew Them In", icon: "mic" },
      ] },
      { k: "text", eyebrow: "The Rhythm", title: "A 60-Minute Session Every Fortnight",
        text: "A 60-minute session with an advisor every fortnight, about 18 a year, plus 1–2 hours of self-paced work between sessions." },
      { k: "years", eyebrow: "Three Years, Three Stages", title: "Explore, Build, Then Prove", intro: "Each year builds on the last.", items: [
        { tone: "indigo", kicker: "Year 1", chip: "Explore", title: "Notebook", groups: [{ label: "Problems", chips: ["Our Planet", "People & Society", "Machines & AI"] }, { label: "Methods", text: "Asking Better Questions, Creative Thinking, Thinking Like a Scientist, Working with Data" }], foot: "Ends with an Independent Project on the Student’s Own Question" },
        { tone: "gold", kicker: "Year 2", chip: "Build", title: "Workshop", groups: [{ label: "Problems", chips: ["Health", "Future Cities", "Money & Enterprise"] }, { label: "Methods", text: "Design Thinking, Systems Thinking, Coding Basics" }], foot: "Ends with a Real Brief from a Real Organisation" },
        { tone: "coral", kicker: "Year 3", chip: "Prove", title: "Masterwork", groups: [{ label: "Focus", chips: ["A Problem the Student Chooses"] }, { label: "One Public Project", text: "Framed, Made, Then Published or Presented to a Real Audience" }], foot: "Can Continue into University Applications" },
      ] },
      { k: "cards", eyebrow: "Running Through Every Year", title: "Three Threads in Every Term", style: "icon", min: 300, items: [
        { title: "AI as a Tool", text: "Students Use AI in Every Project, Check What It Gets Wrong & Say How They Used It", icon: "ai" },
        { title: "Speaking & Presenting", text: "Every Term Ends with a Presentation, Growing More Confident & More Public Each Year", icon: "mic" },
        { title: "Real-World Experience", text: "Workplace Visits, Tasters & Work Experience Are Part of the Programme, Not an Extra", icon: "briefcase" },
      ] },
      { k: "panel", eyebrow: "Out Into the Real World", title: "From a First Visit to Real Work Experience", items: [
        { title: "Year 1", text: "A Workplace Visit & a Taster Day" },
        { title: "Year 2", text: "A Visit, a Taster in a New Industry & 2–5 Days of Work Experience or Shadowing", chip: "From Age 14" },
        { title: "Year 3", text: "A Visit, a University or College Taster & 5–10 Days of Work Experience" },
      ], stats: [{ n: "27", l: "Careers Met" }, { n: "15+", l: "Industries" }, { n: "All 8", l: "Worlds of Work" }],
        foot: "Over three years, students meet 27 careers and at least 15 industries across all 8 Worlds of Work." },
      { k: "cards", eyebrow: "What Students Earn", title: "Evidence of Real Work", intro: "Credentials sit alongside qualifications, not in place of them.", style: "icon", items: [
        { title: "Folios", text: "One per Term, Showing the Brief, the Work, the Evidence & the Reflection", icon: "folder", tone: "gold" },
        { title: "Skills Credentials", text: "Earned by Using a Method in a Real Project & Signed Off by the Advisor: 11 Method Credentials, Plus 3 Built Across the Years (AI as a Tool, Speaking & Presenting, & Real-World Experience)", icon: "award", tone: "indigo" },
        { title: "Year Certificates", text: "Notebook, Workshop & Masterwork, Each Covering Several Projects", icon: "certificate", tone: "coral" },
      ] },
      { k: "text", eyebrow: "The Lurnable Passport", title: "Everything Kept in One Place", text: "Everything is kept in the student’s Lurnable Passport, ready for personal statements, interviews and applications." },
      { k: "route", eyebrow: "Who It’s For & When to Join", title: "For Curious Students Who Like More Than One Thing", intro: "Curious students aged 12 and up who enjoy more than one subject, or haven’t found their thing yet.", items: [
        { chip: "Join at Year 1", title: "From Age 12", text: "Start with Notebook & Explore Widely", tone: "indigo" },
        { chip: "Join at Year 2", title: "At 14–15", text: "A Short Bridge Covers the Year 1 Basics, Then the Full Workshop Year", tone: "gold" },
        { chip: "Afterwards", title: "UCP, Then UEP", text: "The Ultimate Career Pathway (UCP) for Career Direction, Then the Ultimate Education Pathway (UEP) for University Applications; the Record Carries Across", href: "/ucp", link: "About UCP", tone: "coral" },
      ] },
      { k: "faq", title: "Questions Parents Ask", items: [
        ["Is It in Place of School?", "No. It runs alongside school: an hour with an advisor every fortnight, plus project time."],
        ["Does My Child Need to Know What They Want to Do?", "No. Polymaths is for exploring, with no pressure to choose."],
        ["What Do They Actually Make?", "Real projects every term, such as research, models, designs, experiments and presentations, kept as folios."],
        ["Who Arranges Visits & Work Experience?", "Anyone can: the school, family contacts or Lurnable’s partners. The advisor helps when nothing is in place."],
        ["Can They Join Later?", "Yes. At 14–15 they can start in Year 2 through the Bridge."],
      ] },
      { k: "cta", title: "Start with a Conversation", line: "Tell us about your child’s interests and we’ll show you how Polymaths would work for them.", button: BOOK },
    ],
  },
];
