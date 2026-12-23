export type ProjectArtKind = "bars" | "radar" | "vault" | "phone" | "network" | "wave";

export type ProjectItem = {
  id: string;
  name: string;
  category: "ai" | "fullstack" | "mobile";
  categoryLabel: string;
  status: "Live" | "Production" | "Active";
  year: string;
  art: ProjectArtKind;
  tagline: string;
  summary: string;
  liveUrl?: string;
  repoUrl?: string;
  stack: string[];
  highlights: string[];
  metrics: { k: string; v: string }[];
};

export type SocialLink = {
  id: "linkedin" | "github" | "profile" | "gdg" | "instagram";
  label: string;
  handle: string;
  url: string;
};

export const profile = {
  brand: "DJ",
  name: "Dasari Jashwanth",
  shortName: "Jashu",
  role: "AI Engineer & Full-Stack Builder",
  badge: "AI Engineer at StylecraftUS · Building production systems",
  heroLines: ["Precision tools.", "Built to ship.", "Used every day."],
  heroLede:
    "I engineer internal AI platforms, executive analytics dashboards, and full-stack web applications—turning fragmented Friday spreadsheets into resilient software.",
  location: "United States · India",
  email: "jashwanthdasari143@gmail.com",
  phone: "+91 9063998345",
  availability: "Open to AI Engineering & Full-Stack roles",
  aboutQuote:
    "I find the manual process someone updates every Friday, automate it end to end, and put an interface on top leadership can read in seconds.",
  aboutSummary: [
    "I'm an AI Engineer at StylecraftUS, the professional hair-tools and grooming brand behind StyleCraft, GAMMA+, and Johnny B. I build internal systems used daily across product, marketing, sales, finance, and operations.",
    "Beyond internal platforms, I ship full-stack web products like DJ FinVault—pairing clean, high-contrast editorial interfaces with Node.js serverless APIs, Redis encrypted storage, and grounded LLM/MCP agents."
  ],
  focusAreas: [
    {
      title: "AI Systems & Competitive Intelligence",
      detail:
        "Grounded LLM pipelines (Claude API, MCP servers, live Rainforest & Search APIs) that compute from verified payloads instead of guessing."
    },
    {
      title: "Full-Stack Web & Offline PWAs",
      detail:
        "Executive dashboards, mobile-first PWAs, encrypted storage, and accessible interfaces tuned for 60fps from 360px to 2560px."
    },
    {
      title: "End-to-End Automation",
      detail:
        "Scheduled Apps Script, n8n, and Apify workflows that eliminate hours of weekly reporting, scraping, and document routing."
    }
  ]
};

export const socialLinks: SocialLink[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/jashwanthdasari2001",
    url: "https://www.linkedin.com/in/jashwanthdasari2001"
  },
  {
    id: "github",
    label: "GitHub",
    handle: "github.com/dasarijashwanth",
    url: "https://github.com/dasarijashwanth"
  },
  {
    id: "profile",
    label: "Profile Card",
    handle: "jashwanth-dasari-profile-card.netlify.app",
    url: "https://jashwanth-dasari-profile-card.netlify.app/"
  },
  {
    id: "gdg",
    label: "Google Dev (GDG)",
    handle: "g.dev/JashwanthDasari",
    url: "https://g.dev/JashwanthDasari"
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@dasarijashwanth",
    url: "https://www.instagram.com/dasarijashwanth"
  }
];

export const stats = [
  { value: "6", label: "production systems shipped" },
  { value: "67", label: "calculators in DJ FinVault" },
  { value: "9", label: "live registrar integrations" },
  { value: "7", label: "departments on StyleCraft 360" }
];

export const ticker = [
  { name: "Next.js & React", tag: "Frontend" },
  { name: "TypeScript & Framer Motion", tag: "Motion" },
  { name: "GSAP & Lenis", tag: "Scroll" },
  { name: "Claude API & MCP Servers", tag: "AI Agents" },
  { name: "Node.js Serverless", tag: "Backend" },
  { name: "Supabase & PostgreSQL", tag: "Database" },
  { name: "Upstash Redis & AES-256", tag: "Storage" },
  { name: "Apps Script · n8n · Apify", tag: "Automation" },
  { name: "Vercel & Vitest", tag: "Shipping" }
];

export const projects: ProjectItem[] = [
  {
    id: "sc360",
    name: "StyleCraft 360",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    status: "Production",
    year: "2026",
    art: "bars",
    tagline: "Executive KPI command center unifying seven departments in real time.",
    summary:
      "Replaced fragmented weekly spreadsheets across Sales, Inventory, Finance, Operations, Customer Service, Marketing, and Manufacturing with a single executive dashboard and versioned snapshot engine.",
    stack: ["React", "Vite", "Tailwind", "Recharts", "Framer Motion", "Express", "Supabase", "Vitest"],
    highlights: [
      "Three real-data ingestion paths: weekly in-app entry, XLSX upload with live diff preview, and additive-only Google Sheet sync.",
      "Writes a versioned snapshot on every save with a 2022–2027 week calendar.",
      "Secured with JWT authentication and backed by 46 automated Vitest tests."
    ],
    metrics: [
      { k: "Departments", v: "7 unified" },
      { k: "Test suite", v: "46 passing" },
      { k: "Calendar", v: "2022–2027" }
    ]
  },
  {
    id: "craftlens",
    name: "CraftLens",
    category: "ai",
    categoryLabel: "AI & Intelligence",
    status: "Production",
    year: "2026",
    art: "radar",
    tagline: "Three-phase competitive intelligence engine for the grooming market.",
    summary:
      "Monitors competitor pricing, ratings, and launches across the barbering and hair-tools category using live Amazon data, web research, and normalized motor specifications across a 16+ SKU catalog.",
    stack: ["Next.js 14", "TypeScript", "Supabase", "Clerk", "Rainforest API", "Google Search", "Claude API", "Meshy 3D"],
    highlights: [
      "Replaced AI-written guesses with deterministic functions computed directly from live API responses.",
      "Normalizes motor RPM/SPM, battery runtime, and blade geometry across 16+ SKUs for true apples-to-apples comparisons.",
      "Exports ready-to-share GTM briefs, technical data sheets (TDS), and PPTX decks."
    ],
    metrics: [
      { k: "Analysis", v: "3-phase engine" },
      { k: "Catalog", v: "16+ SKUs" },
      { k: "Exports", v: "GTM · TDS · PPTX" }
    ]
  },
  {
    id: "dj-finvault",
    name: "DJ FinVault",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    status: "Live",
    year: "2026",
    art: "vault",
    tagline: "Live Indian IPO board, 9-registrar PAN allotment checker, and 67 money calculators.",
    summary:
      "A full-stack personal finance and IPO tracking platform built with Node.js serverless functions on Vercel (bom1), Upstash Redis encrypted storage, and offline PWA support.",
    liveUrl: "https://dj-finvault.vercel.app",
    repoUrl: "https://github.com/dasarijashwanth/dj-finvault",
    stack: ["Node.js", "JavaScript", "Vercel", "Upstash Redis", "PWA", "AES-256-GCM"],
    highlights: [
      "Aggregates live Mainboard and SME IPO data with GMP, subscription meters, and Upstox official feed merging.",
      "One-click family PAN allotment lookup across 9 registrars (MUFG Intime, KFintech, Bigshare, Maashitla, Purva, Skyline, MAS, Cameo, Integrated).",
      "67 interactive financial and IPO calculators with sliders, SVG charts, and amortization tables.",
      "Invite-only accounts, guest mode, multi-language switching, and standalone mobile PWA."
    ],
    metrics: [
      { k: "Registrars", v: "9 integrated" },
      { k: "Calculators", v: "67 tools" },
      { k: "Test suite", v: "70 passing" }
    ]
  },
  {
    id: "scpro",
    name: "StyleCraft Pro",
    category: "mobile",
    categoryLabel: "Mobile & PWA",
    status: "Live",
    year: "2025",
    art: "phone",
    tagline: "Field sales rep toolkit rebuilt from native Android into a cross-platform PWA.",
    summary:
      "Converted a Kotlin/Jetpack Compose Android application into a browser-first Progressive Web App so every field rep can look up SKUs, compare motors, scan products, and capture leads on any phone.",
    stack: ["PWA", "JavaScript", "Apps Script", "Google Sheets", "GitHub Pages"],
    highlights: [
      "Catalog lookup, side-by-side product comparison, barcode scanning, and motor speed measurement.",
      "Instant lead capture synced directly to shared Google Sheets through Apps Script.",
      "Zero app-store friction—installed and used daily by reps in the field."
    ],
    metrics: [
      { k: "Platform", v: "iOS + Android PWA" },
      { k: "Origin", v: "Kotlin → Web" },
      { k: "Sync", v: "Live Sheets" }
    ]
  },
  {
    id: "screach",
    name: "StylecraftReach",
    category: "ai",
    categoryLabel: "AI & Intelligence",
    status: "Production",
    year: "2026",
    art: "network",
    tagline: "End-to-end influencer discovery, affiliate ROI, and Stripe payouts across 3 brands.",
    summary:
      "Replaces scattered inbox and spreadsheet campaign management with a phased creator CRM, 250M+ creator search, affiliate link attribution, automated payouts, and AI outreach drafting.",
    stack: ["Next.js 14", "TypeScript", "Supabase", "Clerk", "Modash", "Dub.co", "Stripe Connect", "Resend", "Claude API", "Twilio"],
    highlights: [
      "Campaign CRM kanban paired with Modash discovery across 250M+ creator profiles.",
      "Affiliate link tracking (Dub.co) connected to ROI dashboards and Stripe Connect payouts.",
      "Self-serve creator portal with content approval and Claude API relevance scoring."
    ],
    metrics: [
      { k: "Brands", v: "3 unified" },
      { k: "Creator index", v: "250M+ profiles" },
      { k: "Payouts", v: "Stripe Connect" }
    ]
  },
  {
    id: "trader-dj",
    name: "TRADER DJ & Career Agent",
    category: "ai",
    categoryLabel: "AI & Intelligence",
    status: "Active",
    year: "2026",
    art: "wave",
    tagline: "Upstox NSE MCP trading server for Claude Desktop plus GenAI career intelligence.",
    summary:
      "Personal AI agent builds: a phased Upstox Model Context Protocol server enabling Claude Desktop to inspect NSE positions and market data, alongside a Streamlit job-market ML & resume agent.",
    repoUrl: "https://github.com/dasarijashwanth",
    stack: ["MCP Server", "Python", "Claude Desktop", "Upstox API", "Streamlit", "Machine Learning"],
    highlights: [
      "Exposes structured NSE market quotes, holdings, and analytical tools over MCP.",
      "Job Market Intelligence combines ML salary/demand modeling with a GenAI resume tailoring loop."
    ],
    metrics: [
      { k: "Protocol", v: "MCP + Claude" },
      { k: "Market", v: "NSE India" },
      { k: "Stack", v: "Python · Node" }
    ]
  }
];

export const craftlensPhases = [
  {
    step: "01",
    title: "Competitor discovery & spec normalization",
    summary:
      "Maps competing grooming SKUs via Google Custom Search and Amazon indexing, then normalizes motor RPM/SPM, battery runtime, and blade specs across 16+ products.",
    tags: ["Google Custom Search", "16+ SKU catalog", "Normalized motor specs"]
  },
  {
    step: "02",
    title: "Live pricing & review telemetry",
    summary:
      "Pulls real-time Amazon prices, ratings, and review velocity through Rainforest API—computing brackets deterministically from live payloads with zero hallucinated stats.",
    tags: ["Rainforest API", "Computed functions", "Live price bands"]
  },
  {
    step: "03",
    title: "Market positioning & executive deliverables",
    summary:
      "Synthesizes competitive gaps with the Claude API and compiles structured findings directly into go-to-market briefs, technical data sheets, and PPTX decks.",
    tags: ["Claude API", "GTM & TDS docs", "PPTX export", "Meshy 3D"]
  }
];

export const automations = [
  {
    name: "Director's Dashboard pipeline",
    detail:
      "Every Friday at 8:15am, Apps Script extracts the weekly sales Excel from email, transforms it into Google Sheets, appends week-by-week history, and updates Vercel.",
    stack: "Apps Script · Sheets · Vercel",
    tag: "Scheduled"
  },
  {
    name: "Multi-retailer SKU tracker",
    detail:
      "Daily Apify scrape capturing prices, ratings, and review counts for every StylecraftUS SKU across Amazon, Ulta, Macy's, and Nordstrom into one master sheet.",
    stack: "Apify · Apps Script",
    tag: "Daily Scrape"
  },
  {
    name: "QMS document router",
    detail:
      "Classifies quality documents by area code (GOV, NPD, REG, SUP) into the right Shared Drive folders and automatically updates the Master Document Register.",
    stack: "Apps Script · Drive API v3",
    tag: "Compliance"
  },
  {
    name: "Design asset digests",
    detail:
      "Automated weekly HTML digest summarizing every file addition and revision across the design Dropbox and Google Shared Drives.",
    stack: "Apps Script · Dropbox API",
    tag: "Digest"
  },
  {
    name: "Promotions master sheet",
    detail:
      "Consolidates weekly sell-through, hot/cold SKU, inventory, and PO report emails from Gmail into a single leadership-ready workbook.",
    stack: "Apps Script · Gmail",
    tag: "Reporting"
  },
  {
    name: "LinkedIn content engine",
    detail:
      "Scheduled n8n automation that pulls context and drafts structured LinkedIn posts using the Claude API.",
    stack: "n8n · Claude API",
    tag: "Workflow"
  }
];

export const experience = [
  {
    period: "Present",
    role: "AI Engineer",
    org: "StylecraftUS",
    type: "Product, AI & Operations",
    summary:
      "Architect and ship internal AI platforms, executive analytics, and automation pipelines across StyleCraft, GAMMA+, and Johnny B—including StyleCraft 360, CraftLens, StyleCraft Pro, and StylecraftReach.",
    tags: ["Next.js", "React", "Claude API", "Supabase", "Apps Script", "n8n", "Apify"]
  },
  {
    period: "Founder",
    role: "Founder & Organizer",
    org: "Google Developer Groups on Campus · Florida Atlantic University",
    type: "Community & Leadership",
    summary:
      "Led Google Cloud study jams, certification prep cohorts, and hands-on developer workshops for university engineers.",
    tags: ["Google Cloud", "Developer Community", "Workshops"]
  },
  {
    period: "Academic",
    role: "M.S. Data Science & Analytics",
    org: "Florida Atlantic University",
    type: "Education & Research",
    summary:
      "Applied machine learning, data engineering, and computer vision—earning 3rd place at the FAU Data Engineering Hackathon (3D posture monitoring) and publishing Smart Parking System (Python & OpenCV, IJRASET 2023).",
    tags: ["Machine Learning", "Python", "OpenCV", "Data Engineering"]
  }
];

export const skills = [
  { name: "Claude API & Agents", code: "AI", cat: "ai", level: 94, note: "Grounded tool-calling, MCP servers, deterministic pipelines & prompt systems." },
  { name: "Python & ML", code: "PY", cat: "ai", level: 90, note: "Pandas, scikit-learn, OpenCV, Streamlit apps & data engineering." },
  { name: "Next.js & React", code: "NX", cat: "frontend", level: 94, note: "App Router, TypeScript, Framer Motion, GSAP ScrollTrigger & Tailwind." },
  { name: "PWAs & Motion UI", code: "JS", cat: "frontend", level: 95, note: "Offline service workers, Lenis smooth scroll, SVG micro-art & responsive UX." },
  { name: "Node.js Serverless", code: "ND", cat: "backend", level: 91, note: "Vercel functions, Express APIs, JWT/Clerk auth & automated Vitest suites." },
  { name: "Supabase & PostgreSQL", code: "DB", cat: "backend", level: 89, note: "Versioned snapshots, relational schemas, row-level security & migrations." },
  { name: "Upstash Redis & Crypto", code: "KV", cat: "cloud", level: 87, note: "REST Redis caching, rate limiting, HMAC sessions & AES-256-GCM." },
  { name: "Apps Script · n8n · Apify", code: "AU", cat: "cloud", level: 94, note: "Drive/Gmail/Dropbox automation, scheduled scrapers & reporting pipelines." }
] as const;
