// Edit this single file to update your portfolio profile, projects, experience, skills and FAQs.
window.PORTFOLIO = {
  profile: {
    brand: "DJ",
    name: "Dasari Jashwanth",
    role: "Full-Stack Web Developer",
    badge: "Available for Web & Full-Stack Projects",
    heroLines: ["Clean code.", "Fast products.", "Built to last."],
    heroLede: "I design and build responsive web apps, serverless APIs, and financial tools focused on speed, clarity, and real-world utility.",
    location: "India",
    email: "jashwanthdasari143@gmail.com",
    phone: "+91 9063998345",
    github: "https://github.com/dasarijashwanth",
    linkedin: "",
    resumeUrl: "",
    aboutSummary: [
      "I am Dasari Jashwanth, a full-stack web developer focused on fast, clean, user-friendly web applications.",
      "I like building zero-bloat interfaces, reliable serverless backends on Vercel, and practical tools that work smoothly across desktop and mobile."
    ],
    focusAreas: [
      { title: "Frontend Engineering", detail: "Responsive vanilla JS, React/Next.js, accessible UI systems, and mobile-first PWAs." },
      { title: "Backend & APIs", detail: "Node.js serverless functions, REST integrations, caching, auth, and encrypted storage." },
      { title: "Product Polish", detail: "Clean typography, high-contrast palettes, fast page loads, and thorough automated testing." }
    ]
  },

  stats: [
    { value: "1+", label: "live flagship app" },
    { value: "9", label: "registrar integrations" },
    { value: "67", label: "financial calculators" },
    { value: "100%", label: "responsive mobile UX" }
  ],

  ticker: [
    { name: "JavaScript / ES2024", tag: "Core" },
    { name: "Node.js", tag: "Backend" },
    { name: "HTML5 & Modern CSS", tag: "UI/UX" },
    { name: "Vercel Serverless", tag: "Cloud" },
    { name: "Upstash Redis", tag: "Storage" },
    { name: "REST APIs & Scraping", tag: "Integrations" },
    { name: "PWA & Service Workers", tag: "Mobile" },
    { name: "Git & CI/CD", tag: "Workflow" }
  ],

  projects: [
    {
      id: "dj-finvault",
      name: "DJ FinVault",
      category: "fullstack",
      categoryLabel: "Full-Stack",
      status: "Live",
      year: "2026",
      tagline: "Live Indian IPO board, one-click family PAN allotment checker across 9 registrars, and 67 money calculators.",
      summary: "A full-stack personal finance and IPO tracking platform built with vanilla JS, Node.js serverless functions on Vercel (bom1), Upstash Redis encrypted storage, and offline PWA support.",
      liveUrl: "https://dj-finvault.vercel.app",
      repoUrl: "https://github.com/dasarijashwanth/dj-finvault",
      stack: ["Node.js", "Vanilla JS", "Vercel", "Upstash Redis", "PWA", "AES-256-GCM"],
      highlights: [
        "Aggregates live Mainboard and SME IPO data with GMP, subscription meters, and Upstox official feed merging.",
        "One-click allotment lookup across 9 registrars (MUFG Intime, KFintech, Bigshare, Maashitla, Purva, Skyline, MAS, Cameo, Integrated).",
        "Includes 67 interactive financial & IPO calculators with sliders, SVG charts, and amortization tables.",
        "Supports invite-only accounts, guest mode, multi-language switching, and mobile standalone PWA layout."
      ],
      metrics: [
        { k: "Registrars", v: "9 integrated" },
        { k: "Calculators", v: "67 tools" },
        { k: "Test suite", v: "70 passing tests" }
      ]
    },
    {
      id: "project-template-2",
      name: "Project Slot Two (Template)",
      category: "frontend",
      categoryLabel: "Frontend",
      status: "Template",
      year: "2026",
      tagline: "Replace this slot in portfolio-data.js with your next frontend or UI project.",
      summary: "Base template entry demonstrating the Frontend project card, detail modal, stack badges, and responsive layout.",
      liveUrl: "",
      repoUrl: "https://github.com/dasarijashwanth",
      stack: ["HTML/CSS", "JavaScript", "Responsive UI"],
      highlights: [
        "Open portfolio-data.js to customize the title, description, stack tags, and links.",
        "Supports live demo URLs, GitHub repository links, and detailed architecture notes."
      ],
      metrics: [
        { k: "Category", v: "Frontend" },
        { k: "Status", v: "Editable slot" }
      ]
    },
    {
      id: "project-template-3",
      name: "API & Automation Slot (Template)",
      category: "tools",
      categoryLabel: "Tools & APIs",
      status: "Template",
      year: "2026",
      tagline: "Replace this slot in portfolio-data.js with a CLI tool, API service, or automation workflow.",
      summary: "Base template entry for backend APIs, developer tools, or automation scripts you want to showcase.",
      liveUrl: "",
      repoUrl: "https://github.com/dasarijashwanth",
      stack: ["Node.js", "REST API", "Automation"],
      highlights: [
        "Filterable by category tabs (All, Full-Stack, Frontend, Tools & APIs) and live search.",
        "Switch between Cards view and Table view just like DJ FinVault."
      ],
      metrics: [
        { k: "Category", v: "Tools & APIs" },
        { k: "Status", v: "Editable slot" }
      ]
    }
  ],

  experience: [
    {
      period: "2026 — Present",
      role: "Independent Full-Stack Developer",
      org: "Personal Projects & Open Builds",
      type: "Product Engineering",
      summary: "Designing, building, and deploying full-stack web tools end-to-end — from UI/UX systems and responsive PWAs to serverless APIs and automated test suites.",
      tags: ["Node.js", "Vercel", "UI/UX", "PWAs", "Security"]
    },
    {
      period: "Edit in portfolio-data.js",
      role: "Your Role / Education Title",
      org: "Company, College, or Organization",
      type: "Template Slot",
      summary: "Add your internships, work experience, certifications, or degree details in portfolio-data.js under the experience array.",
      tags: ["Template", "Editable"]
    }
  ],

  skills: [
    { name: "JavaScript (ES2024)", code: "JS", cat: "frontend", level: 92, note: "DOM architecture, async flows, client-side state & charts." },
    { name: "HTML5 & Modern CSS", code: "UI", cat: "frontend", level: 94, note: "Design tokens, responsive Grid/Flex, animations & accessibility." },
    { name: "Progressive Web Apps", code: "PWA", cat: "frontend", level: 88, note: "Service workers, offline caching, manifest & mobile safe areas." },
    { name: "Node.js", code: "Node", cat: "backend", level: 90, note: "Serverless APIs, HTTP servers, crypto & automated test suites." },
    { name: "REST & Third-Party APIs", code: "API", cat: "backend", level: 89, note: "Resilient fetching, parsing, retries & rate limiting." },
    { name: "Authentication & Crypto", code: "Auth", cat: "backend", level: 86, note: "HMAC sessions, scrypt password hashing & AES-256-GCM." },
    { name: "Vercel & Serverless", code: "VCL", cat: "cloud", level: 88, note: "Edge headers, scheduled triggers, bom1 functions & CI/CD." },
    { name: "Upstash Redis", code: "KV", cat: "cloud", level: 84, note: "Low-latency REST Redis caching, rate limits & user storage." },
    { name: "Git & GitHub", code: "Git", cat: "tools", level: 90, note: "Clean commit workflows, branching & production releases." },
    { name: "Automated Testing", code: "Test", cat: "tools", level: 85, note: "node:test unit & integration coverage with mock fixtures." }
  ],

  faqs: [
    {
      q: "How do I customize this base portfolio?",
      a: "Open portfolio-data.js and update the profile, projects, experience, skills, and faqs arrays. Everything renders automatically from that single file."
    },
    {
      q: "What stack powers this portfolio?",
      a: "Zero-framework vanilla HTML, CSS, and ES modules with a tiny Node.js build script (scripts/build.mjs) that splits and hashes assets for instant loading on Vercel."
    },
    {
      q: "Are you available for freelance or full-time opportunities?",
      a: "Yes — reach out via email (jashwanthdasari143@gmail.com) or phone (+91 9063998345) on the Contact tab."
    },
    {
      q: "Can I add more projects, resume PDF, or social links?",
      a: "Yes. Add entries to window.PORTFOLIO.projects or set linkedin and resumeUrl in window.PORTFOLIO.profile inside portfolio-data.js."
    }
  ]
};
