import type { Dictionary } from "./en";

export const de: Dictionary = {
  meta: {
    title: "Abdul Haq Zulfiqar — Softwareentwickler",
    description:
      "Softwareentwickler für Web- und Mobilsoftware für echte Unternehmen. Gründer von EvolveMyCo. Ausgewählte Arbeiten: BelegPilot, AnfragePilot, MedMapPk.",
  },
  ui: {
    skipToContent: "Zum Inhalt springen",
    backToTop: "Nach oben",
    menu: "Menü",
    nav: {
      projects: "Arbeiten",
      expertise: "Expertise",
      building: "In Entwicklung",
      howIBuild: "Arbeitsweise",
      skills: "Kenntnisse",
      experience: "Erfahrung",
      contact: "Kontakt",
    },
    language: "Sprache",
    caseStudy: "Fallstudie",
    viewCode: "GitHub",
    liveDemo: "Live-Demo",
    swipeCards: "Karte wischen oder ziehen",
    nextCard: "Nächstes Projekt",
    prevCard: "Vorheriges Projekt",
    openWork: "Arbeiten öffnen",
    inDevelopmentBadge: "In Entwicklung",
    stackLabel: "Technologie-Stack",
    footerRights: "Gründer, EvolveMyCo",
    footerNote: "Gemessene Ergebnisse nennen ihre Grundlage. Synthetische Daten werden als synthetisch bezeichnet.",
  },
  hero: {
    role: "Softwareentwickler — Web, Mobil & KI-Integration",
    introLead: "Ich entwickle",
    introStrong: "Web- und Mobilsoftware für echte Unternehmen — Kundenplattformen, Geschäftstools und KI-Funktionen, ausgeliefert mit Tests.",
    introRest: "",
    sub: "BS Software Engineering, FAST-NUCES (2026). Junior-Anwendungsentwickler bei Deister Software. Gründer von EvolveMyCo.",
    ctaEvidence: "Arbeiten ansehen",
    stats: [
      { v: "92,7 %", l: "BelegPilot-Genauigkeit", b: "verrauschte synthetische Rechnungen" },
      { v: "98,1 %", l: "AnfragePilot-Genauigkeit", b: "verrauschte synthetische Anfragen" },
      { v: "56", l: "Backend-Tests", b: "GitHub Actions CI" },
      { v: "2", l: "öffentliche Flaggschiff-Repositories", b: "Code + Evaluationsberichte" },
    ],
    evalNote: "Die Evaluationsdaten sind synthetisch und als solche gekennzeichnet.",
  },
  expertise: {
    cards: [
      {
        title: "Softwareentwicklung",
        body: "APIs, Datenbanken und Geschäftslogik in Python, TypeScript und SQL — typisiert, validiert, getestet.",
        tags: ["Python", "FastAPI", "TypeScript", "SQL", "Dart"],
      },
      {
        title: "Frontend-Entwicklung",
        body: "Responsive Oberflächen in React und Next.js, mit TypeScript und Tailwind CSS.",
        tags: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      },
      {
        title: "KI-Integration & Automatisierung",
        body: "LLM-Funktionen in echten Workflows: Dokumentenextraktion, Retrieval, MCP-Tools, menschliche Freigabe.",
        tags: ["RAG", "LangChain", "Ollama", "MCP", "Flutter"],
      },
    ],
  },
  sections: {
    expertiseEyebrow: "Meine Expertise",
    expertiseTitle: "Expertise",
    projectsEyebrow: "Ausgewählte Arbeiten",
    projectsTitle: "Projekte",
    projectsIntro: "",
    clientTitle: "Kundenarbeit · EvolveMyCo",
    otherTitle: "Weitere Projekte",
    filters: {
      all: "Alle",
      ai: "KI-Integration",
      client: "Kundenarbeit",
      web: "Web",
      mobile: "Mobil",
    },
    buildingEyebrow: "Aktuell in Entwicklung",
    buildingTitle: "In Arbeit",
    buildingIntro: "",
    buildingBadge: "In Entwicklung",
    howEyebrow: "Arbeitsweise",
    howTitle: "Wie ich arbeite",
    verifyTitle: "Offener Code",
    verifyBody: "Flaggschiff-Code, Tests und Evaluationsberichte sind öffentlich.",
    skillsEyebrow: "Kenntnisse",
    skillsTitle: "Kenntnisse",
    skillsIntro: "",
    educationTitle: "Ausbildung & Sprachen",
    experienceEyebrow: "Erfahrung",
    experienceTitle: "Erfahrung",
    contactEyebrow: "Kontakt",
    contactTitle: "Kontakt aufnehmen",
    contactBody:
      "Für Projekte oder Zusammenarbeit schreiben Sie mir eine E-Mail oder vernetzen Sie sich auf LinkedIn. Islamabad, Pakistan.",
    contactEmail: "E-Mail",
  },
  detail: {
    back: "← Alle Projekte",
    problem: "Problem",
    evidence: "Ergebnisse",
    evidenceNote: "Aus dem Evaluationsbericht des jeweiligen Repositorys, auf gekennzeichneten synthetischen Daten.",
    architecture: "Umsetzung",
    limits: "Grenzen",
    codeCta: "Auf GitHub ansehen",
    nextFlagship: "Nächstes Projekt",
    screenshotCaption: "— synthetische Demodaten.",
  },
  projects: [
    {
      slug: "belegpilot",
      name: "BelegPilot",
      kind: "E-Rechnungs-Workflow",
      status: "flagship",
      statusLabel: "Live-Demo",
      summary:
        "Deutsche Lieferantenrechnungen → validierte strukturierte Daten für XRechnung/ZUGFeRD-Workflows, mit menschlicher Prüfung.",
      problem:
        "Lieferantenrechnungen kommen als unübersichtliche PDFs und Scans an; stille Extraktionsfehler verfälschen Summen, Umsatzsteuer und IBANs. BelegPilot validiert zuerst und fragt einen Menschen vor dem Export.",
      architecture: [
        "Deterministische Extraktion, Konfidenzwert + Quellenausschnitt pro Feld; optionale Ergänzung durch lokales Ollama",
        "Validierung: Positionssummen, Gesamtbeträge, Umsatzsteuer, IBAN mod-97, Daten",
        "Warteschlange zur menschlichen Prüfung mit Audit-Protokoll; personenbezogene Daten vor Modellaufrufen pseudonymisiert",
        "JSON + XML-Entwurf im XRechnung-Stil (als nicht zertifiziert gekennzeichnet)",
      ],
      evidence: [
        { value: "92,7 %", label: "Feldgenauigkeit", basis: "verrauschte synthetische Rechnungen" },
        { value: "4/4", label: "eingebaute Fehler erkannt", basis: "0 Fehlalarme, 12 saubere Dokumente" },
        { value: "21", label: "Backend-Tests", basis: "pytest, GitHub Actions CI" },
      ],
      honestLimits: [
        "Synthetische Evaluationsdaten; Evaluation mit zurückgehaltenen echten Rechnungen als Nächstes.",
        "XML-Export ist ein Entwurf, kein zertifiziertes XRechnung/ZUGFeRD.",
      ],
      stack: ["Next.js", "TypeScript", "FastAPI", "Python", "SQLAlchemy", "Docker"],
      github: "https://github.com/Abdul-HaqZ/belegpilot",
      live: "https://belegpilot-eight.vercel.app",
      screenshot: {
        src: "/screenshots/belegpilot-frontend.png",
        alt: "BelegPilot-Prüfoberfläche mit extrahierten Rechnungsfeldern und Konfidenzwerten",
      },
      detailPage: true,
    },
    {
      slug: "anfragepilot",
      name: "AnfragePilot",
      kind: "Anfrage-zu-CRM-Agent",
      status: "flagship",
      statusLabel: "Live-Demo",
      summary:
        "Deutsche Kundenanfragen → strukturierte CRM-Leads und Sie-/du-korrekte Antwortentwürfe. Menschliche Freigabe erforderlich.",
      problem:
        "Anfragen gehen in Postfächern verloren; generische Agenten nutzen die falsche Anrede und erfinden Preise oder Zusagen. Bei AnfragePilot sind die Schutzmechanismen das Produkt.",
      architecture: [
        "Extraktion mit Konfidenzwert + Quellenausschnitten; Sie-/du-Erkennung",
        "Schutzmechanismus: Entwürfe dürfen keine Beträge, Daten oder Zusagen erfinden",
        "Freigabeschritt — nichts wird gesendet, CRM bleibt vor der Freigabe unberührt",
        "MCP-CRM-Server mit minimalen Rechten; einmalige Freigabe-Token, kein Löschwerkzeug",
      ],
      evidence: [
        { value: "98,1 %", label: "Feldgenauigkeit", basis: "verrauschte synthetische Anfragen" },
        {
          value: "100 %",
          label: "Anrede + Schutzmechanismen bestanden",
          basis: "20 gekennzeichnete synthetische Anfragen",
        },
        { value: "35", label: "Backend-Tests", basis: "inkl. 1/1 abgewehrtem Injection-Fall" },
      ],
      honestLimits: [
        "Synthetische Evaluationsdaten; echte Anfragen + Prüfung durch Muttersprachler als Nächstes.",
        "Sendet nie automatisch. Ein Mensch sendet die Antwort immer.",
      ],
      stack: ["Next.js", "TypeScript", "FastAPI", "Python", "MCP", "Docker"],
      github: "https://github.com/Abdul-HaqZ/anfragepilot",
      live: "https://anfragepilot-eight.vercel.app",
      screenshot: {
        src: "/screenshots/anfragepilot-frontend.png",
        alt: "AnfragePilot-Freigabewarteschlange mit Antwortentwurf in Sie-Form und Schutzprüfungen",
      },
      detailPage: true,
    },
    {
      slug: "modern-rice-mills",
      name: "Modern Rice & General Mills",
      kind: "EvolveMyCo-Kundenplattform",
      status: "client",
      statusLabel: "In Entwicklung mit dem Kunden",
      summary:
        "Von der Unternehmensgeschichte geprägte Website für ein Reisunternehmen: Geschichte, Produkte, FAQ und sicherer Anfrage-Workflow.",
      problem:
        "Ein vertrauensbasiertes Unternehmen ohne digitale Präsenz. Die Website beantwortet Kundenfragen im Voraus und leitet Anfragen weiter, ohne den Betrieb zu unterbrechen.",
      architecture: [
        "Next.js/TypeScript, SEO, Sitemap, barrierefreies responsives Design",
        "Anfrage-API: Validierung, Honeypot, Ratenbegrenzung, Sicherheits-Header",
      ],
      evidence: [
        {
          value: "14",
          label: "FAQ-Antworten",
          basis: "Mindestbestellmenge, Verpackung, Lieferung, Zahlung",
        },
        { value: "17", label: "bestandene Tests", basis: "Vitest, Anfrage- + Ratenbegrenzungslogik" },
      ],
      honestLimits: ["In Entwicklung über EvolveMyCo; Start nach vom Kunden bestätigten Fakten."],
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vitest"],
      screenshot: {
        src: "/screenshots/modern-rice-mills-frontend.png",
        alt: "Startseite von Modern Rice & General Mills",
      },
    },
    {
      slug: "rana-japan-international",
      name: "Rana Japan International",
      kind: "EvolveMyCo-Kundenprojekt",
      status: "client",
      statusLabel: "Prototyp · Pitch-Phase",
      summary:
        "Japanische Autoimporte für Uganda: Branding, filterbarer Fahrzeugbestand, Buchung per WhatsApp.",
      problem:
        "Käufer suchen auf dem Handy, vergleichen und schreiben dann per WhatsApp. Der Prototyp macht den Bestand auffindbar und Anfragen strukturiert.",
      architecture: [
        "Next.js/TypeScript-Bestand mit Suche, Filtern und Fahrzeug-Detailseiten",
        "Buchungs-API: Validierung, Honeypot, Ratenbegrenzung; Supabase-fähiges Schema",
        "Branding, Logo-Konzepte, Plan für lokale Präsenz auf Google/Maps",
      ],
      evidence: [
        { value: "12", label: "Beispielfahrzeuge", basis: "gekennzeichneter Demo-Bestand" },
        { value: "22", label: "umgesetzte Routen", basis: "Bestand, Detail, Buchung" },
      ],
      honestLimits: ["Prototyp in der Pitch-Phase; Beispielbestand, Geschäftsdaten zu bestätigen."],
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase-fähig"],
      screenshot: {
        src: "/screenshots/rana-japan-international.png",
        alt: "Startseite des Prototyps von Rana Japan International mit Beispielbestand",
      },
    },
    {
      slug: "medmappk",
      name: "MedMapPk",
      kind: "App für Notfalldisposition",
      status: "project",
      statusLabel: "Prototyp",
      summary:
        "Flutter-App, die Patienten, Freiwillige und Krankenwagen mit Karten, Routenführung und Echtzeit-Anfragen verbindet.",
      problem:
        "Im Notfall ist schnelle Hilfe in der Nähe das Produkt. Rollen und Anfragestatus werden als Kernkonzepte modelliert.",
      architecture: [
        "Flutter/Dart, rollenbasierte Domänenmodelle",
        "Firebase Auth + Realtime Database",
        "Google Maps-Suche und -Routenführung",
      ],
      evidence: [{ value: "~1.700", label: "Zeilen Dart", basis: "Domäne + Abläufe der Disposition" }],
      honestLimits: ["Prototyp, kein produktiver Notfalldienst."],
      stack: ["Flutter", "Dart", "Firebase", "Google Maps"],
      github: "https://github.com/Abdul-HaqZ/MedMapPk",
    },
    {
      slug: "ai-puzzle-solver",
      name: "AI Puzzle Solver",
      kind: "Klassische KI-Suche",
      status: "project",
      statusLabel: "Kursprojekt",
      summary: "Sudoku- und 8-Puzzle-Löser zum Vergleich von Suchstrategien, bereitgestellt über eine Flask-API.",
      problem:
        "Konkurrierende Strategien für dasselbe Problem, sodass sich ihr Verhalten vergleichen lässt — nicht ein Löser, der zufällig funktioniert.",
      architecture: [
        "Backtracking + Forward Checking/CSP; Zustandsraumsuche",
        "Flask-API, Next.js/TypeScript-Frontend (v0-Gerüst im Repository offengelegt)",
      ],
      evidence: [{ value: "2", label: "Löser", basis: "mehrere Suchstrategien" }],
      honestLimits: ["Umfang eines Kursprojekts."],
      stack: ["Python", "Flask", "Next.js", "TypeScript"],
      github: "https://github.com/Abdul-HaqZ/ai-puzzle-solver",
    },
    {
      slug: "featured-events-web",
      name: "Featured Events Web",
      kind: "Frontend-Entwicklung",
      status: "project",
      statusLabel: "Beispieldaten",
      summary:
        "Oberfläche zur Auflistung von Veranstaltungen in React, TypeScript, Vite und Tailwind. Beispieldaten, gekennzeichnet.",
      problem:
        "Wiederverwendbare Komponentenmuster für Listen und Details, dieselbe Basis wie für EvolveMyCo-Kundenwebsites.",
      architecture: ["React + TypeScript-Komponenten", "Vite-Build, Tailwind-Designsystem"],
      evidence: [{ value: "~1.050", label: "Zeilen TS/TSX", basis: "komponentenbasierte Oberfläche" }],
      honestLimits: ["Nur Frontend; Beispieldaten, kein produktives Backend."],
      stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
      github: "https://github.com/Abdul-HaqZ/featured-events-web",
    },
    {
      slug: "weather-dashboard-chatbot",
      name: "Weather Dashboard Chatbot",
      kind: "Web-App + KI-Chat",
      status: "project",
      statusLabel: "GitHub",
      summary: "5-Tage-Wettervorhersage, Chart.js-Visualisierungen und ein Chatbot auf Gemini-Basis.",
      problem: "Vorhersagedaten klar dargestellt, mit Chat-Ebene für Rückfragen.",
      architecture: ["Vanilla JavaScript, OpenWeather-API", "Chart.js-Diagramme; Gemini-Chatbot"],
      evidence: [{ value: "5-Tage", label: "Vorhersage", basis: "OpenWeather-Daten" }],
      honestLimits: ["Live-Bereitstellung nach Rotation des API-Schlüssels ausstehend."],
      stack: ["JavaScript", "OpenWeather API", "Chart.js", "Gemini"],
      github: "https://github.com/Abdul-HaqZ/weather-dashboard-chatbot",
    },
    {
      slug: "mern-notes-app-devops",
      name: "MERN Notes App — DevOps",
      kind: "Deployment-Engineering",
      status: "project",
      statusLabel: "GitHub",
      summary:
        "Docker, Kubernetes und GitHub Actions CI/CD rund um eine MERN-Notiz-App. Original-App von atanu3000; Deployment-Ebene von mir.",
      problem: "Eine bestehende App in eine wiederholbare, automatisierte Deployment-Pipeline überführen.",
      architecture: [
        "Dockerfiles für React, Express und MongoDB",
        "Kubernetes-Manifeste; GitHub-Actions-Workflow",
      ],
      evidence: [{ value: "3", label: "containerisierte Dienste", basis: "Frontend, API, Datenbank" }],
      honestLimits: ["Deployment-Projekt; Originalanwendung wird atanu3000 zugeschrieben."],
      stack: ["Docker", "Kubernetes", "GitHub Actions", "React", "Express", "MongoDB"],
      github: "https://github.com/Abdul-HaqZ/mern-notes-app-devops",
    },
  ],
  building: [
    {
      name: "Prüfstand",
      status: "In Entwicklung",
      description:
        "Deutsches Testsystem für LLM-Evaluation und Red-Teaming: Tests zu Extraktion, Anrede, Injection und PII-Lecks in der CI.",
    },
    {
      name: "REQ2Design v2",
      status: "Neuentwicklung",
      description:
        "Anforderungen → SRS mit Rückverfolgbarkeit über Quellenzitate, Markierungen bei Mehrdeutigkeiten, deterministisches UML, Evaluation an einem Goldstandard-Datensatz.",
    },
    {
      name: "TailorHub",
      status: "Produktinitiative",
      description: "Lokalen Schneidereibetrieben helfen, online auffindbar und buchbar zu werden.",
    },
    {
      name: "ProteinPocket",
      status: "Neuentwicklung",
      description:
        "Offline-first KI-Ernährungsassistent. Neuentwicklung mit gemessener Evaluation vor der Veröffentlichung.",
    },
  ],
  principles: [
    {
      title: "Zuerst messen",
      body: "Gekennzeichnete Testdatensätze und veröffentlichte Zahlen, Fehler eingeschlossen. Synthetische Daten werden als synthetisch bezeichnet.",
    },
    {
      title: "Menschliche Freigabe",
      body: "KI entwirft und extrahiert. Menschen geben alles mit Kundenkontakt oder mit Schreibzugriff auf ein Geschäftssystem frei.",
    },
    {
      title: "Datenschutz durch Design",
      body: "Personenbezogene Daten werden vor Modellaufrufen pseudonymisiert. Werkzeuge mit minimalen Rechten, Audit-Protokolle, lokale Modelle unterstützt.",
    },
    {
      title: "Getestet und ausgeliefert",
      body: "Typisierte Frontends, validierte Backends, Docker, CI. Nicht getestet heißt nicht fertig.",
    },
  ],
  skills: [
    { group: "Sprachen", items: ["Python", "JavaScript", "TypeScript", "SQL", "Dart", "Java", "C++"] },
    {
      group: "KI-Integration",
      items: ["RAG", "LangChain", "Ollama", "Embeddings", "LLM-Evaluation", "MCP-Server"],
    },
    {
      group: "Web & Mobile",
      items: ["Next.js", "React", "FastAPI", "Flask", "Node.js / Express", "Flutter", "REST-APIs"],
    },
    { group: "Daten", items: ["PostgreSQL", "MongoDB", "MySQL", "SQLite", "Firebase"] },
    { group: "Auslieferung", items: ["Docker", "Git & GitHub", "GitHub Actions", "Tailwind CSS"] },
  ],
  education: {
    degree: "BS Software Engineering — FAST-NUCES, Islamabad (2026)",
    languages: [
      { name: "Urdu", level: "Muttersprache" },
      { name: "Englisch", level: "Professionell" },
      { name: "Deutsch", level: "A1–frühes A2, auf dem Weg zu B1" },
    ],
  },
  experience: [
    {
      period: "Aktuell",
      title: "Junior-Anwendungsentwickler — Deister Software (AirTool)",
      body: "Geschäftsanwendungen und Automatisierung. JavaScript, SQL, MCP-Integrationen.",
    },
    {
      period: "Aktuell",
      title: "Gründer — EvolveMyCo",
      body: "Technische Kundenarbeit: dokumentiert, bereitgestellt, gemessen.",
    },
    {
      period: "2025",
      title: "Praktikant — Easypaisa",
      body: "Betrieb digitaler Zahlungen.",
    },
    {
      period: "2025",
      title: "Praktikant — PTCL",
      body: "Netzbetrieb.",
    },
    {
      period: "2024–2025",
      title: "Dozent für Programmierung",
      body: "Programmieren lehren; technische Ideen einfach erklären.",
    },
    {
      period: "Früher",
      title: "Mitgründer — DevTorque & SixByte Technologies",
      body: "Kundenanforderungen, Produktdenken, Passung von Geschäft und Technologie.",
    },
  ],
};
