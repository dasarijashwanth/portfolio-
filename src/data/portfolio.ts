export type ProjectArtKind = "bars" | "radar" | "vault" | "phone" | "network" | "wave";

export type ProjectItem = {
  id: string;
  name: string;
  category: "ai" | "fullstack" | "mobile";
  categoryLabel: string;
  status: "Live" | "Production" | "Active" | "Published" | "Research" | "Completed";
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

export type ExperienceItem = {
  period: string;
  role: string;
  org: string;
  type: string;
  summary: string;
  tags: string[];
};

export type EducationItem = {
  period: string;
  degree: string;
  institution: string;
  score: string;
  focus: string;
};

export type PublicationItem = {
  title: string;
  venue: string;
  date: string;
  metrics: string;
  summary: string;
  doiUrl: string;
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
  role: "AI Engineer & Data Scientist",
  badge: "AI Systems · StylecraftUS · M.S. FAU",
  heroLines: ["Intelligence.", "Engineered Pro.", "Built to ship."],
  heroLede:
    "AI Engineer & Data Science M.S. (FAU) building internal AI platforms, executive telemetry dashboards, ML models, and automated workflows that replace manual work.",
  location: "Boca Raton / Delray Beach, FL · United States",
  email: "jashwanthdasari143@gmail.com",
  phone: "+91 9063998345",
  resumeUrl: "https://dasarijashwanth.github.io/Portfolio-Website-1/files/JashuResume.pdf",
  availability: "Open to Full-Time Data Science & AI Engineering Roles",
  aboutQuote:
    "I turn complex datasets and manual weekly processes into automated ML pipelines and crisp interfaces leadership can read in seconds.",
  aboutSummary: [
    "I recently graduated with an M.S. in Data Science and Analytics (GPA 3.88) from Florida Atlantic University and serve as an AI Engineer at StylecraftUS—building internal systems used daily across product, marketing, sales, finance, and operations.",
    "My work spans Python, SQL, R, TensorFlow, Power BI, Tableau, Next.js, and grounded Claude/MCP agents, alongside two published engineering papers, developer mentorship as Founder & Organizer of GDG on Campus FAU, and full-stack builds like DJ FinVault."
  ],
  focusAreas: [
    {
      title: "AI Systems, ML & Computer Vision",
      detail:
        "Grounded LLM/MCP pipelines (Claude API, Rainforest & Search APIs), predictive ML modeling, and TensorFlow/OpenCV vision systems."
    },
    {
      title: "Full-Stack Web, BI & Offline PWAs",
      detail:
        "Executive telemetry dashboards, SQL analytics, Power BI/Tableau reporting, encrypted Redis storage, and mobile-first PWAs."
    },
    {
      title: "End-to-End Workflow Automation",
      detail:
        "Scheduled Apps Script, n8n, and Apify pipelines eliminating hours of weekly reporting, retail scraping, and QMS document routing."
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
  { value: "10", label: "AI, ML & full-stack systems" },
  { value: "3.88", label: "M.S. Data Science GPA (FAU)" },
  { value: "2", label: "published research papers" },
  { value: "67", label: "calculators in DJ FinVault" }
];

export const ticker = [
  { name: "Next.js & React", tag: "Frontend" },
  { name: "Python · SQL · R", tag: "Data Science" },
  { name: "TensorFlow & OpenCV", tag: "Deep Learning" },
  { name: "Claude API & MCP Servers", tag: "AI Agents" },
  { name: "Power BI & Tableau", tag: "Analytics" },
  { name: "Supabase & PostgreSQL", tag: "Database" },
  { name: "Upstash Redis & AES-256", tag: "Storage" },
  { name: "Apps Script · n8n · Apify", tag: "Automation" },
  { name: "Docker · Google Cloud · AWS", tag: "Cloud" }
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
    categoryLabel: "AI & ML",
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
    id: "maternal-health",
    name: "Maternal Health Risk ML",
    category: "ai",
    categoryLabel: "AI & ML",
    status: "Research",
    year: "2025",
    art: "wave",
    tagline: "Predicting high-risk maternal conditions using physiological Fitbit time-series data.",
    summary:
      "Developed a machine learning model to predict high-risk maternal health conditions—including postpartum depression and preeclampsia—by analyzing physiological Fitbit data across pregnancy stages.",
    stack: ["Python", "Pandas", "Scikit-learn", "Feature Engineering", "Predictive Modeling"],
    highlights: [
      "Engineered longitudinal physiological features from wearable Fitbit streams across trimesters.",
      "Trained and validated classification models to flag early risk indicators for proactive care.",
      "Aligned with FAU Data Engineering research on safer pregnancy monitoring."
    ],
    metrics: [
      { k: "Signals", v: "Fitbit wearables" },
      { k: "Targets", v: "PPD · Preeclampsia" },
      { k: "Domain", v: "Healthcare ML" }
    ]
  },
  {
    id: "smart-parking",
    name: "Smart Parking System",
    category: "ai",
    categoryLabel: "AI & ML",
    status: "Published",
    year: "2023",
    art: "radar",
    tagline: "Real-time computer vision parking detection (+25% efficiency, IJRASET published).",
    summary:
      "Designed and implemented a computer vision system to detect and manage parking spaces in real time using Python, OpenCV, and deep learning—improving efficiency by 25% over traditional methods.",
    liveUrl: "https://dasarijashwanth.github.io/Portfolio-Website-1/files/IJRACET%20PAPER%20DOI.pdf",
    stack: ["Python", "OpenCV", "Deep Learning", "Computer Vision"],
    highlights: [
      "Published in IJRASET (Vol. 11, Issue VIII, August 2023, ISSN: 2321-9653, SJ Impact Factor: 7.538).",
      "Automated vehicle tracking and live space availability updates to minimize manual oversight.",
      "Achieved a 25% efficiency gain over conventional parking detection approaches."
    ],
    metrics: [
      { k: "Efficiency", v: "+25% vs baseline" },
      { k: "Journal", v: "IJRASET 2023" },
      { k: "Impact Factor", v: "7.538" }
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
    categoryLabel: "AI & ML",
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
    id: "medical-cnn",
    name: "Medical Image CNN Analysis",
    category: "ai",
    categoryLabel: "AI & ML",
    status: "Research",
    year: "2024",
    art: "radar",
    tagline: "Deep learning CNNs detecting tumors and fractures across radiology datasets.",
    summary:
      "Implemented Convolutional Neural Networks (CNNs) with TensorFlow and Keras to classify abnormalities such as tumors and fractures on large medical imaging datasets, assisting radiologists with fast triage.",
    stack: ["Python", "TensorFlow", "Keras", "CNNs", "Medical Imaging"],
    highlights: [
      "Trained multi-layer CNN architectures on large labeled diagnostic imaging datasets.",
      "Engineered preprocessing pipelines for consistent lesion, tumor, and fracture classification.",
      "Built to accelerate diagnostic review workflows with calibrated confidence outputs."
    ],
    metrics: [
      { k: "Framework", v: "TensorFlow + Keras" },
      { k: "Architecture", v: "Deep CNN" },
      { k: "Focus", v: "Radiology triage" }
    ]
  },
  {
    id: "healthcare-sql",
    name: "Healthcare SQL Analytics",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    status: "Completed",
    year: "2024",
    art: "bars",
    tagline: "High-throughput SQL analytics, indexing, and operational optimization for hospitals.",
    summary:
      "Performed comprehensive SQL data analysis on healthcare services to surface utilization trends, optimize hospital resource allocation, and accelerate query execution via indexing and tuning.",
    stack: ["SQL", "PostgreSQL", "MySQL", "Query Tuning", "Statistical Analysis"],
    highlights: [
      "Designed multi-table analytical queries and indexing strategies to cut reporting latency.",
      "Audited patient throughput and departmental utilization to guide staffing and capacity planning.",
      "Delivered statistical summaries supporting data-driven hospital administration decisions."
    ],
    metrics: [
      { k: "Engine", v: "SQL · PostgreSQL" },
      { k: "Optimization", v: "Indexed queries" },
      { k: "Output", v: "Resource KPIs" }
    ]
  },
  {
    id: "trader-resume-ai",
    name: "GenAI Resume & TRADER DJ",
    category: "ai",
    categoryLabel: "AI & ML",
    status: "Active",
    year: "2026",
    art: "wave",
    tagline: "NLP/GPT resume optimization agent alongside an Upstox NSE MCP trading server.",
    summary:
      "Combines an NLP & Generative AI resume enhancement pipeline—restructuring and tailoring resumes for role-specific fit—with TRADER DJ, an Upstox Model Context Protocol server for Claude Desktop.",
    repoUrl: "https://github.com/dasarijashwanth",
    stack: ["NLP", "Claude & GPT APIs", "MCP Server", "Python", "Upstox API", "Streamlit"],
    highlights: [
      "Automates resume parsing, readability scoring, and job-specific content tailoring via LLM agents.",
      "Exposes structured NSE market quotes, holdings, and analytical tools over MCP for Claude Desktop."
    ],
    metrics: [
      { k: "Agents", v: "NLP + MCP" },
      { k: "Resume", v: "GenAI tailoring" },
      { k: "Market", v: "NSE India" }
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

export const experience: ExperienceItem[] = [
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
    period: "Jun 2025 – Present",
    role: "Founder & Organizer",
    org: "Google Developer Groups at Florida Atlantic University",
    type: "Community & Leadership",
    summary:
      "Organize technical events, workshops, and study jams focused on AI, Cloud, and app development. Coordinate with Google Developer Relations, mentor student teams, and grow an active campus tech community.",
    tags: ["Google Cloud", "AI Workshops", "Developer Relations", "Mentorship"]
  },
  {
    period: "May 2025 – Present",
    role: "IT / Data Intern",
    org: "H.U.G (Help Us Grow) Reading Program Company",
    type: "Data & Analytics",
    summary:
      "Focused on data analysis and technology-driven solutions to enhance program efficiency—handling data processing, structured reporting, and internal system optimization.",
    tags: ["Data Analysis", "Reporting", "Systems Optimization", "Python · SQL"]
  },
  {
    period: "Aug 2025 – Dec 2025",
    role: "Front Desk Staff (FDS)",
    org: "Department of Housing & Residential Education, FAU",
    type: "Campus Operations",
    summary:
      "Supported residents and maintained operational communication within housing administration—handling administrative workflows, customer service, and campus safety at FAU Boca Raton.",
    tags: ["Operations", "Administration", "FAU Boca Raton"]
  }
];

export const education: EducationItem[] = [
  {
    period: "Spring 2024 – Fall 2025",
    degree: "M.S. in Data Science and Analytics",
    institution: "Florida Atlantic University",
    score: "GPA: 3.88",
    focus: "Machine learning, statistical modeling, deep learning, SQL & big data engineering."
  },
  {
    period: "2019 – 2023",
    degree: "B.Tech in Electronics and Communication",
    institution: "Kamala Institute of Technology & Science",
    score: "CGPA: 3.4",
    focus: "Embedded systems, RFID/IoT architecture, computer vision, and C/C++/Python foundations."
  },
  {
    period: "2017 – 2019",
    degree: "Intermediate (MPC)",
    institution: "TSWRIES (COE)",
    score: "95%",
    focus: "Mathematics, Physics, and Chemistry honors track."
  },
  {
    period: "2016 – 2017",
    degree: "Secondary School Certificate (SSC)",
    institution: "TSWR (Boys) Manakondur",
    score: "9.2 CGPA",
    focus: "Foundational STEM and analytical coursework."
  }
];

export const publications: PublicationItem[] = [
  {
    title: "Smart Parking System using Python and OpenCV",
    venue: "International Journal for Research in Applied Science and Engineering Technology (IJRASET)",
    date: "Vol. 11, Issue VIII · August 2023",
    metrics: "ISSN: 2321-9653 · IC Value: 45.98 · SJ Impact Factor: 7.538",
    summary:
      "Designed an automated deep-learning parking space detection system with real-time updates—improving detection efficiency by 25% and reducing human intervention.",
    doiUrl: "https://dasarijashwanth.github.io/Portfolio-Website-1/files/IJRACET%20PAPER%20DOI.pdf"
  },
  {
    title: "Smart Ration Card System using RFID & IoT",
    venue: "FACET-23, National Conference",
    date: "May 2023",
    metrics: "Peer-Reviewed Conference Paper",
    summary:
      "Engineered a robust IoT and RFID authentication system for public distribution—securing cardholder verification, reducing fraud, and improving transparency.",
    doiUrl: "https://dasarijashwanth.github.io/Portfolio-Website-1/files/FACET-23-IT18_KS_JASH%20PAPER%20-%20Dasari%20Jashwanth.pdf"
  }
];

export const skills = [
  { name: "Python · SQL · R · C/C++", code: "PY", cat: "ai", level: 94, note: "Core languages for machine learning, feature engineering, analytical queries & systems." },
  { name: "Claude API, NLP & MCP Agents", code: "AI", cat: "ai", level: 94, note: "Grounded tool-calling, MCP servers, deterministic pipelines & GenAI systems." },
  { name: "TensorFlow, Keras & OpenCV", code: "CV", cat: "ai", level: 90, note: "CNNs for medical imaging, real-time computer vision & predictive modeling." },
  { name: "Power BI, Tableau & Viz", code: "BI", cat: "ai", level: 91, note: "Pandas, NumPy, Matplotlib, Seaborn & executive BI dashboards." },
  { name: "Next.js, React & TypeScript", code: "NX", cat: "frontend", level: 94, note: "App Router, Framer Motion, GSAP ScrollTrigger, HTML5, CSS3 & Tailwind." },
  { name: "PWAs & Motion UI", code: "JS", cat: "frontend", level: 95, note: "Offline service workers, Lenis smooth scroll, SVG micro-art & responsive UX." },
  { name: "Node.js Serverless & Express", code: "ND", cat: "backend", level: 91, note: "Vercel functions, REST APIs, JWT/Clerk auth & automated Vitest suites." },
  { name: "PostgreSQL, MySQL & MongoDB", code: "DB", cat: "backend", level: 90, note: "Supabase, relational schema design, query indexing & Redis encrypted storage." },
  { name: "Cloud & Automation", code: "CL", cat: "cloud", level: 93, note: "Google Cloud, AWS, Docker, Git/GitHub, Apps Script, n8n & Apify pipelines." }
] as const;
