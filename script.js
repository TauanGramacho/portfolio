/* ==========================================================================
   TAUAN GRAMACHO — GAME HUD INTERACTIVE CONTROLLER
   ========================================================================== */

(() => {
  // ------------------------------------------------------------------------
  // 1. REAL PORTFOLIO DATA (Tauan Gramacho)
  // ------------------------------------------------------------------------
  const LOG_ENTRIES = [
    {
      id: "falqon",
      title: "ENTRADA: DESENVOLVEDOR DE SOFTWARE PLENO — FALQON",
      shortTitle: "LOG: DEV. DE SOFTWARE PLENO — FALQON",
      date: "SET 2026 - ATUAL",
      location: "FALQON · SALVADOR, BA",
      status: "EM ATUAÇÃO · FORWARD DEPLOYED · SOFTWARE, DADOS & IA",
      cards: [
        {
          heading: "SISTEMA DE LICITAÇÕES (LÍDER TÉCNICO)",
          body: "ÚNICO DESENVOLVEDOR E LÍDER TÉCNICO DO SISTEMA DE LICITAÇÕES PARA PREFEITURA, CONSTRUÍDO DO ZERO DE PONTA A PONTA E APRESENTADO PRESENCIALMENTE NA V1 AO CLIENTE."
        },
        {
          heading: "PANORAMA CS + ASSISTENTE IA FAL",
          body: "CRM DE CUSTOMER SUCCESS INTEGRADO COM IA (RESUMOS DE CONTA, BRIEFINGS E AÇÕES SUGERIDAS) EM NEXT.JS, REACT, TYPESCRIPT, NODE.JS E POSTGRESQL (NEON)."
        },
        {
          heading: "QLIK MASHUPS & SERVICE DESK GLPI",
          body: "SOLUÇÃO END-TO-END DE CHAMADOS EM GLPI E MASHUPS DE DADOS EM QLIK (PAINEL SALVAMAR) COM MODELAGEM, INTEGRAÇÃO E FRONT-END INTERATIVO EM REACT."
        },
        {
          heading: "CIDADE360 & ENTREGA CONTÍNUA",
          body: "DESENVOLVIMENTO DA PLATAFORMA CIDADE360 INCLUINDO RBAC (PERFIS DE ACESSO), FLUXO DE BRANCHES, PULL REQUESTS, CODE REVIEWS E EVOLUÇÃO COM FEEDBACK REAL."
        }
      ]
    },
    {
      id: "coelba",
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
      id: "falqon-lead",
      rarity: "legendary",
      rarityLabel: "LEGENDARY",
      status: "achieved",
      badge: "assets/hud/badge-legendary.png",
      title: "LÍDER TÉCNICO — LICITAÇÕES & PANORAMA CS IA",
      description: "CONSTRUÇÃO END-TO-END DO SISTEMA DE LICITAÇÕES (APRESENTADO NA V1 AO CLIENTE) E DO CRM PANORAMA CS COM ASSISTENTE IA FAL NA FALQON.",
      date: "CONQUISTADO · FALQON"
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
      id: "safeRoad",
      name: "SAFEROAD",
      subtitle: "IA & VISÃO COMPUTACIONAL · PYTHON + YOLO11 + TYPEDB",
      published: "PROJETO EM DESTAQUE · GITHUB",
      url: "https://github.com/TauanGramacho/SafeRoad-Project",
      art: "assets/hud/stack-art-6.png",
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
      id: "cotaCerta",
      name: "COTACERTA",
      subtitle: "FULL STACK · REACT + VITE + TAILWIND + API VERCEL",
      published: "PROJETO PUBLICADO · GITHUB & VERCEL",
      url: "https://github.com/TauanGramacho/cotaCerta",
      demoUrl: "https://cotacerta-app.vercel.app",
      art: "assets/hud/stack-art-2.png",
      brief: "SISTEMA WEB DE ORÇAMENTOS PADRONIZADOS PARA OFICINAS E PRESTADORES COM PDF, WHATSAPP E API SERVERLESS.",
      description:
        "APLICAÇÃO WEB PARA CRIAÇÃO DE ORÇAMENTOS PADRONIZADOS COM CADASTRO DE CLIENTES, VEÍCULOS E SERVIÇOS, CÁLCULO AUTOMÁTICO DE PRAZO E TOTAL, GERAÇÃO DE PDF, ENVIO PARA WHATSAPP E BACKEND REST EM NODE.JS / VERCEL.",
      stack: ["React", "Vite", "Tailwind CSS", "JavaScript", "Node.js", "REST API", "Vercel"],
      path: "/PROJECTS/COTACERTA",
      files: [
        { name: "FRONTEND/REACT_QUOTES.JSX", meta: "ORÇAMENTOS & PDF" },
        { name: "API/HEALTH.JS", meta: "SERVERLESS VERCEL" },
        { name: "BACKEND/ROUTES_QUOTES.JS", meta: "API SERVICES · CLIENTS" },
        { name: "WHATSAPP_SHARE.JS", meta: "COMPARTILHAMENTO RÁPIDO" }
      ]
    },
    {
      id: "acaiSavior",
      name: "ACAI SAVIOR GOURMET",
      subtitle: "FULL STACK · REACT + NODE.JS + SUPABASE",
      published: "PROJETO SELECIONADO · GITHUB",
      url: "https://github.com/TauanGramacho/acaiSavior",
      art: "assets/hud/stack-art-1.png",
      brief: "SISTEMA DE PEDIDOS FULLSTACK COM CARDÁPIO DIGITAL, CARRINHO, CHECKOUT E ACOMPANHAMENTO DE PEDIDOS.",
      description:
        "SISTEMA DE PEDIDOS FULLSTACK PARA CARDÁPIO DIGITAL, CARRINHO, CHECKOUT E ACOMPANHAMENTO DE PEDIDOS EM TEMPO REAL COM REACT, VITE, TAILWIND CSS, NODE.JS, EXPRESS E SUPABASE.",
      stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "Supabase"],
      path: "/PROJECTS/ACAI-SAVIOR",
      files: [
        { name: "MENU_DIGITAL_UI.JSX", meta: "CARDÁPIO & CARRINHO" },
        { name: "CHECKOUT_FLOW.JS", meta: "PEDIDOS & STATUS" },
        { name: "EXPRESS_API.JS", meta: "BACKEND NODE.JS" },
        { name: "SUPABASE_DB.SQL", meta: "BANCO & PERSISTÊNCIA" }
      ]
    },
    {
      id: "playTransfer",
      name: "PLAYTRANSFER",
      subtitle: "INTEGRAÇÃO · PYTHON + FLASK + OAUTH + DOCKER",
      published: "PROJETO SELECIONADO · GITHUB",
      url: "https://github.com/TauanGramacho/playTransfer",
      art: "assets/hud/stack-art-5.png",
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
      name: "FIGHTHUB",
      subtitle: "FULL STACK · REACT + TYPESCRIPT + SUPABASE",
      published: "PROJETO SELECIONADO · GITHUB",
      url: "https://github.com/TauanGramacho/fightHub",
      art: "assets/hud/stack-art-2.png",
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
      name: "PASSADOR DE TURNO",
      subtitle: "OPERAÇÃO · REACT + NODE.JS + POSTGRESQL",
      published: "PROJETO SELECIONADO · GITHUB",
      url: "https://github.com/TauanGramacho/passadorDeTurno",
      art: "assets/hud/stack-art-3.png",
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
      name: "SIREP",
      subtitle: "WEB INSTITUCIONAL · HTML + CSS + JAVASCRIPT",
      published: "PROJETO SELECIONADO · GITHUB",
      url: "https://github.com/TauanGramacho/sirep",
      art: "assets/hud/stack-art-4.png",
      brief: "APLICAÇÃO WEB INSTITUCIONAL COM PÁGINAS PERSONALIZADAS, ASSETS E ORGANIZAÇÃO VISUAL.",
      description:
        "APLICAÇÃO WEB INSTITUCIONAL DESENVOLVIDA COM HTML, CSS E JAVASCRIPT, INCLUINDO PÁGINAS PERSONALIZADAS, ASSETS ESTRUTURADOS E IDENTIDADE VISUAL RESPONSIVA.",
      stack: ["HTML5", "CSS3", "JavaScript", "UI Responsiva"],
      path: "/PROJECTS/SIREP",
      files: [
        { name: "INDEX.HTML", meta: "ESTRUTURA SEMÂNTICA" },
        { name: "STYLES.CSS", meta: "LAYOUT & IDENTIDADE" },
        { name: "INTERACTIONS.JS", meta: "DINÂMICA DE INTERFACE" },
        { name: "ASSETS_PACK/", meta: "MÍDIA & ORGANIZAÇÃO" }
      ]
    },
    {
      id: "laboratorioMS",
      name: "LABORATÓRIO DE MICROSSERVIÇOS",
      subtitle: "ARQUITETURA · JAVA + SPRING BOOT + EUREKA",
      published: "PROJETO ACADÊMICO · GITHUB",
      url: "https://github.com/TauanGramacho/laboratorio_MS",
      art: "assets/hud/stack-art-6.png",
      brief: "ESTUDO DE ARQUITETURA DE MICROSSERVIÇOS COM JAVA, SPRING BOOT, MAVEN, H2 E EUREKA.",
      description:
        "PROJETO ACADÊMICO DE ESTUDO E IMPLEMENTAÇÃO DE MICROSSERVIÇOS UTILIZANDO JAVA, SPRING BOOT, MAVEN, BANCO DE DADOS H2 E EUREKA SERVICE DISCOVERY.",
      stack: ["Java", "Spring Boot", "Maven", "H2 Database", "Eureka Discovery"],
      path: "/PROJECTS/LABORATORIO-MS",
      files: [
        { name: "EUREKA_SERVER.JAVA", meta: "SERVICE DISCOVERY" },
        { name: "MICROSERVICE_API.JAVA", meta: "SPRING BOOT REST" },
        { name: "POM.XML", meta: "DEPENDÊNCIAS MAVEN" },
        { name: "H2_CONFIG.YML", meta: "BANCO EM MEMÓRIA" }
      ]
    }
  ];

  const STACK_DOMAINS = [
    {
      id: "linguagens",
      title: "LINGUAGENS",
      subtitle: "PYTHON · JS · TS · JAVA · PHP · SQL · GO",
      art: "assets/hud/stack-art-1.png",
      items: ["Python", "JavaScript", "TypeScript", "Java", "PHP", "SQL", "Go", "HTML", "CSS"]
    },
    {
      id: "web",
      title: "WEB & APIS",
      subtitle: "REACT · NEXT.JS · NODE · LARAVEL · NUXT 3",
      art: "assets/hud/stack-art-2.png",
      items: ["React", "Next.js", "Vite", "Vue.js", "Nuxt 3", "Laravel", "Node.js", "Express", "Zend", "Tailwind CSS", "Bootstrap", "APIs REST"]
    },
    {
      id: "dados",
      title: "DADOS, BI & QLIK",
      subtitle: "POWER BI · QLIK SENSE/VIEW · DAX · ETL",
      art: "assets/hud/stack-art-3.png",
      items: ["Power BI", "QlikView", "Qlik Sense", "Mashups Qlik", "DAX", "Power Query", "ETL", "Validação de Dados", "Automação Python", "Power Automate", "Power Apps"]
    },
    {
      id: "ia",
      title: "IA & LLMS",
      subtitle: "APIS DE LLM · ASSISTENTES IA · PROMPT DESIGN",
      art: "assets/hud/stack-art-4.png",
      items: ["APIs de LLM", "Assistentes & Chatbots IA", "Prompt Design", "Respostas Embasadas em APIs", "Revisão Humana", "IA Generativa"]
    },
    {
      id: "banco",
      title: "BANCO & CLOUD",
      subtitle: "POSTGRESQL · NEON · SUPABASE · AWS · DOCKER",
      art: "assets/hud/stack-art-5.png",
      items: ["PostgreSQL", "Neon", "Supabase", "SQL Server", "NoSQL", "DBeaver", "AWS", "Docker", "Fly.io", "Vercel", "JSON / XML / YAML"]
    },
    {
      id: "infra",
      title: "INFRA & ENTREGA",
      subtitle: "LINUX · AD · VMWARE · GLPI · ITIL · GIT",
      art: "assets/hud/stack-art-6.png",
      items: ["Linux", "Windows Server", "Active Directory", "VMware", "RAID", "Redes LAN/WAN/Wi-Fi", "ITIL", "GLPI", "Git", "GitHub", "Postman", "Figma"]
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

  // ------------------------------------------------------------------------
  // 2. STATE
  // ------------------------------------------------------------------------
  const state = {
    activeView: "beginning",
    activeLogId: LOG_ENTRIES[0].id,
    projectIndex: 0,
    selectedStackId: STACK_DOMAINS[0].id,
    sfxEnabled: true,
    ambientEnabled: false,
    activeModal: null,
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
      gain.gain.setValueAtTime(0.025, now);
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
  const clockServer = document.getElementById("clock-server");
  const clockLocal = document.getElementById("clock-local");
  const typedStatus = document.getElementById("typed-status");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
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
  // 6. INTRO SCREEN & SYSTEM ENTRY
  // ------------------------------------------------------------------------
  function enterSystem(silent = false) {
    if (!introScreen || introScreen.classList.contains("is-hidden")) return;
    introScreen.classList.add("is-hidden");
    document.body.classList.remove("intro-active");
    if (!silent) {
      playSfx("enter");
    }
  }

  if (enterSystemBtn) {
    enterSystemBtn.addEventListener("click", () => enterSystem(false));
  }

  // Deep-link hash support (e.g. #projetos, #trajetoria, #hud)
  const hashMap = {
    "#hud": "beginning",
    "#inicio": "beginning",
    "#sobre": "about",
    "#trajetoria": "logs",
    "#conquistas": "achievements",
    "#projetos": "creations",
    "#stack": "stack"
  };

  if (window.location.hash && hashMap[window.location.hash.toLowerCase()]) {
    enterSystem(true);
    state.activeView = hashMap[window.location.hash.toLowerCase()];
  }

  // ------------------------------------------------------------------------
  // 7. LIVE CLOCKS (Salvador BRT + Local Time)
  // ------------------------------------------------------------------------
  function updateClocks() {
    const now = new Date();
    try {
      const brt = new Intl.DateTimeFormat("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "America/Bahia"
      }).format(now);
      if (clockServer) clockServer.textContent = brt;
    } catch {
      if (clockServer) {
        clockServer.textContent = now.toTimeString().slice(0, 5);
      }
    }

    const local = new Intl.DateTimeFormat("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(now);
    if (clockLocal) clockLocal.textContent = local;
  }

  updateClocks();
  setInterval(updateClocks, 15000);

  // ------------------------------------------------------------------------
  // 8. TYPED STATUS EFFECT ON HOME VIEW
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
      setTimeout(tickTyping, 38);
      return;
    }

    if (isDeleting && charIdx > 0) {
      charIdx -= 1;
      setTimeout(tickTyping, 22);
      return;
    }

    isDeleting = !isDeleting;
    if (!isDeleting) {
      phraseIdx = (phraseIdx + 1) % TYPING_PHRASES.length;
    }
    setTimeout(tickTyping, isDeleting ? 2200 : 260);
  }
  setTimeout(tickTyping, 2000);

  // ------------------------------------------------------------------------
  // 9. VIEW SWITCHING (Bottom Tabs + Avatar/About)
  // ------------------------------------------------------------------------
  function switchView(viewName, playSound = true) {
    state.activeView = viewName;
    document.querySelectorAll(".hud-view").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.view === viewName);
    });
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.classList.toggle("is-active", tab.dataset.navView === viewName);
    });

    if (viewName === "creations") {
      showCreationsCarousel();
    }

    if (sidebarLeft && sidebarLeft.classList.contains("is-open")) {
      sidebarLeft.classList.remove("is-open");
      if (mobileMenuBtn) mobileMenuBtn.setAttribute("aria-expanded", "false");
    }

    if (playSound) playSfx("click");
  }

  document.querySelectorAll("[data-nav-view]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      switchView(trigger.dataset.navView, true);
    });
  });

  if (mobileMenuBtn && sidebarLeft) {
    mobileMenuBtn.addEventListener("click", () => {
      const open = sidebarLeft.classList.toggle("is-open");
      mobileMenuBtn.setAttribute("aria-expanded", String(open));
      playSfx("click");
    });
  }

  // ------------------------------------------------------------------------
  // 10. DATA LOGS VIEW (Trajetória — Figma 3:186)
  // ------------------------------------------------------------------------
  function renderLogs() {
    const entry = LOG_ENTRIES.find((item) => item.id === state.activeLogId) || LOG_ENTRIES[0];
    const logTitle = document.getElementById("log-title");
    const logDate = document.getElementById("log-date");
    const logLocation = document.getElementById("log-location");
    const logStatus = document.getElementById("log-status");
    const cardsGrid = document.getElementById("log-cards-grid");
    const listEl = document.getElementById("older-logs-list");

    if (logTitle) logTitle.textContent = entry.title;
    if (logDate) logDate.textContent = `DATA: ${entry.date}`;
    if (logLocation) logLocation.textContent = entry.location;
    if (logStatus) logStatus.textContent = entry.status;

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
          state.activeLogId = btn.dataset.logId;
          playSfx("click");
          renderLogs();
        });
      });
    }
  }

  // ------------------------------------------------------------------------
  // 11. ACHIEVEMENTS VIEW (Conquistas — Figma 3:641)
  // ------------------------------------------------------------------------
  function renderAchievements() {
    const feed = document.getElementById("ach-feed");
    const countEl = document.getElementById("ach-count");
    const circle = document.getElementById("ach-progress-circle");
    if (!feed) return;

    const checkedStatuses = Array.from(
      document.querySelectorAll(".ach-filters input[type='checkbox']:checked")
    ).map((cb) => cb.value);

    const achievedCount = ACHIEVEMENTS.filter((a) => a.status === "achieved").length;
    if (countEl) countEl.textContent = `${achievedCount}/${ACHIEVEMENTS.length}`;
    if (circle) {
      const circumference = 2 * Math.PI * 48;
      const offset = circumference * (1 - achievedCount / ACHIEVEMENTS.length);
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
          <img src="${item.badge}" alt="" width="68" height="68">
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
      html += `<h3 class="ach-group-title">EM EVOLUÇÃO &amp; PRÓXIMAS METAS:</h3>`;
      html += futureItems.map(renderCard).join("");
    }
    if (!html) {
      html = `<p class="ach-summary">SELECIONE AO MENOS UM FILTRO À DIREITA PARA EXIBIR AS CONQUISTAS.</p>`;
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
  // 12. CREATIONS / PROJECTS VIEW (Figma 6:2 & 5:1621)
  // ------------------------------------------------------------------------
  const carouselView = document.getElementById("creations-carousel-view");
  const singleView = document.getElementById("creation-single-view");

  function showCreationsCarousel() {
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

    const renderSideHtml = (p) => `
      <span class="proj-card-meta">${p.published}</span>
      <div class="proj-visual-mock" style="background-image:url('${p.art}'); height: 185px;">
        <span class="proj-visual-title" style="font-size:1.55rem;">${p.name}</span>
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
          <span class="proj-visual-badge">DESTAQUE</span>
          <span class="proj-visual-title">${currProj.name}</span>
          <span class="proj-visual-tags">${currProj.stack.join(" · ")}</span>
        </div>
        <div class="proj-card-footer">
          <button type="button" class="hud-outline-btn" id="inspect-project-btn">INSPECIONAR</button>
          ${currProj.demoUrl ? `<a class="hud-outline-btn" href="${currProj.demoUrl}" target="_blank" rel="noreferrer">DEMO</a>` : ""}
          <a class="hud-solid-btn" href="${currProj.url}" target="_blank" rel="noreferrer">VER GITHUB</a>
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
        <div class="proj-counter">${idx + 1}/${total}</div>
      `;
    }
  }

  function openSingleProject(project) {
    if (!carouselView || !singleView) return;
    carouselView.hidden = true;
    singleView.hidden = false;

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
                  (f) => `
                  <div class="explorer-file-item">
                    <span class="explorer-file-icon">SYS</span>
                    <div class="explorer-file-meta">
                      <strong>${f.name}</strong>
                      <span>${f.meta}</span>
                    </div>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>

          <div class="single-footer-actions">
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              <a class="hud-solid-btn" href="${project.url}" target="_blank" rel="noreferrer">
                ABRIR REPOSITÓRIO NO GITHUB
              </a>
              ${project.demoUrl ? `<a class="hud-outline-btn" href="${project.demoUrl}" target="_blank" rel="noreferrer">ABRIR DEMO ONLINE</a>` : ""}
            </div>
            <button type="button" class="hud-outline-btn" id="back-projects-btn">
              VOLTAR PARA TODOS OS PROJETOS
            </button>
          </div>
        </div>
      </div>
    `;

    const backFn = () => {
      playSfx("click");
      showCreationsCarousel();
    };
    const backBtn = document.getElementById("back-projects-btn");
    const closeBtn = document.getElementById("explorer-close-btn");
    if (backBtn) backBtn.addEventListener("click", backFn);
    if (closeBtn) closeBtn.addEventListener("click", backFn);
  }

  const prevBtn = document.getElementById("carousel-prev-btn");
  const nextBtn = document.getElementById("carousel-next-btn");
  const prevCardBtn = document.getElementById("carousel-prev-card");
  const nextCardBtn = document.getElementById("carousel-next-card");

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

  if (prevBtn) prevBtn.addEventListener("click", goPrevProject);
  if (nextBtn) nextBtn.addEventListener("click", goNextProject);
  if (prevCardBtn) prevCardBtn.addEventListener("click", goPrevProject);
  if (nextCardBtn) nextCardBtn.addEventListener("click", goNextProject);

  // ------------------------------------------------------------------------
  // 13. STACK VIEW (Figma 5:2081 Grid)
  // ------------------------------------------------------------------------
  function renderStack() {
    const grid = document.getElementById("stack-art-grid");
    const detail = document.getElementById("stack-detail-panel");
    const active = STACK_DOMAINS.find((d) => d.id === state.selectedStackId) || STACK_DOMAINS[0];

    if (detail) {
      detail.innerHTML = `
        <h3>${active.title}</h3>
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
            <img src="${domain.art}" alt="${domain.title}" loading="lazy">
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
        });
      });
    }
  }

  // ------------------------------------------------------------------------
  // 14. MODALS & 3D HUD TILT
  // ------------------------------------------------------------------------
  function openModal(modalName) {
    closeModal(true);
    const modalEl = document.getElementById(`modal-${modalName}`);
    if (!modalEl || !modalBackdrop) return;

    state.activeModal = modalName;
    modalBackdrop.hidden = false;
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

  // Open for Hire Form submission -> opens WhatsApp / Email cleanly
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
  // 15. VISUAL CONFIGURATOR (Live CSS Variables + localStorage)
  // ------------------------------------------------------------------------
  const sliderHue = document.getElementById("slider-hue");
  const sliderSize = document.getElementById("slider-size");
  const sliderText = document.getElementById("slider-text");
  const hueReadout = document.getElementById("hue-readout");
  const sizeReadout = document.getElementById("size-readout");
  const textReadout = document.getElementById("text-readout");
  const saveVisualBtn = document.getElementById("save-visual-btn");
  const discardVisualBtn = document.getElementById("discard-visual-btn");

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
  }

  // Load saved config from localStorage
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
      showToast("CONFIGURAÇÕES SALVAS NO DISCO!");
    });
  }

  if (discardVisualBtn) {
    discardVisualBtn.addEventListener("click", () => {
      applyVisualConfig(state.savedVisual);
      closeModal(false);
    });
  }

  // ------------------------------------------------------------------------
  // 16. SYSTEM AUDIO TOGGLES
  // ------------------------------------------------------------------------
  const toggleSfxBtn = document.getElementById("toggle-sfx");
  const toggleAmbientBtn = document.getElementById("toggle-ambient");

  if (toggleSfxBtn) {
    toggleSfxBtn.addEventListener("click", () => {
      state.sfxEnabled = !state.sfxEnabled;
      toggleSfxBtn.classList.toggle("is-on", state.sfxEnabled);
      toggleSfxBtn.setAttribute("aria-pressed", String(state.sfxEnabled));
      if (state.sfxEnabled) playSfx("click");
    });
  }

  if (toggleAmbientBtn) {
    toggleAmbientBtn.addEventListener("click", () => {
      const next = !state.ambientEnabled;
      toggleAmbientBtn.classList.toggle("is-on", next);
      toggleAmbientBtn.setAttribute("aria-pressed", String(next));
      toggleAmbientAudio(next);
      playSfx("click");
    });
  }

  // ------------------------------------------------------------------------
  // 17. CV DOWNLOAD HANDLER (Supports both PT-BR & EN PDFs)
  // ------------------------------------------------------------------------
  document.querySelectorAll("[data-download-cv]").forEach((link) => {
    link.addEventListener("click", async (event) => {
      event.preventDefault();
      playSfx("click");
      const href = link.getAttribute("href");
      const filename = link.getAttribute("download") || "curriculo-tauan-gramacho-pt.pdf";
      try {
        const response = await fetch(href);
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
  // 18. KEYBOARD SHORTCUTS ([Enter] & [Esc])
  // ------------------------------------------------------------------------
  document.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && introScreen && !introScreen.classList.contains("is-hidden")) {
      event.preventDefault();
      enterSystem(false);
      return;
    }

    if (event.key === "Escape" && state.activeModal) {
      event.preventDefault();
      closeModal(false);
      return;
    }

    if (event.key === "Enter" && state.activeModal === "visual" && saveVisualBtn) {
      event.preventDefault();
      saveVisualBtn.click();
    }
  });

  // ------------------------------------------------------------------------
  // 19. INITIAL RENDER
  // ------------------------------------------------------------------------
  renderLogs();
  renderAchievements();
  renderProjectsCarousel();
  renderStack();
  switchView(state.activeView, false);
})();
