/**
 * Single source of truth for portfolio content.
 *
 * Honesty rules:
 * - Only verified facts and measured numbers. No invented stats,
 *   testimonials, customers, or certifications.
 * - Evaluation numbers come from the projects' own eval reports on
 *   labelled SYNTHETIC data and are labelled as such wherever shown.
 * - No start date for the Deister Software role: Abdul's resumes
 *   disagree, so the site states the role without a date.
 */

export const site = {
  name: "Abdul Haq Zulfiqar",
  role: "Junior Application Developer · Applied AI",
  tagline: "Applied AI and business software — measured, privacy-aware, human-approved.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-da5c.vercel.app",
  email: "afaqa1763@gmail.com",
  github: "https://github.com/Abdul-HaqZ",
  linkedin: "https://www.linkedin.com/in/abdul-h4q",
  location: "Islamabad, Pakistan",
};

export interface Metric {
  value: string;
  label: string;
  basis: string;
}

export interface Project {
  slug: string;
  name: string;
  kind: string;
  status: "flagship" | "project" | "client" | "building";
  summary: string;
  problem: string;
  architecture: string[];
  evidence: Metric[];
  honestLimits: string[];
  stack: string[];
  github?: string;
  live?: string;
  screenshot?: { src: string; alt: string };
  detailPage?: boolean;
}

export const projects: Project[] = [
  {
    slug: "belegpilot",
    name: "BelegPilot",
    kind: "E-invoicing workflow",
    status: "flagship",
    summary: "German supplier invoices → validated structured data for XRechnung/ZUGFeRD workflows, with human review.",
    problem:
      "Supplier invoices arrive as messy PDFs and scans. Silent extraction errors corrupt totals, VAT, and IBANs. BelegPilot validates first and asks a human before export.",
    architecture: [
      "Deterministic extraction, confidence + source snippet per field; optional local Ollama gap-fill",
      "Validation: line sums, totals, VAT, IBAN mod-97, dates",
      "Human review queue with audit log; PII pseudonymised before model calls",
      "JSON + draft XRechnung-style XML (labelled not certified)",
    ],
    evidence: [
      { value: "92.7%", label: "field accuracy", basis: "noisy synthetic invoices" },
      { value: "4/4", label: "planted errors caught", basis: "0 false errors, 12 clean docs" },
      { value: "21", label: "backend tests", basis: "pytest, GitHub Actions CI" },
    ],
    honestLimits: [
      "Synthetic evaluation data; held-out real-invoice evaluation is next.",
      "XML export is a draft, not certified XRechnung/ZUGFeRD.",
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "Python", "SQLAlchemy", "Docker"],
    github: "https://github.com/Abdul-HaqZ/belegpilot",
    live: "https://belegpilot-eight.vercel.app",
    screenshot: {
      src: "/screenshots/belegpilot-frontend.png",
      alt: "BelegPilot review interface with extracted invoice fields and confidence scores",
    },
    detailPage: true,
  },
  {
    slug: "anfragepilot",
    name: "AnfragePilot",
    kind: "Enquiry-to-CRM agent",
    status: "flagship",
    summary: "German customer enquiries → structured CRM leads and Sie/du-correct reply drafts. Human approval required.",
    problem:
      "Enquiries get lost in inboxes; generic agents use the wrong register and invent prices or promises. AnfragePilot makes the guardrails the product.",
    architecture: [
      "Extraction with confidence + source snippets; Sie/du detection",
      "Guardrail: drafts cannot invent amounts, dates, or promises",
      "Approval gate — nothing sent, CRM untouched before approval",
      "Least-privilege MCP CRM server; one-time approval tokens, no delete tool",
    ],
    evidence: [
      { value: "98.1%", label: "field accuracy", basis: "noisy synthetic enquiries" },
      { value: "100%", label: "register + guardrail pass", basis: "20 labelled synthetic enquiries" },
      { value: "35", label: "backend tests", basis: "incl. 1/1 injection case resisted" },
    ],
    honestLimits: [
      "Synthetic evaluation data; real enquiries + native-speaker review next.",
      "Never auto-sends. A human always sends the reply.",
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "Python", "MCP", "Docker"],
    github: "https://github.com/Abdul-HaqZ/anfragepilot",
    live: "https://anfragepilot-eight.vercel.app",
    screenshot: {
      src: "/screenshots/anfragepilot-frontend.png",
      alt: "AnfragePilot approval queue with a Sie-form reply draft and guardrail checks",
    },
    detailPage: true,
  },
  {
    slug: "modern-rice-mills",
    name: "Modern Rice & General Mills",
    kind: "EvolveMyCo client platform",
    status: "client",
    summary: "Heritage-led website for a rice business: story, products, FAQ, and a secure enquiry workflow.",
    problem: "A trust-based business with no digital presence. The site answers customer questions up front and routes enquiries without interrupting operations.",
    architecture: [
      "Next.js/TypeScript, SEO, sitemap, accessible responsive design",
      "Enquiry API: validation, honeypot, rate limiting, security headers",
    ],
    evidence: [
      { value: "14", label: "FAQ answers", basis: "MOQ, packaging, delivery, payment" },
      { value: "17", label: "tests passing", basis: "Vitest, enquiry + rate-limit logic" },
    ],
    honestLimits: ["In development via EvolveMyCo; launch pending client-confirmed facts."],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vitest"],
    screenshot: {
      src: "/screenshots/modern-rice-mills-frontend.png",
      alt: "Modern Rice and General Mills homepage",
    },
  },
  {
    slug: "medmappk",
    name: "MedMapPk",
    kind: "Emergency-dispatch app",
    status: "project",
    summary: "Flutter app connecting patients, volunteers, and ambulances with maps, routing, and realtime requests.",
    problem: "In an emergency, finding nearby help fast is the product. Roles and request state are modelled first-class.",
    architecture: [
      "Flutter/Dart, role-based domain models",
      "Firebase Auth + Realtime Database",
      "Google Maps search and routing",
    ],
    evidence: [{ value: "~1,700", label: "lines of Dart", basis: "dispatch domain + flows" }],
    honestLimits: ["Prototype, not a production emergency service."],
    stack: ["Flutter", "Dart", "Firebase", "Google Maps"],
    github: "https://github.com/Abdul-HaqZ/MedMapPk",
  },
  {
    slug: "ai-puzzle-solver",
    name: "AI Puzzle Solver",
    kind: "Classical AI search",
    status: "project",
    summary: "Sudoku and 8-puzzle solvers comparing search strategies, served by a Flask API.",
    problem: "Competing strategies on the same problem, so behaviour can be compared — not one solver that happens to work.",
    architecture: [
      "Backtracking + forward checking/CSP; state-space search",
      "Flask API, Next.js/TypeScript frontend (v0 scaffolding disclosed in repo)",
    ],
    evidence: [{ value: "2", label: "solvers", basis: "multiple search strategies" }],
    honestLimits: ["Course project scope."],
    stack: ["Python", "Flask", "Next.js", "TypeScript"],
    github: "https://github.com/Abdul-HaqZ/ai-puzzle-solver",
  },
  {
    slug: "featured-events-web",
    name: "Featured Events Web",
    kind: "Frontend engineering",
    status: "project",
    summary: "Events listing interface in React, TypeScript, Vite, and Tailwind. Sample data, labelled.",
    problem: "Reusable listing-and-detail component patterns, the same base used for EvolveMyCo client sites.",
    architecture: ["React + TypeScript components", "Vite build, Tailwind design system"],
    evidence: [{ value: "~1,050", label: "lines of TS/TSX", basis: "component-based UI" }],
    honestLimits: ["Frontend only; sample data, no production backend."],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    github: "https://github.com/Abdul-HaqZ/featured-events-web",
  },
];

export const building = [
  {
    name: "Prüfstand",
    description: "German LLM evaluation and red-team harness: extraction, register, injection, and PII-leak tests in CI.",
  },
  {
    name: "REQ2Design v2",
    description: "Requirements → SRS with source-quote traceability, ambiguity flags, deterministic UML, gold-set evaluation.",
  },
];

export const principles = [
  { title: "Measure first", body: "Labelled test sets and published numbers, failures included. Synthetic data is called synthetic." },
  { title: "Human approval", body: "AI drafts and extracts. Humans approve anything customer-facing or written to a business system." },
  { title: "Privacy by design", body: "PII pseudonymised before model calls. Least-privilege tools, audit logs, local models supported." },
  { title: "Tested and shipped", body: "Typed frontends, validated backends, Docker, CI. Not tested means not finished." },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "JavaScript", "TypeScript", "SQL", "Dart", "Java", "C++"] },
  { group: "Applied AI", items: ["RAG", "LangChain", "Ollama", "Embeddings", "LLM evaluation", "MCP servers"] },
  { group: "Web & mobile", items: ["Next.js", "React", "FastAPI", "Flask", "Node.js / Express", "Flutter", "REST APIs"] },
  { group: "Data", items: ["PostgreSQL", "MongoDB", "MySQL", "SQLite", "Firebase"] },
  { group: "Delivery", items: ["Docker", "Git & GitHub", "GitHub Actions", "Tailwind CSS"] },
];

export const experience = [
  {
    period: "Current",
    title: "Junior Application Developer — Deister Software (AirTool)",
    body: "Business applications and automation. JavaScript, SQL, MCP integrations.",
  },
  {
    period: "Current",
    title: "Founder — EvolveMyCo",
    body: "Client technology work: documented, deployed, measured.",
  },
  {
    period: "2025",
    title: "Intern — Easypaisa",
    body: "Digital payments operations.",
  },
  {
    period: "2025",
    title: "Intern — PTCL",
    body: "Network operations.",
  },
  {
    period: "2024–2025",
    title: "Coding Instructor",
    body: "Teaching programming; explaining technical ideas simply.",
  },
  {
    period: "Earlier",
    title: "Co-founder — DevTorque & SixByte Technologies",
    body: "Client requirements, product thinking, business–technology fit.",
  },
];

export const education = {
  degree: "BS Software Engineering — FAST-NUCES, Islamabad (2026)",
  languages: [
    { name: "Urdu", level: "Native" },
    { name: "English", level: "Professional" },
    { name: "German", level: "A1–early A2, improving toward B1" },
  ],
};
