import type { Page, Case } from "./types";

/**
 * Source: the founder's "Case Studies – Lurnable" document (21 Dec 2026).
 * Founder rules: never name a client; no downloadable reports; consultancy-style write-up.
 * Every outcome below is restated from that document, never added to.
 */

const TALK = { label: "Talk to Us", href: "/contact?topic=governments-investors" };

export const ENTRY_INVESTMENT: Case[] = [
  { title: "UK Education Investment Assessment", client: "Private Investor", where: "UK", time: "5 Months",
    situation: "An investor from India wanted to know where to put capital in UK education: independent schools, language schools, student accommodation or education technology.",
    approach: "Primary and secondary research on schools for sale, projected returns for each shortlisted school, and site visits to test growth potential on the ground.",
    impact: "A complete, visit-tested view of the UK market, giving the investor a clear basis for the next move.", tone: "indigo" },
  { title: "Independent School Acquisition, London", client: "Private Investor", where: "UK", time: "3 Months",
    situation: "An investor from India needed the right independent school to buy, with room to expand, boarding provision and strong student security.",
    approach: "Screened a wide set of school properties against the investor's long-term goals, real estate value and student welfare, working alongside the investor at each stage.",
    impact: "Acquisition completed, meeting every requirement the investor set.", tone: "gold" },
  { title: "British School Franchise Feasibility, India", client: "British Primary School", where: "UK & India", time: "3 Months",
    situation: "A British primary school was weighing whether to offer its brand and model in India as a franchise.",
    approach: "Mapped target markets, opportunities and threats, and set out how to reduce the main risks.",
    impact: "A scoping document with an implementation method, ready for the school to act on when the timing is right.", tone: "coral" },
  { title: "Offshore Campus Entry, UK", client: "FE College", where: "India to UK", time: "Ongoing",
    situation: "An Indian institution wanted to open a UK branch campus for further education.",
    approach: "Tested viability, location and course mix, including British diplomas and degrees offered with UK partners.",
    impact: "A staged plan for the campus, covering approvals, partnerships and implementation.", tone: "indigo" },
  { title: "British Degrees for an Indian EdTech Platform", client: "EdTech Start-Up", where: "India", time: "3 Months",
    situation: "A government-approved education start-up wanted to offer British degrees online and at its partner campuses.",
    approach: "Assessed the routes available and how to put them into practice across the platform and its campuses.",
    impact: "A strategic partnership proposal with a clear delivery model for online and on-campus study.", tone: "gold" },
];

export const PARTNERSHIPS: Case[] = [
  { title: "British Endorsement for Vocational Diplomas", client: "Vocational Institution", where: "India & UK", time: "1 Year",
    situation: "A premium vocational institution wanted British endorsement for its diploma programmes.",
    approach: "Brought each programme up to the standards of British awarding bodies, then took them through validation.",
    impact: "Programmes validated and endorsed by British awarding bodies, so graduates hold a British diploma recognised for further study in the UK and beyond.", tone: "indigo" },
  { title: "UK-Approved Robotics Certification", client: "Robotics Training Company", where: "India & UK", time: "3 Months",
    situation: "A robotics training company wanted its programme recognised as a UK-approved certificate.",
    approach: "Aligned the curriculum, design and delivery with a British awarding body's standards, and brokered a partnership with an international coding company.",
    impact: "Programme endorsed by a British awarding body and now delivered in India and the UK, alongside a British coding certification.", tone: "coral" },
  { title: "Online British Diploma Delivery", client: "Education Services Business", where: "India", time: "3 Months",
    situation: "An education services business wanted to deliver British diplomas online.",
    approach: "Reviewed the British diplomas and awarding bodies available, and tested which courses could move to online delivery.",
    impact: "Online delivery model designed, partnership with British institutions brokered, and its execution managed.", tone: "gold" },
  { title: "UK Partnerships for Engineering Colleges", client: "Private FE College", where: "India & UK", time: "3 Months",
    situation: "Private engineering colleges in India wanted programmes and opportunities with institutions abroad.",
    approach: "Mapped collaboration routes with British awarding bodies, industry and internship providers.",
    impact: "Partnerships established with leaders in the UK degree-awarding sector.", tone: "indigo" },
  { title: "Partner Search for UK Institutions in India", client: "UK Schools, Colleges & Universities", where: "UK & India", time: "3 to 9 Months",
    situation: "Independent schools, summer schools, football academies, FE colleges and universities in the UK each wanted the right partner in India.",
    approach: "Matched partners on each client's vision, culture, community focus and impact areas.",
    impact: "Partnerships built for student and teacher exchange, with benefits for both communities.", tone: "coral" },
];

export const INTERNATIONALISATION: Case[] = [
  { title: "Central International Students Office", client: "Private School Group", where: "India", time: "9 Months",
    situation: "One of India's leading private school groups wanted a single international office serving all its campuses.",
    approach: "Interviewed key stakeholders, wrote the recruitment policies and operating documents, and helped recruit and train the office's staff.",
    impact: "A fully working office now recruiting students from Nepal, Kenya, Singapore, the UAE and Malaysia.", tone: "indigo" },
  { title: "British Teacher Recruitment", client: "International School", where: "UK to India", time: "1 Year",
    situation: "IB and Cambridge schools in India needed qualified British teachers committed for one to two years.",
    approach: "Profiled roles with school leaders, then handled screening, interviews, contracts and the documentation foreign nationals need to work in India.",
    impact: "Qualified teachers placed on time, as each school's needs arose.", tone: "gold" },
];

export const TEACHERS: Case[] = [
  { title: "UK Immersion for School Owners & Leaders", client: "School Owners & Leaders, India", where: "UK", time: "1 Week",
    situation: "School owners and senior leaders in education from India wanted first-hand experience of British teaching.",
    approach: "Designed a week of school visits, classroom observation and sessions on the British system, including special educational needs, delivered with WCG (Warwickshire College Group) as UK delivery partner, plus all travel and stays.",
    link: { label: "Read WCG's Story", href: "https://wcg.ac.uk/page/834/international-department-launches-educators-learning-programme?utm_source=lurnable.com&utm_medium=referral&utm_campaign=our-work" },
    impact: "Participants returned with practical methods to use in their own classrooms and share with colleagues.", tone: "coral" },
  { title: "Teacher Development with a British Head Teacher", client: "International School", where: "India", time: "1 Week",
    situation: "An international school wanted its primary teachers to grow their practice.",
    approach: "A British head teacher led a programme on culture, values, inclusion, problem solving and handling classroom issues.",
    impact: "A noticeable shift in how teachers approached their classrooms and resolved issues.", tone: "indigo" },
  { title: "Leadership & Entrepreneurship Programme, UK", client: "Independent School", where: "India to UK", time: "3 Months",
    situation: "A private school wanted a leadership and entrepreneurship programme for its senior students, held in the UK.",
    approach: "Wrote the curriculum and schedule, ran the programme, and arranged travel, accommodation and care for students.", tone: "gold" },
];

export const SPORT: Case[] = [
  { title: "International Football Academy", client: "Former Professionals & Coaches", where: "UK & India", time: "1 Year",
    situation: "Coaches and former players in the UK and India wanted an academy that combined football with education.",
    approach: "Set up coaching with partner schools, linked to international foundation diplomas taken online or in the UK, over six months to two years.",
    impact: "Players train with experienced coaches and can finish a diploma in six months, or go on to a degree.", tone: "indigo" },
  { title: "Grassroots Football Academy Development", client: "Football Academies", where: "UK & India", time: "3 Months",
    situation: "Football academies wanted to grow the game, and the education and careers around it, at grassroots level.",
    approach: "Planned coach and player development, upskilling and an international exchange covering culture, inclusion, language and study options abroad.",
    impact: "Continuing exchange and development reaching players, students and coaches in economically challenged communities.", tone: "coral" },
  { title: "Football & Study in the UK", client: "FE College & Football Academy", where: "UK & India", time: "3 Months",
    situation: "Trained players wanted to keep developing in football while gaining a UK education.",
    approach: "Built short programmes combining UK coaching, local matches, English, and vocational or A-level study.",
    impact: "Players trained with international coaches while completing two A-level subjects or a vocational subject in the UK.", tone: "gold" },
];

export const PROOF_PAGES: Page[] = [
  {
    path: "our-work", crumb: "Our Work", metaTitle: "Our Work: Selected Engagements in International Education",
    description: "Selected engagements: market entry, acquisitions, accreditation, internationalisation, teacher development and sport-led education across the UK and India.",
    hero: { eyebrow: "Our Work", title: "Building Education Across Borders, One Engagement at a Time",
      lead: "For two decades we've helped investors, institutions and education bodies enter new markets, earn British recognition, set up international offices and develop their people. Our clients stay confidential, so each engagement is described by type, not name.",
      buttons: [TALK],
      glance: [["Selected Engagements", "18"], ["Practice Areas", "5"], ["Countries", "UK & India"], ["Length", "1 Week to 1 Year"]] },
    blocks: [
      { k: "cards", eyebrow: "Practice Areas", title: "Where We Work", min: 240, items: [
        { title: "Market Entry & Investment", text: "Acquisitions, feasibility and new campuses.", href: "#entry", link: "5 Engagements", tone: "indigo" },
        { title: "Accreditation & Partnerships", text: "British recognition and the right partners.", href: "#partnerships", link: "5 Engagements", tone: "gold" },
        { title: "Internationalisation", text: "International offices and teacher recruitment.", href: "#international", link: "2 Engagements", tone: "coral" },
        { title: "Teacher & Student Development", text: "Immersion, training and enrichment.", href: "#development", link: "3 Engagements", tone: "indigo" },
        { title: "Sport & Education", text: "Football pathways that include a qualification.", href: "#sport", link: "3 Engagements", tone: "gold" },
      ] },
      { k: "cases", id: "entry", eyebrow: "Market Entry & Investment", title: "Market Entry & Investment", tint: true,
        intro: "Investors and institutions moving into a new country need evidence before they commit. We test the market, the regulation and the asset, then help close.", items: ENTRY_INVESTMENT },
      { k: "cases", id: "partnerships", eyebrow: "Accreditation & Partnerships", title: "Accreditation & Partnerships",
        intro: "British recognition opens doors for learners. We bring programmes up to standard and broker the partnerships that deliver them.", items: PARTNERSHIPS },
      { k: "cases", id: "international", eyebrow: "Internationalisation", title: "Internationalisation", tint: true,
        intro: "International work lasts when it has its own policies, people and partners. We build all three.", items: INTERNATIONALISATION },
      { k: "cases", id: "development", eyebrow: "Teacher & Student Development", title: "Teacher & Student Development",
        intro: "Practice changes when people see it working. Our programmes put teachers and students where good practice happens.", items: TEACHERS },
      { k: "cases", id: "sport", eyebrow: "Sport & Education", title: "Sport & Education", tint: true,
        intro: "Talented players shouldn't have to choose between the game and their education. These programmes give them both.", items: SPORT },
      { k: "quotes", eyebrow: "In Our Clients' Words", title: "In Our Clients' Words", items: [
        { quote: "Lurnable did a meticulous job of setting up the International Students office that caters to the educational needs of our students.", who: "Private School Group, India" },
        { quote: "I am amazed by the exhaustive analysis done by Lurnable in addressing my requirement of identifying a business opportunity in the educational investment sector.", who: "Private Investor, UK Education" },
        { quote: "The quality of teachers’ profiles provided by Lurnable has been impeccable.", who: "International School, India" },
      ] },
      { k: "process", eyebrow: "How We Work", title: "How an Engagement Runs", tint: true, items: [
        { title: "Define the Question", text: "What you need to decide, by when, and what success looks like." },
        { title: "Gather the Evidence", text: "Primary and secondary research, stakeholder interviews and site visits." },
        { title: "Recommend a Route", text: "Clear options, the trade-offs, and the route we'd take." },
        { title: "Stay for Delivery", text: "Approvals, partners, people and the first months of running it." },
      ] },
      { k: "cta", title: "Tell Us What You're Planning", line: "Every engagement is scoped and priced in writing before it starts.", button: TALK, secondary: { label: "For Education Investors", href: "/investors" } },
    ],
  },

  {
    path: "student-outcomes", crumb: "Student Outcomes", metaTitle: "Student Outcomes: Universities, Books, Research & Projects",
    description: "Where Lurnable students have gone on to study, from UCL, LSE and Imperial to ETH Zurich, Sciences Po, NUS and HKU, and the books, research and projects they've made.",
    hero: { eyebrow: "Student Outcomes", title: "Students Who Chose Well, & Went On to Make Things",
      lead: "Our students go on to leading universities around the world. Along the way, some write books, publish research and build projects with real business potential. Every offer and every piece of work is their own.",
      buttons: [{ label: "Book a Free Consultation", href: "/contact" }] },
    blocks: [
      { k: "unis", logos: [
        ["imperial", "Imperial College London"], ["ucl", "UCL"], ["lse", "LSE"], ["kcl", "King's College London"], ["edinburgh", "University of Edinburgh"], ["warwick", "University of Warwick"],
        ["eth", "ETH Zurich"], ["sciencespo", "Sciences Po"], ["nus", "National University of Singapore"], ["hku", "University of Hong Kong"], ["melbourne", "University of Melbourne"], ["ashoka", "Ashoka University"],
      ], eyebrow: "Where They Get Offers", title: "Where Our Students Have Received Offers",
        intro: "We help students aim for leading universities, and they've received offers across the UK, Europe, India, Asia and Australasia. Highlights include multiple offers from Wageningen University & Research, ranked first in the world for agriculture & forestry (QS by Subject 2026), and a fully funded PhD offer from Victoria University of Wellington. This list leaves out Oxford & Cambridge.",
        foot: "Every offer was the student's own achievement. We guide the decision and the application; we never promise a place. Logos belong to their universities; no endorsement is implied.",
        items: [
          { region: "United Kingdom", names: ["Imperial College London", "UCL", "LSE", "King's College London", "University of Edinburgh", "University of Manchester", "University of Warwick", "University of Bristol", "Durham University", "University of Glasgow", "University of Birmingham", "University of Southampton", "University of Leeds", "University of Sheffield", "University of Nottingham", "Queen Mary University of London", "Newcastle University", "University of Exeter", "University of York", "Cardiff University", "University of Liverpool", "Queen's University Belfast"] },
          { region: "Europe", names: ["ETH Zurich", "Sciences Po", "Technical University of Munich", "LMU Munich", "Heidelberg University", "Freie Universität Berlin", "Wageningen University & Research", "Lund University", "KTH Royal Institute of Technology", "Uppsala University", "Stockholm University"] },
          { region: "India", names: ["Ashoka University", "FLAME University", "Shiv Nadar University", "IIM Bangalore", "Christ University"] },
          { region: "Singapore & Hong Kong", names: ["NUS", "NTU", "SMU", "HKU", "HKUST"] },
          { region: "Australia & New Zealand", names: ["UNSW Sydney", "University of Melbourne", "University of Sydney", "ANU", "Monash University", "University of Wollongong", "University of Auckland", "University of Otago", "Victoria University of Wellington"] },
        ] },
      { k: "books", eyebrow: "Published Authors", title: "Books Written by Our Students", tint: true, items: [
        { title: "Planet Over Profits", subtitle: "Building a Greener Future, One Idea at a Time", author: "Mrinali Niranjan", cover: "/books/planet-over-profits.jpg", href: "https://amzn.eu/d/0e3cpTj6" },
        { title: "From Mystery to Medicine", author: "Lohith Kirubashankar", cover: "/books/from-mystery-to-medicine.jpg", href: "https://a.co/d/05ofGLMY" },
      ] },
      { k: "cards", eyebrow: "Beyond the Classroom", title: "Research, Projects & Ventures", style: "icon", min: 260, items: [
        { title: "Research Papers", text: "Students take a question they care about and see it through to a written, published paper.", icon: "notes", tone: "indigo" },
        { title: "Mini Projects", text: "Short, focused projects that test an interest before a bigger commitment.", icon: "folder", tone: "gold" },
        { title: "Ventures with Business Potential", text: "Some projects grow into start-up ideas, built with real users and real numbers in mind.", icon: "up", tone: "coral" },
      ], button: { label: "How UEP Builds This", href: "/uep" } },
      { k: "cta", title: "Start Your Child's Own Story", line: "Tell us where your child is now. We'll suggest one next step.", button: { label: "Book a Free Consultation", href: "/contact" }, secondary: { label: "Our Programmes", href: "/advisory" } },
    ],
  },
];
