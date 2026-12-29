import { building, education, experience, principles, projects, skills } from "@/lib/content";

/**
 * English dictionary — the source every other locale translates.
 * Short copy only. The work speaks.
 */
export const en = {
  meta: {
    title: "Abdul Haq Zulfiqar — Junior Application Developer · Applied AI",
    description:
      "Junior Application Developer building applied AI and business software. Founder of EvolveMyCo. Selected work: BelegPilot, AnfragePilot, MedMapPk.",
  },
  ui: {
    skipToContent: "Skip to content",
    nav: {
      projects: "Work",
      expertise: "Expertise",
      building: "Building",
      howIBuild: "Approach",
      skills: "Skills",
      experience: "Experience",
      contact: "Contact",
    },
    language: "Language",
    caseStudy: "Case study",
    viewCode: "GitHub",
    liveDemo: "Live demo",
    inDevelopmentBadge: "In development",
    stackLabel: "Technology stack",
    footerRights: "Founder, EvolveMyCo",
    footerNote: "Measured results state their basis. Synthetic data is called synthetic.",
  },
  hero: {
    role: "Junior Application Developer · Applied AI",
    introLead: "I build",
    introStrong: "applied AI and business software — measured, privacy-aware, human-approved.",
    introRest: "",
    sub: "BS Software Engineering, FAST-NUCES (2026). Junior Application Developer at Deister Software. Founder of EvolveMyCo.",
    ctaEvidence: "View work",
    stats: [
      { v: "92.7%", l: "BelegPilot accuracy", b: "noisy synthetic invoices" },
      { v: "98.1%", l: "AnfragePilot accuracy", b: "noisy synthetic enquiries" },
      { v: "56", l: "backend tests", b: "GitHub Actions CI" },
      { v: "2", l: "public flagship repos", b: "code + eval reports" },
    ],
    evalNote: "Evaluation data is synthetic and labelled as such.",
  },
  expertise: {
    cards: [
      {
        title: "Applied AI",
        body: "LLM applications with evaluation, guardrails, and human approval — not chatbot wrappers.",
        tags: ["RAG", "LangChain", "Ollama", "MCP", "LLM evaluation"],
      },
      {
        title: "Full-Stack Development",
        body: "Typed frontends and validated backends, shipped with tests, Docker, and CI.",
        tags: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Docker"],
      },
      {
        title: "Mobile & Business Software",
        body: "Flutter apps and client platforms that handle real enquiries, bookings, and operations.",
        tags: ["Flutter", "Firebase", "Automation", "WhatsApp workflows"],
      },
    ],
  },
  sections: {
    expertiseEyebrow: "My expertise",
    expertiseTitle: "Expertise",
    projectsEyebrow: "Selected work",
    projectsTitle: "Projects",
    projectsIntro: "",
    clientTitle: "Client work · EvolveMyCo",
    otherTitle: "More projects",
    filters: {
      all: "All",
      ai: "Applied AI",
      client: "Client Work",
      web: "Web",
      mobile: "Mobile",
    },
    buildingEyebrow: "Currently building",
    buildingTitle: "In progress",
    buildingIntro: "",
    buildingBadge: "In development",
    howEyebrow: "Approach",
    howTitle: "How I work",
    verifyTitle: "Open code",
    verifyBody: "Flagship code, tests, and evaluation reports are public.",
    skillsEyebrow: "Skills",
    skillsTitle: "Skills",
    skillsIntro: "",
    educationTitle: "Education & languages",
    experienceEyebrow: "Experience",
    experienceTitle: "Experience",
    contactEyebrow: "Contact",
    contactTitle: "Get in touch",
    contactBody: "For projects or collaboration, email me or connect on LinkedIn. Islamabad, Pakistan.",
    contactEmail: "Email",
  },
  detail: {
    back: "← All projects",
    problem: "Problem",
    evidence: "Results",
    evidenceNote: "From each repository's evaluation report, on labelled synthetic data.",
    architecture: "Built",
    limits: "Limits",
    codeCta: "View on GitHub",
    nextFlagship: "Next project",
    screenshotCaption: "— synthetic demo data.",
  },
  projects,
  building,
  principles,
  skills,
  education,
  experience,
};

export type Dictionary = typeof en;
