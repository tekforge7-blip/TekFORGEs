/**
 * TEKFORGE — content and data layer.
 *
 * Source of truth is the Tekforge2 Figma design (HOME, ABOUT, AGENCY, ACADEMY,
 * COMMUNITY, CONTACT), reconciled with the TEKFORGE Official Brand Identity.
 * All copy below is transcribed verbatim from the Figma frames.
 */

export const brand = {
  name: "TEKFORGE",
  tagline: "Forge Skills. Shape Futures.",
  campaign: "Build What Comes Next.",
  descriptor:
    "A premier technology education and applied innovation institution forging high-demand engineering talent and enterprise-grade software solutions.",
  admissionsEmail: "tekforge7@gmail.com",
  enterprisePhone: "+1 (800) 555-FORGE",
  address: ["100 Innovation Way, Tech District, SF, CA"],
  copyright: "© 2026 TEKFORGE. All rights reserved. Technology Education & Innovation.",
} as const

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Academy", href: "/academy" },
  { label: "Agency", href: "/agency" },
  { label: "Community", href: "/community" },
  { label: "Contact", href: "/contact" },
] as const

/* -------------------------------------------------------------------------- */
/*  HOME — Hero                                                               */
/* -------------------------------------------------------------------------- */

export const hero = {
  kicker: "— TECHNOLOGY EDUCATION. PRACTICAL INNOVATION.",
  lines: [
    { text: "We Forge", highlight: false },
    { text: "Tomorrow's Most", highlight: "forge" },
    { text: "Wanted", highlight: false },
    { text: "Tech Talent.", highlight: "dark" },
  ],
  subtext:
    "We empower ambitious individuals to master high-demand engineering and creative capabilities, while connecting forward-thinking enterprises with industry-ready talent and custom technical solutions.",
  ctas: [
    { label: "Explore Programs", href: "/academy", variant: "primary" },
    { label: "Partner With Us", href: "/agency", variant: "ghost" },
  ],
  capabilityLink: { label: "Explore the TEKFORGE capability standard", href: "/about" },
  cards: [
    {
      kicker: "FOR ASPIRING TECH TALENT",
      title: "Build Your Career\nin Technology",
      body: "Whether launching your journey or advancing into senior engineering and product roles, master production-grade workflows through immersive cohort mentorship and defended capstone projects.",
      link: "Explore Programs",
      href: "/academy",
    },
    {
      kicker: "FOR ENTERPRISES & PARTNERS",
      title: "Deploy Vetted\nEngineering\nTalent",
      body: "Access rigorously evaluated software engineers, designers, and data specialists trained on modern architectures, or collaborate with our agency division to engineer bespoke enterprise systems.",
      link: "Hire Talent & Partner",
      href: "/agency",
    },
  ],
  strip: ["Practical knowledge", "Hands-on application", "Critical problem-solving", "Online-first delivery"],
} as const

/* -------------------------------------------------------------------------- */
/*  HOME — Institutional Difference                                           */
/* -------------------------------------------------------------------------- */

export const institutionalDifference = {
  kicker: "THE TEKFORGE DIFFERENCE",
  title: "Technology Education\nShould Be More Than Just\nLearning.",
  subtitle:
    "Most learning programs stop at theory or generic video tutorials. TEKFORGE is engineered around verifiable output, architectural understanding, and professional autonomy.",
  cards: [
    {
      index: "01",
      title: "Practical Learning",
      body: "Direct application of technology to build real solutions, moving far beyond passive video consumption.",
    },
    {
      index: "02",
      title: "Problem-Solving\nMindset",
      body: "Developing critical thinking, architectural debugging, and the ability to solve complex, ambiguous problems.",
    },
    {
      index: "03",
      title: "Relevant Technical\nKnowledge",
      body: "Curricula continuously mapped to the tools, workflows, and standards currently deployed by leading tech companies.",
    },
    {
      index: "04",
      title: "Confidence Through\nCreation",
      body: "Building verified capability and real-world confidence by authoring and defending complete projects from scratch.",
    },
  ],
} as const

/* -------------------------------------------------------------------------- */
/*  HOME — Academic Architecture (6 divisions / 54 programs)                  */
/* -------------------------------------------------------------------------- */

export type AcademicDivision = {
  id: string
  school: string
  name: string
  programs: number
  description: string
  list: string[]
}

export const academicDivisions: AcademicDivision[] = [
  {
    id: "design",
    school: "School 01 — Design",
    name: "Creative Design &\nDigital Arts",
    programs: 10,
    description:
      "Visual storytelling, design systems, and creative technology for products, motion, and digital brand experiences.",
    list: [
      "Graphic Design",
      "UI/UX Design",
      "Product Design",
      "Web Design",
      "Digital Illustration",
      "Video Editing",
      "Motion Graphics",
      "2D Animation",
      "3D Design & Animation",
      "Brand Identity Design",
    ],
  },
  {
    id: "software",
    school: "School 02 — Software",
    name: "Software & Web\nDevelopment",
    programs: 10,
    description:
      "Frontend, backend, mobile engineering, and full-stack software development with enterprise best practices.",
    list: [
      "Frontend Web Development",
      "Backend Development",
      "Full-Stack Development",
      "Software Engineering",
      "Mobile Application Dev",
      "Python Programming",
      "JavaScript Programming",
      "WordPress Development",
      "Database Management",
      "API Development",
    ],
  },
  {
    id: "data",
    school: "School 03 — Data & BI",
    name: "Data & Business\nIntelligence",
    programs: 8,
    description:
      "Data analysis, business intelligence, database management, and visualization for data-informed decision-making.",
    list: [
      "Data Analytics",
      "Data Science",
      "Business Intelligence",
      "Microsoft Excel",
      "SQL",
      "Power BI",
      "Tableau",
      "Data Visualization",
    ],
  },
  {
    id: "ai",
    school: "School 04 — AI & Tech",
    name: "AI & Emerging\nTechnologies",
    programs: 9,
    description:
      "Machine learning, generative AI, automation, cloud platforms, and emerging tech paradigms shaping the future.",
    list: [
      "AI Fundamentals",
      "Generative AI",
      "Prompt Engineering",
      "Machine Learning",
      "AI Automation",
      "Cloud Computing",
      "Robotics",
      "Internet of Things",
      "Blockchain Fundamentals",
    ],
  },
  {
    id: "cyber",
    school: "School 05 — Cyber & IT",
    name: "Cybersecurity & IT\nInfrastructure",
    programs: 8,
    description:
      "Network defense, cloud operations, systems security, ethical hacking, and resilient infrastructure engineering.",
    list: [
      "Cybersecurity Fundamentals",
      "Ethical Hacking",
      "Network Administration",
      "Cloud Engineering",
      "Linux Administration",
      "IT Support",
      "DevOps",
      "Systems Administration",
    ],
  },
  {
    id: "product",
    school: "School 06 — Product & Growth",
    name: "Product, Business &\nDigital Growth",
    programs: 9,
    description:
      "Product leadership, agile project execution, marketing analytics, business strategy, and digital commerce.",
    list: [
      "Product Management",
      "Business Analysis",
      "Project Management",
      "Digital Marketing",
      "Social Media Management",
      "SEO",
      "Growth Marketing",
      "E-commerce Management",
      "Entrepreneurship",
    ],
  },
]

export const programFinder = {
  kicker: "PROGRAM FINDER",
  title: "Find the right program\nfor your ambition.",
  subtitle: "Select your intended track and background. Match with relevant syllabi and cohorts.",
  fields: [
    { label: "1. Division / School", options: ["All Academic Divisions", "Design", "Software", "Data & BI", "AI & Tech", "Cyber & IT", "Product & Growth"] },
    { label: "2. Experience Level", options: ["Complete beginner (Foundation)", "Intermediate", "Advanced"] },
    { label: "3. Learning Format", options: ["Weekend & Evening Cohort (Part-time)", "Full-time", "Self-paced"] },
  ],
  cta: "Discover Programs",
} as const

/* -------------------------------------------------------------------------- */
/*  HOME — Growth Stages / Educational Philosophy                              */
/* -------------------------------------------------------------------------- */

export const growthStages = {
  kicker: "GROWTH STAGES",
  title: "From Curiosity to\nCapability. One Step at a\nTime.",
  subtitle:
    "A structured five-phase progression that systematically transforms raw interest into technical mastery.",
  stages: [
    {
      index: "01",
      name: "Discover",
      body: "Explore disciplines, understand industry landscapes, and identify your technical calling.",
    },
    {
      index: "02",
      name: "Learn",
      body: "Acquire core concepts, syntax, workflows, and foundational technical principles.",
    },
    {
      index: "03",
      name: "Practice",
      body: "Apply knowledge through repetitive exercises, labs, debugging scenarios, and pair drills.",
    },
    {
      index: "04",
      name: "Create",
      body: "Build original, production-ready capstone systems that demonstrate autonomous capability.",
    },
    {
      index: "05",
      name: "Evolve",
      body: "Continuously adapt to emerging tools, lead technical pods, and expand professional impact.",
    },
  ],
} as const

/* -------------------------------------------------------------------------- */
/*  HOME — Enterprise & Agency                                                */
/* -------------------------------------------------------------------------- */

export const enterprise = {
  kicker: "AGENCY & ENTERPRISE SOLUTIONS",
  title: "Need Custom\nTechnology Built\nor Engineering\nTalent Deployed?",
  subtitle:
    "Beyond our academy, TEKFORGE operates a specialized digital agency and talent deployment pipeline. We partner with startups, scale-ups, and established enterprises to design, develop, and scale production systems.",
  bullets: [
    {
      title: "Dedicated Engineering Pods",
      body: "Pre-vetted, stack-aligned software engineering and design squads integrated into your team.",
    },
    {
      title: "Full-Cycle Digital Product Development",
      body: "From scoping and architecture to cloud-native implementation, testing, and continuous maintenance.",
    },
    {
      title: "Contract, Payroll & Compliance Management",
      body: "Seamless localized contracting and multi-currency payroll infrastructure for cross-border talent.",
    },
  ],
  ctas: [
    { label: "Engage Our Agency", href: "/agency", variant: "primary" },
    { label: "Review Talent Rosters", href: "/agency#rosters", variant: "ghost" },
  ],
  card: {
    badge: "ENTERPRISE TALENT SPECIFICATION",
    pod: "VERIFIED POD #08",
    squads: [
      {
        name: "Fullstack Platform Squad",
        stack: "TypeScript · Next.js · Node · PostgreSQL · AWS",
      },
      {
        name: "Applied AI & LLM Automation Unit",
        stack: "Python · LangChain · Vector DBs · FastAPI",
      },
      {
        name: "Product Design & Design Systems",
        stack: "Figma · Tokens · Accessibility · Prototyping",
      },
    ],
    deploymentLabel: "Average time-to-deployment",
    deploymentValue: "Under 7 Business Days",
  },
} as const

/* -------------------------------------------------------------------------- */
/*  HOME — Evidence                                                           */
/* -------------------------------------------------------------------------- */

export const evidence = {
  kicker: "LEARNER EVIDENCE",
  title: "Visible Proof.\nReal Outcomes.",
  subtitle:
    "Every milestone in TEKFORGE is anchored in tangible, inspectable output — from deployed repositories to live graduation demo days.",
  badge: "DEMO DAY & MILESTONE",
  heading: "A milestone that\nmakes completed\nwork visible.",
  body: "Every graduation is a public showcase where engineering candidates pitch and demo their capstone systems directly to hiring managers, founders, and industry evaluators.",
  link: { label: "View upcoming Demo Day schedule", href: "/community" },
  stats: [
    { value: "54", label: "Targeted Programs" },
    { value: "6", label: "Academic Divisions" },
    { value: "100%", label: "Project-Driven", accent: true },
    { value: "Global", label: "Online Delivery" },
  ],
} as const

/* -------------------------------------------------------------------------- */
/*  HOME — Vision Callouts (closing CTA)                                       */
/* -------------------------------------------------------------------------- */

export const visionCallout = {
  kicker: "COLLABORATION & ADMISSIONS",
  title: "Ready to Forge Your\nTechnical Future?",
  subtitle:
    "Whether you are seeking personal career transformation, enterprise talent acquisition, or custom software delivery, our team is prepared to guide your next phase.",
  ctas: [
    { label: "Apply For Next Cohort", href: "/contact", variant: "primary" },
    { label: "Speak With Admissions", href: "/contact", variant: "ghost" },
  ],
} as const

/* -------------------------------------------------------------------------- */
/*  Footer                                                                    */
/* -------------------------------------------------------------------------- */

export const footerColumns = [
  {
    title: "Academy",
    links: [
      { label: "All Programs", href: "/academy" },
      { label: "6 Academic Divisions", href: "/academy#divisions" },
      { label: "Admissions & Tuition", href: "/academy#admissions" },
      { label: "Learning Methodology", href: "/academy#methodology" },
      { label: "Enterprise Scholarships", href: "/academy#scholarships" },
    ],
  },
  {
    title: "Agency",
    links: [
      { label: "Deploy Engineering Talent", href: "/agency" },
      { label: "Dedicated Engineering Pods", href: "/agency#pods" },
      { label: "Full-Cycle Product Development", href: "/agency#product" },
      { label: "Case Studies & Shipped Work", href: "/agency#work" },
      { label: "Partner Inquiries", href: "/contact" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Demo Day Showcase", href: "/community" },
      { label: "Alumni Network", href: "/community#alumni" },
      { label: "Open Source Guild", href: "/community#oss" },
      { label: "Mentorship Network", href: "/community#mentorship" },
      { label: "Industry Hackathons", href: "/community#hackathons" },
    ],
  },
] as const
