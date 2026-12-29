/**
 * Single source of truth for portfolio content.
 *
 * Honesty rules for this file:
 * - Only verified facts and measured numbers. No invented stats,
 *   testimonials, customers, or certifications.
 * - Evaluation numbers come from the projects' own eval reports on
 *   labelled SYNTHETIC data and are labelled as such wherever shown.
 *   When held-out / real-data evaluations exist, update the numbers
 *   AND the `basis` label here — every surface reads from this file.
 * - No start date for the Deister Software role: Abdul's resumes
 *   disagree, so the site states the role without a date.
 */

export const site = {
  name: "Abdul Haq Zulfiqar",
  role: "Junior Application Developer · Applied AI",
  tagline: "Applied AI for German business workflows: evaluated, privacy-aware, human-approved.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-da5c.vercel.app",
  email: "afaqa1763@gmail.com",
  github: "https://github.com/Abdul-HaqZ",
  linkedin: "https://www.linkedin.com/in/abdul-h4q",
  location: "Islamabad, Pakistan — open to relocating to Germany",
  availability:
    "Seeking a full-time role in Germany with visa support: graduate/junior Applied AI Engineer, AI Application Developer, or full-stack application developer.",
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
  screenshot?: { src: string; alt: string };
  detailPage?: boolean;
}

export const projects: Project[] = [
  {
    slug: "belegpilot",
    name: "BelegPilot",
    kind: "German e-invoicing workflow · Flagship",
    status: "flagship",
    summary:
      "German supplier invoices turned into validated structured data ready for XRechnung/ZUGFeRD workflows — with a human review queue for anything low-confidence.",
    problem:
      "German businesses are phasing into mandatory e-invoicing (2027–2028), but supplier invoices still arrive as messy PDFs and scans. Fully automatic extraction silently corrupts totals, VAT, and IBANs; fully manual entry does not scale. BelegPilot is validation-first: deterministic extraction with confidence and a source snippet per field, arithmetic and IBAN checks, and a human who approves before anything is exported.",
    architecture: [
      "Deterministic-first extraction (confidence + source snippet per field), optional local Ollama gap-fill",
      "Validation layer: line sums, totals, VAT rates, IBAN mod-97, date sanity",
      "Human review queue with audit log; PII pseudonymisation before any model call",
      "JSON export plus draft XRechnung-style XML, explicitly labelled not certified",
      "Next.js/TypeScript frontend, FastAPI/Pydantic/SQLAlchemy backend, Docker, GitHub Actions CI",
    ],
    evidence: [
      {
        value: "92.7%",
        label: "field accuracy, noisy set",
        basis: "OCR-degraded synthetic German invoices (improved from 82.3% after failure analysis)",
      },
      {
        value: "4/4",
        label: "planted validation errors caught",
        basis: "0 false errors on 12 clean documents; clean-set accuracy 100% is an upper-bound regression gate",
      },
      { value: "21", label: "backend tests passing", basis: "pytest suite, run in GitHub Actions CI" },
    ],
    honestLimits: [
      "Evaluation data is synthetic and labelled as such; held-out real-invoice evaluation is the next step.",
      "Exported XML is a draft in XRechnung style, not a certified XRechnung/ZUGFeRD document.",
      "PDF intake is a designed seam; text/OCR input is the working path today.",
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "Python", "SQLAlchemy", "Docker", "GitHub Actions"],
    github: "https://github.com/Abdul-HaqZ/belegpilot",
    screenshot: {
      src: "/screenshots/belegpilot-frontend.png",
      alt: "BelegPilot review interface showing extracted fields from a German supplier invoice with confidence scores",
    },
    detailPage: true,
  },
  {
    slug: "anfragepilot",
    name: "AnfragePilot",
    kind: "SME enquiry-to-CRM agent · Flagship",
    status: "flagship",
    summary:
      "German customer enquiries become structured CRM leads and Sie/du-correct reply drafts — and nothing is sent or written to the CRM without explicit human approval.",
    problem:
      "Small German businesses lose enquiries in inboxes, and generic AI agents make it worse: wrong register (Sie vs du), invented prices and delivery promises, and silent writes to business systems. AnfragePilot treats the guardrails as the product: a mechanical check that every amount and date in a draft exists in the source, an approval gate, and a least-privilege MCP server between the agent and the CRM.",
    architecture: [
      "Extraction with confidence and source snippets; Sie/du register detection",
      "Commitment guardrail: drafts may not invent money, dates, or promises",
      "Human approval gate — CRM untouched and nothing sent before approval",
      "Own MCP CRM server: search/list/create/update only, no delete tool; write tools require one-time, enquiry-bound approval tokens (forged/replayed tokens denied and audit-logged)",
      "Prompt-injection enquiry in the test set is flagged and cannot bypass approval",
      "Next.js/TypeScript frontend, FastAPI backend, Docker, GitHub Actions CI",
    ],
    evidence: [
      {
        value: "98.1%",
        label: "field accuracy, noisy set",
        basis: "Degraded synthetic German enquiries (improved from 85.0% after failure analysis)",
      },
      {
        value: "100%",
        label: "Sie/du register + guardrail pass",
        basis: "Labelled synthetic set of 20 enquiries; no invented amounts, dates, or promises",
      },
      { value: "35", label: "backend tests passing", basis: "Includes 1/1 prompt-injection case resisted" },
    ],
    honestLimits: [
      "Evaluation data is synthetic and labelled as such; held-out real enquiries and native-speaker draft review are next.",
      "By design it never auto-sends replies — a human always sends.",
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "Python", "MCP", "Docker", "GitHub Actions"],
    github: "https://github.com/Abdul-HaqZ/anfragepilot",
    screenshot: {
      src: "/screenshots/anfragepilot-frontend.png",
      alt: "AnfragePilot approval queue showing a Sie-form German reply draft with guardrail checks passed",
    },
    detailPage: true,
  },
  {
    slug: "modern-rice-mills",
    name: "Modern Rice & General Mills",
    kind: "EvolveMyCo client-business platform · In development",
    status: "client",
    summary:
      "Heritage-led digital platform for a rice and general-goods business: foundation story, products, quality process, a 14-question customer FAQ, and a secure, bot-resistant enquiry workflow — built through my business, EvolveMyCo.",
    problem:
      "The business runs on long-term relationships and trust, but had no digital presence: every customer question meant a phone call interrupting operations. The platform answers questions up front (minimum order, packaging, delivery, payment, samples) and routes structured enquiries without disturbing the business.",
    architecture: [
      "Next.js/TypeScript/Tailwind, SEO metadata, sitemap, accessible responsive design",
      "Enquiry API with validation, honeypot + time-trap bot protection, per-IP rate limiting, security headers",
      "Content structured so real business facts are filled in once, centrally — nothing invented",
    ],
    evidence: [
      { value: "14", label: "customer questions answered in FAQ", basis: "MOQ, bulk/export, packaging, delivery, payment, samples, lead times" },
      { value: "17", label: "tests passing", basis: "Enquiry validation and rate-limit logic (Vitest)" },
    ],
    honestLimits: [
      "In development through EvolveMyCo; launch follows the business confirming its published facts and contact routing.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vitest"],
    screenshot: {
      src: "/screenshots/modern-rice-mills-frontend.png",
      alt: "Modern Rice & General Mills homepage with heritage-led headline about trust season after season",
    },
  },
  {
    slug: "medmappk",
    name: "MedMapPk",
    kind: "Emergency-dispatch mobile app",
    status: "project",
    summary:
      "Flutter app connecting patients, volunteers, and ambulances: emergency requests, Google Maps search and routing, Firebase Auth and Realtime Database.",
    problem:
      "In an emergency, finding nearby help fast is the whole product. MedMapPk models patients, volunteers, and ambulance operators as first-class roles with realtime request state, rather than bolting dispatch onto a generic map.",
    architecture: [
      "Flutter/Dart with role-based domain models for patients, volunteers, ambulances",
      "Firebase Authentication + Realtime Database for live request state",
      "Google Maps place search and routing",
    ],
    evidence: [
      { value: "~1,700", label: "lines of Dart", basis: "Emergency-dispatch domain models and flows" },
    ],
    honestLimits: [
      "Prototype, not a production emergency service. Evolved from a ride-hailing template baseline; the emergency domain and models are my work.",
    ],
    stack: ["Flutter", "Dart", "Firebase", "Google Maps"],
    github: "https://github.com/Abdul-HaqZ/MedMapPk",
  },
  {
    slug: "ai-puzzle-solver",
    name: "AI Puzzle Solver",
    kind: "Classical AI search",
    status: "project",
    summary:
      "Sudoku and 8-puzzle solvers comparing search strategies — backtracking with forward checking/CSP for Sudoku, state-space search for the 8-puzzle — behind a Flask API with a Next.js frontend.",
    problem:
      "A university AI project done properly: the same problem solved by competing strategies so their behaviour can be compared, not just a single solver that happens to work.",
    architecture: [
      "Flask API serving both solvers",
      "Next.js + TypeScript frontend (initially generated with v0, disclosed in the repo; solvers, API, and integration are mine)",
    ],
    evidence: [
      { value: "2", label: "solvers, multiple strategies", basis: "Backtracking, forward checking/CSP, state-space search" },
    ],
    honestLimits: ["Course project scope; frontend scaffolding disclosure is in the repository README."],
    stack: ["Python", "Flask", "Next.js", "TypeScript"],
    github: "https://github.com/Abdul-HaqZ/ai-puzzle-solver",
  },
  {
    slug: "featured-events-web",
    name: "Featured Events Web",
    kind: "Frontend engineering",
    status: "project",
    summary:
      "Events listing interface built with React, TypeScript, Vite, and Tailwind CSS — component-based frontend work with labelled sample data.",
    problem:
      "Clean, reusable component patterns for listing-and-detail interfaces, the same patterns EvolveMyCo client sites are built from.",
    architecture: ["React + TypeScript component structure", "Vite build, Tailwind CSS design system"],
    evidence: [{ value: "~1,050", label: "lines of TypeScript/TSX", basis: "Component-based UI, sample data labelled" }],
    honestLimits: ["Frontend project with sample data; no production backend."],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    github: "https://github.com/Abdul-HaqZ/featured-events-web",
  },
];

export const building = [
  {
    name: "Prüfstand",
    description:
      "German LLM evaluation and red-team harness — extraction, register, prompt-injection, and PII-leak test sets running as a CI regression gate. Extracting the evaluation discipline already proven in BelegPilot and AnfragePilot into a standalone tool.",
  },
  {
    name: "REQ2Design v2",
    description:
      "Requirements-to-SRS tool rebuilt properly: source-quote traceability for every generated requirement, ambiguity flags instead of silent guesses, deterministic UML, and gold-set evaluation. My final-year concept, rebuilt and measured before any claim is made about it.",
  },
];

export const principles = [
  {
    title: "Evaluation before claims",
    body: "Every AI feature ships with a labelled test set and published numbers — including the failures. Noisy, degraded inputs are tested, not just clean demos, and synthetic data is labelled synthetic.",
  },
  {
    title: "Human approval gates",
    body: "AI drafts and extracts; humans approve. Nothing customer-facing is sent and nothing is written to a business system without an explicit approval step and an audit trail.",
  },
  {
    title: "Privacy by design",
    body: "PII is pseudonymised before model calls, local/self-hosted models are a first-class option, and agent tools are least-privilege — no delete tool, one-time approval tokens, denied actions logged.",
  },
  {
    title: "Tests and CI, always",
    body: "Framework projects with typed frontends, validated backends, Docker, and GitHub Actions. If it is not tested, it is not finished.",
  },
  {
    title: "Honest limits, in the open",
    body: "Draft XML is labelled not certified. Synthetic evaluation is labelled an upper bound. A prototype is called a prototype. Limits stated plainly are part of the engineering, not fine print.",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "JavaScript", "TypeScript", "SQL", "Dart", "Java", "C++"] },
  {
    group: "Applied AI",
    items: ["RAG pipelines", "LangChain", "Ollama (local LLMs)", "Embeddings & semantic search", "LLM evaluation", "MCP servers", "Prompt engineering"],
  },
  {
    group: "Web & mobile",
    items: ["Next.js", "React", "FastAPI", "Flask", "Node.js / Express", "Flutter", "REST APIs"],
  },
  { group: "Data", items: ["PostgreSQL", "MongoDB", "MySQL", "SQLite", "Firebase"] },
  { group: "Tools & delivery", items: ["Docker", "Git & GitHub", "GitHub Actions CI", "Tailwind CSS", "VS Code"] },
];

export const experience = [
  {
    period: "Current",
    title: "Junior Application Developer — Deister Software (AirTool), Islamabad",
    body: "Business applications and automation workflows with JavaScript, SQL, and the AirTool platform, including MCP integrations. The day job behind the portfolio's theme: software that real businesses run on.",
  },
  {
    period: "Current",
    title: "Founder — EvolveMyCo",
    body: "My business for client technology work: documented, deployed, honestly-measured projects for real businesses, starting with the Modern Rice & General Mills digital platform.",
  },
  {
    period: "2025",
    title: "Intern — Easypaisa (digital payments operations)",
    body: "Digital payments operations at Pakistan's leading mobile-money platform: how payment workflows, controls, and customer operations work at scale.",
  },
  {
    period: "2025",
    title: "Intern — PTCL (network operations)",
    body: "Network operations at Pakistan's national telecom: monitoring, fault handling, and operational discipline in a large infrastructure environment.",
  },
  {
    period: "2024–2025",
    title: "Coding Instructor",
    body: "Teaching programming to students — the clearest possible training in explaining technical ideas simply, which shows up in my documentation and READMEs.",
  },
  {
    period: "Earlier",
    title: "Co-founder — DevTorque & SixByte Technologies",
    body: "Small technology ventures: client requirements, product thinking, and business–technology fit. Where the product/business side of my profile comes from.",
  },
];

export const education = {
  degree: "BS Software Engineering — FAST-NUCES, Islamabad (2026)",
  languages: [
    { name: "Urdu", level: "Native" },
    { name: "English", level: "Professional working proficiency" },
    { name: "German", level: "A1–early A2 (university certificate), improving toward B1" },
  ],
};
