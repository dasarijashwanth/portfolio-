export type ProjectItem = {
  id: string;
  slug: string;
  shortLabel: string;
  name: string;
  category: string;
  metricValue: string;
  metricLabel: string;
  problem: string;
  solution: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  year: string;
  mapX: number;
  mapY: number;
};

export type ResearchItem = {
  id: string;
  shortLabel: string;
  title: string;
  summary: string;
  meta: string;
  linkLabel?: string;
  linkUrl?: string;
  beforeLabel: string;
  afterLabel: string;
  caption: string;
  accent: string;
  kind: "parking" | "rfid" | "maternal" | "medical";
};

export type ExperienceItem = {
  year: string;
  role: string;
  org: string;
  bigNumber: string;
  bigLabel: string;
  summary: string;
  stack: string;
};

export type EducationItem = {
  period: string;
  degree: string;
  institution: string;
  score: string;
};

export type SocialLink = {
  id: "linkedin" | "github" | "profile" | "gdg" | "instagram";
  label: string;
  handle: string;
  url: string;
};

export const profile = {
  slug: "jashu",
  handle: "dasari-jashwanth",
  name: "Dasari Jashwanth",
  role: "AI Engineer at StylecraftUS",
  tagline: "AI Engineer · ML, GenAI & Full-Stack",
  email: "jashwanthdasari143@gmail.com",
  location: "Boca Raton / Delray Beach, FL",
  resumeUrl: "https://dasarijashwanth.github.io/Portfolio-Website-1/files/JashuResume.pdf",
  availability: "Open to full-time AI Engineering & Data Science roles",
  heroLines: ["Turning messy operations", "into sharp AI systems"],
  heroHighlight: "that run themselves.",
  aboutText:
    "AI Engineer at StylecraftUS and M.S. Data Science & Analytics graduate from Florida Atlantic University (3.88 GPA). I take manual weekly workflows, messy datasets, and fragmented tools and turn them into clean AI platforms, predictive models, and dashboards leadership can trust.",
};

export const modelCard = {
  tags: [
    "time-series",
    "classification",
    "rag",
    "agents",
    "computer-vision",
    "sql-analytics",
    "bi-dashboards",
    "automation",
  ],
  rows: [
    { key: "base", value: "M.S. Data Science & Analytics, Florida Atlantic University (GPA 3.88)" },
    { key: "undergrad", value: "B.Tech ECE, Kamala Institute of Technology & Science (CGPA 3.4)" },
    { key: "fine-tuned", value: "AI Engineer, StylecraftUS (Present)" },
    { key: "community", value: "Founder & Organizer, GDG at FAU (Jun 2025 – Present)" },
    { key: "languages", value: "Python · SQL · R · TypeScript · JavaScript" },
    { key: "bi-tools", value: "Power BI · Tableau · Recharts · Supabase" },
  ],
};

export const projects: ProjectItem[] = [
  {
    id: "sc360",
    slug: "stylecraft-360",
    shortLabel: "StyleCraft 360",
    name: "StyleCraft 360",
    category: "full-stack",
    metricValue: "7 depts",
    metricLabel: "unified executive KPIs on one live platform",
    problem:
      "KPIs for Sales, Inventory, Finance, Operations, Customer Service, Marketing, and Manufacturing lived in separate weekly Excel emails.",
    solution:
      "Built an executive command center with weekly in-app entry, XLSX uploads with live diff previews, additive-only Google Sheet sync, versioned snapshots, JWT auth, and 46 automated Vitest tests.",
    highlights: [
      "Three real-data ingestion paths with zero fabricated fallbacks.",
      "Writes a versioned snapshot on every save across a 2022–2027 week calendar.",
      "Protected with JWT authentication and verified by 46 passing automated tests.",
    ],
    stack: ["React", "Vite", "Tailwind", "Recharts", "Express", "Supabase", "Vitest"],
    year: "2026",
    mapX: 28,
    mapY: 42,
  },
  {
    id: "craftlens",
    slug: "craftlens",
    shortLabel: "CraftLens",
    name: "CraftLens",
    category: "ai-intelligence",
    metricValue: "16+ SKUs",
    metricLabel: "normalized motor & pricing specs tracked live",
    problem:
      "The product team tracked competitor prices, ratings, and launches across the barbering market by hand.",
    solution:
      "Engineered a three-phase AI competitive intelligence platform powered by Rainforest API, Google Custom Search, and Claude API—replacing generated guesses with deterministic functions computed from live API payloads.",
    highlights: [
      "Normalizes motor RPM/SPM, battery runtime, and blade specs across 16+ SKUs.",
      "Separates discovery, live pricing telemetry, and market positioning.",
      "Exports executive GTM briefs, TDS sheets, and PPTX decks.",
    ],
    stack: ["Next.js 14", "TypeScript", "Supabase", "Clerk", "Rainforest API", "Claude API", "Meshy 3D"],
    year: "2026",
    mapX: 66,
    mapY: 28,
  },
  {
    id: "dj-finvault",
    slug: "dj-finvault",
    shortLabel: "DJ FinVault",
    name: "DJ FinVault",
    category: "fintech-pwa",
    metricValue: "67 tools",
    metricLabel: "calculators & 9 live IPO registrar integrations",
    problem:
      "Checking family PAN IPO allotments and comparing financial metrics meant jumping between nine separate registrar sites and spreadsheets.",
    solution:
      "Shipped a full-stack personal finance and IPO tracker on Vercel Node.js serverless APIs with Upstash Redis encrypted storage (AES-256-GCM), offline PWA support, and 70 passing tests.",
    highlights: [
      "One-click PAN allotment checks across MUFG Intime, KFintech, Bigshare, Maashitla, Purva, Skyline, MAS, Cameo & Integrated.",
      "Live Mainboard & SME IPO board with GMP and subscription meters.",
      "67 interactive financial calculators with charts and amortization schedules.",
    ],
    stack: ["Node.js", "JavaScript", "Vercel", "Upstash Redis", "AES-256-GCM", "PWA"],
    liveUrl: "https://dj-finvault.vercel.app",
    repoUrl: "https://github.com/dasarijashwanth/dj-finvault",
    year: "2026",
    mapX: 46,
    mapY: 70,
  },
  {
    id: "scpro",
    slug: "stylecraft-pro",
    shortLabel: "StyleCraft Pro",
    name: "StyleCraft Pro",
    category: "mobile-pwa",
    metricValue: "PWA",
    metricLabel: "rebuilt from Kotlin Android for any field device",
    problem:
      "Field sales reps needed SKU lookup, product comparisons, scanning, and lead capture on iOS and Android without waiting on app store installs.",
    solution:
      "Converted a Kotlin/Jetpack Compose Android application into a cross-platform Progressive Web App synced directly to shared Google Sheets through Apps Script.",
    highlights: [
      "Catalog lookup, side-by-side motor comparison, barcode scanning & speed measurement.",
      "Instant lead capture synced directly to shared Google Sheets.",
      "Zero app-store friction—used daily by reps in the field.",
    ],
    stack: ["PWA", "JavaScript", "Apps Script", "Google Sheets", "GitHub Pages"],
    year: "2025",
    mapX: 74,
    mapY: 64,
  },
  {
    id: "screach",
    slug: "stylecraft-reach",
    shortLabel: "StylecraftReach",
    name: "StylecraftReach",
    category: "ai-platform",
    metricValue: "250M+",
    metricLabel: "creator profiles searchable across 3 brands",
    problem:
      "Influencer campaigns for StyleCraft, GAMMA+, and Johnny B ran across disconnected inboxes, links, and spreadsheets.",
    solution:
      "Architected a phased creator platform combining CRM kanban, Modash discovery, Dub.co affiliate ROI attribution, Stripe Connect payouts, a creator approval portal, and Claude API relevance scoring.",
    highlights: [
      "Unifies creator CRM, outreach drafting, and content approvals for 3 brands.",
      "Tracks affiliate ROI with Dub.co attribution and Stripe Connect payouts.",
    ],
    stack: ["Next.js 14", "TypeScript", "Supabase", "Clerk", "Modash", "Dub.co", "Stripe Connect", "Claude API"],
    year: "2026",
    mapX: 20,
    mapY: 74,
  },
  {
    id: "healthcare-sql",
    slug: "healthcare-sql-analytics",
    shortLabel: "Healthcare SQL",
    name: "Healthcare SQL Data Analytics",
    category: "data-analytics",
    metricValue: "SQL",
    metricLabel: "indexed queries optimizing hospital operations",
    problem:
      "Large healthcare service records made utilization reporting and hospital resource allocation slow and opaque.",
    solution:
      "Built complex analytical SQL queries, indexing strategies, and query performance tuning across healthcare datasets to deliver clear capacity and patient-care insights.",
    highlights: [
      "Multi-table joins, window analytics, and index optimization.",
      "Identified operational bottlenecks to guide staffing and hospital resource allocation.",
    ],
    stack: ["SQL", "PostgreSQL", "MySQL", "Query Tuning", "Statistics"],
    year: "2024",
    mapX: 40,
    mapY: 22,
  },
  {
    id: "trader-resume",
    slug: "trader-dj-resume-agent",
    shortLabel: "MCP & GenAI",
    name: "TRADER DJ & Resume GenAI Agent",
    category: "genai-agents",
    metricValue: "MCP",
    metricLabel: "Claude Desktop tool server + NLP resume tailoring",
    problem:
      "Wanted structured NSE market context inside Claude Desktop alongside automated, role-specific resume tailoring.",
    solution:
      "Built a phased Upstox Model Context Protocol (MCP) server for Claude Desktop paired with an NLP/GPT resume enhancement tool that restructures text and optimizes readability.",
    highlights: [
      "Exposes NSE holdings, quotes, and analytics directly through MCP tools.",
      "Tailors resume bullet phrasing and structure against target job descriptions.",
    ],
    stack: ["Python", "MCP Server", "Claude API", "Upstox API", "NLP", "Streamlit"],
    repoUrl: "https://github.com/dasarijashwanth",
    year: "2026",
    mapX: 60,
    mapY: 48,
  },
];

export const researchItems: ResearchItem[] = [
  {
    id: "parking",
    shortLabel: "Smart parking (CV)",
    title: "Automated parking detection with Python & OpenCV",
    summary:
      "A real-time deep-learning computer vision pipeline that detects and tracks available parking spaces, improving efficiency by 25% over traditional manual methods.",
    meta: "Published paper, IJRASET Vol. 11 Issue VIII, August 2023 (ISSN: 2321-9653 · SJ IF: 7.538)",
    linkLabel: "Read the paper",
    linkUrl: "https://dasarijashwanth.github.io/Portfolio-Website-1/files/IJRACET%20PAPER%20DOI.pdf",
    beforeLabel: "Raw lot feed",
    afterLabel: "Detected slots (+25%)",
    caption: "Real-time slot occupancy tracking · IJRASET 2023",
    accent: "#1D4ED8",
    kind: "parking",
  },
  {
    id: "rfid",
    shortLabel: "Smart ration (IoT)",
    title: "Fraud-resistant ration distribution using RFID & IoT",
    summary:
      "An IoT-based public distribution architecture leveraging RFID cardholder authentication to ensure secure, transparent transactions and reduce fraud.",
    meta: "Conference paper, FACET-23, May 2023",
    linkLabel: "Read the paper",
    linkUrl: "https://dasarijashwanth.github.io/Portfolio-Website-1/files/FACET-23-IT18_KS_JASH%20PAPER%20-%20Dasari%20Jashwanth.pdf",
    beforeLabel: "Manual ledger",
    afterLabel: "RFID verified log",
    caption: "Hardware-authenticated public distribution · FACET-23",
    accent: "#C2410C",
    kind: "rfid",
  },
  {
    id: "maternal",
    shortLabel: "Maternal health ML",
    title: "Predicting maternal health risks from Fitbit streams",
    summary:
      "Machine learning models trained on physiological Fitbit time-series across pregnancy stages to flag early risk indicators for postpartum depression and preeclampsia.",
    meta: "Applied ML research, Florida Atlantic University, 2025",
    beforeLabel: "Raw wearables",
    afterLabel: "Risk trajectory",
    caption: "Longitudinal feature engineering across trimesters",
    accent: "#0F766E",
    kind: "maternal",
  },
  {
    id: "medical-cnn",
    shortLabel: "Medical image CNN",
    title: "Tumor & fracture classification with TensorFlow CNNs",
    summary:
      "Convolutional neural networks trained in TensorFlow and Keras on labeled medical imaging datasets to assist radiologists with faster abnormality triage.",
    meta: "Deep learning project, 2024",
    beforeLabel: "Original scan",
    afterLabel: "CNN attention",
    caption: "Multi-layer CNN radiology screening prototype",
    accent: "#4338CA",
    kind: "medical",
  },
];

export const experience: ExperienceItem[] = [
  {
    year: "2026",
    role: "AI Engineer",
    org: "StylecraftUS",
    bigNumber: "7",
    bigLabel: "departments unified inside StyleCraft 360 with 46 automated tests",
    summary:
      "Architect and ship internal AI platforms, executive analytics, and Apps Script / n8n / Apify automation pipelines across StyleCraft, GAMMA+, and Johnny B—including StyleCraft 360, CraftLens, StyleCraft Pro, and StylecraftReach.",
    stack: "Next.js · React · Claude API · Supabase · Apps Script · n8n · Apify",
  },
  {
    year: "2025",
    role: "Founder & Organizer",
    org: "Google Developer Groups at Florida Atlantic University",
    bigNumber: "GDG",
    bigLabel: "university chapter built for AI, Cloud, and app development",
    summary:
      "Organize technical workshops, study jams, and certification prep cohorts. Coordinate with Google Developer Relations, mentor student teams, and grow an active developer community on campus.",
    stack: "Google Cloud · AI Workshops · Community Leadership",
  },
  {
    year: "2025",
    role: "IT / Data Intern",
    org: "H.U.G (Help Us Grow) Reading Program Company",
    bigNumber: "3.88",
    bigLabel: "M.S. Data Science GPA at FAU alongside applied analytics work",
    summary:
      "Focused on data analysis and technology-driven solutions to enhance reading program efficiency—handling data processing, structured reporting, and internal system optimization.",
    stack: "Python · SQL · Data Analysis · Reporting",
  },
  {
    year: "2025",
    role: "Front Desk Staff (FDS)",
    org: "Dept. of Housing & Residential Education, FAU",
    bigNumber: "Aug–Dec",
    bigLabel: "campus operations role at Florida Atlantic University Boca Raton",
    summary:
      "Supported residents and maintained efficient communication across housing operations, administrative workflows, and student services.",
    stack: "Operations · Communication · Administration",
  },
];

export const education: EducationItem[] = [
  { period: "Spring 2024 – Fall 2025", degree: "M.S. in Data Science & Analytics", institution: "Florida Atlantic University", score: "GPA 3.88" },
  { period: "2019 – 2023", degree: "B.Tech in Electronics & Communication", institution: "Kamala Institute of Technology & Science", score: "CGPA 3.4" },
  { period: "2017 – 2019", degree: "Intermediate (MPC)", institution: "TSWRIES (COE)", score: "95%" },
  { period: "2016 – 2017", degree: "SSC", institution: "TSWR (Boys) Manakondur", score: "9.2 CGPA" },
];

export const toolkitGroups = [
  {
    title: "AI & Machine Learning",
    subtitle: "Model, validate, deploy",
    tools: [
      { name: "Claude API", where: "CraftLens, StylecraftReach & LinkedIn workflow" },
      { name: "MCP Servers", where: "TRADER DJ Upstox server for Claude Desktop" },
      { name: "TensorFlow", where: "Medical Image CNN abnormality detection" },
      { name: "Keras", where: "Deep learning imaging classifiers" },
      { name: "OpenCV", where: "Smart Parking System (IJRASET 2023)" },
      { name: "Scikit-learn", where: "Maternal Health Risk ML (Fitbit)" },
      { name: "NLP", where: "GenAI Resume Enhancement tool" },
    ],
  },
  {
    title: "Web & PWAs",
    subtitle: "Fast interfaces that ship",
    tools: [
      { name: "Next.js 14", where: "CraftLens, StylecraftReach & this portfolio" },
      { name: "React", where: "StyleCraft 360 executive dashboard" },
      { name: "TypeScript", where: "Internal platforms & strict API layers" },
      { name: "Node.js", where: "DJ FinVault serverless APIs & Express" },
      { name: "Tailwind", where: "Design systems across web apps" },
      { name: "Recharts", where: "StyleCraft 360 KPI charts" },
      { name: "PWA", where: "StyleCraft Pro & DJ FinVault mobile apps" },
    ],
  },
  {
    title: "Data & Analytics",
    subtitle: "Numbers leadership trusts",
    tools: [
      { name: "Python", where: "ML research, OpenCV & Streamlit agents" },
      { name: "SQL", where: "Healthcare analytics & relational tuning" },
      { name: "R", where: "Statistical modeling & FAU coursework" },
      { name: "PostgreSQL", where: "Supabase schemas & snapshot history" },
      { name: "MySQL", where: "Healthcare service database analytics" },
      { name: "Power BI", where: "Executive BI & reporting" },
      { name: "Tableau", where: "Data visualization & storytelling" },
      { name: "Pandas", where: "Feature engineering & data cleaning" },
    ],
  },
  {
    title: "Automation & Cloud",
    subtitle: "Pipelines always running",
    tools: [
      { name: "Apps Script", where: "Director's Dashboard, QMS router & Sheets sync" },
      { name: "n8n", where: "Scheduled Claude LinkedIn workflow" },
      { name: "Apify", where: "Daily Amazon, Ulta, Macy's & Nordstrom scraper" },
      { name: "Supabase", where: "StyleCraft 360, CraftLens & StylecraftReach" },
      { name: "Upstash Redis", where: "DJ FinVault encrypted AES-256-GCM storage" },
      { name: "Docker", where: "Reproducible services & environments" },
      { name: "Google Cloud", where: "GDG at FAU study jams & Workspace APIs" },
      { name: "Vercel", where: "Production hosting & edge deployments" },
    ],
  },
];

export const socialLinks: SocialLink[] = [
  { id: "linkedin", label: "LinkedIn", handle: "/in/jashwanthdasari2001", url: "https://www.linkedin.com/in/jashwanthdasari2001" },
  { id: "github", label: "GitHub", handle: "@dasarijashwanth", url: "https://github.com/dasarijashwanth" },
  { id: "profile", label: "Profile Card", handle: "jashwanth-dasari-profile-card.netlify.app", url: "https://jashwanth-dasari-profile-card.netlify.app/" },
  { id: "gdg", label: "Google Dev (GDG)", handle: "g.dev/JashwanthDasari", url: "https://g.dev/JashwanthDasari" },
  { id: "instagram", label: "Instagram", handle: "@dasarijashwanth", url: "https://www.instagram.com/dasarijashwanth" },
];
