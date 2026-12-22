/* ==========================================================================
   TAUAN GRAMACHO — GAME HUD INTERACTIVE CONTROLLER
   ========================================================================== */

(() => {
  // ------------------------------------------------------------------------
  // 1. REAL PORTFOLIO DATA (Tauan Gramacho)
  // ------------------------------------------------------------------------
  const LOG_ENTRIES = [
    {
      id: "atual-pleno",
      pillLabel: "ATUAL · PLENO",
      title: "ENTRADA: DESENVOLVEDOR DE SOFTWARE PLENO — SOFTWARE, DADOS & IA",
      shortTitle: "LOG: DEV. DE SOFTWARE PLENO — ATUAL",
      date: "SET 2026 - ATUAL",
      location: "SALVADOR, BA · ENGENHARIA DE SOFTWARE & DADOS",
      status: "EM ATUAÇÃO · FORWARD DEPLOYED · FULL STACK, DADOS & IA",
      cards: [
        {
          heading: "LIDERANÇA TÉCNICA END-TO-END",
          body: "CONSTRUÇÃO DO ZERO DE SISTEMAS CORPORATIVOS E PARA SETOR PÚBLICO, DO LEVANTAMENTO DE REQUISITOS ATÉ TESTES, IMPLANTAÇÃO E APRESENTAÇÃO EM PRODUÇÃO."
        },
        {
          heading: "PLATAFORMAS WEB & IA",
          body: "DESENVOLVIMENTO FULL STACK DE SISTEMAS DE GESTÃO E CRM INTEGRADOS A ASSISTENTES DE IA COM NEXT.JS, REACT, TYPESCRIPT, NODE.JS E POSTGRESQL."
        },
        {
          heading: "DADOS, MASHUPS & SERVICE DESK",
          body: "PRODUÇÃO DE MASHUPS DE DADOS INTERATIVOS EM QLIK COM FRONT-END EM REACT E IMPLANTAÇÃO DE SOLUÇÕES DE GESTÃO DE CHAMADOS BASEADAS EM GLPI."
        },
        {
          heading: "ARQUITETURA, RBAC & QUALIDADE",
          body: "IMPLEMENTAÇÃO DE CONTROLE DE ACESSO POR PERFIS (RBAC), APIS REST, FLUXO DE BRANCHES, PULL REQUESTS, CODE REVIEWS E EVOLUÇÃO CONTÍNUA."
        }
      ]
    },
    {
      id: "coelba",
      pillLabel: "COELBA COI",
      title: "ENTRADA: ANALISTA DE DADOS / ENG. DE SOFTWARE — NEOENERGIA COELBA COI",
      shortTitle: "LOG: DADOS & SOFTWARE — NEOENERGIA COELBA COI",
      date: "MAI 2025 - ABR 2026",
      location: "NEOENERGIA COELBA COI · SALVADOR, BA",
      status: "CONCLUÍDO · DADOS, ETL, POWER BI & TURNOLOG",
      cards: [
        {
          heading: "DASHBOARDS & SUPERVISÃO",
          body: "DESENVOLVIMENTO DE DASHBOARDS INTERATIVOS EM POWER BI E ANÁLISE DE DADOS DE SISTEMAS DE CONTROLE COMO SAGE E IBERBASE/COELBASE."
        },
        {
          heading: "ENGENHARIA DE DADOS & ETL",
          body: "CONSTRUÇÃO DE ROTINAS DE ETL E INTEGRAÇÃO UTILIZANDO SQL E PYTHON, ELEVANDO CONSISTÊNCIA, CONFIABILIDADE E DISPONIBILIDADE DAS INFORMAÇÕES."
        },
        {
          heading: "CONCEPÇÃO DO TURNOLOG",
          body: "CRIAÇÃO DO SISTEMA INTERNO TURNOLOG PARA ESTRUTURAR PASSAGENS DE TURNO OPERACIONAIS, CENTRALIZANDO REGISTROS, PENDÊNCIAS E OCORRÊNCIAS."
        },
        {
          heading: "AUTOMAÇÃO & IMPACTO",
          body: "AUTOMATIZAÇÃO DE RELATÓRIOS E ROTINAS COM POWER AUTOMATE, TRANSFORMANDO DADOS DISPERSOS EM FLUXOS PADRONIZADOS PARA DECISÃO."
        }
      ]
    },
    {
      id: "jdr",
      pillLabel: "JDR · TI & BI",
      title: "ENTRADA: ANALISTA DE TI — JDR",
      shortTitle: "LOG: ANALISTA DE TI — JDR",
      date: "JAN 2024 - MAR 2025",
      location: "JDR · SALVADOR, BA",
      status: "CONCLUÍDO · BI, INFRAESTRUTURA & GESTÃO DE TI",
      cards: [
        {
          heading: "BI & NEGÓCIO (POWER BI + QLIKVIEW)",
          body: "DESENVOLVIMENTO DE INDICADORES EM POWER BI E ANÁLISE DE DADOS EM QLIKVIEW PARA MONITORAR PERFORMANCE OPERACIONAL E RENTABILIDADE."
        },
        {
          heading: "GESTÃO & PROJETOS INTERNOS",
          body: "PARTICIPAÇÃO EM LEVANTAMENTO DE REQUISITOS, PROJETOS INTERNOS, DOCUMENTAÇÃO TÉCNICA, SEGURANÇA DA INFORMAÇÃO E SUPORTE À IMPLANTAÇÃO."
        },
        {
          heading: "SERVIDORES & VIRTUALIZAÇÃO",
          body: "ADMINISTRAÇÃO DE ACTIVE DIRECTORY, WINDOWS SERVER, FILE SERVER, PRINT SERVER, VMWARE E RAID EM AMBIENTE CORPORATIVO."
        },
        {
          heading: "REDES & TROUBLESHOOTING",
          body: "DIAGNÓSTICO E RESOLUÇÃO DE INCIDENTES ENVOLVENDO SISTEMAS, CONECTIVIDADE, REDES LAN/WAN/WI-FI E SERVIÇOS DE TELECOM."
        }
      ]
    },
    {
      id: "medkey",
      pillLabel: "MEDKEY · DEV",
      title: "ENTRADA: ESTAGIÁRIO FRONT-END / FULLSTACK — MEDKEY",
      shortTitle: "LOG: DEV. FRONT-END / FULLSTACK — MEDKEY",
      date: "MAI 2022 - MAI 2024",
      location: "MEDKEY · SALVADOR, BA",
      status: "CONCLUÍDO · SISTEMAS WEB & APIS",
      cards: [
        {
          heading: "MEDKEY WEB (ZEND)",
          body: "MANUTENÇÃO E REFATORAÇÃO DO SISTEMA MEDKEY WEB UTILIZANDO ZEND, ELEVANDO A QUALIDADE E MANUTENIBILIDADE DO CÓDIGO EM PRODUÇÃO."
        },
        {
          heading: "PLATAFORMA MEDGOV",
          body: "CONTRIBUIÇÃO NO DESENVOLVIMENTO DO MEDGOV, PLATAFORMA DE SAÚDE CONSTRUÍDA COM LARAVEL, NUXT 3, TAILWIND CSS, JAVASCRIPT, FIGMA E APIS."
        },
        {
          heading: "INTERFACES & COMPONENTES",
          body: "DESENVOLVIMENTO DE INTERFACES WEB, COMPONENTES REUTILIZÁVEIS, INTEGRAÇÃO COM APIS E MELHORIAS DE EXPERIÊNCIA DO USUÁRIO."
        },
        {
          heading: "BACKEND JAVA & APIS",
          body: "SUPORTE A FUNCIONALIDADES BACKEND COM JAVA E TAREFAS RELACIONADAS A APIS EM CICLO REAL DE ENGENHARIA DE SOFTWARE."
        }
      ]
    },
    {
      id: "sesi",
      pillLabel: "SESI · DOCÊNCIA",
      title: "ENTRADA: PROFESSOR DE LÓGICA DE PROGRAMAÇÃO — SESI",
      shortTitle: "LOG: PROFESSOR DE LÓGICA — SESI",
      date: "JUN 2023 - DEZ 2023",
      location: "SESI · SALVADOR, BA",
      status: "CONCLUÍDO · DOCÊNCIA & MENTORIA",
      cards: [
        {
          heading: "AULAS & DIDÁTICA",
          body: "PLANEJAMENTO E MINISTRAÇÃO DE AULAS DE LÓGICA DE PROGRAMAÇÃO PARA TURMAS DE NÍVEL BÁSICO E INTERMEDIÁRIO."
        },
        {
          heading: "FUNDAMENTOS",
          body: "ENSINO DE ALGORITMOS, VARIÁVEIS, ESTRUTURAS CONDICIONAIS, ESTRUTURAS DE REPETIÇÃO E FUNDAMENTOS DE PROGRAMAÇÃO."
        },
        {
          heading: "PRÁTICA EM PORTUGOL, PYTHON E JAVA",
          body: "APLICAÇÃO DE EXERCÍCIOS PRÁTICOS E PEQUENOS PROJETOS UTILIZANDO PORTUGOL, PYTHON E JAVA."
        },
        {
          heading: "LEGADO",
          body: "DESENVOLVIMENTO DE COMUNICAÇÃO TÉCNICA CLARA E CAPACIDADE DE APRESENTAÇÃO PARA PÚBLICOS TÉCNICOS E DE NEGÓCIO."
        }
      ]
    },
    {
      id: "ucsal",
      pillLabel: "UCSAL · BACHAREL",
      title: "ENTRADA: BACHARELADO EM ENGENHARIA DE SOFTWARE — UCSAL",
      shortTitle: "LOG: FORMAÇÃO — ENG. DE SOFTWARE (UCSAL)",
      date: "AGO 2022 - DEZ 2026",
      location: "UNIVERSIDADE CATÓLICA DO SALVADOR · SALVADOR, BA",
      status: "GRADUADO · ENGENHEIRO DE SOFTWARE",
      cards: [
        {
          heading: "GRADUAÇÃO",
          body: "BACHARELADO EM ENGENHARIA DE SOFTWARE PELA UNIVERSIDADE CATÓLICA DO SALVADOR (UCSAL), COM FOCO EM SISTEMAS WEB, DADOS E ARQUITETURA."
        },
        {
          heading: "PRINCIPAIS ÁREAS",
          body: "ENGENHARIA DE SOFTWARE, BANCO DE DADOS, SISTEMAS WEB, ANÁLISE DE DADOS, INFRAESTRUTURA, SEGURANÇA DA INFORMAÇÃO E INTEGRAÇÃO."
        },
        {
          heading: "PREMIAÇÕES ACADÊMICAS",
          body: "1º LUGAR EM MARATONA DE PROGRAMAÇÃO E 2º LUGAR EM COMPETIÇÃO DE PROTOTIPAGEM DE SOFTWARE NA UCSAL."
        },
        {
          heading: "IDIOMAS & CURSOS",
          body: "PORTUGUÊS NATIVO E INGLÊS B1 INTERMEDIÁRIO (EF SET 46/100), ALÉM DE CURSOS EM AWS, REACT, PYTHON E CIBERSEGURANÇA."
        }
      ]
    }
  ];

  const ACHIEVEMENTS = [
    {
      id: "tech-lead-end2end",
      rarity: "legendary",
      rarityLabel: "LEGENDARY",
      status: "achieved",
      badge: "assets/hud/badge-legendary.png",
      title: "LIDERANÇA TÉCNICA END-TO-END EM PRODUÇÃO",
      description: "CONDUÇÃO TÉCNICA COMPLETA DE SISTEMAS FULL STACK, PLATAFORMAS COM RBAC, SOLUÇÕES INTEGRANDO IA E PRODUTOS DE DADOS DO ZERO À PRODUÇÃO.",
      date: "CONQUISTADO · ENGENHARIA DE SOFTWARE"
    },
    {
      id: "maratona",
      rarity: "legendary",
      rarityLabel: "LEGENDARY",
      status: "achieved",
      badge: "assets/hud/badge-epic-1.png",
      title: "1º LUGAR — MARATONA DE PROGRAMAÇÃO",
      description: "PRIMEIRO COLOCADO NA MARATONA DE PROGRAMAÇÃO DE ENGENHARIA DE SOFTWARE NA UCSAL.",
      date: "CONQUISTADO · UCSAL"
    },
    {
      id: "prototipagem",
      rarity: "epic",
      rarityLabel: "EPIC",
      status: "achieved",
      badge: "assets/hud/badge-epic-2.png",
      title: "2º LUGAR — PROTOTIPAGEM DE SOFTWARE",
      description: "SEGUNDO LUGAR EM COMPETIÇÃO DE PROTOTIPAGEM DE SOFTWARE PROMOVIDA PELA UCSAL.",
      date: "CONQUISTADO · UCSAL"
    },
    {
      id: "turnolog",
      rarity: "epic",
      rarityLabel: "EPIC",
      status: "achieved",
      badge: "assets/hud/badge-rare.png",
      title: "CONCEPÇÃO DO TURNOLOG — NEOENERGIA COELBA",
      description: "IDEALIZAÇÃO E DESENVOLVIMENTO DE SISTEMA INTERNO PARA PASSAGENS DE TURNO NO COI, ALÉM DE DASHBOARDS POWER BI E ETLS SQL/PYTHON.",
      date: "CONQUISTADO · COI COELBA"
    },
    {
      id: "ucsal-grad",
      rarity: "epic",
      rarityLabel: "EPIC",
      status: "achieved",
      badge: "assets/hud/badge-uncommon.png",
      title: "ENGENHEIRO DE SOFTWARE — UCSAL",
      description: "BACHAREL EM ENGENHARIA DE SOFTWARE PELA UCSAL E CERTIFICAÇÃO DE INGLÊS B1 EF SET (46/100).",
      date: "CONQUISTADO · GRADUAÇÃO"
    },
    {
      id: "ai-cloud",
      rarity: "rare",
      rarityLabel: "RARE",
      status: "in-progress",
      badge: "assets/hud/badge-rare.png",
      title: "ARQUITETURA IA, LLMS & CLOUD AWS",
      description: "EVOLUÇÃO CONTÍNUA EM ASSISTENTES COM LLMS, ARQUITETURA CLOUD AWS, GO, DOCKER E SEGURANÇA OFENSIVA.",
      date: "EM EVOLUÇÃO CONTÍNUA"
    }
  ];

  const PROJECTS = [
    {
      id: "codenityForja",
      shortLabel: "01 · CODENITY FORJA",
      name: "CODENITY FORJA",
      subtitle: "PLATAFORMA IA · BUN + REACT 19 + DOCKER + DBOS",
      published: "PROJETO EM DESTAQUE · GITHUB",
      url: "https://github.com/TauanGramacho/codenity-forja",
      art: "assets/hud/proj-forja.jpg",
      brief: "PLATAFORMA QUE CRIA SISTEMAS COM IA A PARTIR DE CONVERSA, ISOLANDO CADA PROJETO EM SEU PRÓPRIO CONTÊINER DOCKER.",
      description:
        "O USUÁRIO DESCREVE O SISTEMA EM UMA CONVERSA E A IA GERA O BANCO DE DADOS, A API E AS TELAS A PARTIR DE UMA BASE PRÓPRIA (ALICERCE). CADA PROJETO GERADO RODA ISOLADO EM SEU PRÓPRIO CONTÊINER DOCKER COM ENDEREÇO PRÓPRIO, CONSTRUÍDO COM TYPESCRIPT, BUN, REACT 19, TANSTACK, SHADCN/UI, ZOD, IMMUDB E POSTGRES COM DBOS.",
      stack: ["TypeScript", "Bun", "React 19", "TanStack", "Tailwind CSS", "shadcn/ui", "Zod", "immudb", "Postgres + DBOS", "Docker", "GitHub Actions"],
      path: "/PROJECTS/CODENITY-FORJA",
      files: [
        { name: "APPS/API/", meta: "AGENTE IA & CONTAINERS DOCKER" },
        { name: "APPS/WEB/", meta: "REACT 19 · TANSTACK · SHADCN/UI" },
        { name: "PACKAGES/DB & AUTH/", meta: "IMMUDB · POSTGRES DBOS · 2FA" },
        { name: "DOCKER-COMPOSE.YML", meta: "AMBIENTE ISOLADO POR PROJETO" }
      ]
    },
    {
      id: "orbeCrm",
      shortLabel: "02 · ORBE CRM",
      name: "ORBE CRM",
      subtitle: "CUSTOMER SUCCESS · BUN + REACT 19 + IMMUDB + DBOS",
      published: "PROJETO EM DESTAQUE · GITHUB",
      url: "https://github.com/TauanGramacho/orbe-crm",
      art: "assets/hud/proj-orbe.jpg",
      brief: "CRM DE SUCESSO DO CLIENTE DO ONBOARDING À RENOVAÇÃO COM JORNADA, SAÚDE DA CARTEIRA, ALERTAS E HISTÓRICO IMUTÁVEL.",
      description:
        "ACOMPANHAMENTO COMPLETO DA CARTEIRA DO ONBOARDING À RENOVAÇÃO: JORNADA POR FASE, SAÚDE DA CARTEIRA, REGISTRO DE INTERAÇÕES COM PRÓXIMA AÇÃO E PRAZO, ALERTAS DE CLIENTES SEM CONTATO OU PERTO DE RENOVAR, PAINEL DE INDICADORES E HISTÓRICO IMUTÁVEL DE CADA ALTERAÇÃO COM IMMUDB E POSTGRES + DBOS.",
      stack: ["TypeScript", "Bun", "React 19", "Vite", "TanStack", "Tailwind CSS", "shadcn/ui", "Zod", "immudb", "Postgres + DBOS", "Docker"],
      path: "/PROJECTS/ORBE-CRM",
      files: [
        { name: "APPS/WEB/", meta: "PAINEL · CARTEIRA · JORNADA" },
        { name: "APPS/API/", meta: "INTERAÇÕES · ALERTAS · CARGA" },
        { name: "PACKAGES/DB/", meta: "AUDITORIA IMUTÁVEL IMMUDB" },
        { name: "PACKAGES/SHARED/", meta: "SCHEMAS ZOD COMPARTILHADOS" }
      ]
    },
    {
      id: "farolHelpdesk",
      shortLabel: "03 · FAROL HELPDESK",
      name: "FAROL HELPDESK",
      subtitle: "SERVICE DESK & IA · BUN + REACT 19 + SLA + IMMUDB",
      published: "PROJETO EM DESTAQUE · GITHUB",
      url: "https://github.com/TauanGramacho/farol-helpdesk",
      art: "assets/hud/proj-farol.jpg",
      brief: "CENTRAL DE CHAMADOS ESTILO GLPI COM CHAT INTERNO, SLA EM HORÁRIO ÚTIL, QUADRO DE FILAS, BASE DE CONHECIMENTO E TRIAGEM COM IA.",
      description:
        "SISTEMA ESTILO GLPI EM QUE CLIENTES ABREM CHAMADOS E A EQUIPE ATENDE POR CHAT DENTRO DO CHAMADO COM ANEXOS E RESPOSTAS PRONTAS. CONTA COM PRIORIDADE CALCULADA PELA URGÊNCIA, SLA COM AVISOS ANTES DE ESTOURAR, FILAS EM LISTA E QUADRO, BASE DE CONHECIMENTO, INDICADORES CSV, 4 PERFIS RBAC E CLASSIFICAÇÃO COM IA.",
      stack: ["TypeScript", "Bun", "React 19", "TanStack", "Tailwind CSS", "shadcn/ui", "Zod", "immudb", "Postgres + DBOS", "Classificação IA", "Docker"],
      path: "/PROJECTS/FAROL-HELPDESK",
      files: [
        { name: "APPS/WEB/", meta: "CHAT · FILA & QUADRO · BASE" },
        { name: "APPS/API/", meta: "CÁLCULO SLA · RBAC · TRIAGEM IA" },
        { name: "PACKAGES/DB/", meta: "IMMUDB & TAREFAS DURÁVEIS DBOS" },
        { name: "DOCS/HELPDESK.MD", meta: "REGRAS DE ATENDIMENTO & CSV" }
      ]
    },
    {
      id: "safeRoad",
      shortLabel: "04 · SAFEROAD",
      name: "SAFEROAD",
      subtitle: "IA & VISÃO COMPUTACIONAL · PYTHON + YOLO11 + TYPEDB",
      published: "PROJETO EM DESTAQUE · GITHUB",
      url: "https://github.com/TauanGramacho/SafeRoad-Project",
      art: "assets/hud/proj-saferoad.jpg",
      brief: "SISTEMA DE VISÃO COMPUTACIONAL COM YOLO11 EM CENAS DE TRÂNSITO (BDD100K) INTEGRADO A BASE DE CONHECIMENTO EM TYPEDB.",
      description:
        "PROJETO DE PESQUISA E PROVA DE CONCEITO COMBINANDO DETECÇÃO DE ENTIDADES DE TRÂNSITO COM YOLO11 (ULTRALYTICS, PYTHON, AVALIAÇÃO IOU/F1/MAP NO BDD100K) E RACIOCÍNIO EM GRAFO DE CONHECIMENTO COM TYPEDB / TYPEQL E DOCKER.",
      stack: ["Python", "YOLO11", "Ultralytics", "TypeDB", "TypeQL", "NumPy", "Docker"],
      path: "/PROJECTS/SAFEROAD-PROJECT",
      files: [
        { name: "POC-VISAO/EXECUTAR.PY", meta: "PIPELINE YOLO11 · BDD100K" },
        { name: "POC-VISAO/AVALIACAO.PY", meta: "MÉTRICAS IOU · F1 · MAP" },
        { name: "POC-CONHECIMENTO/SCHEMA.TQL", meta: "ONTOLOGIA TYPEDB" },
        { name: "POC-CONHECIMENTO/COMPOSE.YAML", meta: "DOCKER & VERIFICAÇÃO" }
      ]
    },
    {
      id: "playTransfer",
      shortLabel: "05 · PLAYTRANSFER",
      name: "PLAYTRANSFER",
      subtitle: "INTEGRAÇÃO · PYTHON + FLASK + OAUTH + DOCKER",
      published: "PROJETO SELECIONADO · GITHUB",
      url: "https://github.com/TauanGramacho/playTransfer",
      art: "assets/hud/proj-playtransfer.jpg",
      brief: "PLATAFORMA DE TRANSFERÊNCIA DE PLAYLISTS ENTRE SERVIÇOS DE MÚSICA VIA PYTHON, APIS E OAUTH.",
      description:
        "PLATAFORMA DE TRANSFERÊNCIA DE PLAYLISTS ENTRE SERVIÇOS DE MÚSICA UTILIZANDO PYTHON, FLASK, JAVASCRIPT, APIS EXTERNAS, FLUXOS OAUTH, DOCKER E DEPLOY NA FLY.IO.",
      stack: ["Python", "Flask", "JavaScript", "OAuth", "REST APIs", "Docker", "Fly.io"],
      path: "/PROJECTS/PLAYTRANSFER",
      files: [
        { name: "APP_FLASK.PY", meta: "ROTAS & ORQUESTRAÇÃO" },
        { name: "OAUTH_CONNECTOR.PY", meta: "AUTENTICAÇÃO APIS" },
        { name: "PLAYLIST_SYNC.JS", meta: "FRONTEND INTERATIVO" },
        { name: "DOCKERFILE", meta: "CONTAINER & FLY.IO" }
      ]
    },
    {
      id: "fighthub",
      shortLabel: "06 · FIGHTHUB",
      name: "FIGHTHUB",
      subtitle: "FULL STACK · REACT + TYPESCRIPT + SUPABASE",
      published: "PROJETO SELECIONADO · GITHUB",
      url: "https://github.com/TauanGramacho/fightHub",
      art: "assets/hud/proj-fighthub.jpg",
      brief: "PLATAFORMA DE ESPORTES DE COMBATE COM PERFIS DE ATLETAS, EQUIPES, EVENTOS E RANKINGS.",
      description:
        "PLATAFORMA DE ESPORTES DE COMBATE COM PERFIS DE ATLETAS, EQUIPES, EVENTOS, RANKINGS E AUTENTICAÇÃO USANDO REACT, TYPESCRIPT, SUPABASE, POSTGRESQL, NODE.JS E VERCEL.",
      stack: ["React", "TypeScript", "Supabase", "PostgreSQL", "Node.js", "Vercel"],
      path: "/PROJECTS/FIGHTHUB",
      files: [
        { name: "ATHLETE_PROFILES.TSX", meta: "PERFIS & RANKINGS" },
        { name: "SUPABASE_AUTH.TS", meta: "AUTENTICAÇÃO & SESSÃO" },
        { name: "POSTGRES_SCHEMA.SQL", meta: "MODELAGEM RELACIONAL" },
        { name: "VERCEL_DEPLOY.JSON", meta: "DEPLOY PRODUÇÃO" }
      ]
    },
    {
      id: "passadorDeTurno",
      shortLabel: "07 · PASSADOR TURNO",
      name: "PASSADOR DE TURNO",
      subtitle: "OPERAÇÃO · REACT + NODE.JS + POSTGRESQL",
      published: "PROJETO SELECIONADO · GITHUB",
      url: "https://github.com/TauanGramacho/passadorDeTurno",
      art: "assets/hud/proj-turnolog.jpg",
      brief: "SISTEMA DE PASSAGEM DE TURNO OPERACIONAL COM REGISTROS ESTRUTURADOS, PENDÊNCIAS E OCORRÊNCIAS.",
      description:
        "SISTEMA DE PASSAGEM DE TURNO OPERACIONAL COM REGISTROS ESTRUTURADOS, PENDÊNCIAS, OCORRÊNCIAS, EXPORTAÇÃO PDF/XLSX E COMUNICAÇÃO ENTRE EQUIPES COM REACT E NODE.JS.",
      stack: ["React", "Node.js", "Express", "PostgreSQL", "bcrypt", "jsPDF", "XLSX"],
      path: "/PROJECTS/PASSADOR-DE-TURNO",
      files: [
        { name: "API_EXPRESS_ROUTES.JS", meta: "REST API · NODE.JS" },
        { name: "AUTH_BCRYPT.JS", meta: "SEGURANÇA & HASH" },
        { name: "REPORT_EXPORT.JS", meta: "PDF & PLANILHAS XLSX" },
        { name: "OPERACAO_DB.SQL", meta: "POSTGRESQL" }
      ]
    },
    {
      id: "sirep",
      shortLabel: "08 · SIREP",
      name: "SIREP",
      subtitle: "REDE ELÉTRICA · HTML5 + CSS3 + JAVASCRIPT",
      published: "PROJETO SELECIONADO · GITHUB",
      url: "https://github.com/TauanGramacho/sirep",
      art: "assets/hud/proj-sirep.jpg",
      brief: "SISTEMA INTEGRADO DE RASTREAMENTO DE EQUIPAMENTOS DE REDE ELÉTRICA (BANCOS DE CAPACITORES, CHAVES E ALIMENTADORES).",
      description:
        "APLICAÇÃO WEB PARA ACOMPANHAR EQUIPAMENTOS DE REDE ELÉTRICA COM LOGIN, PAINEL DE BUSCA E FILTROS POR CÓDIGO, TIPO, PROJETO, ALIMENTADOR, STATUS E PERÍODO, EDIÇÃO E PÁGINA DE DETALHES COM RASTREAMENTO, MANUTENÇÕES, HISTÓRICO E DOCUMENTOS.",
      stack: ["HTML5", "CSS3", "JavaScript", "Figma Flow", "UI Responsiva"],
      path: "/PROJECTS/SIREP",
      files: [
        { name: "INDEX.HTML", meta: "LOGIN & PAINEL DE FILTROS" },
        { name: "STYLES.CSS", meta: "INTERFACE RESPONSIVA FIGMA" },
        { name: "INTERACTIONS.JS", meta: "RASTREAMENTO & HISTÓRICO" },
        { name: "ASSETS_PACK/", meta: "DOCUMENTOS & MANUTENÇÕES" }
      ]
    }
  ];

  const STACK_DOMAINS = [
    {
      id: "linguagens",
      title: "LINGUAGENS",
      subtitle: "TS · JS · JAVA · PYTHON · SQL · PHP · GO",
      art: "assets/hud/stack-art-1.jpg",
      items: ["TypeScript", "JavaScript", "Java", "Python", "SQL", "HTML5", "CSS3", "PHP", "Go"]
    },
    {
      id: "web",
      title: "FRONT, BACK & APIS",
      subtitle: "REACT 19 · BUN · TANSTACK · SPRING BOOT · NEXT.JS",
      art: "assets/hud/stack-art-2.jpg",
      items: ["React 19", "Bun", "TanStack (Query, Router, Table)", "Next.js", "Vite", "Tailwind CSS", "shadcn/ui", "Zod", "Java Spring Boot", "Maven", "Node.js", "Express", "Laravel", "Nuxt 3", "Better Auth", "Okta SSO", "APIs REST"]
    },
    {
      id: "dados",
      title: "DADOS, BI & QLIK",
      subtitle: "POWER BI · QLIK SENSE/VIEW · DAX · ETL",
      art: "assets/hud/stack-art-3.jpg",
      items: ["Power BI", "QlikView", "Qlik Sense", "Mashups Qlik", "DAX", "Power Query", "ETL", "Validação de Dados", "Automação Python", "Power Automate", "Power Apps"]
    },
    {
      id: "ia",
      title: "IA & LLMS",
      subtitle: "GEMINI API · AGENTES & CHATBOTS · YOLO11",
      art: "assets/hud/stack-art-4.jpg",
      items: ["Gemini API (LLMs)", "Assistentes & Chatbots IA", "Geração de Sistemas com IA", "Prompt Design", "Respostas Embasadas em APIs", "Revisão Humana", "YOLO11 / Visão Computacional"]
    },
    {
      id: "banco",
      title: "BANCO, DBOS & CLOUD",
      subtitle: "POSTGRES · IMMUDB · DBOS · DRIZZLE · DOCKER",
      art: "assets/hud/stack-art-5.jpg",
      items: ["PostgreSQL", "immudb", "Postgres + DBOS", "Drizzle ORM", "Neon", "Supabase", "SQL Server", "TypeDB", "Docker", "GitHub Actions (CI)", "AWS", "Vercel", "Fly.io", "Microsoft Azure"]
    },
    {
      id: "infra",
      title: "INFRA & ENTREGA",
      subtitle: "LINUX · AD · VMWARE · GLPI · SAILPOINT · GIT",
      art: "assets/hud/stack-art-6.jpg",
      items: ["Git", "GitHub", "Code Review & PRs", "Linux", "Windows Server", "Active Directory", "VMware", "RAID", "Redes LAN/WAN/Wi-Fi", "ITIL", "GLPI", "SailPoint", "Postman", "Figma"]
    }
  ];

  const TYPING_PHRASES = [
    "FORWARD DEPLOYED ENGINEER · SOFTWARE, DADOS, IA E ENTREGA END-TO-END.",
    "TYPESCRIPT, REACT, NEXT.JS, NODE.JS, PYTHON, SQL, LLMS, POWER BI E QLIK.",
    "SOFTWARE BOM É O QUE RESOLVE O PROBLEMA REAL DO CLIENTE EM PRODUÇÃO."
  ];

  const HUE_PRESETS = {
    0: "CRIMSON",
    30: "AMBER",
    60: "SOLAR",
    120: "MATRIX",
    180: "CYBER CYAN",
    210: "COBALT",
    270: "NEON VIOLET",
    315: "MAGENTA"
  };

  const VIEW_TO_HASH = {
    beginning: "#inicio",
    logs: "#trajetoria",
    achievements: "#conquistas",
    creations: "#projetos",
    stack: "#stack",
    about: "#sobre"
  };

  const HASH_TO_VIEW = {
    "#hud": "beginning",
    "#inicio": "beginning",
    "#sobre": "about",
    "#trajetoria": "logs",
    "#conquistas": "achievements",
    "#projetos": "creations",
    "#stack": "stack"
  };

  // ------------------------------------------------------------------------
  // 2. STATE
  // ------------------------------------------------------------------------
  const state = {
    activeView: "beginning",
    activeLogId: LOG_ENTRIES[0].id,
    projectIndex: 0,
    isSingleProjectOpen: false,
    selectedStackId: STACK_DOMAINS[0].id,
    sfxEnabled: true,
    ambientEnabled: false,
    activeModal: null,
    drawerOpen: false,
    visual: {
      hue: 0,
      size: 100,
      text: 100
    },
    savedVisual: {
      hue: 0,
      size: 100,
      text: 100
    }
  };

  // ------------------------------------------------------------------------
  // 3. WEB AUDIO SYNTH (Subtle Sci-Fi UI Sounds)
  // ------------------------------------------------------------------------
  let audioCtx = null;
  let ambientGain = null;
  let ambientOsc = null;

  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        audioCtx = new Ctx();
      }
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playSfx(type = "click") {
    if (!state.sfxEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === "enter") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.14);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.19);
    } else if (type === "xp") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(540, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.1);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.start(now);
      osc.stop(now + 0.15);
    } else {
      osc.type = "square";
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(260, now + 0.045);
      gain.gain.setValueAtTime(0.024, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      osc.start(now);
      osc.stop(now + 0.06);
    }
  }

  function toggleAmbientAudio(enable) {
    state.ambientEnabled = enable;
    const ctx = ensureAudio();
    if (!ctx) return;

    if (enable) {
      if (!ambientOsc) {
        ambientOsc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        ambientGain = ctx.createGain();
        ambientOsc.type = "sawtooth";
        ambientOsc.frequency.value = 55;
        filter.type = "lowpass";
        filter.frequency.value = 180;
        ambientGain.gain.value = 0.018;
        ambientOsc.connect(filter);
        filter.connect(ambientGain);
        ambientGain.connect(ctx.destination);
        ambientOsc.start();
      } else if (ambientGain) {
        ambientGain.gain.setTargetAtTime(0.018, ctx.currentTime, 0.2);
      }
    } else if (ambientGain) {
      ambientGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.2);
    }
  }

  // ------------------------------------------------------------------------
  // 4. DOM REFERENCES
  // ------------------------------------------------------------------------
  const introScreen = document.getElementById("intro-screen");
  const enterSystemBtn = document.getElementById("enter-system-btn");
  const hudStage = document.getElementById("hud-stage");
  const typedStatus = document.getElementById("typed-status");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawerClose = document.getElementById("mobile-drawer-close");
  const mobileDrawerBackdrop = document.getElementById("mobile-drawer-backdrop");
  const sidebarLeft = document.getElementById("hud-sidebar-left");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const hudToast = document.getElementById("hud-toast");

  // ------------------------------------------------------------------------
  // 5. TOAST HELPER
  // ------------------------------------------------------------------------
  let toastTimer = null;
  function showToast(msg) {
    if (!hudToast) return;
    hudToast.textContent = msg;
    hudToast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      hudToast.hidden = true;
    }, 2800);
  }

  // ------------------------------------------------------------------------
  // 6. MOBILE SLIDE-OVER DRAWER HELPERS
  // ------------------------------------------------------------------------
  function setMobileDrawer(open) {
    state.drawerOpen = Boolean(open);
    if (sidebarLeft) {
      sidebarLeft.classList.toggle("is-open", state.drawerOpen);
    }
    if (mobileDrawerBackdrop) {
      mobileDrawerBackdrop.hidden = !state.drawerOpen;
    }
    if (mobileMenuBtn) {
      mobileMenuBtn.setAttribute("aria-expanded", String(state.drawerOpen));
    }
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => {
      setMobileDrawer(!state.drawerOpen);
      playSfx("click");
    });
  }

  if (mobileDrawerClose) {
    mobileDrawerClose.addEventListener("click", () => {
      setMobileDrawer(false);
      playSfx("click");
    });
  }

  if (mobileDrawerBackdrop) {
    mobileDrawerBackdrop.addEventListener("click", () => {
      setMobileDrawer(false);
    });
  }

  // ------------------------------------------------------------------------
  // 7. INTRO SCREEN & SYSTEM ENTRY / REPLAY
  // ------------------------------------------------------------------------
  function enterSystem(silent = false, updateHash = true) {
    if (!introScreen || introScreen.classList.contains("is-hidden")) return;
    introScreen.classList.add("is-hidden");
    document.body.classList.remove("intro-active");
    if (updateHash && VIEW_TO_HASH[state.activeView]) {
      try {
        history.replaceState(null, "", VIEW_TO_HASH[state.activeView]);
      } catch {
        // ignore history restrictions
      }
    }
    if (!silent) {
      playSfx("enter");
    }
  }

  function showIntroScreen() {
    closeModal(true);
    setMobileDrawer(false);
    if (!introScreen) return;
    introScreen.classList.remove("is-hidden");
    introScreen.scrollTop = 0;
    document.body.classList.add("intro-active");
    try {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch {
      // ignore history restrictions
    }
    playSfx("enter");
  }

  if (enterSystemBtn) {
    enterSystemBtn.addEventListener("click", () => enterSystem(false));
  }

  document.querySelectorAll("[data-enter-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetView = btn.dataset.enterView || "beginning";
      enterSystem(false, false);
      switchView(targetView, false, true);
    });
  });

  document.querySelectorAll("[data-enter-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetModal = btn.dataset.enterModal;
      enterSystem(true, true);
      if (targetModal) {
        openModal(targetModal);
      }
    });
  });

  document.querySelectorAll("[data-replay-intro]").forEach((btn) => {
    btn.addEventListener("click", showIntroScreen);
  });

  // Deep-link hash support (e.g. #projetos, #trajetoria, #hud)
  const initialHash = window.location.hash ? window.location.hash.toLowerCase() : "";
  if (initialHash && HASH_TO_VIEW[initialHash]) {
    state.activeView = HASH_TO_VIEW[initialHash];
    enterSystem(true, false);
  }

  window.addEventListener("hashchange", () => {
    const nextHash = window.location.hash ? window.location.hash.toLowerCase() : "";
    if (nextHash && HASH_TO_VIEW[nextHash]) {
      enterSystem(true, false);
      switchView(HASH_TO_VIEW[nextHash], false, false);
    }
  });

  // ------------------------------------------------------------------------
  // 8. LIVE CLOCKS (Salvador BRT + Local Time across Desktop & Mobile Drawer)
  // ------------------------------------------------------------------------
  function updateClocks() {
    const now = new Date();
    let brtText = now.toTimeString().slice(0, 5);
    try {
      brtText = new Intl.DateTimeFormat("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "America/Bahia"
      }).format(now);
    } catch {
      // fallback already set
    }

    const localText = new Intl.DateTimeFormat("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(now);

    document.querySelectorAll(".js-clock-server").forEach((el) => {
      el.textContent = brtText;
    });
    document.querySelectorAll(".js-clock-local").forEach((el) => {
      el.textContent = localText;
    });
  }

  updateClocks();
  setInterval(updateClocks, 15000);

  // ------------------------------------------------------------------------
  // 9. TYPED STATUS EFFECT ON HOME VIEW
  // ------------------------------------------------------------------------
  let phraseIdx = 0;
  let charIdx = TYPING_PHRASES[0].length;
  let isDeleting = true;

  function tickTyping() {
    if (!typedStatus) return;
    const current = TYPING_PHRASES[phraseIdx];
    typedStatus.textContent = current.slice(0, charIdx);

    if (!isDeleting && charIdx < current.length) {
      charIdx += 1;
      setTimeout(tickTyping, 36);
      return;
    }

    if (isDeleting && charIdx > 0) {
      charIdx -= 1;
      setTimeout(tickTyping, 20);
      return;
    }

    isDeleting = !isDeleting;
    if (!isDeleting) {
      phraseIdx = (phraseIdx + 1) % TYPING_PHRASES.length;
    }
    setTimeout(tickTyping, isDeleting ? 2400 : 240);
  }
  setTimeout(tickTyping, 2200);

  // ------------------------------------------------------------------------
  // 10. VIEW SWITCHING (Bottom Tabs + Avatar/About)
  // ------------------------------------------------------------------------
  function switchView(viewName, playSound = true, syncHash = true) {
    state.activeView = viewName;
    document.querySelectorAll(".hud-view").forEach((el) => {
      const isMatch = el.dataset.view === viewName;
      el.classList.toggle("is-active", isMatch);
      if (isMatch) {
        el.scrollTop = 0;
      }
    });

    document.querySelectorAll(".nav-tab").forEach((tab) => {
      const active = tab.dataset.navView === viewName;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-current", active ? "page" : "false");
    });

    if (viewName === "creations") {
      showCreationsCarousel();
    }

    setMobileDrawer(false);

    if (syncHash && (!introScreen || introScreen.classList.contains("is-hidden"))) {
      const nextHash = VIEW_TO_HASH[viewName];
      if (nextHash) {
        try {
          history.replaceState(null, "", nextHash);
        } catch {
          // ignore history restrictions
        }
      }
    }

    if (playSound) playSfx("click");
  }

  document.querySelectorAll("[data-nav-view]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      switchView(trigger.dataset.navView, true, true);
    });
  });

  // ------------------------------------------------------------------------
  // 11. DATA LOGS VIEW (Trajetória — Figma 3:186)
  // ------------------------------------------------------------------------
  function selectLogEntry(logId, scrollToTop = false) {
    state.activeLogId = logId;
    playSfx("click");
    renderLogs();

    if (scrollToTop) {
      const logsView = document.querySelector(".hud-view--logs");
      if (logsView && logsView.scrollTop > 80) {
        logsView.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  }

  function renderLogs() {
    const entry = LOG_ENTRIES.find((item) => item.id === state.activeLogId) || LOG_ENTRIES[0];
    const logTitle = document.getElementById("log-title");
    const logDate = document.getElementById("log-date");
    const logLocation = document.getElementById("log-location");
    const logStatus = document.getElementById("log-status");
    const cardsGrid = document.getElementById("log-cards-grid");
    const listEl = document.getElementById("older-logs-list");
    const quickPills = document.getElementById("log-quick-pills");

    if (logTitle) logTitle.textContent = entry.title;
    if (logDate) logDate.textContent = `DATA: ${entry.date}`;
    if (logLocation) logLocation.textContent = entry.location;
    if (logStatus) logStatus.textContent = entry.status;

    if (quickPills) {
      quickPills.innerHTML = LOG_ENTRIES.map(
        (item) => `
        <button
          type="button"
          class="hud-quick-pill ${item.id === entry.id ? "is-active" : ""}"
          data-quick-log-id="${item.id}"
        >
          ${item.pillLabel}
        </button>
      `
      ).join("");

      quickPills.querySelectorAll("[data-quick-log-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectLogEntry(btn.dataset.quickLogId, false);
        });
      });

      const activePill = quickPills.querySelector(".hud-quick-pill.is-active");
      if (activePill && quickPills.scrollWidth > quickPills.clientWidth) {
        activePill.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    }

    if (cardsGrid) {
      cardsGrid.innerHTML = entry.cards
        .map(
          (card) => `
          <article class="log-card">
            <h3>${card.heading}</h3>
            <p>${card.body}</p>
          </article>
        `
        )
        .join("");
    }

    if (listEl) {
      listEl.innerHTML = LOG_ENTRIES.map(
        (item) => `
        <button
          type="button"
          class="older-log-row ${item.id === entry.id ? "is-selected" : ""}"
          data-log-id="${item.id}"
        >
          <span class="older-log-name">${item.shortTitle}</span>
          <span class="older-log-date">DATA: ${item.date}</span>
        </button>
      `
      ).join("");

      listEl.querySelectorAll("[data-log-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectLogEntry(btn.dataset.logId, true);
        });
      });
    }
  }

  // ------------------------------------------------------------------------
  // 12. ACHIEVEMENTS VIEW (Conquistas — Figma 3:641)
  // ------------------------------------------------------------------------
  function renderAchievements() {
    const feed = document.getElementById("ach-feed");
    const countEl = document.getElementById("ach-count");
    const circle = document.getElementById("ach-progress-circle");
    const countAchievedEl = document.getElementById("filter-count-achieved");
    const countProgressEl = document.getElementById("filter-count-progress");
    if (!feed) return;

    const checkedStatuses = Array.from(
      document.querySelectorAll(".ach-filters input[type='checkbox']:checked")
    ).map((cb) => cb.value);

    const totalAchieved = ACHIEVEMENTS.filter((a) => a.status === "achieved").length;
    const totalOngoing = ACHIEVEMENTS.filter((a) => a.status !== "achieved").length;

    if (countAchievedEl) countAchievedEl.textContent = `(${totalAchieved})`;
    if (countProgressEl) countProgressEl.textContent = `(${totalOngoing})`;
    if (countEl) countEl.textContent = `${totalAchieved}/${ACHIEVEMENTS.length}`;

    if (circle) {
      const circumference = 2 * Math.PI * 48;
      const offset = circumference * (1 - totalAchieved / ACHIEVEMENTS.length);
      circle.style.strokeDasharray = String(circumference);
      circle.style.strokeDashoffset = String(offset);
    }

    const achievedItems = ACHIEVEMENTS.filter(
      (a) => a.status === "achieved" && checkedStatuses.includes("achieved")
    );
    const futureItems = ACHIEVEMENTS.filter(
      (a) => a.status !== "achieved" && checkedStatuses.includes(a.status)
    );

    const renderCard = (item) => `
      <article class="ach-card ach-card--${item.rarity} ${item.status !== "achieved" ? "is-ongoing" : ""}">
        <div class="ach-badge-col">
          <img src="${item.badge}" alt="" width="64" height="64" loading="lazy" decoding="async">
          <span class="ach-rarity-bar">${item.rarityLabel}</span>
        </div>
        <div class="ach-content">
          <div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
          </div>
          <span class="ach-date">${item.date}</span>
        </div>
      </article>
    `;

    let html = "";
    if (achievedItems.length) {
      html += `<h3 class="ach-group-title">CONQUISTADAS:</h3>`;
      html += achievedItems.map(renderCard).join("");
    }
    if (futureItems.length) {
      html += `<h3 class="ach-group-title">EM EVOLUÇÃO CONTÍNUA:</h3>`;
      html += futureItems.map(renderCard).join("");
    }
    if (!html) {
      html = `<p class="ach-summary">ATIVE AO MENOS UM FILTRO PARA EXIBIR AS CONQUISTAS.</p>`;
    }

    feed.innerHTML = html;
  }

  document.querySelectorAll(".ach-filters input[type='checkbox']").forEach((cb) => {
    cb.addEventListener("change", () => {
      playSfx("click");
      renderAchievements();
    });
  });

  // ------------------------------------------------------------------------
  // 13. CREATIONS / PROJECTS VIEW (Carousel + Quick Jump + Swipe + Explorer)
  // ------------------------------------------------------------------------
  const carouselView = document.getElementById("creations-carousel-view");
  const singleView = document.getElementById("creation-single-view");

  function showCreationsCarousel() {
    state.isSingleProjectOpen = false;
    if (carouselView) carouselView.hidden = false;
    if (singleView) singleView.hidden = true;
    renderProjectsCarousel();
  }

  function renderProjectsCarousel() {
    const total = PROJECTS.length;
    const idx = ((state.projectIndex % total) + total) % total;
    state.projectIndex = idx;

    const prevProj = PROJECTS[(idx - 1 + total) % total];
    const currProj = PROJECTS[idx];
    const nextProj = PROJECTS[(idx + 1) % total];

    const prevCard = document.getElementById("carousel-prev-card");
    const activeCard = document.getElementById("carousel-active-card");
    const nextCard = document.getElementById("carousel-next-card");
    const detailsEl = document.getElementById("carousel-details");
    const quickPills = document.getElementById("projects-quick-pills");
    const mobileCounter = document.getElementById("carousel-mobile-counter");

    if (mobileCounter) {
      mobileCounter.textContent = `${idx + 1} / ${total} · DESLIZE`;
    }

    if (quickPills) {
      quickPills.innerHTML = PROJECTS.map(
        (proj, i) => `
        <button
          type="button"
          class="hud-quick-pill ${i === idx ? "is-active" : ""}"
          data-proj-index="${i}"
        >
          ${proj.shortLabel}
        </button>
      `
      ).join("");

      quickPills.querySelectorAll("[data-proj-index]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.projectIndex = Number(btn.dataset.projIndex);
          playSfx("click");
          renderProjectsCarousel();
        });
      });

      const activePill = quickPills.querySelector(".hud-quick-pill.is-active");
      if (activePill && quickPills.scrollWidth > quickPills.clientWidth) {
        activePill.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    }

    const renderSideHtml = (p) => `
      <span class="proj-card-meta">${p.published}</span>
      <div class="proj-visual-mock" style="background-image:url('${p.art}'); height: 185px;">
        <span class="proj-visual-title" style="font-size:1.5rem;">${p.name}</span>
        <span class="proj-visual-tags">${p.stack.slice(0, 3).join(" · ")}</span>
      </div>
      <span class="proj-card-meta">${p.subtitle}</span>
    `;

    if (prevCard) prevCard.innerHTML = renderSideHtml(prevProj);
    if (nextCard) nextCard.innerHTML = renderSideHtml(nextProj);

    if (activeCard) {
      activeCard.innerHTML = `
        <img class="corner corner-tl" src="assets/hud/corner-bracket.svg" alt="" width="9" height="9">
        <img class="corner corner-tr" src="assets/hud/corner-bracket.svg" alt="" width="9" height="9">
        <img class="corner corner-bl" src="assets/hud/corner-bracket.svg" alt="" width="9" height="9">
        <img class="corner corner-br" src="assets/hud/corner-bracket.svg" alt="" width="9" height="9">
        <span class="proj-card-meta">${currProj.published}</span>
        <div class="proj-visual-mock" style="background-image:url('${currProj.art}')">
          <span class="proj-visual-badge">${currProj.demoUrl ? "ONLINE + GITHUB" : "DESTAQUE"}</span>
          <span class="proj-visual-title">${currProj.name}</span>
          <span class="proj-visual-tags">${currProj.stack.join(" · ")}</span>
        </div>
        <div class="proj-card-footer">
          <button type="button" class="hud-outline-btn" id="inspect-project-btn">INSPECIONAR</button>
          ${currProj.demoUrl ? `<a class="hud-outline-btn" href="${currProj.demoUrl}" target="_blank" rel="noreferrer">DEMO ↗</a>` : ""}
          <a class="hud-solid-btn" href="${currProj.url}" target="_blank" rel="noreferrer">GITHUB ↗</a>
        </div>
      `;

      const inspectBtn = document.getElementById("inspect-project-btn");
      if (inspectBtn) {
        inspectBtn.addEventListener("click", () => {
          playSfx("click");
          openSingleProject(currProj);
        });
      }
    }

    if (detailsEl) {
      detailsEl.innerHTML = `
        <div class="proj-title-line">
          <h3>${currProj.name}</h3>
          <span class="proj-dots" aria-hidden="true"></span>
        </div>
        <p class="proj-sub">${currProj.subtitle}</p>
        <p class="proj-desc">${currProj.description}</p>
        <div class="proj-underline"></div>
        <div class="proj-counter">${idx + 1} / ${total}</div>
      `;
    }
  }

  function openSingleProject(project) {
    if (!carouselView || !singleView) return;
    state.isSingleProjectOpen = true;
    carouselView.hidden = true;
    singleView.hidden = false;

    const creationsView = document.querySelector(".hud-view--creations");
    if (creationsView) creationsView.scrollTop = 0;

    const firstFile = project.files[0];

    singleView.innerHTML = `
      <div class="single-grid">
        <div class="single-sidebar">
          <div class="single-panel">
            <div class="single-panel-bar">DETALHES</div>
            <div>
              <div class="single-meta-label">NOME DO PROJETO</div>
              <div class="single-meta-val">${project.name}</div>
            </div>
            <div>
              <div class="single-meta-label">RESUMO</div>
              <div class="single-meta-val" style="font-size:1rem; line-height:1.25;">${project.brief}</div>
            </div>
          </div>

          <div class="single-panel">
            <div class="single-panel-bar">TECNOLOGIAS</div>
            <div class="tech-hex-list">
              ${project.stack.map((tech) => `<span class="tech-hex-pill">${tech}</span>`).join("")}
            </div>
          </div>

          <div>
            <div class="single-meta-label" style="margin-bottom:6px;">SOBRE:</div>
            <p class="single-about-copy">${project.description}</p>
          </div>
        </div>

        <div>
          <div class="explorer-window">
            <img class="corner corner-tl" src="assets/hud/corner-bracket.svg" alt="" width="9" height="9">
            <img class="corner corner-tr" src="assets/hud/corner-bracket.svg" alt="" width="9" height="9">
            <img class="corner corner-bl" src="assets/hud/corner-bracket.svg" alt="" width="9" height="9">
            <img class="corner corner-br" src="assets/hud/corner-bracket.svg" alt="" width="9" height="9">
            <div class="explorer-bar">
              <span>EXPLORADOR DE ARQUIVOS</span>
              <button type="button" id="explorer-close-btn" aria-label="Fechar explorador">✕</button>
            </div>
            <div class="explorer-path">LOCALIZAÇÃO: ${project.path}</div>
            <div class="explorer-files">
              ${project.files
                .map(
                  (f, i) => `
                  <button
                    type="button"
                    class="explorer-file-item ${i === 0 ? "is-selected" : ""}"
                    data-file-name="${f.name}"
                    data-file-meta="${f.meta}"
                  >
                    <span class="explorer-file-icon">SYS</span>
                    <div class="explorer-file-meta">
                      <strong>${f.name}</strong>
                      <span>${f.meta}</span>
                    </div>
                  </button>
                `
                )
                .join("")}
            </div>
            <div class="explorer-inspector-bar" id="explorer-inspector-bar">
              MÓDULO ATIVO: ${firstFile ? `${firstFile.name} — ${firstFile.meta}` : project.path}
            </div>
          </div>

          <div class="single-footer-actions">
            <div class="single-primary-links">
              <a class="hud-solid-btn" href="${project.url}" target="_blank" rel="noreferrer">
                ABRIR REPOSITÓRIO NO GITHUB ↗
              </a>
              ${project.demoUrl ? `<a class="hud-outline-btn" href="${project.demoUrl}" target="_blank" rel="noreferrer">ABRIR DEMO ONLINE ↗</a>` : ""}
            </div>
            <button type="button" class="hud-outline-btn" id="back-projects-btn">
              ← TODOS OS PROJETOS
            </button>
          </div>
        </div>
      </div>
    `;

    const inspectorBar = document.getElementById("explorer-inspector-bar");
    singleView.querySelectorAll(".explorer-file-item").forEach((fileBtn) => {
      fileBtn.addEventListener("click", () => {
        singleView.querySelectorAll(".explorer-file-item").forEach((el) => el.classList.remove("is-selected"));
        fileBtn.classList.add("is-selected");
        if (inspectorBar) {
          inspectorBar.textContent = `MÓDULO ATIVO: ${fileBtn.dataset.fileName} — ${fileBtn.dataset.fileMeta}`;
        }
        playSfx("click");
      });
    });

    const backFn = () => {
      playSfx("click");
      showCreationsCarousel();
    };
    const backBtn = document.getElementById("back-projects-btn");
    const closeBtn = document.getElementById("explorer-close-btn");
    if (backBtn) backBtn.addEventListener("click", backFn);
    if (closeBtn) closeBtn.addEventListener("click", backFn);
  }

  const goPrevProject = () => {
    state.projectIndex -= 1;
    playSfx("click");
    renderProjectsCarousel();
  };
  const goNextProject = () => {
    state.projectIndex += 1;
    playSfx("click");
    renderProjectsCarousel();
  };

  ["carousel-prev-btn", "carousel-prev-card", "carousel-mobile-prev"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", goPrevProject);
  });

  ["carousel-next-btn", "carousel-next-card", "carousel-mobile-next"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", goNextProject);
  });

  // Touch Swipe Gesture on Carousel Stage
  const carouselStage = document.getElementById("carousel-stage");
  if (carouselStage) {
    let touchStartX = 0;
    let touchStartY = 0;

    carouselStage.addEventListener(
      "touchstart",
      (e) => {
        if (!e.touches || e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );

    carouselStage.addEventListener(
      "touchend",
      (e) => {
        if (!e.changedTouches || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.25) {
          if (dx < 0) {
            goNextProject();
          } else {
            goPrevProject();
          }
        }
      },
      { passive: true }
    );
  }

  // ------------------------------------------------------------------------
  // 14. STACK VIEW (Figma 5:2081 Grid)
  // ------------------------------------------------------------------------
  function renderStack() {
    const grid = document.getElementById("stack-art-grid");
    const detail = document.getElementById("stack-detail-panel");
    const active = STACK_DOMAINS.find((d) => d.id === state.selectedStackId) || STACK_DOMAINS[0];

    if (detail) {
      detail.innerHTML = `
        <div class="stack-detail-head">
          <h3>${active.title}</h3>
          <span class="stack-detail-count">${active.items.length} TECNOLOGIAS</span>
        </div>
        <div class="stack-chips">
          ${active.items.map((tech) => `<span class="stack-chip">${tech}</span>`).join("")}
        </div>
      `;
    }

    if (grid) {
      grid.innerHTML = STACK_DOMAINS.map(
        (domain) => `
        <button
          type="button"
          class="stack-art-card ${domain.id === active.id ? "is-selected" : ""}"
          data-stack-id="${domain.id}"
        >
          <div class="stack-art-thumb">
            <img src="${domain.art}" alt="${domain.title}" width="800" height="800" loading="lazy" decoding="async">
            <span class="stack-art-badge">${domain.items.length} ITENS</span>
          </div>
          <span class="stack-art-title">${domain.title}</span>
          <span class="stack-art-sub">${domain.subtitle}</span>
        </button>
      `
      ).join("");

      grid.querySelectorAll("[data-stack-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.selectedStackId = btn.dataset.stackId;
          playSfx("click");
          renderStack();

          if (window.innerWidth <= 900 && detail) {
            detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        });
      });
    }
  }

  // ------------------------------------------------------------------------
  // 15. MODALS & 3D HUD TILT
  // ------------------------------------------------------------------------
  function openModal(modalName) {
    setMobileDrawer(false);
    closeModal(true);
    const modalEl = document.getElementById(`modal-${modalName}`);
    if (!modalEl || !modalBackdrop) return;

    state.activeModal = modalName;
    modalBackdrop.hidden = false;
    modalBackdrop.scrollTop = 0;
    modalEl.hidden = false;

    const isCenter = modalName === "visual";
    modalBackdrop.classList.toggle("is-center", isCenter);

    if (hudStage) {
      hudStage.classList.toggle("is-tilted-center", isCenter);
      hudStage.classList.toggle("is-tilted-side", !isCenter);
    }

    if (modalName === "visual") {
      syncVisualInputs(state.visual);
    }

    playSfx("click");
  }

  function closeModal(silent = false) {
    if (!modalBackdrop) return;
    if (state.activeModal === "visual" && !silent) {
      applyVisualConfig(state.savedVisual);
    }
    state.activeModal = null;
    modalBackdrop.hidden = true;
    modalBackdrop.classList.remove("is-center");
    document.querySelectorAll(".hud-modal").forEach((m) => {
      m.hidden = true;
    });
    if (hudStage) {
      hudStage.classList.remove("is-tilted-side", "is-tilted-center");
    }
    if (!silent) playSfx("click");
  }

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.openModal));
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(false));
  });

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal(false);
    });
  }

  // Copy Email Button in Connection Modal
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.copyText || "tauangramacho.dev@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = email;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      playSfx("xp");
      copyEmailBtn.textContent = "COPIADO ✓";
      showToast("E-MAIL COPIADO PARA A ÁREA DE TRANSFERÊNCIA!");
      setTimeout(() => {
        copyEmailBtn.textContent = "COPIAR";
      }, 2200);
    });
  }

  // Open for Hire Form submission -> opens WhatsApp cleanly
  const hireForm = document.getElementById("hire-form");
  if (hireForm) {
    hireForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(hireForm);
      const name = String(fd.get("name") || "").trim();
      const email = String(fd.get("email") || "").trim();
      const message = String(fd.get("message") || "").trim();

      const text = encodeURIComponent(
        `Olá Tauan! Meu nome é ${name} (${email}).\n\n${message}`
      );
      window.open(`https://wa.me/5571996031345?text=${text}`, "_blank", "noopener");
      hireForm.reset();
      closeModal(true);
      playSfx("xp");
      showToast("TRANSMISSÃO ENVIADA VIA WHATSAPP!");
    });
  }

  // ------------------------------------------------------------------------
  // 16. VISUAL CONFIGURATOR (Live CSS Variables + Presets + localStorage)
  // ------------------------------------------------------------------------
  const sliderHue = document.getElementById("slider-hue");
  const sliderSize = document.getElementById("slider-size");
  const sliderText = document.getElementById("slider-text");
  const hueReadout = document.getElementById("hue-readout");
  const sizeReadout = document.getElementById("size-readout");
  const textReadout = document.getElementById("text-readout");
  const saveVisualBtn = document.getElementById("save-visual-btn");
  const discardVisualBtn = document.getElementById("discard-visual-btn");
  const resetVisualBtn = document.getElementById("reset-visual-btn");
  const huePresetButtons = document.querySelectorAll("[data-hue-preset]");

  function getHueLabel(deg) {
    const keys = Object.keys(HUE_PRESETS).map(Number);
    let closest = keys[0];
    for (const k of keys) {
      if (Math.abs(k - deg) < Math.abs(closest - deg)) closest = k;
    }
    return `${HUE_PRESETS[closest]} · ${deg}°`;
  }

  function applyVisualConfig(cfg) {
    state.visual = { ...cfg };
    document.documentElement.style.setProperty("--hud-hue", `${cfg.hue}deg`);
    document.documentElement.style.setProperty("--hud-scale", String(cfg.size / 100));
    document.documentElement.style.setProperty("--text-scale", String(cfg.text / 100));
    syncVisualInputs(cfg);
  }

  function syncVisualInputs(cfg) {
    if (sliderHue) sliderHue.value = String(cfg.hue);
    if (sliderSize) sliderSize.value = String(cfg.size);
    if (sliderText) sliderText.value = String(cfg.text);
    if (hueReadout) hueReadout.textContent = getHueLabel(cfg.hue);
    if (sizeReadout) sizeReadout.textContent = `${cfg.size}%`;
    if (textReadout) textReadout.textContent = `${cfg.text}%`;

    huePresetButtons.forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.dataset.huePreset) === cfg.hue);
    });
  }

  try {
    const raw = localStorage.getItem("tauan_hud_visual_v1");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (typeof parsed.hue === "number") {
        state.savedVisual = {
          hue: parsed.hue,
          size: parsed.size || 100,
          text: parsed.text || 100
        };
        applyVisualConfig(state.savedVisual);
      }
    }
  } catch {
    // ignore storage errors
  }

  function onSliderPreview() {
    applyVisualConfig({
      hue: Number(sliderHue ? sliderHue.value : 0),
      size: Number(sliderSize ? sliderSize.value : 100),
      text: Number(sliderText ? sliderText.value : 100)
    });
  }

  if (sliderHue) sliderHue.addEventListener("input", onSliderPreview);
  if (sliderSize) sliderSize.addEventListener("input", onSliderPreview);
  if (sliderText) sliderText.addEventListener("input", onSliderPreview);

  huePresetButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const hue = Number(btn.dataset.huePreset || 0);
      playSfx("click");
      applyVisualConfig({
        ...state.visual,
        hue
      });
    });
  });

  if (resetVisualBtn) {
    resetVisualBtn.addEventListener("click", () => {
      playSfx("click");
      applyVisualConfig({ hue: 0, size: 100, text: 100 });
    });
  }

  if (saveVisualBtn) {
    saveVisualBtn.addEventListener("click", () => {
      state.savedVisual = { ...state.visual };
      try {
        localStorage.setItem("tauan_hud_visual_v1", JSON.stringify(state.savedVisual));
      } catch {
        // ignore storage errors
      }
      closeModal(true);
      playSfx("xp");
      showToast("CONFIGURAÇÕES VISUAIS SALVAS!");
    });
  }

  if (discardVisualBtn) {
    discardVisualBtn.addEventListener("click", () => {
      applyVisualConfig(state.savedVisual);
      closeModal(false);
    });
  }

  // ------------------------------------------------------------------------
  // 17. SYSTEM AUDIO TOGGLES (Synced across Desktop & Mobile Drawer)
  // ------------------------------------------------------------------------
  function syncAudioButtons() {
    document.querySelectorAll("[data-toggle-sfx]").forEach((btn) => {
      btn.classList.toggle("is-on", state.sfxEnabled);
      btn.setAttribute("aria-pressed", String(state.sfxEnabled));
    });
    document.querySelectorAll("[data-toggle-ambient]").forEach((btn) => {
      btn.classList.toggle("is-on", state.ambientEnabled);
      btn.setAttribute("aria-pressed", String(state.ambientEnabled));
    });
  }

  document.querySelectorAll("[data-toggle-sfx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.sfxEnabled = !state.sfxEnabled;
      syncAudioButtons();
      if (state.sfxEnabled) playSfx("click");
    });
  });

  document.querySelectorAll("[data-toggle-ambient]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = !state.ambientEnabled;
      toggleAmbientAudio(next);
      syncAudioButtons();
      playSfx("click");
    });
  });

  // ------------------------------------------------------------------------
  // 18. CV DOWNLOAD HANDLER (Supports both PT-BR & EN PDFs)
  // ------------------------------------------------------------------------
  document.querySelectorAll("[data-download-cv]").forEach((link) => {
    link.addEventListener("click", async (event) => {
      event.preventDefault();
      playSfx("click");
      const href = link.getAttribute("href");
      const filename = link.getAttribute("download") || "curriculo-tauan-gramacho-pt.pdf";
      try {
        const response = await fetch(href);
        if (!response.ok) throw new Error("HTTP error");
        const blob = await response.blob();
        const objectUrl = URL.createObjectURL(blob);
        const tempLink = document.createElement("a");
        tempLink.href = objectUrl;
        tempLink.download = filename;
        document.body.appendChild(tempLink);
        tempLink.click();
        tempLink.remove();
        URL.revokeObjectURL(objectUrl);
        showToast(
          filename.includes("-en")
            ? "ENGLISH RESUME (PDF) DOWNLOADED!"
            : "CURRÍCULO PT-BR (PDF) BAIXADO!"
        );
      } catch {
        window.open(link.href, "_blank", "noopener");
      }
    });
  });

  // ------------------------------------------------------------------------
  // 19. KEYBOARD SHORTCUTS ([Enter], [Esc], [ArrowLeft], [ArrowRight])
  // ------------------------------------------------------------------------
  document.addEventListener("keydown", (event) => {
    const isIntroVisible = introScreen && !introScreen.classList.contains("is-hidden");

    if (event.key === "Enter" && isIntroVisible) {
      if (document.activeElement && document.activeElement.hasAttribute("data-enter-view")) {
        return;
      }
      if (document.activeElement && document.activeElement.hasAttribute("data-enter-modal")) {
        return;
      }
      event.preventDefault();
      enterSystem(false);
      return;
    }

    if (event.key === "Escape") {
      if (state.activeModal) {
        event.preventDefault();
        closeModal(false);
        return;
      }
      if (state.drawerOpen) {
        event.preventDefault();
        setMobileDrawer(false);
        return;
      }
      if (!isIntroVisible && state.activeView === "creations" && state.isSingleProjectOpen) {
        event.preventDefault();
        playSfx("click");
        showCreationsCarousel();
        return;
      }
    }

    if (event.key === "Enter" && state.activeModal === "visual" && saveVisualBtn) {
      event.preventDefault();
      saveVisualBtn.click();
      return;
    }

    if (!isIntroVisible && !state.activeModal && !state.drawerOpen && state.activeView === "creations" && !state.isSingleProjectOpen) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrevProject();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goNextProject();
      }
    }
  });

  // ------------------------------------------------------------------------
  // 20. INITIAL RENDER
  // ------------------------------------------------------------------------
  renderLogs();
  renderAchievements();
  renderProjectsCarousel();
  renderStack();
  syncAudioButtons();
  switchView(state.activeView, false, false);
})();
