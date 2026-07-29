// Central profile data extracted from CV + LinkedIn (Alvi Hossain).
import heroImg from "@/assets/hero-abstract.jpg";
import portraitImg from "@/assets/portrait.jpg";
import erpImg from "@/assets/project-erp.jpg";
import crmImg from "@/assets/project-crm.jpg";
import leadsImg from "@/assets/project-leads.jpg";

export const profile = {
  name: "Alvi Hossain",
  firstName: "Alvi",
  lastName: "Hossain",
  role: "ERP Software Sales Executive",
  tagline:
    "B2B software sales, lead generation, and client conversion — turning conversations into long-term partnerships.",
  location: "Dhaka, Bangladesh",
  email: "hossainalve24@gmail.com",
  phone: "+8801805-429371",
  linkedin: "https://www.linkedin.com/in/alvi-hossain",
  cvUrl: "/Alvi-Hossain-CV.pdf",
  images: {
    hero: heroImg,
    portrait: portraitImg,
  },
  summary:
    "Software Sales Executive with hands-on experience in ERP and custom software solutions. I work in B2B sales — understanding client needs, presenting the right software, and converting prospects into long-term customers through structured follow-up and honest communication.",
  strengths: [
    "Lead generation & qualification",
    "Client communication & relationships",
    "Software solution selling",
    "Structured follow-up & deal closure",
  ],
};

export const experience = [
  {
    company: "Sparktech Agency",
    location: "Dhaka, Bangladesh",
    period: "Sep 2025 — Present",
    total: "11 months",
    roles: [
      {
        title: "Sr. Executive, Sales",
        period: "Jul 2026 — Present",
        bullets: [
          "Generate and manage sales leads through calls and online channels",
          "Conduct discovery calls to understand each client's business needs",
          "Present ERP and custom software solutions matched to requirements",
          "Convert prospects into paying customers through follow-up and negotiation",
          "Maintain client relationships to drive repeat business and referrals",
        ],
      },
      {
        title: "Executive, Sales",
        period: "Dec 2025 — Jul 2026",
        bullets: [
          "Owned an outbound pipeline of qualified B2B prospects",
          "Ran tailored software demos and closed mid-market deals",
        ],
      },
      {
        title: "Trainee Sales Executive",
        period: "Sep 2025 — Dec 2025",
        bullets: ["Trained on ERP product suite, discovery frameworks, and CRM workflows"],
      },
    ],
  },
  {
    company: "I-Venture Limited",
    location: "Dhaka, Bangladesh",
    period: "May 2025 — Aug 2025",
    total: "4 months",
    roles: [
      {
        title: "Telesales Representative",
        period: "May 2025 — Aug 2025",
        bullets: [
          "Handled high-volume outbound calls daily",
          "Promoted services and converted leads into paying customers",
          "Built strong client relationships through consistent communication",
          "Achieved assigned sales targets consistently",
        ],
      },
    ],
  },
  {
    company: "Amin Tech Solutions",
    location: "Dhaka, Bangladesh",
    period: "Oct 2024 — May 2025",
    total: "8 months",
    roles: [
      {
        title: "Telesales Specialist",
        period: "Oct 2024 — May 2025",
        bullets: [
          "Managed client communication through telemarketing",
          "Identified customer needs and offered suitable solutions",
          "Closed sales deals through structured conversations",
        ],
      },
    ],
  },
];

export const education = [
  {
    school: "Kabi Nazrul College",
    degree: "Bachelor of Business Administration (BBA)",
    field: "Business Administration & Management",
    period: "2025 — 2029",
    status: "In progress",
  },
  {
    school: "Dr. Mahbubur Rahman Mollah College",
    degree: "Higher Secondary Certificate (HSC)",
    field: "Business Studies",
    period: "2023 — 2024",
    status: "Completed",
  },
  {
    school: "Sabuj Biddapith High School",
    degree: "Secondary School Certificate (SSC)",
    field: "Business Studies",
    period: "2020 — 2022",
    status: "Completed",
  },
];

export const skills = [
  {
    group: "Sales",
    items: [
      "B2B Sales",
      "Consultative Selling",
      "Solution Selling",
      "Deal Closure",
      "Negotiation",
      "Objection Handling",
      "Pipeline Management",
      "Forecasting",
      "Quota Attainment",
      "Proposal & Quotation Writing",
      "Contract Discussion",
      "Upselling & Cross-selling",
    ],
  },
  {
    group: "Client",
    items: [
      "Client Communication",
      "Discovery Calls",
      "Needs Analysis",
      "Product Demonstrations",
      "Relationship Building",
      "Account Management",
      "Client Onboarding",
      "Retention & Renewals",
      "After-sales Support",
      "Referral Generation",
    ],
  },
  {
    group: "Growth",
    items: [
      "Lead Generation",
      "Lead Qualification (BANT)",
      "Cold Calling",
      "Telemarketing",
      "Outbound Prospecting",
      "LinkedIn Prospecting",
      "Email Outreach",
      "Market Research",
      "Competitor Analysis",
      "Territory Planning",
    ],
  },
  {
    group: "Tools",
    items: [
      "CRM Tools",
      "ERP Software",
      "Custom Software Demos",
      "Follow-up Systems",
      "Sales Reporting",
      "Google Workspace",
      "MS Excel",
      "Pipeline Dashboards",
      "Meeting & Demo Platforms",
    ],
  },
  {
    group: "Personal",
    items: [
      "Active Listening",
      "Persuasive Communication",
      "Presentation Skills",
      "Time Management",
      "Resilience Under Targets",
      "Team Collaboration",
      "Problem Solving",
      "English & Bengali Fluency",
    ],
  },
  {
    group: "Debate",
    items: [
      "Professional Debater",
      "Structured Argumentation",
      "Rebuttal & Counter-Point",
      "Public Speaking",
      "Stage Presence",
      "Impromptu Speaking",
      "Research & Case Building",
      "Cross-Examination",
    ],
  },
];

export const achievements = [
  {
    year: "2026",
    title: "Promoted to Senior Executive",
    description:
      "Advanced from trainee to senior executive at Sparktech Agency in under a year through consistent conversion performance.",
  },
  {
    year: "2025",
    title: "Consistent target attainment",
    description:
      "Achieved assigned sales targets month after month at I-Venture Limited across a high-volume outbound desk.",
  },
  {
    year: "2025",
    title: "ERP product certification",
    description:
      "Completed intensive product training on the full ERP suite and structured discovery methodology.",
  },
  {
    year: "2024",
    title: "First closed enterprise deal",
    description:
      "Closed the first structured B2B deal at Amin Tech Solutions through disciplined follow-up.",
  },
];

export const services = [
  {
    number: "01",
    title: "ERP Solution Consulting",
    description:
      "Discovery-first conversations to map your operations, then a tailored ERP recommendation that removes real bottlenecks — not a generic pitch.",
    deliverables: [
      "Operations discovery",
      "Fit-gap analysis",
      "ERP shortlist",
      "Implementation roadmap",
    ],
  },
  {
    number: "02",
    title: "B2B Lead Generation",
    description:
      "Building qualified pipeline through targeted outreach across calls, LinkedIn and email. Every lead is scored before it reaches your calendar.",
    deliverables: [
      "ICP definition",
      "Prospect list building",
      "Multi-channel outreach",
      "Meeting booking",
    ],
  },
  {
    number: "03",
    title: "Sales Process Design",
    description:
      "Turning ad-hoc selling into a repeatable playbook — from first touch to signed contract — so your team stops leaking revenue.",
    deliverables: ["Pipeline stages", "Follow-up cadences", "Objection library", "CRM setup"],
  },
  {
    number: "04",
    title: "Client Success & Retention",
    description:
      "Structured check-ins and account plans that keep customers using your software and opening the door for expansion revenue.",
    deliverables: ["Onboarding plan", "QBR templates", "Renewal cadence", "Upsell playbook"],
  },
  {
    number: "05",
    title: "Telesales & Cold Calling Setup",
    description:
      "Building an outbound calling desk that actually converts — talk tracks, call structure, and daily discipline drawn from thousands of live calls.",
    deliverables: [
      "Call scripts",
      "Opening & gatekeeper tactics",
      "Call quality checklist",
      "Daily activity targets",
    ],
  },
  {
    number: "06",
    title: "Software Demo & Presentation",
    description:
      "Demos built around the client's workflow instead of a feature tour, so decision-makers see their own problem being solved on screen.",
    deliverables: [
      "Demo storyline",
      "Use-case scenarios",
      "Stakeholder Q&A prep",
      "Follow-up summary deck",
    ],
  },
  {
    number: "07",
    title: "CRM Setup & Pipeline Management",
    description:
      "Getting your CRM to reflect how deals really move, with clean stages, reminders and reporting your team will actually maintain.",
    deliverables: [
      "CRM configuration",
      "Stage definitions",
      "Automated reminders",
      "Weekly pipeline review",
    ],
  },
  {
    number: "08",
    title: "Proposal, Pricing & Negotiation",
    description:
      "Clear proposals and confident commercial conversations that protect margin while keeping the relationship warm.",
    deliverables: [
      "Proposal template",
      "Pricing structure",
      "Discount guardrails",
      "Negotiation playbook",
    ],
  },
  {
    number: "09",
    title: "Sales Training & Coaching",
    description:
      "Hands-on coaching for junior sales executives — from first cold call to independently closing mid-market deals.",
    deliverables: [
      "Onboarding curriculum",
      "Live call coaching",
      "Role-play sessions",
      "Performance reviews",
    ],
  },
];

export const projects = [
  {
    slug: "erp-enterprise-rollout",
    title: "Enterprise ERP Rollout",
    client: "Sparktech Agency — Mid-market client",
    year: "2026",
    tags: ["ERP", "Discovery", "Solution Selling"],
    summary:
      "Led the sales cycle for a full ERP rollout — from cold outreach through discovery, tailored demo, and contract close.",
    image: erpImg,
    highlights: [
      "Ran three rounds of stakeholder discovery across operations, finance and inventory",
      "Presented a modular ERP configuration matched to the client's process gaps",
      "Negotiated commercial terms and closed the deal inside a single quarter",
    ],
    stack: ["ERP Suite", "CRM Pipeline", "Custom Demo Environment"],
  },
  {
    slug: "crm-pipeline-rebuild",
    title: "CRM Pipeline Rebuild",
    client: "Sparktech Agency — Internal",
    year: "2026",
    tags: ["CRM", "Process Design", "Follow-up"],
    summary:
      "Redesigned the internal sales pipeline stages and follow-up cadences to reduce leakage between demo and close.",
    image: crmImg,
    highlights: [
      "Mapped every existing pipeline stage against real conversion data",
      "Introduced structured follow-up cadences with clear exit criteria",
      "Cut time-to-close on qualified deals through disciplined next steps",
    ],
    stack: ["CRM Tools", "Sales Cadence", "Reporting Dashboards"],
  },
  {
    slug: "outbound-lead-engine",
    title: "Outbound Lead Engine",
    client: "I-Venture Limited",
    year: "2025",
    tags: ["Lead Generation", "Telesales", "Conversion"],
    summary:
      "Ran a high-volume outbound calling desk, converting cold prospects into qualified opportunities and paying customers.",
    image: leadsImg,
    highlights: [
      "Handled a high daily call volume with disciplined talk tracks",
      "Consistently hit assigned monthly sales targets",
      "Built repeat-buying relationships through honest follow-up",
    ],
    stack: ["Outbound Calling", "Scripted Discovery", "CRM Logging"],
  },
  {
    slug: "telesales-conversion-desk",
    title: "Telesales Conversion Desk",
    client: "Amin Tech Solutions",
    year: "2024 — 2025",
    tags: ["Telemarketing", "Solution Selling"],
    summary:
      "Owned a telesales desk focused on identifying customer needs and closing deals through structured conversations.",
    image: crmImg,
    highlights: [
      "Qualified inbound and outbound leads against real budget and intent",
      "Matched customer needs to the right solution instead of pitching everything",
      "Closed deals through structured, respectful conversations",
    ],
    stack: ["Telemarketing", "Discovery Framework", "Deal Closure"],
  },
];

export const stats = [
  { value: 2, suffix: "+", label: "Years in software sales" },
  { value: 5, suffix: "", label: "Sales roles held" },
  { value: 100, suffix: "%", label: "Target attainment mindset" },
  { value: 24, suffix: "h", label: "Follow-up response window" },
];

export const navItems = [
  { to: "/", label: "Home", index: "00" },
  { to: "/about", label: "About", index: "01" },
  { to: "/education", label: "Education", index: "02" },
  { to: "/experience", label: "Experience", index: "03" },
  { to: "/projects", label: "Projects", index: "04" },
  { to: "/skills", label: "Skills", index: "05" },
  { to: "/achievements", label: "Achievements", index: "06" },
  { to: "/services", label: "Services", index: "07" },
  { to: "/contact", label: "Contact", index: "08" },
] as const;

// ---- Expanded page content ----

export const aboutStory = [
  {
    label: "Beginning",
    title: "A business student who fell for the phone",
    body: "I grew up in Dhaka and chose Business Studies early — first at SSC, then HSC, and now a BBA at Kabi Nazrul College. But the real education started when I picked up a headset at Amin Tech Solutions in late 2024 and made my first cold call. I was nervous, the script was stiff, and the prospect hung up. The second call went a little better. Two years later, that same rhythm — call, listen, adjust, follow up — is still the engine behind everything I do.",
  },
  {
    label: "Turning point",
    title: "From selling a product to solving an operation",
    body: "Telesales taught me volume and resilience. Software sales taught me depth. When I moved into ERP at Sparktech Agency, I realised buyers don't want features — they want their inventory to stop going missing, their finance team to stop rebuilding the same spreadsheet, their managers to stop guessing. Once I started opening calls with their operation instead of my product, conversion stopped being a numbers game and started being a fit game.",
  },
  {
    label: "Today",
    title: "Owning the cycle end to end",
    body: "I now run the full cycle: sourcing and qualifying leads, running multi-stakeholder discovery, configuring and presenting tailored ERP demos, writing proposals, negotiating commercials, and staying involved through onboarding. I sell to mid-market businesses across Bangladesh — manufacturing, trading, retail and service companies — where one wrong software decision costs a year.",
  },
];

export const aboutFacts = [
  ["Based in", "Dhaka, Bangladesh"],
  ["Focus", "ERP & custom software, B2B"],
  ["Experience", "2+ years in sales"],
  ["Current role", "Sr. Executive, Sales — Sparktech Agency"],
  ["Languages", "Bengali (native), English (professional)"],
  ["Studying", "BBA, Kabi Nazrul College (2025 — 2029)"],
  ["Response time", "Within 24 hours"],
  ["Open to", "Full-time roles, consulting, partnerships"],
];

export const aboutBeyond = [
  {
    title: "What I read",
    body: "Sales craft over hype — books and breakdowns on discovery, negotiation and buyer psychology, plus ERP product release notes so I never demo something I haven't understood.",
  },
  {
    title: "How I prepare",
    body: "Before any first call I research the company's industry, size, likely workflow pain and competitors. Ten minutes of preparation changes the entire tone of a conversation.",
  },
  {
    title: "What I avoid",
    body: "Overselling. If the software genuinely isn't the right fit, saying so costs one deal and earns years of trust — and usually a referral.",
  },
  {
    title: "Where I'm heading",
    body: "Growing into a sales leadership role: building and coaching a team that sells consultatively, backed by a process that doesn't depend on any single closer.",
  },
];

export const educationDetail: Record<string, { focus: string[]; note: string; relevance: string }> =
  {
    "Kabi Nazrul College": {
      focus: [
        "Principles of Marketing",
        "Business Communication",
        "Organisational Behaviour",
        "Financial & Management Accounting",
        "Business Statistics",
        "Human Resource Management",
      ],
      note: "Currently pursuing a four-year Bachelor of Business Administration while working full-time in software sales. Evening study, daytime pipeline.",
      relevance:
        "Accounting and operations coursework directly supports ERP conversations — I can talk to a finance manager about ledgers and to an operations head about stock movement in the same meeting.",
    },
    "Dr. Mahbubur Rahman Mollah College": {
      focus: [
        "Accounting",
        "Business Organisation & Management",
        "Finance & Banking",
        "Production Management & Marketing",
      ],
      note: "Completed Higher Secondary Certificate in the Business Studies stream, building the commercial fundamentals I use daily.",
      relevance:
        "This is where structured commercial thinking started — understanding how a business actually makes and loses money.",
    },
    "Sabuj Biddapith High School": {
      focus: [
        "Business Entrepreneurship",
        "Accounting Basics",
        "Bangladesh & Global Studies",
        "English",
      ],
      note: "Completed Secondary School Certificate in Business Studies, with an early interest in commerce and communication.",
      relevance:
        "Debate and group presentations here were my first real practice at speaking to a room and holding attention.",
    },
  };

export const learning = [
  {
    title: "ERP Product Mastery",
    provider: "Sparktech Agency — internal",
    year: "2025",
    body: "Intensive training across the full ERP suite: inventory, accounts, HR, procurement and reporting modules, plus how each module maps to a real client workflow.",
  },
  {
    title: "Consultative Discovery Framework",
    provider: "On-the-job coaching",
    year: "2025",
    body: "Structured questioning, pain mapping and multi-stakeholder qualification — moving from feature pitching to problem diagnosis.",
  },
  {
    title: "CRM & Pipeline Discipline",
    provider: "Self-directed",
    year: "2025 — 2026",
    body: "Pipeline hygiene, stage definitions, forecasting accuracy and follow-up cadence design inside CRM tooling.",
  },
  {
    title: "Telesales Communication",
    provider: "I-Venture Limited",
    year: "2025",
    body: "High-volume call handling, objection response, gatekeeper navigation and tone control over the phone.",
  },
];

export const experienceDetail: Record<
  string,
  { context: string; focusAreas: string[]; tools: string[]; impact: string[] }
> = {
  "Sparktech Agency": {
    context:
      "A Dhaka-based software agency delivering ERP and custom-built solutions to mid-market businesses. I joined as a trainee and moved through three roles in under a year, taking on larger deals and more complex, multi-stakeholder sales cycles at each step.",
    focusAreas: [
      "ERP solution selling to mid-market clients",
      "Multi-stakeholder discovery (operations, finance, inventory)",
      "Tailored demo design and delivery",
      "Proposal writing and commercial negotiation",
      "Post-sale relationship and expansion",
    ],
    tools: ["ERP Suite", "CRM Pipeline", "Custom Demo Environment", "Proposal Templates"],
    impact: [
      "Promoted twice in under twelve months on conversion performance",
      "Owns the full cycle from first outreach to signed contract",
      "Runs discovery across three or more stakeholders on enterprise deals",
    ],
  },
  "I-Venture Limited": {
    context:
      "A high-volume outbound desk where the day was measured in dials, conversations and conversions. This role sharpened speed, tone and the ability to qualify a prospect within the first ninety seconds of a call.",
    focusAreas: [
      "High-volume outbound calling",
      "Rapid lead qualification",
      "Service positioning and closing over the phone",
      "Consistent monthly target attainment",
    ],
    tools: ["Outbound Dialling", "Call Scripts", "Lead Sheets", "CRM Logging"],
    impact: [
      "Consistently achieved assigned monthly sales targets",
      "Built repeat-buying relationships from cold contacts",
      "Refined talk tracks that shortened time-to-qualification",
    ],
  },
  "Amin Tech Solutions": {
    context:
      "My first professional sales role and the foundation for everything after it. Telemarketing here taught me that discipline — showing up to the same list every morning with the same energy — beats talent in sales.",
    focusAreas: [
      "Telemarketing and client communication",
      "Needs identification and solution matching",
      "Structured closing conversations",
      "Follow-up discipline",
    ],
    tools: ["Telemarketing", "Discovery Framework", "Follow-up Tracker"],
    impact: [
      "Closed the first structured B2B deals of my career",
      "Learned to qualify with respect rather than pressure",
      "Built the follow-up habits I still use on every deal",
    ],
  },
};

export const salesProcess = [
  {
    step: "01",
    title: "Research",
    body: "Understand the company, industry and likely operational pain before the first word.",
  },
  {
    step: "02",
    title: "Discovery",
    body: "Ask, listen, and map the real problem across every stakeholder involved.",
  },
  {
    step: "03",
    title: "Tailored demo",
    body: "Show only what solves their workflow — their scenario, their data, their language.",
  },
  {
    step: "04",
    title: "Proposal",
    body: "Clear scope, clear pricing, clear timeline. No surprises buried in a footer.",
  },
  {
    step: "05",
    title: "Negotiation",
    body: "Protect value on both sides and agree terms that survive the relationship.",
  },
  {
    step: "06",
    title: "Handover & follow-up",
    body: "Stay present through onboarding so the deal becomes a renewal, not a refund.",
  },
];
