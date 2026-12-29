import type { Dictionary } from "./en";

export const it: Dictionary = {
  meta: {
    title: "Abdul Haq Zulfiqar — Sviluppatore applicativo junior · IA applicata",
    description:
      "IA applicata per i flussi di lavoro aziendali tedeschi: valutata, attenta alla privacy, approvata da una persona. In cerca di un ruolo a tempo pieno in Germania con supporto per il visto. Progetti di punta: BelegPilot (fatturazione elettronica tedesca, revisione umana, valutazione misurata) e AnfragePilot (agente per le PMI dalla richiesta al CRM, con cancelli di approvazione e un server MCP).",
  },
  ui: {
    skipToContent: "Vai al contenuto",
    nav: {
      projects: "Progetti",
      building: "In sviluppo",
      howIBuild: "Come lavoro",
      skills: "Competenze",
      experience: "Esperienza",
      contact: "Contatti",
    },
    language: "Lingua",
    caseStudy: "Caso di studio",
    viewCode: "Vedi il codice su GitHub",
    inDevelopmentBadge: "Piattaforma EvolveMyCo — in sviluppo",
    stackLabel: "Stack tecnologico",
    footerRights: "Fondatore, EvolveMyCo",
    footerNote:
      "Ogni numero su questo sito è misurato ed etichettato con la sua base. I dati di valutazione sintetici sono dichiarati come tali.",
  },
  hero: {
    badge: "In cerca di un ruolo a tempo pieno in Germania con supporto per il visto",
    role: "Sviluppatore applicativo junior · IA applicata",
    introLead: "Costruisco",
    introStrong: "IA applicata per i flussi di lavoro aziendali tedeschi: valutata, attenta alla privacy, approvata da una persona.",
    introRest:
      "Non semplici involucri per chatbot — sistemi incentrati sulla validazione, con misurazioni pubblicate, cancelli di approvazione e limiti dichiarati con onestà, costruiti con Next.js/TypeScript e FastAPI.",
    sub: "Laurea in Ingegneria del Software (BS), FAST-NUCES (2026). Attualmente sviluppatore applicativo junior (JavaScript, SQL, automazione dei flussi di lavoro, integrazioni MCP) e fondatore di EvolveMyCo. Preferenza per un team di lingua inglese; tedesco A1–inizio A2 (certificato universitario), in miglioramento verso il B1.",
    ctaEvidence: "Vedi le prove",
    stats: [
      { v: "92.7%", l: "precisione dei campi di BelegPilot", b: "fatture tedesche sintetiche rumorose" },
      { v: "98.1%", l: "precisione dei campi di AnfragePilot", b: "richieste tedesche sintetiche rumorose" },
      { v: "56", l: "test backend dei progetti di punta", b: "21 + 35, eseguiti nella CI di GitHub Actions" },
      { v: "2", l: "repository pubblici dei progetti di punta", b: "codice, rapporti di valutazione, limiti onesti" },
    ],
    evalNote:
      "I dati di valutazione sono sintetici e dichiarati come tali in ciascun repository; la valutazione su dati reali tenuti da parte è il passo successivo per entrambi i progetti di punta.",
  },
  sections: {
    projectsEyebrow: "Progetti in evidenza",
    projectsTitle: "Due progetti di punta, costruiti per il modo in cui le aziende tedesche adotteranno davvero l'IA",
    projectsIntro:
      "Con cautela, con una persona che approva. Ogni progetto di punta ha un repository pubblico, un insieme di valutazione etichettato, numeri pubblicati inclusi i fallimenti, test in CI e i suoi limiti dichiarati apertamente.",
    clientTitle: "Lavoro per clienti e progetti di supporto",
    buildingEyebrow: "Attualmente in sviluppo",
    buildingTitle: "Prossimi sul banco di lavoro",
    buildingIntro: "In corso e dichiarati come tali — nessuna affermazione finché non saranno costruiti e misurati.",
    buildingBadge: "In sviluppo",
    howEyebrow: "Come lavoro",
    howTitle: "La disciplina ingegneristica dietro i numeri",
    verifyTitle: "Verificalo tu stesso",
    verifyBody:
      "Entrambi i progetti di punta sono pubblici, con rapporti di valutazione e suite di test. Clonali, esegui i test, leggi l'analisi dei fallimenti — è il colloquio per cui sono preparato.",
    skillsEyebrow: "Competenze",
    skillsTitle: "Solo ciò su cui posso sostenere un colloquio",
    skillsIntro:
      "Allineate al percorso IA applicata / sviluppo applicativo — ogni voce qui è usata nei progetti sopra o nel mio ruolo attuale.",
    educationTitle: "Istruzione e lingue",
    experienceEyebrow: "Esperienza",
    experienceTitle: "Applicazioni aziendali, pagamenti, reti, insegnamento",
    contactEyebrow: "Contatti",
    contactTitle: "State assumendo un neolaureato in IA applicata / sviluppo applicativo in Germania?",
    contactBody:
      "In cerca di un ruolo a tempo pieno in Germania con supporto per il visto: ingegnere IA applicata neolaureato/junior, sviluppatore di applicazioni IA o sviluppatore applicativo full-stack. Porto un'ingegneria IA misurata e approvata da persone, esperienza in applicazioni aziendali e il senso del prodotto di un fondatore attraverso EvolveMyCo. Islamabad, Pakistan — disponibile a trasferirmi in Germania.",
    contactEmail: "Email",
  },
  detail: {
    back: "← Tutti i progetti",
    problem: "Il problema",
    evidence: "Prove misurate",
    evidenceNote:
      "I numeri provengono dal rapporto di valutazione del repository stesso, su dati sintetici etichettati. I risultati su insiemi sintetici sono un limite superiore; la valutazione su dati reali tenuti da parte è il passo successivo.",
    architecture: "Architettura e progettazione della sicurezza",
    limits: "Limiti onesti",
    codeCta: "Codice, test e rapporto di valutazione su GitHub",
    nextFlagship: "Prossimo progetto di punta",
    screenshotCaption: "interfaccia, in esecuzione localmente con dati dimostrativi sintetici etichettati.",
  },
  projects: [
    {
      slug: "belegpilot",
      name: "BelegPilot",
      kind: "Flusso di fatturazione elettronica tedesca · Progetto di punta",
      status: "flagship",
      summary:
        "Fatture di fornitori tedeschi trasformate in dati strutturati validati, pronti per i flussi XRechnung/ZUGFeRD — con una coda di revisione umana per tutto ciò che ha bassa confidenza.",
      problem:
        "Le aziende tedesche stanno passando alla fatturazione elettronica obbligatoria (2027–2028), ma le fatture dei fornitori arrivano ancora come PDF disordinati e scansioni. L'estrazione completamente automatica corrompe silenziosamente totali, IVA e IBAN; l'inserimento completamente manuale non scala. BelegPilot mette la validazione al primo posto: estrazione deterministica con confidenza e un frammento della fonte per ogni campo, controlli aritmetici e dell'IBAN, e una persona che approva prima che qualsiasi cosa venga esportata.",
      architecture: [
        "Estrazione deterministica per prima (confidenza + frammento della fonte per campo), completamento opzionale delle lacune con Ollama in locale",
        "Livello di validazione: somme delle righe, totali, aliquote IVA, IBAN mod-97, plausibilità delle date",
        "Coda di revisione umana con registro di audit; pseudonimizzazione dei dati personali (PII) prima di qualsiasi chiamata al modello",
        "Esportazione JSON più XML in stile XRechnung in bozza, esplicitamente etichettato come non certificato",
        "Frontend Next.js/TypeScript, backend FastAPI/Pydantic/SQLAlchemy, Docker, CI con GitHub Actions",
      ],
      evidence: [
        {
          value: "92.7%",
          label: "precisione dei campi, insieme rumoroso",
          basis: "Fatture tedesche sintetiche degradate dall'OCR (migliorata dall'82.3% dopo l'analisi dei fallimenti)",
        },
        {
          value: "4/4",
          label: "errori di validazione inseriti rilevati",
          basis: "0 falsi errori su 12 documenti puliti; la precisione del 100% sull'insieme pulito è un cancello di regressione che rappresenta un limite superiore",
        },
        { value: "21", label: "test backend superati", basis: "Suite pytest, eseguita nella CI di GitHub Actions" },
      ],
      honestLimits: [
        "I dati di valutazione sono sintetici e dichiarati come tali; la valutazione su fatture reali tenute da parte è il passo successivo.",
        "L'XML esportato è una bozza in stile XRechnung, non un documento XRechnung/ZUGFeRD certificato.",
        "L'acquisizione dei PDF è un punto di integrazione progettato; oggi il percorso funzionante è l'input di testo/OCR.",
      ],
      stack: ["Next.js", "TypeScript", "FastAPI", "Python", "SQLAlchemy", "Docker", "GitHub Actions"],
      github: "https://github.com/Abdul-HaqZ/belegpilot",
      screenshot: {
        src: "/screenshots/belegpilot-frontend.png",
        alt: "Interfaccia di revisione di BelegPilot che mostra i campi estratti da una fattura di un fornitore tedesco con i punteggi di confidenza",
      },
      detailPage: true,
    },
    {
      slug: "anfragepilot",
      name: "AnfragePilot",
      kind: "Agente per le PMI dalla richiesta al CRM · Progetto di punta",
      status: "flagship",
      summary:
        "Le richieste dei clienti tedeschi diventano lead CRM strutturati e bozze di risposta corrette nella forma Sie/du — e nulla viene inviato o scritto nel CRM senza l'esplicita approvazione di una persona.",
      problem:
        "Le piccole aziende tedesche perdono richieste nelle caselle di posta, e gli agenti IA generici peggiorano le cose: registro sbagliato (Sie contro du), prezzi e promesse di consegna inventati, e scritture silenziose nei sistemi aziendali. AnfragePilot tratta le protezioni come il prodotto: un controllo meccanico che ogni importo e data in una bozza esista nella fonte, un cancello di approvazione e un server MCP con privilegi minimi tra l'agente e il CRM.",
      architecture: [
        "Estrazione con confidenza e frammenti della fonte; rilevamento del registro Sie/du",
        "Protezione sugli impegni: le bozze non possono inventare denaro, date o promesse",
        "Cancello di approvazione umana — CRM intatto e nulla inviato prima dell'approvazione",
        "Server MCP CRM proprio: solo ricerca/elenco/creazione/aggiornamento, nessuno strumento di eliminazione; gli strumenti di scrittura richiedono token di approvazione monouso, vincolati alla richiesta (token falsificati/riutilizzati negati e registrati nell'audit)",
        "La richiesta con prompt injection nell'insieme di test viene segnalata e non può aggirare l'approvazione",
        "Frontend Next.js/TypeScript, backend FastAPI, Docker, CI con GitHub Actions",
      ],
      evidence: [
        {
          value: "98.1%",
          label: "precisione dei campi, insieme rumoroso",
          basis: "Richieste tedesche sintetiche degradate (migliorata dall'85.0% dopo l'analisi dei fallimenti)",
        },
        {
          value: "100%",
          label: "registro Sie/du + superamento delle protezioni",
          basis: "Insieme sintetico etichettato di 20 richieste; nessun importo, data o promessa inventati",
        },
        { value: "35", label: "test backend superati", basis: "Include 1/1 caso di prompt injection respinto" },
      ],
      honestLimits: [
        "I dati di valutazione sono sintetici e dichiarati come tali; le prossime tappe sono richieste reali tenute da parte e la revisione delle bozze da parte di madrelingua.",
        "Per progettazione non invia mai risposte in automatico — è sempre una persona a inviare.",
      ],
      stack: ["Next.js", "TypeScript", "FastAPI", "Python", "MCP", "Docker", "GitHub Actions"],
      github: "https://github.com/Abdul-HaqZ/anfragepilot",
      screenshot: {
        src: "/screenshots/anfragepilot-frontend.png",
        alt: "Coda di approvazione di AnfragePilot che mostra una bozza di risposta in tedesco in forma Sie con i controlli di protezione superati",
      },
      detailPage: true,
    },
    {
      slug: "modern-rice-mills",
      name: "Modern Rice & General Mills",
      kind: "Piattaforma per un'azienda cliente di EvolveMyCo · In sviluppo",
      status: "client",
      summary:
        "Piattaforma digitale guidata dalla storia per un'azienda di riso e beni di consumo: storia della fondazione, prodotti, processo di qualità, una FAQ per i clienti con 14 domande e un flusso di richiesta sicuro e resistente ai bot — costruita tramite la mia attività, EvolveMyCo.",
      problem:
        "L'azienda si basa su relazioni a lungo termine e fiducia, ma non aveva una presenza digitale: ogni domanda dei clienti significava una telefonata che interrompeva le operazioni. La piattaforma risponde alle domande in anticipo (ordine minimo, imballaggio, consegna, pagamento, campioni) e instrada richieste strutturate senza disturbare l'azienda.",
      architecture: [
        "Next.js/TypeScript/Tailwind, metadati SEO, sitemap, design responsivo accessibile",
        "API per le richieste con validazione, protezione dai bot con honeypot + trappola temporale, limitazione della frequenza per IP, intestazioni di sicurezza",
        "Contenuti strutturati in modo che i fatti reali dell'azienda siano inseriti una volta, centralmente — nulla di inventato",
      ],
      evidence: [
        { value: "14", label: "domande dei clienti con risposta nella FAQ", basis: "Quantità minima d'ordine (MOQ), ingrosso/esportazione, imballaggio, consegna, pagamento, campioni, tempi di consegna" },
        { value: "17", label: "test superati", basis: "Logica di validazione delle richieste e limitazione della frequenza (Vitest)" },
      ],
      honestLimits: [
        "In sviluppo tramite EvolveMyCo; il lancio seguirà la conferma da parte dell'azienda dei suoi fatti pubblicati e dell'instradamento dei contatti.",
      ],
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vitest"],
      screenshot: {
        src: "/screenshots/modern-rice-mills-frontend.png",
        alt: "Pagina iniziale di Modern Rice & General Mills con un titolo guidato dalla storia sulla fiducia, stagione dopo stagione",
      },
    },
    {
      slug: "medmappk",
      name: "MedMapPk",
      kind: "App mobile per il dispacciamento di emergenze",
      status: "project",
      summary:
        "App Flutter che collega pazienti, volontari e ambulanze: richieste di emergenza, ricerca e instradamento con Google Maps, Firebase Auth e Realtime Database.",
      problem:
        "In un'emergenza, trovare rapidamente aiuto nelle vicinanze è l'intero prodotto. MedMapPk modella pazienti, volontari e operatori di ambulanze come ruoli di prima classe, con lo stato delle richieste in tempo reale, invece di aggiungere il dispacciamento a una mappa generica.",
      architecture: [
        "Flutter/Dart con modelli di dominio basati sui ruoli per pazienti, volontari e ambulanze",
        "Firebase Authentication + Realtime Database per lo stato delle richieste in tempo reale",
        "Ricerca di luoghi e instradamento con Google Maps",
      ],
      evidence: [
        { value: "~1,700", label: "righe di Dart", basis: "Modelli di dominio e flussi per il dispacciamento di emergenze" },
      ],
      honestLimits: [
        "Prototipo, non un servizio di emergenza in produzione. Evoluto da una base modello per il ride-hailing; il dominio delle emergenze e i modelli sono opera mia.",
      ],
      stack: ["Flutter", "Dart", "Firebase", "Google Maps"],
      github: "https://github.com/Abdul-HaqZ/MedMapPk",
    },
    {
      slug: "ai-puzzle-solver",
      name: "AI Puzzle Solver",
      kind: "Ricerca classica nell'IA",
      status: "project",
      summary:
        "Risolutori per Sudoku e per il gioco dell'8 che confrontano strategie di ricerca — backtracking con forward checking/CSP per il Sudoku, ricerca nello spazio degli stati per il gioco dell'8 — dietro un'API Flask con un frontend Next.js.",
      problem:
        "Un progetto universitario di IA fatto come si deve: lo stesso problema risolto da strategie concorrenti, così da poterne confrontare il comportamento, non un singolo risolutore che per caso funziona.",
      architecture: [
        "API Flask che serve entrambi i risolutori",
        "Frontend Next.js + TypeScript (inizialmente generato con v0, dichiarato nel repository; risolutori, API e integrazione sono miei)",
      ],
      evidence: [
        { value: "2", label: "risolutori, strategie multiple", basis: "Backtracking, forward checking/CSP, ricerca nello spazio degli stati" },
      ],
      honestLimits: ["Ambito di un progetto di corso; la dichiarazione sull'impalcatura del frontend è nel README del repository."],
      stack: ["Python", "Flask", "Next.js", "TypeScript"],
      github: "https://github.com/Abdul-HaqZ/ai-puzzle-solver",
    },
    {
      slug: "featured-events-web",
      name: "Featured Events Web",
      kind: "Ingegneria frontend",
      status: "project",
      summary:
        "Interfaccia di elenco eventi costruita con React, TypeScript, Vite e Tailwind CSS — lavoro frontend basato su componenti, con dati di esempio etichettati.",
      problem:
        "Pattern di componenti puliti e riutilizzabili per interfacce di elenco e dettaglio, gli stessi pattern da cui sono costruiti i siti dei clienti di EvolveMyCo.",
      architecture: ["Struttura di componenti React + TypeScript", "Build con Vite, sistema di design Tailwind CSS"],
      evidence: [{ value: "~1,050", label: "righe di TypeScript/TSX", basis: "Interfaccia basata su componenti, dati di esempio etichettati" }],
      honestLimits: ["Progetto frontend con dati di esempio; nessun backend in produzione."],
      stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
      github: "https://github.com/Abdul-HaqZ/featured-events-web",
    },
  ],
  building: [
    {
      name: "Prüfstand",
      description:
        "Strumento tedesco di valutazione e red-team per LLM — insiemi di test per estrazione, registro, prompt injection e fuga di dati personali (PII) eseguiti come cancello di regressione in CI. Estrae la disciplina di valutazione già dimostrata in BelegPilot e AnfragePilot in uno strumento autonomo.",
    },
    {
      name: "REQ2Design v2",
      description:
        "Strumento dai requisiti all'SRS ricostruito come si deve: tracciabilità con citazione della fonte per ogni requisito generato, segnalazioni di ambiguità invece di ipotesi silenziose, UML deterministico e valutazione su un insieme di riferimento (gold set). Il concetto del mio ultimo anno, ricostruito e misurato prima di fare qualsiasi affermazione su di esso.",
    },
  ],
  principles: [
    {
      title: "Valutazione prima delle affermazioni",
      body: "Ogni funzionalità IA viene rilasciata con un insieme di test etichettato e numeri pubblicati — inclusi i fallimenti. Vengono testati input rumorosi e degradati, non solo demo pulite, e i dati sintetici sono etichettati come sintetici.",
    },
    {
      title: "Cancelli di approvazione umana",
      body: "L'IA redige ed estrae; le persone approvano. Nulla rivolto ai clienti viene inviato e nulla viene scritto in un sistema aziendale senza un passaggio esplicito di approvazione e una traccia di audit.",
    },
    {
      title: "Privacy fin dalla progettazione",
      body: "I dati personali (PII) sono pseudonimizzati prima delle chiamate al modello, i modelli locali/auto-ospitati sono un'opzione di prima classe e gli strumenti dell'agente hanno privilegi minimi — nessuno strumento di eliminazione, token di approvazione monouso, azioni negate registrate.",
    },
    {
      title: "Test e CI, sempre",
      body: "Progetti con framework, frontend tipizzati, backend validati, Docker e GitHub Actions. Se non è testato, non è finito.",
    },
    {
      title: "Limiti onesti, alla luce del sole",
      body: "L'XML in bozza è etichettato come non certificato. La valutazione sintetica è etichettata come limite superiore. Un prototipo è chiamato prototipo. I limiti dichiarati chiaramente fanno parte dell'ingegneria, non sono note in piccolo.",
    },
  ],
  skills: [
    { group: "Linguaggi", items: ["Python", "JavaScript", "TypeScript", "SQL", "Dart", "Java", "C++"] },
    {
      group: "IA applicata",
      items: ["Pipeline RAG", "LangChain", "Ollama (LLM locali)", "Embedding e ricerca semantica", "Valutazione di LLM", "Server MCP", "Prompt engineering"],
    },
    {
      group: "Web e mobile",
      items: ["Next.js", "React", "FastAPI", "Flask", "Node.js / Express", "Flutter", "API REST"],
    },
    { group: "Dati", items: ["PostgreSQL", "MongoDB", "MySQL", "SQLite", "Firebase"] },
    { group: "Strumenti e consegna", items: ["Docker", "Git & GitHub", "GitHub Actions CI", "Tailwind CSS", "VS Code"] },
  ],
  education: {
    degree: "Laurea in Ingegneria del Software (BS) — FAST-NUCES, Islamabad (2026)",
    languages: [
      { name: "Urdu", level: "Madrelingua" },
      { name: "Inglese", level: "Competenza professionale lavorativa" },
      { name: "Tedesco", level: "A1–inizio A2 (certificato universitario), in miglioramento verso il B1" },
    ],
  },
  experience: [
    {
      period: "Attuale",
      title: "Sviluppatore applicativo junior — Deister Software (AirTool), Islamabad",
      body: "Applicazioni aziendali e flussi di automazione con JavaScript, SQL e la piattaforma AirTool, incluse integrazioni MCP. Il lavoro quotidiano dietro il tema del portfolio: software su cui funzionano aziende reali.",
    },
    {
      period: "Attuale",
      title: "Fondatore — EvolveMyCo",
      body: "La mia attività per il lavoro tecnologico per i clienti: progetti documentati, distribuiti e misurati con onestà per aziende reali, a partire dalla piattaforma digitale di Modern Rice & General Mills.",
    },
    {
      period: "2025",
      title: "Tirocinante — Easypaisa (operazioni di pagamenti digitali)",
      body: "Operazioni di pagamenti digitali presso la principale piattaforma pakistana di denaro mobile: come funzionano su larga scala i flussi di pagamento, i controlli e le operazioni con i clienti.",
    },
    {
      period: "2025",
      title: "Tirocinante — PTCL (operazioni di rete)",
      body: "Operazioni di rete presso l'operatore nazionale di telecomunicazioni del Pakistan: monitoraggio, gestione dei guasti e disciplina operativa in un grande ambiente infrastrutturale.",
    },
    {
      period: "2024–2025",
      title: "Istruttore di programmazione",
      body: "Insegnare programmazione agli studenti — la formazione più chiara possibile nello spiegare le idee tecniche in modo semplice, che si riflette nella mia documentazione e nei miei README.",
    },
    {
      period: "In precedenza",
      title: "Co-fondatore — DevTorque & SixByte Technologies",
      body: "Piccole iniziative tecnologiche: requisiti dei clienti, pensiero di prodotto e adeguatezza tra business e tecnologia. Da qui viene il lato prodotto/business del mio profilo.",
    },
  ],
};
