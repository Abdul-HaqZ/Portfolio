import { building, education, experience, principles, projects, skills } from "@/lib/content";

/**
 * English dictionary — the source every other locale translates.
 * Project/skill/experience data is imported from lib/content.ts so the
 * measured numbers live in exactly one place for English; translators
 * copy this file's structure and translate the strings, keeping proper
 * nouns, tech terms, URLs, and measured numbers unchanged.
 */
export const en = {
  meta: {
    title: "Abdul Haq Zulfiqar — Junior Application Developer · Applied AI",
    description:
      "Applied AI for German business workflows: evaluated, privacy-aware, human-approved. Seeking a full-time role in Germany with visa support. Flagships: BelegPilot (German e-invoicing, human review, measured evaluation) and AnfragePilot (SME enquiry-to-CRM agent with approval gates and an MCP server).",
  },
  ui: {
    skipToContent: "Skip to content",
    nav: {
      projects: "Projects",
      building: "Building",
      howIBuild: "How I build",
      skills: "Skills",
      experience: "Experience",
      contact: "Contact",
    },
    language: "Language",
    caseStudy: "Case study",
    viewCode: "View code on GitHub",
    inDevelopmentBadge: "EvolveMyCo platform — in development",
    stackLabel: "Technology stack",
    footerRights: "Founder, EvolveMyCo",
    footerNote:
      "Every number on this site is measured and labelled with its basis. Synthetic evaluation data is called synthetic.",
  },
  hero: {
    badge: "Seeking a full-time role in Germany with visa support",
    role: "Junior Application Developer · Applied AI",
    introLead: "I build",
    introStrong: "applied AI for German business workflows: evaluated, privacy-aware, human-approved.",
    introRest:
      "Not chatbot wrappers — validation-first systems with published measurement, approval gates, and honest limits, built with Next.js/TypeScript and FastAPI.",
    sub: "BS Software Engineering, FAST-NUCES (2026). Currently a Junior Application Developer (JavaScript, SQL, workflow automation, MCP integrations) and founder of EvolveMyCo. English-speaking team preferred; German A1–early A2 (university certificate), improving toward B1.",
    ctaEvidence: "See the evidence",
    stats: [
      { v: "92.7%", l: "BelegPilot field accuracy", b: "noisy synthetic German invoices" },
      { v: "98.1%", l: "AnfragePilot field accuracy", b: "noisy synthetic German enquiries" },
      { v: "56", l: "flagship backend tests", b: "21 + 35, run in GitHub Actions CI" },
      { v: "2", l: "public flagship repos", b: "code, eval reports, honest limits" },
    ],
    evalNote:
      "Evaluation data is synthetic and labelled as such in each repository; held-out real-data evaluation is the next step for both flagships.",
  },
  sections: {
    projectsEyebrow: "Featured projects",
    projectsTitle: "Two flagships, built for how German businesses will actually adopt AI",
    projectsIntro:
      "Cautiously, with a human approving. Each flagship has a public repository, a labelled evaluation set, published numbers including failures, tests in CI, and its limits stated in the open.",
    clientTitle: "Client work and supporting projects",
    buildingEyebrow: "Currently building",
    buildingTitle: "Next on the bench",
    buildingIntro: "In progress and labelled as such — no claims until they are built and measured.",
    buildingBadge: "In development",
    howEyebrow: "How I build",
    howTitle: "The engineering discipline behind the numbers",
    verifyTitle: "Verify it yourself",
    verifyBody:
      "Both flagships are public with evaluation reports and test suites. Clone them, run the tests, read the failure analysis — that is the interview I am prepared for.",
    skillsEyebrow: "Skills",
    skillsTitle: "Only what I can be interviewed on",
    skillsIntro:
      "Aligned to the Applied AI / application developer lane — every item here is used in the projects above or in my current role.",
    educationTitle: "Education & languages",
    experienceEyebrow: "Experience",
    experienceTitle: "Business applications, payments, networks, teaching",
    contactEyebrow: "Contact",
    contactTitle: "Hiring a graduate Applied AI / application developer in Germany?",
    contactBody:
      "Seeking a full-time role in Germany with visa support: graduate/junior Applied AI Engineer, AI Application Developer, or full-stack application developer. I bring measured, human-approved AI engineering, business-application experience, and a founder's product sense through EvolveMyCo. Islamabad, Pakistan — open to relocating to Germany.",
    contactEmail: "Email",
  },
  detail: {
    back: "← All projects",
    problem: "The problem",
    evidence: "Measured evidence",
    evidenceNote:
      "Numbers are from the repository's own evaluation report on labelled synthetic data. Synthetic-set results are an upper bound; held-out real-data evaluation is the next step.",
    architecture: "Architecture & safety design",
    limits: "Honest limits",
    codeCta: "Code, tests & eval report on GitHub",
    nextFlagship: "Next flagship",
    screenshotCaption: "interface, running locally with labelled synthetic demo data.",
  },
  projects,
  building,
  principles,
  skills,
  education,
  experience,
};

export type Dictionary = typeof en;
