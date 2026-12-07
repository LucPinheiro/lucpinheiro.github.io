/* =========================================================
   Luciana Pinheiro · Portfolio — app.js (vanilla JS)
   - i18n EN / ES / PT / FR (localStorage, live switching)
   - Projects: data, filters, modal with gallery
   - Reveal animations, copy email, mobile menu, active nav
   ========================================================= */
(() => {
  'use strict';

  /* ---------------------------------------------------------
     0. CONFIG — EDITA ESTOS VALORES ANTES DE PUBLICAR
     --------------------------------------------------------- */
  const CONFIG = {
    githubUser: 'LucPinheiro',
    linkedinUrl: 'https://www.linkedin.com/in/lupinheiroofficial/',
    email: 'lupinheiro.dev@gmail.com',
    defaultLang: 'es',
    storageKey: 'lp-portfolio-lang'
  };

  const githubProfile = () => `https://github.com/${CONFIG.githubUser}`;
  // Accepts a repo name ("ModulosOdoo") or a full URL
  const repoUrl = (repo) => (/^https?:\/\//.test(repo) ? repo : `${githubProfile()}/${repo}`);

  const LANGS = {
    en: { flag: '🇬🇧', code: 'EN', locale: 'en_GB' },
    es: { flag: '🇪🇸', code: 'ES', locale: 'es_ES' },
    pt: { flag: '🇧🇷', code: 'PT', locale: 'pt_BR' },
    fr: { flag: '🇫🇷', code: 'FR', locale: 'fr_FR' }
  };

  /* ---------------------------------------------------------
     1. TRANSLATIONS
     The Spanish text lives in index.html and is read from the
     DOM on load (single source of truth). EN / PT / FR below.
     --------------------------------------------------------- */
  const I18N = {
    en: {
      'meta.title': 'Luciana Pinheiro · Python, AI, Odoo ERP & Data Analytics',
      'meta.desc': 'Portfolio of Luciana Pinheiro: IT Consultant, Trainer and Python Developer specialised in Odoo (v8–v20), AI Engineering (LLMs, agents, RAG + SDD), Data Analytics and IoT with ESP32.',
      'a11y.skip': 'Skip to content',
      'nav.home': 'Home',
      'nav.odoo': 'Odoo',
      'nav.odooConsulting': 'Consulting',
      'nav.odooDev': 'Development',
      'nav.odooInt': 'Integrations',
      'nav.odooAddons': 'Addons Portfolio',
      'nav.ai': 'AI & Automation',
      'nav.aiEng': 'AI Engineering & RAG/SDD',
      'nav.aiAgents': 'Coding Agents Stack',
      'nav.aiCases': 'Use Cases',
      'nav.aiSec': 'Cybersecurity with AI',
      'nav.aiCib': 'Banking · CIB',
      'nav.data': 'Data & ML',
      'nav.dataPy': 'Python Analytics',
      'nav.projects': 'Projects',
      'nav.experience': 'Experience',
      'nav.education': 'Education',
      'nav.contact': 'Contact',
      'nav.lang': 'Language',

      'hero.badge': 'Available for new projects',
      'hero.lead': 'IT Consultant, Trainer and Python Developer specialised in <strong>Odoo Community/Enterprise (v8–v20)</strong>, <strong>AI Engineering</strong> (LLMs, Agents, RAG + Spec-Driven Development), <strong>Data Analytics</strong> and <strong>IoT with ESP32</strong> (digital, analogue and I2C sensors connected to Arduino Cloud / Blynk). I build scalable solutions, API integrations, <strong>AI messaging and automation bots</strong> (WhatsApp, Telegram) and intelligent automation.',
      'hero.ctaProjects': 'View Projects',
      'hero.ctaOdoo': 'Odoo Work',
      'hero.ctaCv': 'Download CV',
      'stat1.label': 'Featured Projects',
      'stat2.label': 'Years in IT & Consulting',
      'stat2.sub': 'Development, L1/L2 Support and Training',
      'stat3.value': 'Spain / Remote',
      'stat3.label': 'Location',
      'stat3.sub': 'Vigo, Pontevedra · Available worldwide',

      'odoo.title': 'Odoo consulting, development, migrations and multiplatform integrations',
      'odoo.intro': 'Hands-on experience with <strong>Odoo Community and Enterprise (v8–v20)</strong>: installation, configuration, custom module development (Python, XML, PostgreSQL, QWeb, OWL and SASS for Odoo Website), <strong>migrations across major versions with OpenUpgrade (OCA)</strong> and deployments on Odoo.sh / SaaS.',
      'odoo.p1.title': 'Consulting',
      'odoo.p1.text': 'Functional analysis, module configuration, testing and end-user support.',
      'odoo.p2.title': 'Custom Development',
      'odoo.p2.text': 'Python models, views, security rules, wizards and QWeb reports.',
      'odoo.p3.title': 'Multiplatform Integrations',
      'odoo.p3.text': 'REST / JSON-RPC APIs connecting Odoo with mobile apps (React Native + Expo), desktop (Electron) and modern frontends (React / Next.js / TypeScript).',
      'odoo.p4.title': 'Featured Implementations',
      'odoo.p5.title': "Migrations & upgrades",
      'odoo.p5.text': "Odoo migrations across major versions (v8–v19) with OpenUpgrade (OCA): a real issue log, a clean-core strategy and deployments on Odoo.sh / SaaS.",
      'odoo.p4.text': 'Online stores with <strong>Odoo Website</strong> (eCommerce with an OWL returns/RMA app), stock management and implementations on <strong>Odoo Community, Enterprise and SaaS</strong>.',
      'odoo.modsTitle': 'Real modules developed',
      'odoo.mod1.text': 'Asynchronous invoice digitisation with Azure AI Document Intelligence, SHA-256 duplicate detection, per-vendor rules and mandatory human review.',
      'odoo.mod2.text': "Headless food delivery platform integrated in real time with the Odoo 18 POS: a NestJS middleware that syncs products and injects orders via JSON-RPC.",
      'odoo.mod3.text': "eCommerce on Odoo Website with a returns (RMA) app built in OWL: customers request returns from their account, with status tracking, approval and management fully integrated into the Odoo 17 Enterprise backend.",
      'odoo.mod3.title': "Online store with RMA",
      'odoo.mod4.title': 'Fishing industry & MRP',
      'odoo.mod5.text': "Two-way geospatial integration between Esri ArcGIS and Odoo ERP for hydraulic infrastructure, cadastre and agricultural resources: Python ETL (GeoPandas, XML-RPC), a web asset viewer and remote-sensing (NDVI) billing.",
      'odoo.mod4.text': 'QR capture of purchase/fishing orders (Customers Product Code Inherit), lot and zone traceability (FCD), packaging scale control (FCD Weight Scale MRP), accounting payment approval, expected delivery dates, GDPR footer on QWeb PDFs and HR attendance filters.',
      'common.github': 'View on GitHub',

      'ai.eyebrow': 'Applied AI',
      'ai.title': 'AI Software Engineering, Agents & Automation',
      'ai.intro': 'I design and build AI-powered software in a structured way: clear specifications, verifiable architecture and agents that speed up development without losing quality control.',
      'ai.sddText': 'The specification is the source of truth: every feature is defined, planned and verified before and after it is built — also when working with AI agents.',
      'sdd.s1': 'Specify', 'sdd.s2': 'Plan', 'sdd.s3': 'Tasks', 'sdd.s4': 'Implement', 'sdd.s5': 'Verify', 'sdd.s6': 'Iterate',
      'ai.c1.title': 'AI Solutions & Agents',
      'ai.c1.text': 'LLM applications, autonomous agents and conversational assistants connected to APIs and databases.',
      'ai.c2.title': 'Backend & APIs (FastAPI)',
      'ai.c2.text': 'High-performance Python microservices with FastAPI, Pydantic validation and OpenAI / Anthropic integration.',
      'ai.c3.title': 'RAG & Semantic Search',
      'ai.c3.text': 'Semantic retrieval pipelines with vector databases connected to corporate documentation.',
      'ai.c4.title': 'AI Coding Agents & Dev Workflow',
      'ai.c4.text': 'Context-driven development with a stack of coding agents:',
      'ai.autoTitle': 'Automation & Use Cases',
      'ai.autoText': 'I orchestrate workflows that connect ERP, documents, email and AI models to remove repetitive manual work.',
      'ai.case1': 'OCR invoice reading with validation and human review before posting.',
      'ai.case2': 'Internal assistants that answer questions about corporate documentation using RAG.',
      'ai.case3': 'Assisted drafting of proposals, emails and sales follow-ups connected to the CRM.',
      'ai.case4': 'Local LLMs with Ollama when data cannot leave the company.',
      'ai.case5': 'On-premise AI for Corporate & Investment Banking (CIB) with <strong>Zero Data Leakage</strong>: contract triage without sensitive information ever leaving the organisation.',
      'ai.case6': 'Mandatory <strong>Human-in-the-loop</strong> governance and validation with literal source citation to keep hallucinations under control.',

      'data.title': 'Data Analytics & Machine Learning',
      'data.intro': 'I turn scattered data into useful information: cleaning, multi-source integration, visualisation and predictive models evaluated with proper metrics.',
      'data.d1.title': 'Python Analytics',
      'data.d1.text': 'Integration of CSV, JSON and SQLite, cleaning, merges and exploratory data analysis (EDA) with Pandas, NumPy, Matplotlib and Seaborn.',
      'data.d2.text': 'Interactive dashboards and reports for KPI tracking and decision-making, connected to ERPs and databases.',
      'data.d3.text': 'Models with Scikit-learn, TensorFlow and PyTorch, and computer vision with OpenCV, YOLO (Ultralytics) and Roboflow.',
      'data.d4.title': 'Big Data · PySpark',
      'data.d4.text': 'Distributed data pipelines with PySpark and SQL for large volumes: credit-exposure computation in Investment Banking (CIB), collateral aggregation per counterparty and risk-concentration detection.',

      'projects.title': 'Featured projects',
      'projects.intro': 'A selection of real work in Odoo, AI, data and web/mobile development. Click any project to see the details.',
      'filter.all': 'All',
      'filter.ai': 'AI & Data',
      'filter.cib': 'Banking · CIB',
      'filter.web': 'Web & Mobile',

      'skills.title': 'Tech stack & skills',
      'skills.langs': 'Languages',
      'skills.fw': 'Frameworks & Libraries',
      'skills.ai': 'AI, Data & ML',
      'skills.db': 'Databases & Cloud',

      'nav.odooFull': 'Full Odoo portfolio',
      'nav.aiFull': 'AI & Automation page',
      'nav.dataFull': 'Data & ML page',
      'nav.eduAcademic': 'Academic background',
      'nav.certs': 'Certifications & courses',
      'nav.trainerHead': 'As a trainer',
      'nav.trainingCatalog': 'Training catalogue',
      'nav.trainingDT': 'Digital transformation',
      'nav.iotProjects': "ESP32 projects",
      'nav.iotArch': "IoT architecture",
      'nav.iotStack': "Sensors & stack",
      'nav.iotFull': "Full IoT page",
      'nav.iotCourse': "IoT with ESP32 course",
      'exp.e11.role': "IoT Developer · ESP32 & cloud sensors",
      'exp.e11.meta': "2026 – Present · Personal project",
      'exp.e11.text': "Progressive portfolio of ESP32 IoT projects: digital, analogue and I2C sensors (DHT22, PIR, BME280, MQ-135), WiFi telemetry to Arduino Cloud and Blynk, push alerts and relay automation.",
      'skills.iot': "IoT & embedded systems",
      'filter.iot': "IoT",
      'tr.iot': "IoT with ESP32",
      'nav.c.iot': "IoT with ESP32",
      'nav.coursesHead': 'Courses',
      'nav.c.m365': 'Microsoft 365 & Copilot',
      'nav.c.ai': 'AI & Automation',
      'nav.c.odoo': 'Odoo ERP',
      'nav.c.prog': 'Programming & Web',
      'nav.c.dev': 'Git, DevOps & Docs',
      'nav.c.data': 'Data Analytics & BI',
      'nav.c.mk': 'Digital Marketing & SEO',
      'nav.c.ds': 'Graphic Design & Adobe',
      'nav.c.vd': 'Video & Multimedia',
      'nav.c.gw': 'Google Workspace',
      'nav.projectsAll': "Featured projects",
      'nav.creative': "Design & Marketing",
      'tp.ctaCv': "Trainer CV",
      'skills.tools': "Development tools",
      'skills.platforms': "Web platforms & CMS",
      'cr.eyebrow': "Creative",
      'cr.intro': "Interface design, visual identity, marketing materials and video, backed by 8 years as a graphic and web designer before moving into development.",
      'cr.stack': "Creative tools",
      'cr.video': "Video / Motion",
      'cr.audio': "Audio / Music",
      'cr.deliver': "What I offer",
      'cr.d1': "<strong>UI & landing pages:</strong> layouts, components, responsive design and visual consistency.",
      'cr.d2': "<strong>Marketing materials:</strong> banners, social media posts, presentations and brand identity.",
      'cr.d3': "<strong>Video & motion:</strong> short edits, simple animations and explainer videos.",
      'cr.d4': "<strong>SEO & content:</strong> local SEO, Google Business Profile, Analytics and Search Console.",
      'cr.cta': "Design & video training",
      'tr.intro': "Professional ICT training for companies, digital transformation, Artificial Intelligence, Microsoft 365, Odoo and private programming lessons.",
      'tr.corp': "Corporate training",
      'tr.corpList': "<li>Artificial Intelligence and AI tools for business.</li><li>Microsoft 365 and Copilot for productivity.</li><li>Digital transformation and process improvement.</li><li>Data analysis, Excel and practical reporting.</li>",
      'tr.private': "Private lessons",
      'tr.privList': "<li>Programming fundamentals and practical exercises.</li><li>Python, Java, JavaScript and web development.</li><li>Project support and portfolio preparation.</li><li>Personalised learning adapted to each student.</li>",
      'tr.prog': "Programming",
      'tr.odoo': "Odoo training",
      'tr.resEyebrow': "Open resources",
      'tr.resTitle': "Learning roadmaps",
      'tr.resText': "Open educational roadmaps on Artificial Intelligence, Machine Learning, Big Data and data analytics.",
      'tr.aiRoad': "AI roadmap",
      'tr.bdRoad': "Big Data roadmap",
      'odoo.more': 'View the full Odoo portfolio',
      'ai.more': 'Explore AI & Automation',

      'exp.eyebrow': 'Career',
      'exp.title': 'Professional experience',
      'exp.e1.role': 'Odoo Consultant & Developer',
      'exp.e1.meta': '2024 – Present · Confidential company',
      'exp.e1.text': 'Implementation of Odoo solutions to optimise business processes, AI applied to logistics and administration, process automation and digital transformation advice.',
      'exp.e2.role': 'IT Trainer · Microsoft 365 + Copilot',
      'exp.e2.text': 'Hands-on productivity workshops with Outlook, Teams, Word, Excel and OneDrive, Copilot for corporate environments and design of teaching materials.',
      'exp.e3.role': 'IT Consultant & AI Trainer',
      'exp.e3.text': 'AI applied to logistics and administration: generative AI, Power Automate, Make, Zapier and digital transformation for SMEs.',
      'exp.e4.role': 'Odoo Developer',
      'exp.e4.meta': 'Apr 2025 – Jul 2025 · Academia Postal',
      'exp.e4.text': 'entrepreneurs and em_appointment_system modules for entrepreneur management and appointment booking.',
      'exp.e5.role': 'Odoo Developer',
      'exp.e5.meta': 'May 2024 – Feb 2025 · Fogar do Santiso restaurant group',
      'exp.e5.text': 'food_allergens_product module: links products to allergens and shows the information in the POS and on the menu.',
      'exp.e6.role': 'Odoo Consultant & Developer',
      'exp.e6.text': 'Functional consulting and Odoo module development for client projects.',
      'exp.e7.role': 'Odoo Developer',
      'exp.e7.text': 'Addons for fishing, inventory, MRP, accounting, sales and HR on Odoo 14/15, including an end-to-end weighing solution.',
      'exp.e8.role': 'Web Developer & Front-end Layout',
      'exp.e8.text': 'Website development and front-end layout.',
      'exp.e9.role': 'Consultant, Trainer & Private Tutor',
      'exp.e9.text': 'Odoo consulting and training, and lessons in Java, Python, JavaScript, video editing, graphic design and web programming.',
      'exp.e10.role': 'Graphic & Web Designer',
      'exp.e10.meta': '2006 – 2014 · Brazil and Portugal',
      'exp.e10.text': 'Graphic, commercial and web design at Brasilú, Luso Print and Colorgraf.',
      'exp.trainTitle': 'Training I deliver',
      'exp.trainText': 'Catalogue of practical courses for companies and teams: Microsoft 365 & Copilot, AI, Odoo, programming, data and more.',
      'exp.trainCta': 'View training catalogue',

      'edu.eyebrow': 'Continuous learning',
      'edu.title': 'Education & certifications',
      'edu.i1.title': 'Specialisation Course in Python Application Development',
      'edu.i1.meta': 'Instituto de Teis, Vigo · 430 hours',
      'edu.i2.title': 'Assembly & Maintenance of Microcomputer Systems',
      'edu.i2.meta': 'Liderak Academy · 448 hours',
      'edu.i3.title': 'Higher Technician in Multiplatform Application Development (DAM)',
      'edu.i3.meta': 'Instituto de Teis, Vigo · 2000 hours',
      'edu.i4.title': 'Full-Stack Developer',
      'edu.i4.meta': 'Hack a Boss Academy · 400 hours',
      'edu.i5.title': 'BSc in Biological Sciences',
      'edu.i5.meta': 'Universidade Estadual do Maranhão (UEMA), São Luís, Brazil',
      'edu.i6.title': 'Professional Technician in Piano',
      'edu.i6.meta': 'Lilah Lisboa de Araújo Music School, Maranhão, Brazil',
      'edu.i7.title': 'Primary Education Teaching Technician',
      'edu.i7.meta': 'Escola Politécnica de Vargem Grande, Brazil',
      'edu.certTitle': 'Certifications',
      'edu.c1.text': 'Development and customisation of Odoo modules: architecture, ORM and user interfaces.',
      'edu.c2.title': 'Multiplatform Application Developer',
      'edu.c2.text': 'Java, OOP, databases and API integration for scalable, maintainable solutions.',
      'edu.c3.title': 'Front-end Developer with React.js',
      'edu.c3.text': 'Modern, dynamic and responsive interfaces integrated with APIs and backends.',
      'edu.c4.title': 'Data Science Fundamentals with Python',
      'edu.c4.text': 'Data cleaning, exploratory analysis and visualisation with Pandas and Matplotlib.',
      'edu.c5.title': 'AI Development · Programming with Agents',
      'edu.c5.text': 'BIG School · 2026. LLMs, AI-first IDEs, MCP, RAG, SDD and multi-agent workflows.',
      'edu.coursesTitle': 'Complementary courses',
      'edu.k1': 'Master in Business Digitalisation with AI — IOE Business School, 2025 · 150 h',
      'edu.k2': 'Mobile device programming: Android and HTML5 — Aspasia, 2025 · 150 h',
      'edu.k3': 'Power BI and Power BI Fundamentals — Santander Open Academy, 2025 · 100 h',
      'edu.k4': 'Applied Machine Learning with Python — Infoser New Technologies, 2024 · 150 h',
      'edu.k5': 'Odoo Accounting — AEODOO, 2024 · 12 h',
      'edu.k6': 'Big Data Architecture — Instituto Europa, 2022 · 165 h',
      'edu.k7': 'Vocational Training Teaching — Centro de Formación ICA, Vigo, 2018',
      'edu.k8': 'Web application development with PHP and Java — University of Vigo, 2015–2017',

      'contact.title': 'Shall we talk about your project?',
      'contact.text': 'An Odoo implementation or development, an AI solution or a data project: tell me what you need and I will get back to you as soon as possible.',
      'contact.copy': 'Copy email',
      'contact.cta': 'Write to me',
      'contact.form': 'Contact form',
      'contact.copied': 'Email copied to clipboard!',
      'footer.rights': 'All rights reserved.',
      'footer.built': 'Built with HTML, CSS, Bootstrap and vanilla JavaScript.',
      'modal.tech': 'Technologies',
      'modal.close': 'Close',
      'modal.github': 'View repository on GitHub'
    },

    pt: {
      'meta.title': 'Luciana Pinheiro · Python, IA, Odoo ERP e Data Analytics',
      'meta.desc': 'Portfólio de Luciana Pinheiro: Consultora de TI, Instrutora e Desenvolvedora Python especializada em Odoo (v8–v20), Engenharia de IA (LLMs, agentes, RAG + SDD), Análise de Dados e IoT com ESP32.',
      'a11y.skip': 'Saltar para o conteúdo',
      'nav.home': 'Início',
      'nav.odoo': 'Odoo',
      'nav.odooConsulting': 'Consultoria',
      'nav.odooDev': 'Desenvolvimento',
      'nav.odooInt': 'Integrações',
      'nav.odooAddons': 'Portfólio de Addons',
      'nav.ai': 'IA e Automação',
      'nav.aiEng': 'Engenharia de IA e RAG/SDD',
      'nav.aiAgents': 'Stack de Coding Agents',
      'nav.aiCases': 'Casos de uso',
      'nav.aiSec': 'Cibersegurança com IA',
      'nav.aiCib': 'Banca · CIB',
      'nav.data': 'Data e ML',
      'nav.dataPy': 'Análise com Python',
      'nav.projects': 'Projetos',
      'nav.experience': 'Experiência',
      'nav.education': 'Formação',
      'nav.contact': 'Contato',
      'nav.lang': 'Idioma',

      'hero.badge': 'Disponível para novos projetos',
      'hero.lead': 'Consultora de TI, Instrutora e Desenvolvedora Python especializada em <strong>Odoo Community/Enterprise (v8–v20)</strong>, <strong>Engenharia de IA</strong> (LLMs, Agentes, RAG + Spec-Driven Development), <strong>Análise de Dados</strong> e <strong>IoT com ESP32</strong> (sensores digitais, analógicos e I2C conectados ao Arduino Cloud / Blynk). Construo soluções escaláveis, integrações API, <strong>bots de mensagens e automação com IA</strong> (WhatsApp, Telegram) e automação inteligente.',
      'hero.ctaProjects': 'Ver Projetos',
      'hero.ctaOdoo': 'Trabalho em Odoo',
      'hero.ctaCv': 'Baixar CV',
      'stat1.label': 'Projetos em Destaque',
      'stat2.label': 'Anos em TI e Consultoria',
      'stat2.sub': 'Desenvolvimento, Suporte N1/N2 e Treinamento',
      'stat3.value': 'Espanha / Remoto',
      'stat3.label': 'Localização',
      'stat3.sub': 'Vigo, Pontevedra · Disponibilidade global',

      'odoo.title': 'Consultoria, desenvolvimento, migrações e integrações multiplataforma em Odoo',
      'odoo.intro': 'Experiência real em <strong>Odoo Community e Enterprise (v8–v20)</strong>: instalação, configuração, desenvolvimento de módulos sob medida (Python, XML, PostgreSQL, QWeb, OWL e SASS no Odoo Website), <strong>migrações entre versões maiores com OpenUpgrade (OCA)</strong> e implementações em Odoo.sh / SaaS.',
      'odoo.p1.title': 'Consultoria',
      'odoo.p1.text': 'Análise funcional, configuração de módulos, testes e suporte aos usuários.',
      'odoo.p2.title': 'Desenvolvimento sob medida',
      'odoo.p2.text': 'Modelos Python, visualizações, regras de segurança, wizards e relatórios QWeb.',
      'odoo.p3.title': 'Integrações multiplataforma',
      'odoo.p3.text': 'APIs REST / JSON-RPC que conectam o Odoo a apps móveis (React Native + Expo), desktop (Electron) e frontends modernos (React / Next.js / TypeScript).',
      'odoo.p4.title': 'Implementações em destaque',
      'odoo.p5.title': "Migrações e atualizações",
      'odoo.p5.text': "Migrações de Odoo entre versões maiores (v8–v19) com OpenUpgrade (OCA): registro real de incidências, estratégia de núcleo limpo e deploys em Odoo.sh / SaaS.",
      'odoo.p4.text': 'Lojas online com <strong>Odoo Website</strong> (eCommerce com app de devoluções RMA em OWL), gestão de stock e implementações em <strong>Odoo Community, Enterprise e SaaS</strong>.',
      'odoo.modsTitle': 'Módulos reais desenvolvidos',
      'odoo.mod1.text': 'Digitalização assíncrona de faturas com Azure AI Document Intelligence, detecção de duplicados SHA-256, regras por fornecedor e revisão humana obrigatória.',
      'odoo.mod2.text': "Plataforma headless de food delivery integrada em tempo real com o PDV (POS) do Odoo 18: middleware em NestJS que sincroniza produtos e injeta pedidos via JSON-RPC.",
      'odoo.mod3.text': "eCommerce no Odoo Website com um app de devoluções (RMA) desenvolvido em OWL: os clientes solicitam a devolução na sua conta, com acompanhamento de estados, aprovação e gestão integrada no backend do Odoo 17 Enterprise.",
      'odoo.mod3.title': "Loja online com RMA",
      'odoo.mod4.title': 'Setor das pescas e MRP',
      'odoo.mod5.text': "Integração geoespacial bidirecional entre Esri ArcGIS e Odoo ERP para infraestruturas hidráulicas, cadastro e recursos agrícolas: ETL em Python (GeoPandas, XML-RPC), visor web de ativos e faturamento por sensoriamento remoto (NDVI).",
      'odoo.mod4.text': 'Captura QR de ordens de compra/pesca (Customers Product Code Inherit), rastreabilidade de lotes e zonas (FCD), controle de balança na embalagem (FCD Weight Scale MRP), autorização contabilística de pagamentos, datas previstas de entrega, rodapé RGPD em PDFs QWeb e filtros de ponto de RH.',
      'common.github': 'Ver no GitHub',

      'ai.eyebrow': 'IA aplicada',
      'ai.title': 'AI Software Engineering, Agentes e Automação',
      'ai.intro': 'Desenho e construo software com IA de forma estruturada: especificações claras, arquitetura verificável e agentes que aceleram o desenvolvimento sem perder o controle de qualidade.',
      'ai.sddText': 'A especificação é a fonte de verdade: cada funcionalidade é definida, planejada e verificada antes e depois de ser implementada, também quando trabalho com agentes de IA.',
      'sdd.s1': 'Especificar', 'sdd.s2': 'Planejar', 'sdd.s3': 'Tarefas', 'sdd.s4': 'Implementar', 'sdd.s5': 'Verificar', 'sdd.s6': 'Iterar',
      'ai.c1.title': 'Soluções de IA e Agentes',
      'ai.c1.text': 'Aplicações com LLMs, agentes autônomos e assistentes conversacionais conectados a APIs e bancos de dados.',
      'ai.c2.title': 'Backend e APIs (FastAPI)',
      'ai.c2.text': 'Microsserviços Python de alto desempenho com FastAPI, validação Pydantic e integração com OpenAI / Anthropic.',
      'ai.c3.title': 'RAG e pesquisa semântica',
      'ai.c3.text': 'Pipelines de recuperação semântica com bancos de dados vetoriais conectadas à documentação corporativa.',
      'ai.c4.title': 'AI Coding Agents e fluxo de desenvolvimento',
      'ai.c4.text': 'Desenvolvimento assistido por contexto com um stack de agentes de código:',
      'ai.autoTitle': 'Automação e casos de uso',
      'ai.autoText': 'Orquestro fluxos que conectam ERP, documentos, e-mail e modelos de IA para eliminar trabalho manual repetitivo.',
      'ai.case1': 'Leitura OCR de faturas com validação e revisão humana antes do lançamento contabilístico.',
      'ai.case2': 'Assistentes internos que respondem sobre documentação corporativa através de RAG.',
      'ai.case3': 'Redação assistida de propostas, e-mails e acompanhamentos comerciais conectados ao CRM.',
      'ai.case4': 'LLMs locais com Ollama quando os dados não podem sair da empresa.',
      'ai.case5': 'IA on-premise para Banca Corporativa e de Investimento (CIB) com <strong>Zero Data Leakage</strong>: triagem de contratos sem que a informação sensível saia da organização.',
      'ai.case6': 'Governação <strong>Human-in-the-loop</strong> obrigatória e validação com citação literal à fonte para manter as alucinações sob controlo.',

      'data.title': 'Análise de Dados e Machine Learning',
      'data.intro': 'Transformo dados dispersos em informação útil: limpeza, integração multi-fonte, visualização e modelos preditivos avaliados com métricas.',
      'data.d1.title': 'Análise com Python',
      'data.d1.text': 'Integração de CSV, JSON e SQLite, limpeza, merges e análise exploratória (EDA) com Pandas, NumPy, Matplotlib e Seaborn.',
      'data.d2.text': 'Dashboards e relatórios interativos para acompanhamento de KPIs e tomada de decisões, conectados a ERP e bancos de dados.',
      'data.d3.text': 'Modelos com Scikit-learn, TensorFlow e PyTorch, e visão computacional com OpenCV, YOLO (Ultralytics) e Roboflow.',
      'data.d4.title': 'Big Data · PySpark',
      'data.d4.text': 'Pipelines de dados distribuídos com PySpark e SQL para grandes volumes: cálculo de exposição de crédito em Banca de Investimento (CIB), agregação de garantias por contraparte e deteção de concentração de risco.',

      'projects.title': 'Projetos em destaque',
      'projects.intro': 'Uma seleção de trabalhos reais em Odoo, IA, dados e desenvolvimento web/móvel. Clique em qualquer projeto para ver os detalhes.',
      'filter.all': 'Todos',
      'filter.ai': 'IA e Data',
      'filter.cib': 'Banca · CIB',
      'filter.web': 'Web e Mobile',

      'skills.title': 'Tecnologias e competências',
      'skills.langs': 'Linguagens',
      'skills.fw': 'Frameworks e bibliotecas',
      'skills.ai': 'IA, Data e ML',
      'skills.db': 'Bancos de dados e Cloud',

      'nav.odooFull': 'Portfólio Odoo completo',
      'nav.aiFull': 'Página de IA e Automação',
      'nav.dataFull': 'Página de Data e ML',
      'nav.eduAcademic': 'Formação acadêmica',
      'nav.certs': 'Certificações e cursos',
      'nav.trainerHead': 'Como instrutora',
      'nav.trainingCatalog': 'Catálogo de treinamentos',
      'nav.trainingDT': 'Transformação digital',
      'nav.iotProjects': "Projetos ESP32",
      'nav.iotArch': "Arquitetura IoT",
      'nav.iotStack': "Sensores e stack",
      'nav.iotFull': "Página IoT completa",
      'nav.iotCourse': "Curso IoT com ESP32",
      'exp.e11.role': "Desenvolvedora IoT · ESP32 e sensores na nuvem",
      'exp.e11.meta': "2026 – Atualmente · Projeto próprio",
      'exp.e11.text': "Portfólio progressivo de projetos IoT com ESP32: sensores digitais, analógicos e I2C (DHT22, PIR, BME280, MQ-135), telemetria WiFi para Arduino Cloud e Blynk, alertas push e automação com relés.",
      'skills.iot': "IoT e sistemas embarcados",
      'filter.iot': "IoT",
      'tr.iot': "IoT com ESP32",
      'nav.c.iot': "IoT com ESP32",
      'nav.coursesHead': 'Cursos',
      'nav.c.m365': 'Microsoft 365 e Copilot',
      'nav.c.ai': 'IA e Automação',
      'nav.c.odoo': 'Odoo ERP',
      'nav.c.prog': 'Programação e Web',
      'nav.c.dev': 'Git, DevOps e Docs',
      'nav.c.data': 'Análise de Dados e BI',
      'nav.c.mk': 'Marketing Digital e SEO',
      'nav.c.ds': 'Design Gráfico e Adobe',
      'nav.c.vd': 'Vídeo e Multimídia',
      'nav.c.gw': 'Google Workspace',
      'nav.projectsAll': "Projetos em destaque",
      'nav.creative': "Design e Marketing",
      'tp.ctaCv': "CV de instrutora",
      'skills.tools': "Ferramentas de desenvolvimento",
      'skills.platforms': "Plataformas web e CMS",
      'cr.eyebrow': "Criatividade",
      'cr.intro': "Design de interfaces, identidade visual, materiais de marketing e vídeo, com 8 anos de trajetória como designer gráfica e web antes de me dedicar ao desenvolvimento.",
      'cr.stack': "Ferramentas criativas",
      'cr.video': "Vídeo / Motion",
      'cr.audio': "Áudio / Música",
      'cr.deliver': "O que ofereço",
      'cr.d1': "<strong>UI e landing pages:</strong> layout, componentes, design responsivo e coerência visual.",
      'cr.d2': "<strong>Materiais de marketing:</strong> banners, posts para redes sociais, apresentações e identidade de marca.",
      'cr.d3': "<strong>Vídeo e motion:</strong> edições curtas, animações simples e vídeos explicativos.",
      'cr.d4': "<strong>SEO e conteúdo:</strong> SEO local, Google Business Profile, Analytics e Search Console.",
      'cr.cta': "Treinamento em design e vídeo",
      'tr.intro': "Treinamento profissional em TI para empresas, transformação digital, Inteligência Artificial, Microsoft 365, Odoo e aulas particulares de programação.",
      'tr.corp': "Treinamento para empresas",
      'tr.corpList': "<li>Inteligência Artificial e ferramentas de IA para empresas.</li><li>Microsoft 365 e Copilot para a produtividade.</li><li>Transformação digital e melhoria de processos.</li><li>Análise de dados, Excel e relatórios práticos.</li>",
      'tr.private': "Aulas particulares",
      'tr.privList': "<li>Fundamentos de programação e exercícios práticos.</li><li>Python, Java, JavaScript e desenvolvimento web.</li><li>Apoio em projetos e preparação do portfólio.</li><li>Aprendizado personalizado, adaptado a cada aluno.</li>",
      'tr.prog': "Programação",
      'tr.odoo': "Treinamento Odoo",
      'tr.resEyebrow': "Recursos abertos",
      'tr.resTitle': "Roadmaps de aprendizado",
      'tr.resText': "Roadmaps educacionais abertos sobre Inteligência Artificial, Machine Learning, Big Data e análise de dados.",
      'tr.aiRoad': "Roadmap de IA",
      'tr.bdRoad': "Roadmap de Big Data",
      'odoo.more': 'Ver o portfólio Odoo completo',
      'ai.more': 'Explorar IA e Automação',

      'exp.eyebrow': 'Trajetória',
      'exp.title': 'Experiência profissional',
      'exp.e1.role': 'Consultora e Desenvolvedora Odoo',
      'exp.e1.meta': '2024 – Atual · Empresa confidencial',
      'exp.e1.text': 'Implementação de soluções Odoo para otimizar processos, aplicação de IA na gestão logística e administrativa, automação de processos e consultoria em transformação digital.',
      'exp.e2.role': 'Instrutora de TI · Microsoft 365 + Copilot',
      'exp.e2.text': 'Workshops práticos de produtividade com Outlook, Teams, Word, Excel e OneDrive, Copilot em ambientes corporativos e concepção de materiais didáticos.',
      'exp.e3.role': 'Consultora de TI e Instrutora de IA',
      'exp.e3.text': 'IA aplicada à gestão logística e administrativa: IA generativa, Power Automate, Make, Zapier e transformação digital para PMEs.',
      'exp.e4.role': 'Desenvolvedora Odoo',
      'exp.e4.meta': 'Abr 2025 – Jul 2025 · Academia Postal',
      'exp.e4.text': 'Módulos entrepreneurs e em_appointment_system para gestão de empreendedores e agendamento de horários.',
      'exp.e5.role': 'Desenvolvedora Odoo',
      'exp.e5.meta': 'Mai 2024 – Fev 2025 · Grupo Gastronómico Fogar do Santiso',
      'exp.e5.text': 'Módulo food_allergens_product: conecta produtos a alérgenos e mostra a informação no POS e no cardápio.',
      'exp.e6.role': 'Consultora e Desenvolvedora Odoo',
      'exp.e6.text': 'Consultoria funcional e desenvolvimento de módulos Odoo para projetos de clientes.',
      'exp.e7.role': 'Desenvolvedora Odoo',
      'exp.e7.text': 'Addons para pescas, inventário, MRP, contabilidade, vendas e RH em Odoo 14/15, incluindo uma solução integral de pesagem.',
      'exp.e8.role': 'Desenvolvedora e Maquetadora Web',
      'exp.e8.text': 'Desenvolvimento e maquetação de sites.',
      'exp.e9.role': 'Consultora, Instrutora e Professora particular',
      'exp.e9.text': 'Consultoria e treinamento em Odoo e aulas de Java, Python, JavaScript, edição de vídeo, design gráfico e programação web.',
      'exp.e10.role': 'Designer Gráfica e Web',
      'exp.e10.meta': '2006 – 2014 · Brasil e Portugal',
      'exp.e10.text': 'Design gráfico, comercial e web na Brasilú, Luso Print e Colorgraf.',
      'exp.trainTitle': 'Treinamentos que ministro',
      'exp.trainText': 'Catálogo de cursos práticos para empresas e equipes: Microsoft 365 e Copilot, IA, Odoo, programação, dados e muito mais.',
      'exp.trainCta': 'Ver catálogo de treinamentos',

      'edu.eyebrow': 'Aprendizado contínua',
      'edu.title': 'Formação e certificações',
      'edu.i1.title': 'Curso de especialização em Desenvolvimento de Aplicações em Python',
      'edu.i1.meta': 'Instituto de Teis, Vigo · 430 horas',
      'edu.i2.title': 'Montagem e Manutenção de Sistemas Microinformáticos',
      'edu.i2.meta': 'Academia Liderak · 448 horas',
      'edu.i3.title': 'Técnico Superior em Desenvolvimento de Aplicações Multiplataforma (DAM)',
      'edu.i3.meta': 'Instituto de Teis, Vigo · 2000 horas',
      'edu.i4.title': 'Desenvolvedora Full Stack',
      'edu.i4.meta': 'Academia Hack a Boss · 400 horas',
      'edu.i5.title': 'Licenciatura em Ciências Biológicas',
      'edu.i5.meta': 'Universidade Estadual do Maranhão (UEMA), São Luís, Brasil',
      'edu.i6.title': 'Técnico profissional em Piano',
      'edu.i6.meta': 'Escola de Música Lilah Lisboa de Araújo, Maranhão, Brasil',
      'edu.i7.title': 'Técnico em Magistério (Ensino Primário)',
      'edu.i7.meta': 'Escola Politécnica de Vargem Grande, Brasil',
      'edu.certTitle': 'Certificações',
      'edu.c1.text': 'Desenvolvimento e personalização de módulos Odoo: arquitetura, ORM e interfaces de usuário.',
      'edu.c2.title': 'Desenvolvedora de Aplicações Multiplataforma',
      'edu.c2.text': 'Java, POO, bancos de dados e integração por APIs para soluções escaláveis e fáceis de manter.',
      'edu.c3.title': 'Desenvolvedora Frontend com React.js',
      'edu.c3.text': 'Interfaces modernas, dinâmicas e responsivas integradas com APIs e backends.',
      'edu.c4.title': 'Fundamentos de Data Science com Python',
      'edu.c4.text': 'Limpeza de dados, análise exploratória e visualização com Pandas e Matplotlib.',
      'edu.c5.title': 'Desenvolvimento com IA · Programar com Agentes',
      'edu.c5.text': 'BIG School · 2026. LLMs, IDEs AI-first, MCP, RAG, SDD e fluxos multiagente.',
      'edu.coursesTitle': 'Cursos complementares',
      'edu.k1': 'Master em Digitalização de Empresas com IA — IOE Business School, 2025 · 150 h',
      'edu.k2': 'Programação de dispositivos móveis: Android e HTML5 — Aspasia, 2025 · 150 h',
      'edu.k3': 'Power BI e Fundamentos de Power BI — Santander Open Academy, 2025 · 100 h',
      'edu.k4': 'Machine Learning aplicado com Python — Infoser New Technologies, 2024 · 150 h',
      'edu.k5': 'Contabilidade Odoo — AEODOO, 2024 · 12 h',
      'edu.k6': 'Arquitetura Big Data — Instituto Europa, 2022 · 165 h',
      'edu.k7': 'Docência em Formação Profissional — Centro de Formación ICA, Vigo, 2018',
      'edu.k8': 'Desenvolvimento de aplicações web com PHP e Java — Universidade de Vigo, 2015–2017',

      'contact.title': 'Falamos sobre o seu projeto?',
      'contact.text': 'Uma implementação ou desenvolvimento em Odoo, uma solução com IA ou um projeto de dados: me conte o que precisa e respondo o mais rápido possível.',
      'contact.copy': 'Copiar e-mail',
      'contact.cta': 'Me escreva',
      'contact.form': 'Formulário de contato',
      'contact.copied': 'E-mail copiado para a área de transferência!',
      'footer.rights': 'Todos os direitos reservados.',
      'footer.built': 'Feito com HTML, CSS, Bootstrap e JavaScript vanilla.',
      'modal.tech': 'Tecnologias',
      'modal.close': 'Fechar',
      'modal.github': 'Ver repositório no GitHub'
    },

    fr: {
      'meta.title': 'Luciana Pinheiro · Python, IA, Odoo ERP & Data Analytics',
      'meta.desc': 'Portfolio de Luciana Pinheiro : Consultante IT, Formatrice et Développeuse Python spécialisée en Odoo (v8–v20), Ingénierie IA (LLM, agents, RAG + SDD), Analyse de données et IoT avec ESP32.',
      'a11y.skip': 'Aller au contenu',
      'nav.home': 'Accueil',
      'nav.odoo': 'Odoo',
      'nav.odooConsulting': 'Conseil',
      'nav.odooDev': 'Développement',
      'nav.odooInt': 'Intégrations',
      'nav.odooAddons': 'Portfolio d’addons',
      'nav.ai': 'IA & Automatisation',
      'nav.aiEng': 'Ingénierie IA & RAG/SDD',
      'nav.aiAgents': 'Stack de Coding Agents',
      'nav.aiCases': 'Cas d’usage',
      'nav.aiSec': 'Cybersécurité avec l’IA',
      'nav.aiCib': 'Banque · CIB',
      'nav.data': 'Data & ML',
      'nav.dataPy': 'Analyse avec Python',
      'nav.projects': 'Projets',
      'nav.experience': 'Expérience',
      'nav.education': 'Formation',
      'nav.contact': 'Contact',
      'nav.lang': 'Langue',

      'hero.badge': 'Disponible pour de nouveaux projets',
      'hero.lead': 'Consultante IT, Formatrice et Développeuse Python spécialisée en <strong>Odoo Community/Enterprise (v8–v20)</strong>, <strong>Ingénierie IA</strong> (LLM, Agents, RAG + Spec-Driven Development), <strong>Analyse de données</strong> et <strong>IoT avec ESP32</strong> (capteurs numériques, analogiques et I2C connectés à Arduino Cloud / Blynk). Je conçois des solutions évolutives, des intégrations API, <strong>des bots de messagerie et d’automatisation avec IA</strong> (WhatsApp, Telegram) et de l’automatisation intelligente.',
      'hero.ctaProjects': 'Voir les projets',
      'hero.ctaOdoo': 'Travaux Odoo',
      'hero.ctaCv': 'Télécharger le CV',
      'stat1.label': 'Projets phares',
      'stat2.label': 'Ans en IT & Conseil',
      'stat2.sub': 'Développement, Support N1/N2 et Formation',
      'stat3.value': 'Espagne / Télétravail',
      'stat3.label': 'Localisation',
      'stat3.sub': 'Vigo, Pontevedra · Disponible partout',

      'odoo.title': 'Conseil, développement, migrations et intégrations multiplateformes Odoo',
      'odoo.intro': 'Expérience concrète sur <strong>Odoo Community et Enterprise (v8–v20)</strong> : installation, configuration, développement de modules sur mesure (Python, XML, PostgreSQL, QWeb, OWL et SASS pour Odoo Website), <strong>migrations entre versions majeures avec OpenUpgrade (OCA)</strong> et déploiements sur Odoo.sh / SaaS.',
      'odoo.p1.title': 'Conseil',
      'odoo.p1.text': 'Analyse fonctionnelle, paramétrage des modules, tests et support utilisateurs.',
      'odoo.p2.title': 'Développement sur mesure',
      'odoo.p2.text': 'Modèles Python, vues, règles de sécurité, assistants (wizards) et rapports QWeb.',
      'odoo.p3.title': 'Intégrations multiplateformes',
      'odoo.p3.text': 'API REST / JSON-RPC reliant Odoo à des applications mobiles (React Native + Expo), desktop (Electron) et des frontends modernes (React / Next.js / TypeScript).',
      'odoo.p4.title': 'Implémentations phares',
      'odoo.p5.title': "Migrations & mises à niveau",
      'odoo.p5.text': "Migrations d’Odoo entre versions majeures (v8–v19) avec OpenUpgrade (OCA) : journal réel d’incidents, stratégie de cœur propre et déploiements sur Odoo.sh / SaaS.",
      'odoo.p4.text': 'Boutiques en ligne avec <strong>Odoo Website</strong> (eCommerce avec application de retours RMA en OWL), gestion des stocks et déploiements sur <strong>Odoo Community, Enterprise et SaaS</strong>.',
      'odoo.modsTitle': 'Modules réels développés',
      'odoo.mod1.text': 'Numérisation asynchrone des factures avec Azure AI Document Intelligence, détection des doublons SHA-256, règles par fournisseur et validation humaine obligatoire.',
      'odoo.mod2.text': "Plateforme headless de food delivery intégrée en temps réel au POS d’Odoo 18 : un middleware NestJS qui synchronise les produits et injecte les commandes via JSON-RPC.",
      'odoo.mod3.text': "eCommerce sur Odoo Website avec une application de retours (RMA) développée en OWL : les clients demandent le retour depuis leur compte, avec suivi des états, validation et gestion intégrée au backend Odoo 17 Enterprise.",
      'odoo.mod3.title': "Boutique en ligne avec RMA",
      'odoo.mod4.title': 'Secteur de la pêche & MRP',
      'odoo.mod5.text': "Intégration géospatiale bidirectionnelle entre Esri ArcGIS et Odoo ERP pour les infrastructures hydrauliques, le cadastre et les ressources agricoles : ETL Python (GeoPandas, XML-RPC), visionneuse web d’actifs et facturation par télédétection (NDVI).",
      'odoo.mod4.text': 'Capture QR des bons d’achat/de pêche (Customers Product Code Inherit), traçabilité des lots et zones (FCD), contrôle de la balance à l’emballage (FCD Weight Scale MRP), autorisation comptable des paiements, dates de livraison prévues, pied de page RGPD sur les PDF QWeb et filtres de présence RH.',
      'common.github': 'Voir sur GitHub',

      'ai.eyebrow': 'IA appliquée',
      'ai.title': 'AI Software Engineering, Agents & Automatisation',
      'ai.intro': 'Je conçois et développe des logiciels basés sur l’IA de manière structurée : spécifications claires, architecture vérifiable et agents qui accélèrent le développement sans perdre le contrôle qualité.',
      'ai.sddText': 'La spécification est la source de vérité : chaque fonctionnalité est définie, planifiée et vérifiée avant et après son implémentation, y compris avec des agents IA.',
      'sdd.s1': 'Spécifier', 'sdd.s2': 'Planifier', 'sdd.s3': 'Tâches', 'sdd.s4': 'Implémenter', 'sdd.s5': 'Vérifier', 'sdd.s6': 'Itérer',
      'ai.c1.title': 'Solutions IA & Agents',
      'ai.c1.text': 'Applications LLM, agents autonomes et assistants conversationnels connectés à des API et des bases de données.',
      'ai.c2.title': 'Backend & API (FastAPI)',
      'ai.c2.text': 'Microservices Python haute performance avec FastAPI, validation Pydantic et intégration OpenAI / Anthropic.',
      'ai.c3.title': 'RAG & recherche sémantique',
      'ai.c3.text': 'Pipelines de recherche sémantique avec bases de données vectorielles connectées à la documentation d’entreprise.',
      'ai.c4.title': 'AI Coding Agents & workflow de développement',
      'ai.c4.text': 'Développement assisté par le contexte avec une stack d’agents de code :',
      'ai.autoTitle': 'Automatisation & cas d’usage',
      'ai.autoText': 'J’orchestre des flux reliant ERP, documents, e-mail et modèles d’IA pour supprimer les tâches manuelles répétitives.',
      'ai.case1': 'Lecture OCR des factures avec validation et contrôle humain avant comptabilisation.',
      'ai.case2': 'Assistants internes répondant sur la documentation d’entreprise grâce au RAG.',
      'ai.case3': 'Rédaction assistée de propositions, e-mails et relances commerciales connectée au CRM.',
      'ai.case4': 'LLM locaux avec Ollama lorsque les données ne peuvent pas quitter l’entreprise.',
      'ai.case5': 'IA on-premise pour la Banque de Financement et d’Investissement (CIB) en <strong>Zero Data Leakage</strong> : triage de contrats sans que les informations sensibles ne quittent l’organisation.',
      'ai.case6': 'Gouvernance <strong>Human-in-the-loop</strong> obligatoire et validation avec citation littérale de la source pour maîtriser les hallucinations.',

      'data.title': 'Analyse de données & Machine Learning',
      'data.intro': 'Je transforme des données dispersées en informations utiles : nettoyage, intégration multi-sources, visualisation et modèles prédictifs évalués par des métriques.',
      'data.d1.title': 'Analyse avec Python',
      'data.d1.text': 'Intégration de CSV, JSON et SQLite, nettoyage, jointures et analyse exploratoire (EDA) avec Pandas, NumPy, Matplotlib et Seaborn.',
      'data.d2.text': 'Tableaux de bord et rapports interactifs pour le suivi des KPI et la prise de décision, connectés aux ERP et bases de données.',
      'data.d3.text': 'Modèles avec Scikit-learn, TensorFlow et PyTorch, et vision par ordinateur avec OpenCV, YOLO (Ultralytics) et Roboflow.',
      'data.d4.title': 'Big Data · PySpark',
      'data.d4.text': 'Pipelines de données distribués avec PySpark et SQL pour de gros volumes : calcul de l’exposition de crédit en Banque d’Investissement (CIB), agrégation des garanties par contrepartie et détection de la concentration de risque.',

      'projects.title': 'Projets phares',
      'projects.intro': 'Une sélection de réalisations concrètes en Odoo, IA, data et développement web/mobile. Cliquez sur un projet pour voir les détails.',
      'filter.all': 'Tous',
      'filter.ai': 'IA & Data',
      'filter.cib': 'Banque · CIB',
      'filter.web': 'Web & Mobile',

      'skills.title': 'Stack technique & compétences',
      'skills.langs': 'Langages',
      'skills.fw': 'Frameworks & bibliothèques',
      'skills.ai': 'IA, Data & ML',
      'skills.db': 'Bases de données & Cloud',

      'nav.odooFull': 'Portfolio Odoo complet',
      'nav.aiFull': 'Page IA & Automatisation',
      'nav.dataFull': 'Page Data & ML',
      'nav.eduAcademic': 'Parcours académique',
      'nav.certs': 'Certifications & cours',
      'nav.trainerHead': 'En tant que formatrice',
      'nav.trainingCatalog': 'Catalogue de formations',
      'nav.trainingDT': 'Transformation numérique',
      'nav.iotProjects': "Projets ESP32",
      'nav.iotArch': "Architecture IoT",
      'nav.iotStack': "Capteurs & stack",
      'nav.iotFull': "Page IoT complète",
      'nav.iotCourse': "Formation IoT avec ESP32",
      'exp.e11.role': "Développeuse IoT · ESP32 & capteurs cloud",
      'exp.e11.meta': "2026 – Aujourd’hui · Projet personnel",
      'exp.e11.text': "Portfolio progressif de projets IoT avec ESP32 : capteurs numériques, analogiques et I2C (DHT22, PIR, BME280, MQ-135), télémétrie WiFi vers Arduino Cloud et Blynk, alertes push et automatisation par relais.",
      'skills.iot': "IoT & systèmes embarqués",
      'filter.iot': "IoT",
      'tr.iot': "IoT avec ESP32",
      'nav.c.iot': "IoT avec ESP32",
      'nav.coursesHead': 'Formations',
      'nav.c.m365': 'Microsoft 365 & Copilot',
      'nav.c.ai': 'IA & Automatisation',
      'nav.c.odoo': 'Odoo ERP',
      'nav.c.prog': 'Programmation & Web',
      'nav.c.dev': 'Git, DevOps & Docs',
      'nav.c.data': 'Analyse de données & BI',
      'nav.c.mk': 'Marketing digital & SEO',
      'nav.c.ds': 'Design graphique & Adobe',
      'nav.c.vd': 'Vidéo & Multimédia',
      'nav.c.gw': 'Google Workspace',
      'nav.projectsAll': "Projets phares",
      'nav.creative': "Design & Marketing",
      'tp.ctaCv': "CV de formatrice",
      'skills.tools': "Outils de développement",
      'skills.platforms': "Plateformes web & CMS",
      'cr.eyebrow': "Créativité",
      'cr.intro': "Design d’interfaces, identité visuelle, supports marketing et vidéo, fort de 8 ans comme designer graphique et web avant de passer au développement.",
      'cr.stack': "Outils créatifs",
      'cr.video': "Vidéo / Motion",
      'cr.audio': "Audio / Musique",
      'cr.deliver': "Ce que je propose",
      'cr.d1': "<strong>UI & landing pages :</strong> mise en page, composants, design responsive et cohérence visuelle.",
      'cr.d2': "<strong>Supports marketing :</strong> bannières, publications pour les réseaux sociaux, présentations et identité de marque.",
      'cr.d3': "<strong>Vidéo & motion :</strong> montages courts, animations simples et vidéos explicatives.",
      'cr.d4': "<strong>SEO & contenu :</strong> SEO local, Google Business Profile, Analytics et Search Console.",
      'cr.cta': "Formation design & vidéo",
      'tr.intro': "Formation IT professionnelle pour les entreprises, transformation numérique, Intelligence Artificielle, Microsoft 365, Odoo et cours particuliers de programmation.",
      'tr.corp': "Formation en entreprise",
      'tr.corpList': "<li>Intelligence Artificielle et outils d’IA pour l’entreprise.</li><li>Microsoft 365 et Copilot pour la productivité.</li><li>Transformation numérique et amélioration des processus.</li><li>Analyse de données, Excel et reporting pratique.</li>",
      'tr.private': "Cours particuliers",
      'tr.privList': "<li>Bases de la programmation et exercices pratiques.</li><li>Python, Java, JavaScript et développement web.</li><li>Accompagnement de projets et préparation du portfolio.</li><li>Apprentissage personnalisé, adapté à chaque élève.</li>",
      'tr.prog': "Programmation",
      'tr.odoo': "Formation Odoo",
      'tr.resEyebrow': "Ressources ouvertes",
      'tr.resTitle': "Roadmaps d’apprentissage",
      'tr.resText': "Roadmaps pédagogiques ouvertes sur l’Intelligence Artificielle, le Machine Learning, le Big Data et l’analyse de données.",
      'tr.aiRoad': "Roadmap IA",
      'tr.bdRoad': "Roadmap Big Data",
      'odoo.more': 'Voir le portfolio Odoo complet',
      'ai.more': 'Découvrir IA & Automatisation',

      'exp.eyebrow': 'Parcours',
      'exp.title': 'Expérience professionnelle',
      'exp.e1.role': 'Consultante & Développeuse Odoo',
      'exp.e1.meta': '2024 – Aujourd’hui · Entreprise confidentielle',
      'exp.e1.text': 'Mise en place de solutions Odoo pour optimiser les processus, IA appliquée à la gestion logistique et administrative, automatisation et conseil en transformation numérique.',
      'exp.e2.role': 'Formatrice IT · Microsoft 365 + Copilot',
      'exp.e2.text': 'Ateliers pratiques de productivité avec Outlook, Teams, Word, Excel et OneDrive, Copilot en environnement professionnel et conception de supports pédagogiques.',
      'exp.e3.role': 'Consultante IT & Formatrice IA',
      'exp.e3.text': 'IA appliquée à la gestion logistique et administrative : IA générative, Power Automate, Make, Zapier et transformation numérique des PME.',
      'exp.e4.role': 'Développeuse Odoo',
      'exp.e4.meta': 'Avr. 2025 – Juil. 2025 · Academia Postal',
      'exp.e4.text': 'Modules entrepreneurs et em_appointment_system pour la gestion des entrepreneurs et la prise de rendez-vous.',
      'exp.e5.role': 'Développeuse Odoo',
      'exp.e5.meta': 'Mai 2024 – Févr. 2025 · Groupe gastronomique Fogar do Santiso',
      'exp.e5.text': 'Module food_allergens_product : associe les produits aux allergènes et affiche l’information au point de vente et sur la carte.',
      'exp.e6.role': 'Consultante & Développeuse Odoo',
      'exp.e6.text': 'Conseil fonctionnel et développement de modules Odoo pour des projets clients.',
      'exp.e7.role': 'Développeuse Odoo',
      'exp.e7.text': 'Addons pour la pêche, l’inventaire, la MRP, la comptabilité, les ventes et les RH sur Odoo 14/15, dont une solution complète de pesage.',
      'exp.e8.role': 'Développeuse & Intégratrice Web',
      'exp.e8.text': 'Développement et intégration de sites web.',
      'exp.e9.role': 'Consultante, Formatrice & Professeure particulière',
      'exp.e9.text': 'Conseil et formation Odoo, et cours de Java, Python, JavaScript, montage vidéo, design graphique et programmation web.',
      'exp.e10.role': 'Designer graphique & web',
      'exp.e10.meta': '2006 – 2014 · Brésil et Portugal',
      'exp.e10.text': 'Design graphique, commercial et web chez Brasilú, Luso Print et Colorgraf.',
      'exp.trainTitle': 'Formations que j’anime',
      'exp.trainText': 'Catalogue de formations pratiques pour entreprises et équipes : Microsoft 365 & Copilot, IA, Odoo, programmation, data et plus.',
      'exp.trainCta': 'Voir le catalogue de formations',

      'edu.eyebrow': 'Apprentissage continu',
      'edu.title': 'Formation & certifications',
      'edu.i1.title': 'Cours de spécialisation en développement d’applications Python',
      'edu.i1.meta': 'Instituto de Teis, Vigo · 430 heures',
      'edu.i2.title': 'Montage et maintenance de systèmes micro-informatiques',
      'edu.i2.meta': 'Académie Liderak · 448 heures',
      'edu.i3.title': 'Technicienne supérieure en développement d’applications multiplateformes (DAM)',
      'edu.i3.meta': 'Instituto de Teis, Vigo · 2000 heures',
      'edu.i4.title': 'Développeuse Full Stack',
      'edu.i4.meta': 'Hack a Boss Academy · 400 heures',
      'edu.i5.title': 'Licence en Sciences biologiques',
      'edu.i5.meta': 'Universidade Estadual do Maranhão (UEMA), São Luís, Brésil',
      'edu.i6.title': 'Technicienne professionnelle en piano',
      'edu.i6.meta': 'École de musique Lilah Lisboa de Araújo, Maranhão, Brésil',
      'edu.i7.title': 'Technicienne en enseignement primaire',
      'edu.i7.meta': 'Escola Politécnica de Vargem Grande, Brésil',
      'edu.certTitle': 'Certifications',
      'edu.c1.text': 'Développement et personnalisation de modules Odoo : architecture, ORM et interfaces utilisateur.',
      'edu.c2.title': 'Développeuse d’applications multiplateformes',
      'edu.c2.text': 'Java, POO, bases de données et intégration d’API pour des solutions évolutives et maintenables.',
      'edu.c3.title': 'Développeuse Front-end avec React.js',
      'edu.c3.text': 'Interfaces modernes, dynamiques et responsives intégrées aux API et backends.',
      'edu.c4.title': 'Fondamentaux de la Data Science avec Python',
      'edu.c4.text': 'Nettoyage des données, analyse exploratoire et visualisation avec Pandas et Matplotlib.',
      'edu.c5.title': 'Développement avec l’IA · Programmer avec des agents',
      'edu.c5.text': 'BIG School · 2026. LLM, IDE AI-first, MCP, RAG, SDD et workflows multi-agents.',
      'edu.coursesTitle': 'Cours complémentaires',
      'edu.k1': 'Master en digitalisation des entreprises avec l’IA — IOE Business School, 2025 · 150 h',
      'edu.k2': 'Programmation d’appareils mobiles : Android et HTML5 — Aspasia, 2025 · 150 h',
      'edu.k3': 'Power BI et fondamentaux de Power BI — Santander Open Academy, 2025 · 100 h',
      'edu.k4': 'Machine Learning appliqué avec Python — Infoser New Technologies, 2024 · 150 h',
      'edu.k5': 'Comptabilité Odoo — AEODOO, 2024 · 12 h',
      'edu.k6': 'Architecture Big Data — Instituto Europa, 2022 · 165 h',
      'edu.k7': 'Enseignement en formation professionnelle — Centro de Formación ICA, Vigo, 2018',
      'edu.k8': 'Développement d’applications web avec PHP et Java — Université de Vigo, 2015–2017',

      'contact.title': 'Parlons de votre projet ?',
      'contact.text': 'Une implémentation ou un développement Odoo, une solution IA ou un projet data : dites-moi ce dont vous avez besoin et je vous réponds au plus vite.',
      'contact.copy': 'Copier l’e-mail',
      'contact.cta': 'M’écrire',
      'contact.form': 'Formulaire de contact',
      'contact.copied': 'E-mail copié dans le presse-papiers !',
      'footer.rights': 'Tous droits réservés.',
      'footer.built': 'Réalisé avec HTML, CSS, Bootstrap et JavaScript vanilla.',
      'modal.tech': 'Technologies',
      'modal.close': 'Fermer',
      'modal.github': 'Voir le dépôt sur GitHub'
    }
    // 'es' is filled at runtime from index.html (see harvestSpanish)
  };

  /* Strings used only by dynamically generated UI */
  const UI = {
    es: { details: 'Ver detalles', cat: { odoo: 'Odoo', ai: 'IA y Data', cib: 'Banca · CIB', web: 'Web y Móvil', iot: 'IoT' }, copyError: 'No se pudo copiar. Email: ' },
    en: { details: 'View details', cat: { odoo: 'Odoo', ai: 'AI & Data', cib: 'Banking · CIB', web: 'Web & Mobile', iot: 'IoT' }, copyError: 'Could not copy. Email: ' },
    pt: { details: 'Ver detalhes', cat: { odoo: 'Odoo', ai: 'IA e Data', cib: 'Banca · CIB', web: 'Web e Mobile', iot: 'IoT' }, copyError: 'Não foi possível copiar. E-mail: ' },
    fr: { details: 'Voir les détails', cat: { odoo: 'Odoo', ai: 'IA & Data', cib: 'Banque · CIB', web: 'Web & Mobile', iot: 'IoT' }, copyError: 'Copie impossible. E-mail : ' }
  };

  /* ---------------------------------------------------------
     2. PROJECTS
     - repo: repository name under CONFIG.githubUser, or a full URL
       (null = no GitHub button)
     - images: screenshots in assets/img/projects/ — missing files are
       skipped automatically and a placeholder is shown.
     --------------------------------------------------------- */
  const PROJECTS = [
    {
      id: 'contract-risk-analyzer', cat: 'cib', cat2: 'ai', icon: 'bi-shield-check', repo: 'contract-risk-analyzer',
      tags: ['Python 3.11', 'FastAPI', 'Ollama', 'Streamlit', 'Pydantic v2', 'Docker', 'Pytest (114)', 'Spec-First'],
      images: [],
      title: 'Contract Risk Analyzer · CIB',
      desc: {
        es: 'Triaje automatizado de contratos de préstamo para Banca Corporativa y de Inversión (CIB) con IA 100% local (Ollama), diseñado con Zero Data Leakage: ningún dato sensible sale de la organización. Combina extracción con LLM y controles deterministas, valida cada hallazgo con citación literal al contrato y mantiene una gobernanza Human-in-the-loop obligatoria. Entrega una ficha de triaje en PDF. Arquitectura Spec-First con 114 tests (Pytest).',
        en: 'Automated loan-contract triage for Corporate & Investment Banking (CIB) with 100% local AI (Ollama), designed for Zero Data Leakage: no sensitive data leaves the organisation. It combines LLM extraction with deterministic controls, validates every finding with a literal citation to the contract and enforces mandatory Human-in-the-loop governance. Outputs a PDF triage sheet. Spec-First architecture with 114 tests (Pytest).',
        pt: 'Triagem automatizada de contratos de empréstimo para Banca Corporativa e de Investimento (CIB) com IA 100% local (Ollama), concebida com Zero Data Leakage: nenhum dado sensível sai da organização. Combina extração com LLM e controlos deterministas, valida cada achado com citação literal ao contrato e mantém uma governação Human-in-the-loop obrigatória. Entrega uma ficha de triagem em PDF. Arquitetura Spec-First com 114 testes (Pytest).',
        fr: 'Triage automatisé de contrats de prêt pour la Banque de Financement et d’Investissement (CIB) avec une IA 100 % locale (Ollama), conçue en Zero Data Leakage : aucune donnée sensible ne quitte l’organisation. Il combine extraction par LLM et contrôles déterministes, valide chaque constat par une citation littérale du contrat et impose une gouvernance Human-in-the-loop obligatoire. Il produit une fiche de triage en PDF. Architecture Spec-First avec 114 tests (Pytest).'
      }
    },
    {
      id: 'pyspark-credit-exposure', cat: 'cib', cat2: 'ai', icon: 'bi-diagram-3', repo: 'pyspark-credit-exposure',
      tags: ['Python', 'PySpark', 'SQL', 'Big Data', 'Riesgo de Crédito', 'Spec-First'],
      images: [],
      title: 'PySpark Credit Exposure Pipeline',
      desc: {
        es: 'Pipeline distribuido de ingeniería de datos para el cálculo de exposición crediticia corporativa en Banca de Inversión (CIB). Procesa grandes volúmenes con PySpark, agrega garantías (collateral) por contraparte y detecta concentraciones de riesgo que superan los límites definidos. Diseño Spec-First, transformaciones versionadas y lógica de riesgo reproducible.',
        en: 'Distributed data-engineering pipeline for computing corporate credit exposure in Investment Banking (CIB). It processes large volumes with PySpark, aggregates collateral per counterparty and detects risk concentrations that breach defined limits. Spec-First design, versioned transformations and reproducible risk logic.',
        pt: 'Pipeline distribuído de engenharia de dados para o cálculo de exposição de crédito corporativa em Banca de Investimento (CIB). Processa grandes volumes com PySpark, agrega garantias (collateral) por contraparte e deteta concentrações de risco que ultrapassam os limites definidos. Desenho Spec-First, transformações versionadas e lógica de risco reproduzível.',
        fr: 'Pipeline distribué d’ingénierie de données pour le calcul de l’exposition de crédit corporate en Banque d’Investissement (CIB). Il traite de gros volumes avec PySpark, agrège les garanties (collateral) par contrepartie et détecte les concentrations de risque qui dépassent les limites définies. Conception Spec-First, transformations versionnées et logique de risque reproductible.'
      }
    },
    {
      id: 'cib-ai-assistants', cat: 'cib', cat2: 'ai', icon: 'bi-chat-square-text', repo: 'cib-ai-assistants',
      tags: ['Ollama', 'Prompt Engineering', 'Guardrails', 'Gemini Gems', 'Custom GPTs', 'CIB'],
      images: [],
      title: 'CIB AI Assistants Console',
      desc: {
        es: 'Consola de asistentes de IA especializados para Banca Corporativa y de Inversión (CIB): analista de Term Sheets, sintetizador de Comités de Crédito, especialista en RFP y copiloto Spec-First. Ejecutados sobre Ollama local con guardrails estrictos: anti-alucinación, citación obligatoria de la fuente, redacción de PII previa al modelo y defensa frente a prompt injection. Incluye variantes como Gemini Gems y Custom GPTs.',
        en: 'Console of specialised AI assistants for Corporate & Investment Banking (CIB): Term Sheets analyst, Credit Committee synthesiser, RFP specialist and Spec-First copilot. Run on local Ollama with strict guardrails: anti-hallucination, mandatory source citation, pre-model PII redaction and prompt-injection defence. Includes variants as Gemini Gems and Custom GPTs.',
        pt: 'Consola de assistentes de IA especializados para Banca Corporativa e de Investimento (CIB): analista de Term Sheets, sintetizador de Comités de Crédito, especialista em RFP e copiloto Spec-First. Executados sobre Ollama local com guardrails rigorosos: anti-alucinação, citação obrigatória da fonte, redação de PII prévia ao modelo e defesa contra prompt injection. Inclui variantes como Gemini Gems e Custom GPTs.',
        fr: 'Console d’assistants IA spécialisés pour la Banque de Financement et d’Investissement (CIB) : analyste de Term Sheets, synthétiseur de Comités de Crédit, spécialiste RFP et copilote Spec-First. Exécutés sur Ollama local avec des guardrails stricts : anti-hallucination, citation obligatoire de la source, caviardage des données personnelles (PII) avant le modèle et défense contre l’injection de prompt. Inclut des variantes en Gemini Gems et Custom GPTs.'
      }
    },
    {
      id: 'esp32-cloud-sensors', cat: 'iot', icon: 'bi-broadcast', repo: 'esp32-cloud-sensors-portfolio',
      tags: ['ESP32', 'C++ / MicroPython', 'Arduino Cloud', 'Blynk IoT', 'MQTT', 'I2C'],
      images: [],
      title: 'ESP32 Cloud Sensors',
      desc: {
        es: 'Colección progresiva de proyectos IoT con ESP32 y sensores digitales, analógicos e I2C conectados a la nube: monitor ambiental (ClimaLab), alertas de presencia, cuidado de plantas, calidad del aire y automatización con relés controlada desde Arduino Cloud / Blynk.',
        en: 'Progressive collection of ESP32 IoT projects with digital, analogue and I2C sensors connected to the cloud: environmental monitor (ClimaLab), presence alerts, plant care, air quality and relay automation controlled from Arduino Cloud / Blynk.',
        pt: 'Coleção progressiva de projetos IoT com ESP32 e sensores digitais, analógicos e I2C conectados à nuvem: monitor ambiental (ClimaLab), alertas de presença, cuidado de plantas, qualidade do ar e automação com relés controlada pelo Arduino Cloud / Blynk.',
        fr: 'Collection progressive de projets IoT ESP32 avec des capteurs numériques, analogiques et I2C connectés au cloud : station environnementale (ClimaLab), alertes de présence, soin des plantes, qualité de l’air et automatisation par relais pilotée depuis Arduino Cloud / Blynk.'
      }
    },
    {
      id: 'ai-messaging-bots', cat: 'ai', icon: 'bi-robot', repo: 'ai-messaging-bots-portfolio',
      tags: ['Python', 'FastAPI', 'WhatsApp', 'Telegram', 'RAG', 'Odoo', 'ESP32'],
      images: [],
      title: 'AI Messaging Bots & Agents',
      desc: {
        es: 'Portafolio de bots conversacionales y agentes de IA en Python + FastAPI, integrados con WhatsApp, Telegram, Discord y web. Combinan LLMs (OpenAI, Gemini, Ollama) y RAG con atención al cliente, automatización de procesos en Odoo ERP (XML-RPC/JSON-RPC) y telemetría IoT en tiempo real con ESP32 (sensores, MQTT y alertas físicas).',
        en: 'Portfolio of conversational bots and AI agents in Python + FastAPI, integrated with WhatsApp, Telegram, Discord and web. They combine LLMs (OpenAI, Gemini, Ollama) and RAG for customer service, process automation in Odoo ERP (XML-RPC/JSON-RPC) and real-time IoT telemetry with ESP32 (sensors, MQTT and physical alerts).',
        pt: 'Portefólio de bots conversacionais e agentes de IA em Python + FastAPI, integrados com WhatsApp, Telegram, Discord e web. Combinam LLMs (OpenAI, Gemini, Ollama) e RAG com atendimento ao cliente, automação de processos no Odoo ERP (XML-RPC/JSON-RPC) e telemetria IoT em tempo real com ESP32 (sensores, MQTT e alertas físicos).',
        fr: 'Portfolio de bots conversationnels et d’agents IA en Python + FastAPI, intégrés à WhatsApp, Telegram, Discord et au web. Ils combinent LLM (OpenAI, Gemini, Ollama) et RAG avec le service client, l’automatisation de processus dans Odoo ERP (XML-RPC/JSON-RPC) et la télémétrie IoT en temps réel avec ESP32 (capteurs, MQTT et alertes physiques).'
      }
    },
    {
      id: 'ai-sales-assistant', cat: 'ai', icon: 'bi-chat-dots', repo: 'https://github.com/LucPinheiro/ai-automation-portfolio/tree/ai-sales-assistant/ai-projects/ai-sales-assistant',
      tags: ['Python', 'FastAPI', 'RAG', 'LLMs', 'Odoo'],
      images: [],
      title: 'AI Sales Assistant',
      desc: {
        es: 'Asistente comercial inteligente construido con FastAPI, LLMs y RAG, integrado con el CRM de Odoo. Redacta propuestas y emails a partir del contexto del cliente y sugiere los siguientes pasos de seguimiento comercial.',
        en: 'Intelligent sales assistant built with FastAPI, LLMs and RAG, integrated with the Odoo CRM. It drafts proposals and emails from customer context and suggests the next follow-up actions.',
        pt: 'Assistente comercial inteligente construído com FastAPI, LLMs e RAG, integrado com o CRM do Odoo. Redige propostas e e-mails a partir do contexto do cliente e sugere os próximos passos de acompanhamento.',
        fr: 'Assistant commercial intelligent construit avec FastAPI, des LLM et du RAG, intégré au CRM Odoo. Il rédige propositions et e-mails à partir du contexte client et suggère les prochaines actions de suivi.'
      }
    },
    {
      id: 'ocr-ai-processing', cat: 'ai', icon: 'bi-file-earmark-text', repo: null,
      tags: ['OCR', 'Python', 'RAG', 'Automation'],
      images: [],
      title: { es: 'OCR + Procesamiento con IA', en: 'OCR + AI Document Processing', pt: 'OCR + Processamento com IA', fr: 'OCR + Traitement documentaire par IA' },
      desc: {
        es: 'Flujo con IA para extraer documentos mediante OCR, limpiar y estructurar los datos y prepararlos para su importación en el ERP o para informes de negocio.',
        en: 'AI workflow for OCR document extraction, structured data cleaning and preparation for ERP import or business reporting.',
        pt: 'Fluxo com IA para extração de documentos por OCR, limpeza e estruturação dos dados e preparação para importação no ERP ou relatórios de negócio.',
        fr: 'Flux IA d’extraction de documents par OCR, de nettoyage et de structuration des données, prêts pour l’import dans l’ERP ou le reporting.'
      }
    },
    {
      id: 'forecast-dashboard', cat: 'ai', icon: 'bi-graph-up-arrow', repo: null,
      tags: ['Python', 'Pandas', 'Forecasting', 'Dashboards'],
      images: [],
      title: 'Forecast Dashboard',
      desc: {
        es: 'Dashboard de analítica y previsión de ventas, KPIs y tendencias de demanda con Python, Pandas, visualización y resúmenes asistidos por IA.',
        en: 'Analytics and forecasting dashboard for sales, KPIs and demand trends using Python, Pandas, visualisation and AI-assisted summaries.',
        pt: 'Dashboard de análise e previsão de vendas, KPIs e tendências de demanda com Python, Pandas, visualização e resumos assistidos por IA.',
        fr: 'Tableau de bord d’analyse et de prévision des ventes, des KPI et de la demande avec Python, Pandas, visualisation et synthèses assistées par IA.'
      }
    },
    {
      id: 'agro-gis', cat: 'odoo', icon: 'bi-globe-americas', repo: 'agro-gis-odoo-integration',
      tags: ['ArcGIS', 'Odoo 18', 'Python', 'GeoPandas', 'PostGIS'],
      images: [],
      title: 'Agro-GIS · ArcGIS + Odoo',
      desc: {
        es: 'Integración geoespacial bidireccional entre Esri ArcGIS y Odoo ERP para infraestructuras hidráulicas, catastro y recursos agrícolas: ETL en Python (GeoPandas, XML-RPC), visor web de activos y facturación por teledetección (NDVI).',
        en: 'Bidirectional geospatial integration between Esri ArcGIS and Odoo ERP for hydraulic infrastructure, cadastre and agricultural resources: Python ETL (GeoPandas, XML-RPC), a web asset viewer and remote-sensing billing (NDVI).',
        pt: 'Integração geoespacial bidirecional entre o Esri ArcGIS e o Odoo ERP para infraestruturas hidráulicas, cadastro e recursos agrícolas: ETL em Python (GeoPandas, XML-RPC), visor web de ativos e faturação por deteção remota (NDVI).',
        fr: 'Intégration géospatiale bidirectionnelle entre Esri ArcGIS et Odoo ERP pour les infrastructures hydrauliques, le cadastre et les ressources agricoles : ETL Python (GeoPandas, XML-RPC), visionneuse web d’actifs et facturation par télédétection (NDVI).'
      }
    },
    {
      id: 'mesaflow-delivery', cat: 'odoo', icon: 'bi-bag-check', repo: 'mesaflow-delivery-api-odoo',
      tags: ['Odoo 18 POS', 'NestJS', 'Next.js', 'JSON-RPC', 'TypeScript'],
      images: [],
      title: 'MesaFlow · Food Delivery + Odoo 18 POS',
      desc: {
        es: 'Plataforma headless de food delivery integrada en tiempo real con el TPV (POS) de Odoo 18. Un middleware en NestJS sincroniza productos, variantes, alérgenos y precios desde Odoo e inyecta los pedidos web como tickets en la sesión activa del POS vía JSON-RPC, con frontend en Next.js / React.',
        en: 'Headless food delivery platform integrated in real time with the Odoo 18 POS. A NestJS middleware syncs products, variants, allergens and prices from Odoo and injects web orders as tickets into the active POS session via JSON-RPC, with a Next.js / React frontend.',
        pt: 'Plataforma headless de food delivery integrada em tempo real com o PDV (POS) do Odoo 18. Um middleware em NestJS sincroniza produtos, variantes, alérgenos e preços do Odoo e injeta os pedidos web como tickets na sessão ativa do POS via JSON-RPC, com frontend em Next.js / React.',
        fr: 'Plateforme headless de food delivery intégrée en temps réel au point de vente (POS) d’Odoo 18. Un middleware NestJS synchronise produits, variantes, allergènes et prix depuis Odoo et injecte les commandes web comme tickets dans la session POS active via JSON-RPC, avec un frontend Next.js / React.'
      }
    },
    {
      id: 'computer-vision-yolo', cat: 'ai', icon: 'bi-eye', repo: 'computer-vision-yolo-pipeline',
      tags: ['Python', 'YOLOv11', 'OpenCV', 'Roboflow'],
      images: [],
      title: 'Computer Vision · YOLO Pipeline',
      desc: {
        es: 'Pipeline modular en Python para visión artificial en tiempo real: descarga de datasets vía API de Roboflow, entrenamiento de modelos Ultralytics YOLO e inferencia con OpenCV (EPP, conteo por línea virtual y streaming ESP32-CAM).',
        en: 'Modular Python pipeline for real-time computer vision: dataset download via the Roboflow API, Ultralytics YOLO model training and OpenCV inference (PPE, virtual-line counting and ESP32-CAM streaming).',
        pt: 'Pipeline modular em Python para visão computacional em tempo real: download de datasets via API do Roboflow, treinamento de modelos Ultralytics YOLO e inferência com OpenCV (EPI, contagem por linha virtual e streaming ESP32-CAM).',
        fr: 'Pipeline Python modulaire pour la vision par ordinateur en temps réel : téléchargement de jeux de données via l’API Roboflow, entraînement de modèles Ultralytics YOLO et inférence OpenCV (EPI, comptage par ligne virtuelle et streaming ESP32-CAM).'
      }
    },
    {
      id: 'snk-vendor-bill-ocr', cat: 'odoo', icon: 'bi-receipt', repo: 'snk_vendor_bill_ocr',
      tags: ['Odoo 16', 'Python', 'Azure Document Intelligence', 'OCR', 'SHA-256'],
      images: [],
      title: 'SNK Vendor Bill OCR (Odoo 16)',
      desc: {
        es: 'Digitalización automática de facturas de proveedor con Azure Document Intelligence. Procesamiento asíncrono, hashing SHA-256 para detectar duplicados, reglas de extracción por proveedor, revisión humana obligatoria y registro de auditoría.',
        en: 'Automatic vendor bill digitisation with Azure Document Intelligence. Asynchronous processing, SHA-256 hashing to detect duplicates, per-vendor extraction rules, mandatory human review and an audit trail.',
        pt: 'Digitalização automática de faturas de fornecedor com Azure Document Intelligence. Processamento assíncrono, hashing SHA-256 para detectar duplicados, regras de extração por fornecedor, revisão humana obrigatória e registro de auditoria.',
        fr: 'Numérisation automatique des factures fournisseurs avec Azure Document Intelligence. Traitement asynchrone, hachage SHA-256 pour détecter les doublons, règles d’extraction par fournisseur, validation humaine obligatoire et piste d’audit.'
      }
    },
    {
      id: 'odoo-mobile-attendance', cat: 'web', icon: 'bi-geo-alt', repo: 'App-Asistencia-Odoo',
      tags: ['React Native', 'Expo', 'Electron', 'JSON-RPC', 'Odoo'],
      images: [],
      title: 'Odoo Mobile Attendance & Geolocation',
      desc: {
        es: 'App móvil (React Native + Expo) y de escritorio (Electron) sincronizada con Odoo vía JSON-RPC para fichajes geolocalizados y registro de horas trabajadas.',
        en: 'Mobile (React Native + Expo) and desktop (Electron) app synchronised with Odoo via JSON-RPC for geolocated check-ins and working-hours tracking.',
        pt: 'App móvel (React Native + Expo) e desktop (Electron) sincronizada com o Odoo via JSON-RPC para registros de ponto geolocalizados e controle de horas.',
        fr: 'Application mobile (React Native + Expo) et desktop (Electron) synchronisée avec Odoo via JSON-RPC pour les pointages géolocalisés et le suivi des heures travaillées.'
      }
    },
    {
      id: 'modulos-odoo', cat: 'odoo', icon: 'bi-boxes', repo: 'ModulosOdoo',
      tags: ['Python', 'XML', 'OWL', 'QWeb', 'MRP'],
      images: [],
      title: { es: 'Repositorio ModulosOdoo', en: 'ModulosOdoo Repository', pt: 'Repositório ModulosOdoo', fr: 'Dépôt ModulosOdoo' },
      desc: {
        es: 'Colección de addons personalizados en Python, XML, OWL y QWeb para logística, ventas, MRP y contabilidad: captura QR, trazabilidad de lotes, control de báscula, autorización de pagos y más.',
        en: 'Collection of custom addons in Python, XML, OWL and QWeb for logistics, sales, MRP and accounting: QR capture, lot traceability, scale control, payment approval and more.',
        pt: 'Coleção de addons personalizados em Python, XML, OWL e QWeb para logística, vendas, MRP e contabilidade: captura QR, rastreabilidade de lotes, controle de balança, autorização de pagamentos e mais.',
        fr: 'Collection d’addons sur mesure en Python, XML, OWL et QWeb pour la logistique, les ventes, la MRP et la comptabilité : capture QR, traçabilité des lots, contrôle de balance, autorisation des paiements et plus.'
      }
    },
    {
      id: 'pandas-numpy', cat: 'ai', icon: 'bi-table', repo: 'librerias_pandas_numpy_python',
      tags: ['Python', 'Pandas', 'NumPy', 'SQLite', 'EDA'],
      images: [],
      title: { es: 'Análisis de Datos con Python (Pandas & NumPy)', en: 'Data Analysis with Python (Pandas & NumPy)', pt: 'Análise de Dados com Python (Pandas & NumPy)', fr: 'Analyse de données avec Python (Pandas & NumPy)' },
      desc: {
        es: 'Integración multi-fuente (CSV, JSON y SQLite), limpieza de datos, merges LEFT y análisis exploratorio con una galería de gráficos.',
        en: 'Multi-source integration (CSV, JSON and SQLite), data cleaning, LEFT merges and exploratory analysis with a gallery of charts.',
        pt: 'Integração multi-fonte (CSV, JSON e SQLite), limpeza de dados, merges LEFT e análise exploratória com uma galeria de gráficos.',
        fr: 'Intégration multi-sources (CSV, JSON et SQLite), nettoyage des données, jointures LEFT et analyse exploratoire avec une galerie de graphiques.'
      }
    },
    {
      id: 'spotify-ml', cat: 'ai', icon: 'bi-music-note-beamed', repo: 'modelado-prediccion-python-spotify-tracks',
      tags: ['Python', 'Scikit-learn', 'Machine Learning', 'EDA'],
      images: [],
      title: { es: 'Modelado y Predicción — Spotify Tracks', en: 'Modelling & Prediction — Spotify Tracks', pt: 'Modelação e Previsão — Spotify Tracks', fr: 'Modélisation & Prédiction — Spotify Tracks' },
      desc: {
        es: 'Proyecto de Machine Learning con Scikit-learn: análisis exploratorio del dataset de canciones, entrenamiento de modelos y evaluación de métricas predictivas.',
        en: 'Machine Learning project with Scikit-learn: exploratory analysis of the tracks dataset, model training and evaluation of predictive metrics.',
        pt: 'Projeto de Machine Learning com Scikit-learn: análise exploratória do dataset de músicas, treinamento de modelos e avaliação de métricas preditivas.',
        fr: 'Projet de Machine Learning avec Scikit-learn : analyse exploratoire du jeu de données de morceaux, entraînement de modèles et évaluation des métriques prédictives.'
      }
    },
    {
      id: 'django-tasks', cat: 'web', icon: 'bi-kanban', repo: 'gestor-tarea-django',
      tags: ['Python', 'Django 5', 'Kanban', 'CSV', 'Auth'],
      images: [],
      title: { es: 'Gestor de Tareas (Django 5)', en: 'Task Manager (Django 5)', pt: 'Gestor de Tarefas (Django 5)', fr: 'Gestionnaire de tâches (Django 5)' },
      desc: {
        es: 'Aplicación web adaptada a móvil con vista Kanban y Lista, CRUD completo, prioridades, importación/exportación CSV y autenticación de usuarios.',
        en: 'Mobile-friendly web app with Kanban and List views, full CRUD, priorities, CSV import/export and user authentication.',
        pt: 'Aplicação web adaptada a mobile com vista Kanban e Lista, CRUD completo, prioridades, importação/exportação CSV e autenticação de usuários.',
        fr: 'Application web adaptée au mobile avec vues Kanban et Liste, CRUD complet, priorités, import/export CSV et authentification des utilisateurs.'
      }
    },
    {
      id: 'ojeador-deportivo', cat: 'web', icon: 'bi-trophy', repo: 'OjeadorDeportivo_React',
      tags: ['React', 'SPA', 'JavaScript', 'Roles'],
      images: [],
      title: { es: 'Ojeador Deportivo (React SPA)', en: 'Sports Scout (React SPA)', pt: 'Olheiro Desportivo (React SPA)', fr: 'Recruteur sportif (React SPA)' },
      desc: {
        es: 'Plataforma con roles que conecta ojeadores y familias mediante perfiles multimedia de jugadores y búsqueda filtrada.',
        en: 'Role-based platform connecting scouts and families through multimedia player profiles and filtered search.',
        pt: 'Plataforma com perfis de usuário que conecta olheiros e famílias através de perfis multimídia de jogadores e pesquisa filtrada.',
        fr: 'Plateforme à rôles qui met en relation recruteurs et familles grâce à des profils multimédias de joueurs et une recherche filtrée.'
      }
    },
    {
      id: 'vacunas-java', cat: 'web', icon: 'bi-capsule', repo: 'SistemaControlVacuna_Java',
      tags: ['Java', 'POO', 'Interfaces'],
      images: [],
      title: { es: 'Sistema de Control de Vacunas (Java · POO)', en: 'Vaccine Control System (Java · OOP)', pt: 'Sistema de Controle de Vacinas (Java · POO)', fr: 'Système de suivi des vaccins (Java · POO)' },
      desc: {
        es: 'Modelado de dominio orientado a objetos con interfaces, fases clínicas y validación de estados.',
        en: 'Object-oriented domain modelling with interfaces, clinical phases and state validation.',
        pt: 'Modelação de domínio orientada a objetos com interfaces, fases clínicas e validação de estados.',
        fr: 'Modélisation du domaine orientée objet avec interfaces, phases cliniques et validation des états.'
      }
    },
    {
      id: 'fct-2023', cat: 'odoo', icon: 'bi-mortarboard', repo: 'FCT-project',
      tags: ['Odoo', 'Python', 'XML'],
      images: [],
      title: { es: 'Proyecto Académico FCT 2023', en: 'FCT 2023 Academic Project', pt: 'Projeto Acadêmico FCT 2023', fr: 'Projet académique FCT 2023' },
      desc: {
        es: 'Proyecto integral de fin de ciclo desarrollado durante la formación en centros de trabajo (FCT) de 2023.',
        en: 'Comprehensive end-of-programme project developed during the 2023 company work placement (FCT).',
        pt: 'Projeto integral de fim de curso desenvolvido durante o estágio em empresa (FCT) de 2023.',
        fr: 'Projet complet de fin de cycle réalisé pendant le stage en entreprise (FCT) de 2023.'
      }
    }
  ];

  /* ---------------------------------------------------------
     3. HELPERS
     --------------------------------------------------------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pick = (v, lang) => (typeof v === 'string' ? v : (v[lang] || v.es || v.en));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* storage unavailable */ } }
  };

  let currentLang = CONFIG.defaultLang;
  let currentFilter = 'all';
  let currentProjectId = null;

  /* ---------------------------------------------------------
     4. I18N ENGINE
     --------------------------------------------------------- */
  function parseAttrSpec(spec) {
    // "aria-label|key;title|key2" -> [['aria-label','key'], ['title','key2']]
    return spec.split(';').map((p) => p.split('|').map((s) => s.trim())).filter((p) => p.length === 2);
  }

  function harvestSpanish() {
    const dict = {};
    $$('[data-i18n]').forEach((el) => { dict[el.dataset.i18n] ??= el.textContent.replace(/\s+/g, ' ').trim(); });
    $$('[data-i18n-html]').forEach((el) => { dict[el.dataset.i18nHtml] ??= el.innerHTML.replace(/\s+/g, ' ').trim(); });
    $$('[data-i18n-attr]').forEach((el) => {
      parseAttrSpec(el.dataset.i18nAttr).forEach(([attr, key]) => { dict[key] ??= el.getAttribute(attr) || ''; });
    });
    dict['meta.title'] = document.title;
    dict['meta.desc'] = $('meta[name="description"]')?.content || '';
    return dict;
  }

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) ?? I18N.es[key] ?? key;
  }

  function detectLang() {
    const saved = store.get(CONFIG.storageKey);
    if (saved && LANGS[saved]) return saved;
    const nav = (navigator.languages || [navigator.language || '']).map((l) => l.slice(0, 2).toLowerCase());
    return nav.find((l) => LANGS[l]) || CONFIG.defaultLang;
  }

  function applyLang(lang) {
    if (!LANGS[lang]) lang = CONFIG.defaultLang;
    currentLang = lang;

    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    $$('[data-i18n-attr]').forEach((el) => {
      parseAttrSpec(el.dataset.i18nAttr).forEach(([attr, key]) => el.setAttribute(attr, t(key)));
    });

    document.documentElement.lang = lang;
    document.title = t('meta.title');
    $('meta[name="description"]')?.setAttribute('content', t('meta.desc'));
    $('meta[property="og:title"]')?.setAttribute('content', t('meta.title'));
    $('meta[property="og:description"]')?.setAttribute('content', t('meta.desc'));
    $('meta[property="og:locale"]')?.setAttribute('content', LANGS[lang].locale);

    $('#currentLangFlag').textContent = LANGS[lang].flag;
    $('#currentLangCode').textContent = LANGS[lang].code;
    $$('#langMenu [data-lang]').forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-current', on ? 'true' : 'false');
    });

    renderProjects();
    if (currentProjectId) fillModal(currentProjectId);
    store.set(CONFIG.storageKey, lang);
  }

  function initLangSwitch() {
    $$('#langMenu [data-lang]').forEach((btn) => {
      btn.addEventListener('click', () => applyLang(btn.dataset.lang));
    });
  }

  /* ---------------------------------------------------------
     5. LINKS (GitHub / LinkedIn from CONFIG)
     --------------------------------------------------------- */
  function initLinks() {
    $$('[data-link="github"]').forEach((a) => { a.href = githubProfile(); });
    $$('[data-link="linkedin"]').forEach((a) => { a.href = CONFIG.linkedinUrl; });
    $$('[data-repo]').forEach((a) => { a.href = repoUrl(a.dataset.repo); });
  }

  /* ---------------------------------------------------------
     6. PROJECTS: render, filter, modal
     --------------------------------------------------------- */
  const COVERS = {
    'contract-risk-analyzer': 'assets/img/projects/contract-risk-analyzer-cover.svg',
    'pyspark-credit-exposure': 'assets/img/projects/pyspark-credit-exposure-cover.svg',
    'cib-ai-assistants': 'assets/img/projects/cib-ai-assistants-cover.svg',
    'ai-messaging-bots': 'assets/img/projects/ai-messaging-bots-cover.svg',
    'agro-gis': 'assets/img/projects/agro-gis-cover.svg',
    'mesaflow-delivery': 'assets/img/projects/mesaflow-delivery-cover.svg',
    'computer-vision-yolo': 'assets/img/projects/computer-vision-yolo-cover.svg',
    'snk-vendor-bill-ocr': 'assets/img/projects/snk-vendor-bill-ocr-cover.svg',
    'ai-sales-assistant': 'assets/img/projects/ai-sales-assistant-cover.svg',
    'ocr-ai-processing': 'assets/img/projects/ocr-ai-processing-cover.svg',
    'forecast-dashboard': 'assets/img/projects/forecast-dashboard-cover.svg',
    'esp32-cloud-sensors': 'assets/img/projects/esp32-cloud-sensors-cover.svg',
    'pandas-numpy': 'assets/img/projects/pandas-numpy-cover.svg',
    'spotify-ml': 'assets/img/projects/spotify-ml-cover.svg',
    'django-tasks': 'assets/img/projects/django-tasks-cover.svg',
    'odoo-mobile-attendance': 'assets/img/projects/odoo-mobile-attendance-cover.svg',
    'modulos-odoo': 'assets/img/projects/modulos-odoo-cover.svg',
    'ojeador-deportivo': 'assets/img/projects/ojeador-deportivo-cover.svg',
    'vacunas-java': 'assets/img/projects/vacunas-java-cover.svg',
    'fct-2023': 'assets/img/projects/fct-2023-cover.svg'
  };
  // Richer on-brand artwork shown when a project is opened (16:9)
  const ART = Object.fromEntries(Object.keys(COVERS).map((id) => [id, `assets/img/projects/${id}-art.svg`]));

  function renderProjects() {
    const grid = $('#projectsGrid');
    if (!grid) return;
    const ui = UI[currentLang];
    grid.innerHTML = PROJECTS.map((p) => `
      <div class="col-sm-6 col-lg-4 col-xxl-3 project-col${matches(p) ? '' : ' d-none'}" data-cat="${catsOf(p).join(' ')}">
        <button type="button" class="project-card glow-card${COVERS[p.id] ? ' has-cover' : ''}" data-project="${p.id}" aria-haspopup="dialog">
          ${COVERS[p.id] ? `<span class="project-cover"><img src="${COVERS[p.id]}" alt="" loading="lazy" onerror="this.closest('.project-cover').remove()"></span>` : ''}
          <div class="project-top">
            <span class="project-icon cat-${p.cat}"><i class="bi ${p.icon}"></i></span>
            <span class="project-cat">${esc(ui.cat[p.cat])}</span>
          </div>
          <h3>${esc(pick(p.title, currentLang))}</h3>
          <p>${esc(pick(p.desc, currentLang))}</p>
          <div class="chip-row">${p.tags.slice(0, 4).map((tg) => `<span class="badge-soft">${esc(tg)}</span>`).join('')}</div>
          <span class="project-more">${esc(ui.details)} <i class="bi bi-arrow-right"></i></span>
        </button>
      </div>`).join('');
  }

  // A project can belong to several filter categories (primary `cat` + optional `cat2`).
  const catsOf = (p) => [p.cat, p.cat2].filter(Boolean);
  const matches = (p) => currentFilter === 'all' || catsOf(p).includes(currentFilter);

  function applyFilter(filter) {
    currentFilter = filter;
    $$('.filter-btn').forEach((b) => {
      const on = b.dataset.filter === filter;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    $$('.project-col').forEach((col) => {
      const show = filter === 'all' || col.dataset.cat.split(' ').includes(filter);
      if (show) {
        col.classList.remove('d-none');
        requestAnimationFrame(() => col.classList.remove('is-hiding'));
      } else {
        col.classList.add('is-hiding');
        setTimeout(() => { if (col.classList.contains('is-hiding')) col.classList.add('d-none'); }, 300);
      }
    });
  }

  function initProjects() {
    $$('.filter-btn').forEach((b) => b.addEventListener('click', () => applyFilter(b.dataset.filter)));
    $('#projectsGrid')?.addEventListener('click', (e) => {
      const card = e.target.closest('[data-project]');
      if (card) openModal(card.dataset.project);
    });
    $('#projectModal')?.addEventListener('hidden.bs.modal', () => { currentProjectId = null; });
  }

  function placeholderSlide(p) {
    if (ART[p.id]) {
      return `<div class="carousel-item active"><img src="${esc(ART[p.id])}" alt="${esc(pick(p.title, currentLang))}" loading="lazy"></div>`;
    }
    if (COVERS[p.id]) {
      return `<div class="carousel-item active"><img class="cover-img" src="${esc(COVERS[p.id])}" alt="${esc(pick(p.title, currentLang))}" loading="lazy"></div>`;
    }
    return `<div class="carousel-item active"><div class="gallery-placeholder">
      <div><i class="bi ${p.icon}"></i><span>${esc(pick(p.title, currentLang))}</span></div></div></div>`;
  }

  function buildGallery(p) {
    const gallery = $('#projectGallery');
    const inner = $('#projectGalleryInner');
    const title = pick(p.title, currentLang);

    if (!p.images.length) {
      inner.innerHTML = placeholderSlide(p);
      gallery.classList.add('single');
      return;
    }
    inner.innerHTML = p.images.map((src, i) => `
      <div class="carousel-item${i === 0 ? ' active' : ''}">
        <img src="${esc(src)}" alt="${esc(title)} — ${i + 1}" loading="lazy">
      </div>`).join('');
    gallery.classList.toggle('single', p.images.length < 2);

    // Remove slides whose image is missing; fall back to a placeholder
    $$('img', inner).forEach((img) => {
      img.addEventListener('error', () => {
        const item = img.closest('.carousel-item');
        const wasActive = item.classList.contains('active');
        item.remove();
        const left = $$('.carousel-item', inner);
        if (!left.length) { inner.innerHTML = placeholderSlide(p); gallery.classList.add('single'); return; }
        if (wasActive) left[0].classList.add('active');
        gallery.classList.toggle('single', left.length < 2);
      }, { once: true });
    });
  }

  function fillModal(id) {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p) return;
    $('#projectModalCat').textContent = UI[currentLang].cat[p.cat];
    $('#projectModalTitle').textContent = pick(p.title, currentLang);
    $('#projectModalDesc').textContent = pick(p.desc, currentLang);
    $('#projectModalTags').innerHTML = p.tags.map((tg) => `<span class="badge-soft">${esc(tg)}</span>`).join('');
    const link = $('#projectModalLink');
    if (p.repo) { link.href = repoUrl(p.repo); link.classList.remove('d-none'); }
    else { link.classList.add('d-none'); }
  }

  function openModal(id) {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p || !window.bootstrap) return;
    currentProjectId = id;
    fillModal(id);
    buildGallery(p);
    bootstrap.Modal.getOrCreateInstance('#projectModal').show();
  }

  /* ---------------------------------------------------------
     7. REVEAL ANIMATIONS
     --------------------------------------------------------- */
  function initReveal() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('is-visible')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el) => io.observe(el));
  }

  /* ---------------------------------------------------------
     8. NAVIGATION: scrolled state, active link, mobile close
     --------------------------------------------------------- */
  function initNav() {
    const topbar = $('#topbar');
    const onScroll = () => topbar.classList.toggle('is-scrolled', window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Close the mobile menu after choosing a link
    const collapseEl = $('#mainNav');
    $$('#mainNav a[href]').forEach((a) => {
      if (a.classList.contains('dropdown-toggle')) return;
      a.addEventListener('click', () => {
        if (collapseEl.classList.contains('show') && window.bootstrap) {
          bootstrap.Collapse.getOrCreateInstance(collapseEl, { toggle: false }).hide();
        }
      });
    });

    // Sub-pages: highlight the menu entry of the current page and stop here
    const page = document.body.dataset.page;
    if (page) {
      const link = $(`#mainNav .navbar-nav > .nav-item > .nav-link[data-section="${page}"]`);
      if (link) { link.classList.add('active'); link.setAttribute('aria-current', 'page'); }
      initSubnav();
      return;
    }

    // Home page: active section highlight
    const linkFor = {};
    $$('#mainNav .navbar-nav > .nav-item > .nav-link').forEach((a) => {
      const id = a.dataset.section || (a.getAttribute('href') || '').slice(1);
      if (id) linkFor[id] = a;
    });
    const sections = $$('main > section[id]');
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        let id = entry.target.id;
        if (id === 'skills' || id === 'creative' || id === 'experience') id = 'projects';
        if (id === 'training') id = 'education';
        Object.values(linkFor).forEach((l) => { l.classList.remove('active'); l.removeAttribute('aria-current'); });
        const link = linkFor[id];
        if (link) { link.classList.add('active'); link.setAttribute('aria-current', 'true'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => io.observe(s));
  }

  /* ---------------------------------------------------------
     9. COPY EMAIL
     --------------------------------------------------------- */
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    if (!ok) throw new Error('copy failed');
  }

  function initCopyEmail() {
    const btn = $('#copyEmailBtn');
    if (!btn) return;
    btn.addEventListener('click', async () => {
      const icon = $('i', btn);
      try {
        await copyText(CONFIG.email);
        icon.className = 'bi bi-clipboard-check';
        if (window.bootstrap) bootstrap.Toast.getOrCreateInstance('#copyToast').show();
        setTimeout(() => { icon.className = 'bi bi-clipboard'; }, 2000);
      } catch {
        window.prompt(UI[currentLang].copyError, CONFIG.email);
      }
    });
  }

  /* ---------------------------------------------------------
     10. PROFILE IMAGE FALLBACK + FOOTER YEAR
     --------------------------------------------------------- */
  function initProfileImage() {
    const img = $('#profileImg');
    if (!img) return;
    const fail = () => img.closest('.profile-ring')?.classList.add('no-img');
    if (img.complete && img.naturalWidth === 0) fail();
    img.addEventListener('error', fail);
  }

  /* ---------------------------------------------------------
     11. SUB-PAGES: in-page section nav + quote form (mailto)
     --------------------------------------------------------- */
  function initSubnav() {
    const links = $$('.page-subnav a[href^="#"]');
    if (!links.length || !('IntersectionObserver' in window)) return;
    const byId = Object.fromEntries(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || !byId[entry.target.id]) return;
        links.forEach((l) => l.classList.remove('active'));
        byId[entry.target.id].classList.add('active');
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    Object.keys(byId).forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  }

  // Static site: the form opens the visitor's email app with everything pre-filled
  function initQuoteForms() {
    $$('form[data-mailto-form]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!form.reportValidity()) return;
        const data = new FormData(form);
        const label = (name) => form.querySelector(`[for="${form.id}-${name}"]`)?.textContent.trim() || name;
        const lines = [];
        for (const [name, value] of data.entries()) {
          if (name === 'message') continue;
          const field = form.elements[name];
          const shown = field?.tagName === 'SELECT' ? field.options[field.selectedIndex].text : value;
          if (String(value).trim()) lines.push(`${label(name)}: ${shown}`);
        }
        lines.push('', String(data.get('message') || ''));
        const subject = `${form.dataset.subject || document.title} — ${data.get('name') || ''}`.trim();
        window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
      });
    });
  }

  /* ---------------------------------------------------------
     12. Small public API (handy for checks in the console)
         LP.setLang('fr') · LP.missingKeys('pt')
     --------------------------------------------------------- */
  function exposeApi() {
    window.LP = {
      setLang: applyLang,
      get lang() { return currentLang; },
      missingKeys(lang) {
        const used = new Set();
        $$('[data-i18n]').forEach((el) => used.add(el.dataset.i18n));
        $$('[data-i18n-html]').forEach((el) => used.add(el.dataset.i18nHtml));
        $$('[data-i18n-attr]').forEach((el) => parseAttrSpec(el.dataset.i18nAttr).forEach(([, k]) => used.add(k)));
        return [...used].filter((k) => !(I18N[lang] && k in I18N[lang]));
      }
    };
  }

  /* ---------------------------------------------------------
     INIT
     --------------------------------------------------------- */
  function init() {
    // Page-specific translations (assets/js/pages/*.js) extend the shared ones
    const pageDict = window.PAGE_I18N || {};
    ['en', 'pt', 'fr'].forEach((l) => Object.assign(I18N[l], pageDict[l] || {}));
    I18N.es = harvestSpanish();
    exposeApi();
    initQuoteForms();
    initLinks();
    initProfileImage();
    initLangSwitch();
    initProjects();
    applyLang(detectLang());   // also renders projects
    initReveal();
    initNav();
    initCopyEmail();
    const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
