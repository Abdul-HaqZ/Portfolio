import type { Dictionary } from "./en";

export const de: Dictionary = {
  meta: {
    title: "Abdul Haq Zulfiqar — Junior-Anwendungsentwickler · Angewandte KI",
    description:
      "Angewandte KI für deutsche Geschäftsprozesse: evaluiert, datenschutzbewusst, mit menschlicher Freigabe. Auf der Suche nach einer Vollzeitstelle in Deutschland mit Visa-Unterstützung. Flaggschiffe: BelegPilot (deutsche E-Rechnung, menschliche Prüfung, gemessene Evaluation) und AnfragePilot (Agent für KMU-Anfragen ins CRM mit Freigabeschritten und MCP-Server).",
  },
  ui: {
    skipToContent: "Zum Inhalt springen",
    nav: {
      projects: "Projekte",
      building: "In Entwicklung",
      howIBuild: "Wie ich entwickle",
      skills: "Kenntnisse",
      experience: "Erfahrung",
      contact: "Kontakt",
    },
    language: "Sprache",
    caseStudy: "Fallstudie",
    viewCode: "Code auf GitHub ansehen",
    inDevelopmentBadge: "EvolveMyCo-Plattform — in Entwicklung",
    stackLabel: "Technologie-Stack",
    footerRights: "Gründer, EvolveMyCo",
    footerNote:
      "Jede Zahl auf dieser Seite ist gemessen und mit ihrer Grundlage gekennzeichnet. Synthetische Evaluationsdaten werden als synthetisch bezeichnet.",
  },
  hero: {
    badge: "Auf der Suche nach einer Vollzeitstelle in Deutschland mit Visa-Unterstützung",
    role: "Junior-Anwendungsentwickler · Angewandte KI",
    introLead: "Ich entwickle",
    introStrong: "angewandte KI für deutsche Geschäftsprozesse: evaluiert, datenschutzbewusst, mit menschlicher Freigabe.",
    introRest:
      "Keine Chatbot-Hüllen — validierungsorientierte Systeme mit veröffentlichter Messung, Freigabeschritten und ehrlich benannten Grenzen, entwickelt mit Next.js/TypeScript und FastAPI.",
    sub: "BS Software Engineering, FAST-NUCES (2026). Aktuell Junior-Anwendungsentwickler (JavaScript, SQL, Workflow-Automatisierung, MCP-Integrationen) und Gründer von EvolveMyCo. Englischsprachiges Team bevorzugt; Deutsch A1–frühes A2 (Universitätszertifikat), auf dem Weg zu B1.",
    ctaEvidence: "Belege ansehen",
    stats: [
      { v: "92,7 %", l: "BelegPilot Feldgenauigkeit", b: "verrauschte synthetische deutsche Rechnungen" },
      { v: "98,1 %", l: "AnfragePilot Feldgenauigkeit", b: "verrauschte synthetische deutsche Anfragen" },
      { v: "56", l: "Backend-Tests der Flaggschiffe", b: "21 + 35, ausgeführt in GitHub Actions CI" },
      { v: "2", l: "öffentliche Flaggschiff-Repositories", b: "Code, Evaluationsberichte, ehrliche Grenzen" },
    ],
    evalNote:
      "Die Evaluationsdaten sind synthetisch und in jedem Repository als solche gekennzeichnet; der nächste Schritt für beide Flaggschiffe ist eine Evaluation mit zurückgehaltenen Echtdaten.",
  },
  sections: {
    projectsEyebrow: "Ausgewählte Projekte",
    projectsTitle: "Zwei Flaggschiffe, gebaut für die Art, wie deutsche Unternehmen KI tatsächlich einführen werden",
    projectsIntro:
      "Vorsichtig, mit menschlicher Freigabe. Jedes Flaggschiff hat ein öffentliches Repository, einen gekennzeichneten Evaluationsdatensatz, veröffentlichte Zahlen einschließlich der Fehler, Tests in der CI und offen benannte Grenzen.",
    clientTitle: "Kundenprojekte und ergänzende Projekte",
    buildingEyebrow: "Aktuell in Entwicklung",
    buildingTitle: "Als Nächstes auf der Werkbank",
    buildingIntro: "In Arbeit und als solche gekennzeichnet — keine Aussagen, bevor sie gebaut und gemessen sind.",
    buildingBadge: "In Entwicklung",
    howEyebrow: "Wie ich entwickle",
    howTitle: "Die Entwicklungsdisziplin hinter den Zahlen",
    verifyTitle: "Überprüfen Sie es selbst",
    verifyBody:
      "Beide Flaggschiffe sind öffentlich, mit Evaluationsberichten und Testsuites. Klonen Sie sie, führen Sie die Tests aus und lesen Sie die Fehleranalyse — darauf bin ich im Vorstellungsgespräch vorbereitet.",
    skillsEyebrow: "Kenntnisse",
    skillsTitle: "Nur das, wozu ich im Vorstellungsgespräch Rede und Antwort stehen kann",
    skillsIntro:
      "Ausgerichtet auf angewandte KI und Anwendungsentwicklung — jeder Punkt hier wird in den obigen Projekten oder in meiner aktuellen Tätigkeit eingesetzt.",
    educationTitle: "Ausbildung & Sprachen",
    experienceEyebrow: "Erfahrung",
    experienceTitle: "Geschäftsanwendungen, Zahlungen, Netzwerke, Lehre",
    contactEyebrow: "Kontakt",
    contactTitle: "Sie suchen einen Berufseinsteiger oder Junior-Entwickler für angewandte KI bzw. Anwendungsentwicklung in Deutschland?",
    contactBody:
      "Auf der Suche nach einer Vollzeitstelle in Deutschland mit Visa-Unterstützung: Berufseinsteiger/Junior als Applied AI Engineer, AI Application Developer oder Full-Stack-Anwendungsentwickler. Ich bringe gemessene, menschlich freigegebene KI-Entwicklung, Erfahrung mit Geschäftsanwendungen und das Produktverständnis eines Gründers durch EvolveMyCo mit. Islamabad, Pakistan — bereit, nach Deutschland umzuziehen.",
    contactEmail: "E-Mail",
  },
  detail: {
    back: "← Alle Projekte",
    problem: "Das Problem",
    evidence: "Gemessene Belege",
    evidenceNote:
      "Die Zahlen stammen aus dem eigenen Evaluationsbericht des Repositorys auf gekennzeichneten synthetischen Daten. Ergebnisse auf synthetischen Datensätzen sind eine Obergrenze; der nächste Schritt ist eine Evaluation mit zurückgehaltenen Echtdaten.",
    architecture: "Architektur & Sicherheitsdesign",
    limits: "Ehrliche Grenzen",
    codeCta: "Code, Tests & Evaluationsbericht auf GitHub",
    nextFlagship: "Nächstes Flaggschiff",
    screenshotCaption: "Oberfläche, lokal ausgeführt mit gekennzeichneten synthetischen Demodaten.",
  },
  projects: [
    {
      slug: "belegpilot",
      name: "BelegPilot",
      kind: "Deutscher E-Rechnungs-Workflow · Flaggschiff",
      status: "flagship",
      summary:
        "Deutsche Lieferantenrechnungen werden in validierte strukturierte Daten für XRechnung/ZUGFeRD-Workflows überführt — mit einer Warteschlange zur menschlichen Prüfung für alles mit niedrigem Konfidenzwert.",
      problem:
        "Deutsche Unternehmen stellen schrittweise auf die verpflichtende E-Rechnung um (2027–2028), doch Lieferantenrechnungen kommen weiterhin als unübersichtliche PDFs und Scans an. Vollautomatische Extraktion verfälscht unbemerkt Summen, Umsatzsteuer und IBANs; vollständig manuelle Erfassung skaliert nicht. BelegPilot setzt auf Validierung zuerst: deterministische Extraktion mit Konfidenzwert und Quellenausschnitt pro Feld, Rechen- und IBAN-Prüfungen sowie einen Menschen, der freigibt, bevor irgendetwas exportiert wird.",
      architecture: [
        "Deterministische Extraktion zuerst (Konfidenzwert + Quellenausschnitt pro Feld), optional ergänzt durch ein lokales Ollama-Modell",
        "Validierungsschicht: Positionssummen, Gesamtbeträge, Umsatzsteuersätze, IBAN mod-97, Plausibilität der Daten",
        "Warteschlange zur menschlichen Prüfung mit Audit-Protokoll; Pseudonymisierung personenbezogener Daten vor jedem Modellaufruf",
        "JSON-Export plus XML-Entwurf im XRechnung-Stil, ausdrücklich als nicht zertifiziert gekennzeichnet",
        "Next.js/TypeScript-Frontend, FastAPI/Pydantic/SQLAlchemy-Backend, Docker, GitHub Actions CI",
      ],
      evidence: [
        {
          value: "92,7 %",
          label: "Feldgenauigkeit, verrauschter Datensatz",
          basis: "Durch OCR verschlechterte synthetische deutsche Rechnungen (verbessert von 82,3 % nach Fehleranalyse)",
        },
        {
          value: "4/4",
          label: "eingebaute Validierungsfehler erkannt",
          basis: "0 Fehlalarme bei 12 sauberen Dokumenten; die 100 % Genauigkeit auf dem sauberen Datensatz ist eine Obergrenze und dient als Regressionsprüfung",
        },
        { value: "21", label: "bestandene Backend-Tests", basis: "pytest-Suite, ausgeführt in GitHub Actions CI" },
      ],
      honestLimits: [
        "Die Evaluationsdaten sind synthetisch und als solche gekennzeichnet; der nächste Schritt ist eine Evaluation mit zurückgehaltenen echten Rechnungen.",
        "Das exportierte XML ist ein Entwurf im XRechnung-Stil, kein zertifiziertes XRechnung/ZUGFeRD-Dokument.",
        "Die PDF-Aufnahme ist eine entworfene Schnittstelle; der heute funktionierende Weg ist Text-/OCR-Eingabe.",
      ],
      stack: ["Next.js", "TypeScript", "FastAPI", "Python", "SQLAlchemy", "Docker", "GitHub Actions"],
      github: "https://github.com/Abdul-HaqZ/belegpilot",
      screenshot: {
        src: "/screenshots/belegpilot-frontend.png",
        alt: "BelegPilot-Prüfoberfläche mit extrahierten Feldern aus einer deutschen Lieferantenrechnung samt Konfidenzwerten",
      },
      detailPage: true,
    },
    {
      slug: "anfragepilot",
      name: "AnfragePilot",
      kind: "Agent für KMU-Anfragen ins CRM · Flaggschiff",
      status: "flagship",
      summary:
        "Deutsche Kundenanfragen werden zu strukturierten CRM-Leads und Sie-/du-korrekten Antwortentwürfen — und nichts wird gesendet oder ins CRM geschrieben ohne ausdrückliche menschliche Freigabe.",
      problem:
        "Kleine deutsche Unternehmen verlieren Anfragen in Postfächern, und generische KI-Agenten machen es schlimmer: falsche Anrede (Sie vs. du), erfundene Preise und Lieferzusagen sowie stilles Schreiben in Geschäftssysteme. AnfragePilot behandelt die Schutzmechanismen als das Produkt: eine mechanische Prüfung, dass jeder Betrag und jedes Datum in einem Entwurf in der Quelle vorkommt, einen Freigabeschritt und einen MCP-Server mit minimalen Rechten zwischen Agent und CRM.",
      architecture: [
        "Extraktion mit Konfidenzwert und Quellenausschnitten; Erkennung der Sie-/du-Anrede",
        "Zusagen-Schutz: Entwürfe dürfen keine Beträge, Daten oder Zusagen erfinden",
        "Menschlicher Freigabeschritt — das CRM bleibt unberührt und nichts wird vor der Freigabe gesendet",
        "Eigener MCP-CRM-Server: nur Suchen/Auflisten/Erstellen/Aktualisieren, kein Löschwerkzeug; Schreibwerkzeuge erfordern einmalige, an die Anfrage gebundene Freigabe-Token (gefälschte/wiederverwendete Token werden abgelehnt und im Audit-Protokoll vermerkt)",
        "Eine Prompt-Injection-Anfrage im Testdatensatz wird markiert und kann die Freigabe nicht umgehen",
        "Next.js/TypeScript-Frontend, FastAPI-Backend, Docker, GitHub Actions CI",
      ],
      evidence: [
        {
          value: "98,1 %",
          label: "Feldgenauigkeit, verrauschter Datensatz",
          basis: "Verschlechterte synthetische deutsche Anfragen (verbessert von 85,0 % nach Fehleranalyse)",
        },
        {
          value: "100 %",
          label: "Sie-/du-Anrede + Schutzmechanismen bestanden",
          basis: "Gekennzeichneter synthetischer Datensatz mit 20 Anfragen; keine erfundenen Beträge, Daten oder Zusagen",
        },
        { value: "35", label: "bestandene Backend-Tests", basis: "Einschließlich 1/1 abgewehrtem Prompt-Injection-Fall" },
      ],
      honestLimits: [
        "Die Evaluationsdaten sind synthetisch und als solche gekennzeichnet; als Nächstes folgen zurückgehaltene echte Anfragen und eine Prüfung der Entwürfe durch Muttersprachler.",
        "Per Design sendet das System Antworten nie automatisch — ein Mensch sendet immer.",
      ],
      stack: ["Next.js", "TypeScript", "FastAPI", "Python", "MCP", "Docker", "GitHub Actions"],
      github: "https://github.com/Abdul-HaqZ/anfragepilot",
      screenshot: {
        src: "/screenshots/anfragepilot-frontend.png",
        alt: "AnfragePilot-Freigabewarteschlange mit einem deutschen Antwortentwurf in Sie-Form und bestandenen Schutzprüfungen",
      },
      detailPage: true,
    },
    {
      slug: "modern-rice-mills",
      name: "Modern Rice & General Mills",
      kind: "EvolveMyCo-Plattform für ein Kundenunternehmen · In Entwicklung",
      status: "client",
      summary:
        "Von der Unternehmensgeschichte geprägte digitale Plattform für ein Reis- und Handelsunternehmen: Gründungsgeschichte, Produkte, Qualitätsprozess, ein Kunden-FAQ mit 14 Fragen und ein sicherer, bot-resistenter Anfrage-Workflow — entwickelt über mein Unternehmen EvolveMyCo.",
      problem:
        "Das Unternehmen lebt von langjährigen Beziehungen und Vertrauen, hatte aber keine digitale Präsenz: Jede Kundenfrage bedeutete einen Anruf, der den Betrieb unterbrach. Die Plattform beantwortet Fragen im Voraus (Mindestbestellmenge, Verpackung, Lieferung, Zahlung, Muster) und leitet strukturierte Anfragen weiter, ohne den Betrieb zu stören.",
      architecture: [
        "Next.js/TypeScript/Tailwind, SEO-Metadaten, Sitemap, barrierefreies responsives Design",
        "Anfrage-API mit Validierung, Honeypot- + Zeitfallen-Bot-Schutz, Ratenbegrenzung pro IP, Sicherheits-Headern",
        "Inhalte so strukturiert, dass echte Unternehmensfakten einmal zentral eingetragen werden — nichts erfunden",
      ],
      evidence: [
        {
          value: "14",
          label: "im FAQ beantwortete Kundenfragen",
          basis: "Mindestbestellmenge, Großhandel/Export, Verpackung, Lieferung, Zahlung, Muster, Lieferzeiten",
        },
        { value: "17", label: "bestandene Tests", basis: "Anfragevalidierung und Ratenbegrenzungslogik (Vitest)" },
      ],
      honestLimits: [
        "In Entwicklung über EvolveMyCo; der Start folgt, sobald das Unternehmen seine veröffentlichten Fakten und die Weiterleitung von Anfragen bestätigt hat.",
      ],
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vitest"],
      screenshot: {
        src: "/screenshots/modern-rice-mills-frontend.png",
        alt: "Startseite von Modern Rice & General Mills mit von der Unternehmensgeschichte geprägter Überschrift über Vertrauen Saison für Saison",
      },
    },
    {
      slug: "medmappk",
      name: "MedMapPk",
      kind: "Mobile App für Notfalldisposition",
      status: "project",
      summary:
        "Flutter-App, die Patienten, Freiwillige und Krankenwagen verbindet: Notfallanfragen, Google Maps-Suche und -Routenführung, Firebase Auth und Realtime Database.",
      problem:
        "Im Notfall ist es das ganze Produkt, schnell Hilfe in der Nähe zu finden. MedMapPk modelliert Patienten, Freiwillige und Krankenwagenbetreiber als eigenständige Rollen mit Echtzeit-Anfragestatus, statt die Disposition an eine generische Karte anzuhängen.",
      architecture: [
        "Flutter/Dart mit rollenbasierten Domänenmodellen für Patienten, Freiwillige und Krankenwagen",
        "Firebase Authentication + Realtime Database für den Live-Anfragestatus",
        "Google Maps-Ortssuche und -Routenführung",
      ],
      evidence: [
        { value: "~1.700", label: "Zeilen Dart-Code", basis: "Domänenmodelle und Abläufe der Notfalldisposition" },
      ],
      honestLimits: [
        "Prototyp, kein produktiver Notfalldienst. Weiterentwickelt aus einer Ride-Hailing-Vorlage als Ausgangsbasis; die Notfalldomäne und die Modelle sind meine Arbeit.",
      ],
      stack: ["Flutter", "Dart", "Firebase", "Google Maps"],
      github: "https://github.com/Abdul-HaqZ/MedMapPk",
    },
    {
      slug: "ai-puzzle-solver",
      name: "AI Puzzle Solver",
      kind: "Klassische KI-Suche",
      status: "project",
      summary:
        "Sudoku- und 8-Puzzle-Löser, die Suchstrategien vergleichen — Backtracking mit Forward Checking/CSP für Sudoku, Zustandsraumsuche für das 8-Puzzle — hinter einer Flask-API mit Next.js-Frontend.",
      problem:
        "Ein universitäres KI-Projekt, sauber umgesetzt: Dasselbe Problem wird von konkurrierenden Strategien gelöst, sodass sich ihr Verhalten vergleichen lässt, statt nur einen einzelnen Löser zu haben, der zufällig funktioniert.",
      architecture: [
        "Flask-API, die beide Löser bereitstellt",
        "Next.js- + TypeScript-Frontend (ursprünglich mit v0 generiert, im Repository offengelegt; Löser, API und Integration stammen von mir)",
      ],
      evidence: [
        {
          value: "2",
          label: "Löser, mehrere Strategien",
          basis: "Backtracking, Forward Checking/CSP, Zustandsraumsuche",
        },
      ],
      honestLimits: ["Umfang eines Kursprojekts; die Offenlegung zum Frontend-Gerüst steht in der README des Repositorys."],
      stack: ["Python", "Flask", "Next.js", "TypeScript"],
      github: "https://github.com/Abdul-HaqZ/ai-puzzle-solver",
    },
    {
      slug: "featured-events-web",
      name: "Featured Events Web",
      kind: "Frontend-Entwicklung",
      status: "project",
      summary:
        "Oberfläche zur Auflistung von Veranstaltungen, entwickelt mit React, TypeScript, Vite und Tailwind CSS — komponentenbasierte Frontend-Arbeit mit gekennzeichneten Beispieldaten.",
      problem:
        "Saubere, wiederverwendbare Komponentenmuster für Listen- und Detailoberflächen — dieselben Muster, aus denen die Kundenwebsites von EvolveMyCo gebaut werden.",
      architecture: ["React- + TypeScript-Komponentenstruktur", "Vite-Build, Tailwind CSS-Designsystem"],
      evidence: [
        { value: "~1.050", label: "Zeilen TypeScript/TSX", basis: "Komponentenbasierte Oberfläche, Beispieldaten gekennzeichnet" },
      ],
      honestLimits: ["Frontend-Projekt mit Beispieldaten; kein produktives Backend."],
      stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
      github: "https://github.com/Abdul-HaqZ/featured-events-web",
    },
  ],
  building: [
    {
      name: "Prüfstand",
      description:
        "Deutsches LLM-Evaluations- und Red-Team-Testsystem — Testdatensätze für Extraktion, Anrede, Prompt-Injection und PII-Lecks, die als CI-Regressionsgrenze laufen. Die in BelegPilot und AnfragePilot bereits bewährte Evaluationsdisziplin wird in ein eigenständiges Werkzeug überführt.",
    },
    {
      name: "REQ2Design v2",
      description:
        "Werkzeug von Anforderungen zur SRS, sauber neu aufgebaut: Rückverfolgbarkeit über Quellenzitate für jede generierte Anforderung, Markierungen bei Mehrdeutigkeiten statt stiller Annahmen, deterministisches UML und Evaluation an einem Goldstandard-Datensatz. Mein Konzept aus dem Abschlussjahr, neu aufgebaut und gemessen, bevor irgendeine Aussage darüber getroffen wird.",
    },
  ],
  principles: [
    {
      title: "Evaluation vor Aussagen",
      body: "Jede KI-Funktion wird mit einem gekennzeichneten Testdatensatz und veröffentlichten Zahlen ausgeliefert — einschließlich der Fehler. Verrauschte, verschlechterte Eingaben werden getestet, nicht nur saubere Demos, und synthetische Daten werden als synthetisch gekennzeichnet.",
    },
    {
      title: "Menschliche Freigabeschritte",
      body: "KI entwirft und extrahiert; Menschen geben frei. Nichts mit Kundenkontakt wird gesendet und nichts wird in ein Geschäftssystem geschrieben ohne ausdrücklichen Freigabeschritt und Audit-Spur.",
    },
    {
      title: "Datenschutz durch Design",
      body: "Personenbezogene Daten werden vor Modellaufrufen pseudonymisiert, lokale/selbst gehostete Modelle sind eine gleichwertige Option, und Agentenwerkzeuge haben minimale Rechte — kein Löschwerkzeug, einmalige Freigabe-Token, abgelehnte Aktionen werden protokolliert.",
    },
    {
      title: "Tests und CI, immer",
      body: "Framework-Projekte mit typisierten Frontends, validierten Backends, Docker und GitHub Actions. Was nicht getestet ist, ist nicht fertig.",
    },
    {
      title: "Ehrliche Grenzen, offen benannt",
      body: "XML-Entwürfe werden als nicht zertifiziert gekennzeichnet. Synthetische Evaluation wird als Obergrenze gekennzeichnet. Ein Prototyp wird als Prototyp bezeichnet. Klar benannte Grenzen sind Teil der Entwicklung, kein Kleingedrucktes.",
    },
  ],
  skills: [
    { group: "Sprachen", items: ["Python", "JavaScript", "TypeScript", "SQL", "Dart", "Java", "C++"] },
    {
      group: "Angewandte KI",
      items: [
        "RAG-Pipelines",
        "LangChain",
        "Ollama (lokale LLMs)",
        "Embeddings & semantische Suche",
        "LLM-Evaluation",
        "MCP-Server",
        "Prompt Engineering",
      ],
    },
    {
      group: "Web & Mobile",
      items: ["Next.js", "React", "FastAPI", "Flask", "Node.js / Express", "Flutter", "REST-APIs"],
    },
    { group: "Daten", items: ["PostgreSQL", "MongoDB", "MySQL", "SQLite", "Firebase"] },
    { group: "Werkzeuge & Auslieferung", items: ["Docker", "Git & GitHub", "GitHub Actions CI", "Tailwind CSS", "VS Code"] },
  ],
  education: {
    degree: "BS Software Engineering — FAST-NUCES, Islamabad (2026)",
    languages: [
      { name: "Urdu", level: "Muttersprache" },
      { name: "Englisch", level: "Professionelle Arbeitskenntnisse" },
      { name: "Deutsch", level: "A1–frühes A2 (Universitätszertifikat), auf dem Weg zu B1" },
    ],
  },
  experience: [
    {
      period: "Aktuell",
      title: "Junior-Anwendungsentwickler — Deister Software (AirTool), Islamabad",
      body: "Geschäftsanwendungen und Automatisierungs-Workflows mit JavaScript, SQL und der AirTool-Plattform, einschließlich MCP-Integrationen. Die tägliche Arbeit hinter dem Thema dieses Portfolios: Software, auf der echte Unternehmen laufen.",
    },
    {
      period: "Aktuell",
      title: "Gründer — EvolveMyCo",
      body: "Mein Unternehmen für technische Kundenarbeit: dokumentierte, bereitgestellte und ehrlich gemessene Projekte für echte Unternehmen, beginnend mit der digitalen Plattform für Modern Rice & General Mills.",
    },
    {
      period: "2025",
      title: "Praktikant — Easypaisa (Betrieb digitaler Zahlungen)",
      body: "Betrieb digitaler Zahlungen bei Pakistans führender Mobile-Money-Plattform: wie Zahlungs-Workflows, Kontrollen und Kundenbetrieb im großen Maßstab funktionieren.",
    },
    {
      period: "2025",
      title: "Praktikant — PTCL (Netzbetrieb)",
      body: "Netzbetrieb bei Pakistans nationalem Telekommunikationsanbieter: Überwachung, Störungsbehandlung und betriebliche Disziplin in einer großen Infrastrukturumgebung.",
    },
    {
      period: "2024–2025",
      title: "Dozent für Programmierung",
      body: "Lernenden das Programmieren beibringen — die klarste mögliche Schulung darin, technische Ideen einfach zu erklären, was sich in meiner Dokumentation und meinen READMEs zeigt.",
    },
    {
      period: "Früher",
      title: "Mitgründer — DevTorque & SixByte Technologies",
      body: "Kleine Technologieunternehmen: Kundenanforderungen, Produktdenken und die Passung von Geschäft und Technologie. Von hier kommt die Produkt- und Geschäftsseite meines Profils.",
    },
  ],
};
