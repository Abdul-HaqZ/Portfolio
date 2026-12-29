import type { Dictionary } from "./en";

export const zh: Dictionary = {
  meta: {
    title: "Abdul Haq Zulfiqar — 初级应用开发工程师 · 应用型 AI",
    description:
      "面向德国企业工作流的应用型 AI：经过评估、注重隐私、由人工批准。正在寻求德国全职职位，并希望获得签证支持。旗舰项目：BelegPilot（德国电子发票、人工审核、可量化的评估）和 AnfragePilot（面向中小企业的询盘转 CRM 智能体，带有审批关卡和 MCP 服务器）。",
  },
  ui: {
    skipToContent: "跳到内容",
    nav: {
      projects: "项目",
      building: "开发中",
      howIBuild: "我的开发方式",
      skills: "技能",
      experience: "工作经历",
      contact: "联系方式",
    },
    language: "语言",
    caseStudy: "案例研究",
    viewCode: "在 GitHub 上查看代码",
    inDevelopmentBadge: "EvolveMyCo 平台 — 开发中",
    stackLabel: "技术栈",
    footerRights: "创始人，EvolveMyCo",
    footerNote:
      "本网站上的每个数字都经过测量，并标注了其依据。合成评估数据会明确标为合成数据。",
  },
  hero: {
    badge: "正在寻求德国全职职位，并希望获得签证支持",
    role: "初级应用开发工程师 · 应用型 AI",
    introLead: "我构建",
    introStrong: "面向德国企业工作流的应用型 AI：经过评估、注重隐私、由人工批准。",
    introRest:
      "不是聊天机器人套壳——而是以验证为先的系统，公开测量结果、设置审批关卡、诚实说明局限，并使用 Next.js/TypeScript 和 FastAPI 构建。",
    sub: "软件工程学士（BS），FAST-NUCES（2026）。目前担任初级应用开发工程师（JavaScript、SQL、工作流自动化、MCP 集成），同时是 EvolveMyCo 的创始人。更希望加入英语工作团队；德语为 A1–A2 初期水平（大学证书），正在向 B1 提升。",
    ctaEvidence: "查看证据",
    stats: [
      { v: "92.7%", l: "BelegPilot 字段准确率", b: "带噪声的合成德国发票" },
      { v: "98.1%", l: "AnfragePilot 字段准确率", b: "带噪声的合成德国询盘" },
      { v: "56", l: "旗舰项目后端测试", b: "21 + 35，在 GitHub Actions CI 中运行" },
      { v: "2", l: "公开的旗舰项目仓库", b: "代码、评估报告、诚实的局限说明" },
    ],
    evalNote:
      "评估数据为合成数据，并在每个仓库中明确标注；下一步是使用留出的真实数据对两个旗舰项目进行评估。",
  },
  sections: {
    projectsEyebrow: "精选项目",
    projectsTitle: "两个旗舰项目，为德国企业真正采用 AI 的方式而构建",
    projectsIntro:
      "谨慎地采用，并由人工批准。每个旗舰项目都有公开仓库、带标注的评估集、包括失败情况在内的公开数字、CI 中的测试，以及其局限的公开说明。",
    clientTitle: "客户工作与配套项目",
    buildingEyebrow: "目前正在开发",
    buildingTitle: "工作台上的下一个项目",
    buildingIntro: "正在进行中，并已明确标注——在建成并测量之前，不作任何宣称。",
    buildingBadge: "开发中",
    howEyebrow: "我的开发方式",
    howTitle: "数字背后的工程纪律",
    verifyTitle: "亲自验证",
    verifyBody:
      "两个旗舰项目均已公开，附有评估报告和测试套件。克隆它们、运行测试、阅读失败分析——这正是我为面试所做的准备。",
    skillsEyebrow: "技能",
    skillsTitle: "只列出我能接受面试考察的内容",
    skillsIntro:
      "与应用型 AI / 应用开发方向保持一致——这里的每一项都用于上述项目或我目前的工作。",
    educationTitle: "教育背景与语言",
    experienceEyebrow: "工作经历",
    experienceTitle: "企业应用、支付、网络、教学",
    contactEyebrow: "联系方式",
    contactTitle: "您正在德国招聘应届应用型 AI / 应用开发工程师吗？",
    contactBody:
      "正在寻求德国全职职位，并希望获得签证支持：应届/初级应用型 AI 工程师、AI 应用开发工程师，或全栈应用开发工程师。我能带来经过测量、由人工批准的 AI 工程能力、企业应用经验，以及通过 EvolveMyCo 形成的创始人产品意识。现居巴基斯坦 Islamabad——愿意迁往德国。",
    contactEmail: "电子邮箱",
  },
  detail: {
    back: "← 全部项目",
    problem: "问题",
    evidence: "测量证据",
    evidenceNote:
      "数字来自仓库自身的评估报告，基于带标注的合成数据。合成数据集的结果是上限；下一步是使用留出的真实数据进行评估。",
    architecture: "架构与安全设计",
    limits: "诚实的局限",
    codeCta: "GitHub 上的代码、测试与评估报告",
    nextFlagship: "下一个旗舰项目",
    screenshotCaption: "界面，在本地运行，使用带标注的合成演示数据。",
  },
  projects: [
    {
      slug: "belegpilot",
      name: "BelegPilot",
      kind: "德国电子发票工作流 · 旗舰项目",
      status: "flagship",
      summary:
        "将德国供应商发票转换为经过验证的结构化数据，可用于 XRechnung/ZUGFeRD 工作流——任何低置信度内容都会进入人工审核队列。",
      problem:
        "德国企业正在逐步进入强制电子发票阶段（2027–2028），但供应商发票仍以杂乱的 PDF 和扫描件形式到达。完全自动提取会悄然损坏总计、增值税和 IBAN；完全人工录入则无法扩展。BelegPilot 以验证为先：确定性提取，为每个字段提供置信度和来源片段，进行算术与 IBAN 检查，并由人工在导出任何内容之前进行批准。",
      architecture: [
        "确定性提取优先（每个字段的置信度 + 来源片段），可选择使用本地 Ollama 填补缺失",
        "验证层：行项目总和、总计、增值税税率、IBAN mod-97、日期合理性",
        "带审计日志的人工审核队列；在任何模型调用之前对个人身份信息（PII）进行假名化",
        "JSON 导出，以及 XRechnung 风格的 XML 草案，并明确标注未经认证",
        "Next.js/TypeScript 前端、FastAPI/Pydantic/SQLAlchemy 后端、Docker、GitHub Actions CI",
      ],
      evidence: [
        {
          value: "92.7%",
          label: "字段准确率，噪声集",
          basis: "经 OCR 退化的合成德国发票（在失败分析后从 82.3% 提升）",
        },
        {
          value: "4/4",
          label: "植入的验证错误被捕获",
          basis: "12 份干净文档上 0 个误报错误；干净集 100% 准确率是作为上限的回归关卡",
        },
        { value: "21", label: "后端测试通过", basis: "pytest 套件，在 GitHub Actions CI 中运行" },
      ],
      honestLimits: [
        "评估数据为合成数据，并已明确标注；下一步是使用留出的真实发票进行评估。",
        "导出的 XML 是 XRechnung 风格的草案，不是经过认证的 XRechnung/ZUGFeRD 文档。",
        "PDF 接入是已设计的接口点；目前可运行的路径是文本/OCR 输入。",
      ],
      stack: ["Next.js", "TypeScript", "FastAPI", "Python", "SQLAlchemy", "Docker", "GitHub Actions"],
      github: "https://github.com/Abdul-HaqZ/belegpilot",
      screenshot: {
        src: "/screenshots/belegpilot-frontend.png",
        alt: "BelegPilot 审核界面，显示从一份德国供应商发票中提取的字段及置信度分数",
      },
      detailPage: true,
    },
    {
      slug: "anfragepilot",
      name: "AnfragePilot",
      kind: "面向中小企业的询盘转 CRM 智能体 · 旗舰项目",
      status: "flagship",
      summary:
        "将德国客户询盘转换为结构化的 CRM 线索和 Sie/du 形式正确的回复草稿——未经人工明确批准，不会发送任何内容，也不会向 CRM 写入任何内容。",
      problem:
        "德国小型企业会在收件箱中丢失询盘，而通用 AI 智能体使情况更糟：语域错误（Sie 与 du 之分）、编造价格和交付承诺，以及向企业系统悄然写入。AnfragePilot 将防护措施视为产品本身：以机械方式检查草稿中的每个金额和日期都存在于来源中，设置审批关卡，并在智能体与 CRM 之间放置一个最小权限的 MCP 服务器。",
      architecture: [
        "提取时提供置信度和来源片段；检测 Sie/du 语域",
        "承诺防护：草稿不得编造金额、日期或承诺",
        "人工审批关卡——批准之前 CRM 不受触碰，也不会发送任何内容",
        "自有 MCP CRM 服务器：仅支持搜索/列出/创建/更新，没有删除工具；写入工具需要一次性、与询盘绑定的批准令牌（伪造/重放的令牌会被拒绝并记录审计日志）",
        "测试集中的提示词注入询盘会被标记，且无法绕过审批",
        "Next.js/TypeScript 前端、FastAPI 后端、Docker、GitHub Actions CI",
      ],
      evidence: [
        {
          value: "98.1%",
          label: "字段准确率，噪声集",
          basis: "退化的合成德国询盘（在失败分析后从 85.0% 提升）",
        },
        {
          value: "100%",
          label: "Sie/du 语域 + 防护措施通过",
          basis: "20 条询盘的带标注合成集；没有编造的金额、日期或承诺",
        },
        { value: "35", label: "后端测试通过", basis: "包括成功抵御 1/1 个提示词注入案例" },
      ],
      honestLimits: [
        "评估数据为合成数据，并已明确标注；下一步是使用留出的真实询盘，并由母语者审核草稿。",
        "按设计，它从不自动发送回复——始终由人工发送。",
      ],
      stack: ["Next.js", "TypeScript", "FastAPI", "Python", "MCP", "Docker", "GitHub Actions"],
      github: "https://github.com/Abdul-HaqZ/anfragepilot",
      screenshot: {
        src: "/screenshots/anfragepilot-frontend.png",
        alt: "AnfragePilot 审批队列，显示一封 Sie 形式的德语回复草稿，防护检查已通过",
      },
      detailPage: true,
    },
    {
      slug: "modern-rice-mills",
      name: "Modern Rice & General Mills",
      kind: "EvolveMyCo 客户企业平台 · 开发中",
      status: "client",
      summary:
        "为一家大米和日用商品企业打造的以传承为核心的数字平台：创立故事、产品、质量流程、包含 14 个问题的客户常见问题解答，以及安全、防机器人的询盘工作流——通过我的企业 EvolveMyCo 构建。",
      problem:
        "这家企业依靠长期关系和信任运营，但没有数字化的对外渠道：客户的每个问题都意味着一通打断运营的电话。该平台提前回答问题（最小订单、包装、交付、付款、样品），并在不打扰企业的情况下转交结构化询盘。",
      architecture: [
        "Next.js/TypeScript/Tailwind、SEO 元数据、站点地图、无障碍的响应式设计",
        "询盘 API，带验证、蜜罐 + 时间陷阱机器人防护、按 IP 限流、安全响应头",
        "内容结构化，使企业的真实信息只需集中填写一次——不编造任何内容",
      ],
      evidence: [
        { value: "14", label: "常见问题解答中回答的客户问题", basis: "最小订购量（MOQ）、批发/出口、包装、交付、付款、样品、交付周期" },
        { value: "17", label: "测试通过", basis: "询盘验证与限流逻辑（Vitest）" },
      ],
      honestLimits: [
        "通过 EvolveMyCo 开发中；在企业确认其公开信息和联系方式转交方式后上线。",
      ],
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vitest"],
      screenshot: {
        src: "/screenshots/modern-rice-mills-frontend.png",
        alt: "Modern Rice & General Mills 主页，带有以传承为核心的标题，讲述一季又一季的信任",
      },
    },
    {
      slug: "medmappk",
      name: "MedMapPk",
      kind: "紧急调度移动应用",
      status: "project",
      summary:
        "连接患者、志愿者和救护车的 Flutter 应用：紧急请求、Google Maps 搜索与路线规划、Firebase Auth 和 Realtime Database。",
      problem:
        "在紧急情况下，快速找到附近的帮助就是产品的全部。MedMapPk 将患者、志愿者和救护车运营方建模为一等角色，并提供实时请求状态，而不是将调度功能附加到一张通用地图上。",
      architecture: [
        "Flutter/Dart，为患者、志愿者、救护车提供基于角色的领域模型",
        "Firebase Authentication + Realtime Database，用于实时请求状态",
        "Google Maps 地点搜索与路线规划",
      ],
      evidence: [
        { value: "~1,700", label: "行 Dart 代码", basis: "紧急调度领域模型与流程" },
      ],
      honestLimits: [
        "原型，并非生产级紧急服务。它由一个网约车模板基线演变而来；紧急领域与模型是我的工作。",
      ],
      stack: ["Flutter", "Dart", "Firebase", "Google Maps"],
      github: "https://github.com/Abdul-HaqZ/MedMapPk",
    },
    {
      slug: "ai-puzzle-solver",
      name: "AI Puzzle Solver",
      kind: "经典 AI 搜索",
      status: "project",
      summary:
        "数独和八数码求解器，比较不同搜索策略——数独采用带前向检查/CSP 的回溯法，八数码采用状态空间搜索——通过 Flask API 提供服务，并配有 Next.js 前端。",
      problem:
        "一个认真完成的大学 AI 项目：用相互竞争的策略解决同一问题，以便比较它们的行为，而不仅仅是一个恰好能运行的单一求解器。",
      architecture: [
        "为两个求解器提供服务的 Flask API",
        "Next.js + TypeScript 前端（最初使用 v0 生成，已在仓库中披露；求解器、API 和集成由我完成）",
      ],
      evidence: [
        { value: "2", label: "个求解器，多种策略", basis: "回溯法、前向检查/CSP、状态空间搜索" },
      ],
      honestLimits: ["课程项目范围；前端脚手架的披露见仓库 README。"],
      stack: ["Python", "Flask", "Next.js", "TypeScript"],
      github: "https://github.com/Abdul-HaqZ/ai-puzzle-solver",
    },
    {
      slug: "featured-events-web",
      name: "Featured Events Web",
      kind: "前端工程",
      status: "project",
      summary:
        "使用 React、TypeScript、Vite 和 Tailwind CSS 构建的活动列表界面——基于组件的前端工作，使用带标注的示例数据。",
      problem:
        "为列表与详情界面提供干净、可复用的组件模式，这也是 EvolveMyCo 客户网站所基于的同一套模式。",
      architecture: ["React + TypeScript 组件结构", "Vite 构建、Tailwind CSS 设计系统"],
      evidence: [{ value: "~1,050", label: "行 TypeScript/TSX 代码", basis: "基于组件的界面，示例数据已标注" }],
      honestLimits: ["使用示例数据的前端项目；没有生产级后端。"],
      stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
      github: "https://github.com/Abdul-HaqZ/featured-events-web",
    },
  ],
  building: [
    {
      name: "Prüfstand",
      description:
        "德国 LLM 评估与红队测试工具——提取、语域、提示词注入和个人身份信息（PII）泄露测试集，作为 CI 回归关卡运行。将已在 BelegPilot 和 AnfragePilot 中得到验证的评估纪律提取为一个独立工具。",
    },
    {
      name: "REQ2Design v2",
      description:
        "以正确方式重建的需求转 SRS 工具：每个生成的需求都可追溯到来源引文，用歧义标记代替悄然猜测，确定性的 UML，以及黄金标准集评估。这是我毕业年级的构想，在对其作出任何宣称之前，先重建并测量。",
    },
  ],
  principles: [
    {
      title: "先评估，再宣称",
      body: "每个 AI 功能发布时都附带带标注的测试集和公开数字——包括失败情况。测试的是带噪声、退化的输入，而不仅仅是干净的演示，合成数据也会标注为合成数据。",
    },
    {
      title: "人工审批关卡",
      body: "AI 负责起草和提取；人工负责批准。未经明确的审批步骤和审计轨迹，不会发送任何面向客户的内容，也不会向企业系统写入任何内容。",
    },
    {
      title: "隐私源于设计",
      body: "在模型调用之前对个人身份信息（PII）进行假名化，本地/自托管模型是一等选项，智能体工具遵循最小权限——没有删除工具、一次性批准令牌、被拒绝的操作会被记录。",
    },
    {
      title: "始终进行测试与 CI",
      body: "使用框架的项目，配有类型化的前端、经过验证的后端、Docker 和 GitHub Actions。没有经过测试，就不算完成。",
    },
    {
      title: "公开说明诚实的局限",
      body: "XML 草案会标注未经认证。合成评估会标注为上限。原型就称为原型。清楚说明局限是工程的一部分，而不是小字附注。",
    },
  ],
  skills: [
    { group: "编程语言", items: ["Python", "JavaScript", "TypeScript", "SQL", "Dart", "Java", "C++"] },
    {
      group: "应用型 AI",
      items: ["RAG 管道", "LangChain", "Ollama（本地 LLM）", "嵌入与语义搜索", "LLM 评估", "MCP 服务器", "提示词工程"],
    },
    {
      group: "Web 与移动端",
      items: ["Next.js", "React", "FastAPI", "Flask", "Node.js / Express", "Flutter", "REST API"],
    },
    { group: "数据", items: ["PostgreSQL", "MongoDB", "MySQL", "SQLite", "Firebase"] },
    { group: "工具与交付", items: ["Docker", "Git & GitHub", "GitHub Actions CI", "Tailwind CSS", "VS Code"] },
  ],
  education: {
    degree: "软件工程学士（BS）— FAST-NUCES, Islamabad (2026)",
    languages: [
      { name: "乌尔都语", level: "母语" },
      { name: "英语", level: "专业工作熟练度" },
      { name: "德语", level: "A1–A2 初期水平（大学证书），正在向 B1 提升" },
    ],
  },
  experience: [
    {
      period: "目前",
      title: "初级应用开发工程师 — Deister Software (AirTool), Islamabad",
      body: "使用 JavaScript、SQL 和 AirTool 平台开发企业应用与自动化工作流，包括 MCP 集成。这是我作品集主题背后的日常工作：真实企业赖以运行的软件。",
    },
    {
      period: "目前",
      title: "创始人 — EvolveMyCo",
      body: "我从事客户技术工作的企业：为真实企业提供有文档、已部署、诚实测量的项目，从 Modern Rice & General Mills 数字平台开始。",
    },
    {
      period: "2025",
      title: "实习生 — Easypaisa（数字支付运营）",
      body: "在巴基斯坦领先的移动支付平台从事数字支付运营：了解支付工作流、控制措施和客户运营如何在规模化场景下运作。",
    },
    {
      period: "2025",
      title: "实习生 — PTCL（网络运营）",
      body: "在巴基斯坦国家电信运营商从事网络运营：在大型基础设施环境中进行监控、故障处理，并保持运营纪律。",
    },
    {
      period: "2024–2025",
      title: "编程讲师",
      body: "向学生教授编程——这是学习如何简单地解释技术理念最清晰的训练，也体现在我的文档和 README 中。",
    },
    {
      period: "早期",
      title: "联合创始人 — DevTorque & SixByte Technologies",
      body: "小型技术创业项目：客户需求、产品思维，以及业务与技术的契合。我个人简介中产品/业务一面的来源。",
    },
  ],
};
