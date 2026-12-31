export type Locale = "es" | "en";

export interface SocialLinkItem {
  id: "linkedin" | "github" | "getonboard" | "email";
  label: string;
  handle: string;
  href: string;
  ariaLabel: string;
  external: boolean;
}

export interface ArchitectureLayer {
  id: string;
  name: string;
  stack: string;
  detail: string;
}

export interface ProjectCaseStudy {
  id: string;
  name: string;
  featured?: boolean;
  badge: string;
  role: string;
  timeframe: string;
  summary: string;
  decisions?: string;
  impact: string;
  tags: string[];
  image?: string;
  imageAlt?: string;
  layers?: ArchitectureLayer[];
  href?: string;
  linkLabel?: string;
}

export interface ProcessPhase {
  id: string;
  tabLabel: string;
  tool: string;
  headline: string;
  summary: string;
  deliverables: string[];
  metricLabel: string;
  metricValue: string;
}

export interface SkillItem {
  id: string;
  name: string;
  since: string;
  summary: string;
  bullets: string[];
  pairsWith: string[];
}

export interface SkillCategory {
  id: string;
  label: string;
  items: SkillItem[];
}

export interface TimelineItem {
  years: string;
  role: string;
  company: string;
  note: string;
}

export interface HeroMode {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  body: string;
  highlights: { k: string; v: string }[];
  ctaLabel?: string;
  ctaHref?: string;
}

export interface PortfolioContent {
  meta: {
    title: string;
    description: string;
    keywords: string;
    ogLocale: string;
    jobTitle: string;
  };
  nav: {
    homeLabel: string;
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    ctaLabel: string;
    langSwitchLabel: string;
    links: { id: string; href: string; label: string }[];
  };
  hero: {
    headline: string;
    subtitle: string;
    availability: string;
    location: string;
    modeHint: string;
    modes: HeroMode[];
  };
  projects: {
    kicker: string;
    heading: string;
    subtitle: string;
    layerHint: string;
    items: ProjectCaseStudy[];
  };
  process: {
    kicker: string;
    heading: string;
    subtitle: string;
    windowTitle: string;
    phases: ProcessPhase[];
  };
  stack: {
    kicker: string;
    heading: string;
    subtitle: string;
    sinceLabel: string;
    pairsLabel: string;
    categories: SkillCategory[];
  };
  about: {
    kicker: string;
    heading: string;
    subtitle: string;
    storyTitle: string;
    paragraphs: string[];
    locationLabel: string;
    locationValue: string;
    languagesLabel: string;
    languagesValue: string;
    timelineTitle: string;
    timeline: TimelineItem[];
    openToLabel: string;
    openToValue: string;
  };
  contact: {
    kicker: string;
    heading: string;
    subtitle: string;
    composerTitle: string;
    composerPlaceholder: string;
    sendLabel: string;
    quickPrompts: string[];
    whereTitle: string;
    email: string;
    copyLabel: string;
    copiedLabel: string;
  };
  footer: {
    credit: string;
    colophon: string;
  };
  socialLinks: SocialLinkItem[];
}

const EMAIL = "codebyjean@gmail.com";

export const content: Record<Locale, PortfolioContent> = {
  es: {
    meta: {
      title: "Jean Rodríguez — Frontend Lead & Tech Lead",
      description:
        "Frontend Lead & Tech Lead con más de 5 años en producción. Arquitectura web, modernización de sistemas críticos en Sonda (SII) y entregas multi-región.",
      keywords:
        "frontend lead, tech lead, arquitectura frontend, Sonda, SII, GESPAD, Vue, Nuxt, React, Astro, Spring Boot, Chile, remoto",
      ogLocale: "es_CL",
      jobTitle: "Frontend Lead & Tech Lead",
    },
    nav: {
      homeLabel: "CodeByJean — Inicio",
      skipToContent: "Saltar al contenido",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      ctaLabel: "Hablemos",
      langSwitchLabel: "Cambiar a inglés",
      links: [
        { id: "projects", href: "#projects", label: "Proyectos" },
        { id: "process", href: "#process", label: "Proceso" },
        { id: "stack", href: "#stack", label: "Stack" },
        { id: "about", href: "#about", label: "Sobre mí" },
      ],
    },
    hero: {
      headline: "Software liderado con criterio hasta el último detalle",
      subtitle:
        "Jean Rodríguez — Frontend Lead & Tech Lead. Arquitectura web escalable, equipos alineados y entregas reales en producción.",
      availability: "Disponible · Remoto / Híbrido",
      location: "Santiago, CL",
      modeHint: "Selecciona un modo",
      modes: [
        {
          id: "intro",
          label: "Inicio",
          eyebrow: "PERFIL ACTIVO",
          title: "Jean Rodríguez · Frontend Lead & Tech Lead",
          body: "Más de 5 años construyendo plataformas en producción. Hoy lidero técnicamente un equipo de 3 devs en Sonda modernizando un sistema crítico del SII.",
          highlights: [
            { k: "Experiencia", v: "5+ años en producción" },
            { k: "Rol actual", v: "Líder Técnico · Sonda (SII)" },
            { k: "Foco", v: "Arquitectura Frontend & AI-Native" },
          ],
          ctaLabel: "Ver proyectos",
          ctaHref: "#projects",
        },
        {
          id: "work",
          label: "Proyectos",
          eyebrow: "EN PRODUCCIÓN",
          title: "Sistemas críticos y portales multi-país",
          body: "Desde la modernización de SISPAD a GESPAD para el SII (Internet + Intranet) hasta el ecosistema digital de GSK en más de 10 mercados.",
          highlights: [
            { k: "GESPAD (SII)", v: "Vue · Vuetify · Spring Boot 4 · Oracle" },
            { k: "GSK (10+ países)", v: "Nuxt · AdonisJS · JWT · i18n" },
            { k: "Campañas", v: "VML Academy · Reebok · Activia" },
          ],
          ctaLabel: "Inspeccionar casos",
          ctaHref: "#projects",
        },
        {
          id: "process",
          label: "Proceso",
          eyebrow: "MÉTODO DE LIDERAZGO",
          title: "Diseño técnico por hito, QA y cliente alineados",
          body: "Redacto documentos de diseño por hito, coordino QA, tomo decisiones críticas junto al JP y estandarizo flujos de trabajo AI-Native para el equipo.",
          highlights: [
            { k: "Diseño", v: "Contratos UI/API claros antes de codear" },
            { k: "Calidad", v: "Dirección técnica de QA y criterios WCAG" },
            { k: "IA en equipo", v: "Agentes, Skills, MCP y memoria compartida" },
          ],
          ctaLabel: "Ver proceso",
          ctaHref: "#process",
        },
        {
          id: "stack",
          label: "Stack",
          eyebrow: "HERRAMIENTAS",
          title: "Frontend moderno con base Full Stack sólida",
          body: "Domino el ecosistema Vue/Nuxt, React/Next y Astro, con criterio real en backend (Spring Boot, AdonisJS, Laravel) y bases de datos.",
          highlights: [
            { k: "Frontend", v: "Vue · Nuxt · React · Astro · TypeScript" },
            { k: "Backend", v: "Spring Boot 4 · AdonisJS · Laravel" },
            { k: "Datos", v: "PostgreSQL · Oracle · MySQL · MongoDB" },
          ],
          ctaLabel: "Explorar stack",
          ctaHref: "#stack",
        },
        {
          id: "journey",
          label: "Trayectoria",
          eyebrow: "2017 — 2026",
          title: "Evolución de I+D a Liderazgo Técnico",
          body: "Casi una década resolviendo problemas reales: infraestructura Linux, desarrollo Full Stack en agencia internacional y hoy dirección técnica en sector público crítico.",
          highlights: [
            { k: "2026 — Hoy", v: "Líder Técnico · Sonda (SII)" },
            { k: "2020 — 2025", v: "Referente Técnico · VML Chile" },
            { k: "2017 — 2020", v: "I+D & Full Stack Freelance" },
          ],
          ctaLabel: "Ver sobre mí",
          ctaHref: "#about",
        },
        {
          id: "contact",
          label: "Contacto",
          eyebrow: "DISPONIBLE",
          title: "Abierto a roles de Frontend Lead / Tech Lead",
          body: "Disponible para equipos remotos o híbridos desde Santiago, Chile (UTC-3). Respuesta directa por correo o LinkedIn.",
          highlights: [
            { k: "Correo", v: EMAIL },
            { k: "Zona horaria", v: "Santiago, CL (UTC-3)" },
            { k: "Modalidad", v: "Remoto / Híbrido" },
          ],
          ctaLabel: "Escribir ahora",
          ctaHref: "#contact",
        },
      ],
    },
    projects: {
      kicker: "TRABAJO SELECCIONADO",
      heading: "Proyectos donde lideré arquitectura y entrega.",
      subtitle:
        "Sistemas críticos en producción, portales regionales y experiencias web de alto rendimiento.",
      layerHint: "Toca una capa para inspeccionar",
      items: [
        {
          id: "sonda-gespad",
          name: "GESPAD — Modernización SII",
          featured: true,
          badge: "EN CURSO · NDA",
          role: "Líder Técnico (3 devs)",
          timeframe: "Sonda · 2026",
          summary:
            "Modernización del sistema legacy SISPAD hacia GESPAD para el Servicio de Impuestos Internos, operando en Internet (contribuyentes) e Intranet (funcionarios).",
          decisions:
            "Lidero una célula de 3 devs asumiendo la arquitectura Vue + Vuetify y coordinando contratos con Spring Boot 4, PostgreSQL y Oracle. Redacto los design docs por hito, dirijo QA y estandaricé un flujo AI-Native con agentes, skills y MCP.",
          impact:
            "Entregas por hito alineadas a alcance y coordinación fluida entre cliente, JP, QA y desarrollo.",
          tags: ["Vue.js", "Vuetify", "Spring Boot 4", "Java 25", "PostgreSQL", "Oracle"],
          layers: [
            {
              id: "ui",
              name: "Portales Internet & Intranet",
              stack: "Vue.js · Vuetify · TypeScript",
              detail:
                "Arquitectura frontend compartida para contribuyentes y funcionarios, con componentes reutilizables y validación estricta.",
            },
            {
              id: "core",
              name: "Backend & Servicios Core SII",
              stack: "Spring Boot 4 · Java 25 · PostgreSQL · Oracle",
              detail:
                "Contratos API e integración directa con servicios transversales de trámites y gestión documental del SII.",
            },
            {
              id: "lead",
              name: "Diseño por Hito & AI-Native",
              stack: "Design Docs · QA · JP · Agentes/MCP",
              detail:
                "Documentación técnica por hito, dirección de QA, negociación con cliente y flujo agéntico estandarizado para la célula.",
            },
          ],
        },
        {
          id: "gsk-ecosystem",
          name: "Ecosistema Digital GSK",
          featured: true,
          badge: "PRODUCCIÓN · NDA",
          role: "Referente Técnico & Full Stack",
          timeframe: "VML Chile · 10+ países",
          summary:
            "Portales informativos de salud y calendario interno para 10+ mercados de CARICAM y Región Andina con soporte bilingüe ES/EN.",
          decisions:
            "Consolidé una arquitectura modular en Vue/Nuxt orientada a SEO/SSR e i18n, conectada a APIs REST en AdonisJS con JWT y MySQL, estandarizando componentes reutilizables entre mercados.",
          impact:
            "Base tecnológica unificada en 10+ países, menor duplicación de código y operación segura de eventos.",
          tags: ["Vue.js", "Nuxt", "AdonisJS", "JWT", "MySQL", "i18n ES/EN"],
          layers: [
            {
              id: "ssr",
              name: "Portales Multi-País SSR",
              stack: "Vue.js · Nuxt · i18n",
              detail:
                "Núcleo modular orientado a SEO/SSR para desplegar portales regionales en 10 países de CARICAM y 3 de Región Andina.",
            },
            {
              id: "api",
              name: "API REST & Calendario JWT",
              stack: "AdonisJS · JWT · MySQL",
              detail:
                "Servicios desacoplados con autenticación JWT para contenidos regionales y gestión segura de eventos internos.",
            },
          ],
        },
        {
          id: "vml-academy",
          name: "VML Academy",
          badge: "EN PRODUCCIÓN",
          role: "Full Stack Developer",
          timeframe: "VML Chile",
          summary:
            "Plataforma de postulaciones para el programa de formación de talento digital de VML Chile.",
          decisions:
            "Implementé la interfaz en React con persistencia en MongoDB y despliegue continuo en Vercel, priorizando claridad del flujo de postulación y estabilidad en picos de tráfico.",
          impact: "Flujo estable en picos de tráfico universitario.",
          tags: ["React", "MongoDB", "Vercel"],
          image: "images/screenshots/screenshot_vml_academy.webp",
          imageAlt: "Captura de VML Academy",
          href: "https://www.vmlacademy.cl/",
          linkLabel: "Visitar sitio",
        },
        {
          id: "reebok-lollapalooza",
          name: "Reebok Lollapalooza",
          badge: "CAMPAÑA",
          role: "Lead Frontend",
          timeframe: "VML Chile",
          summary:
            "Landing promocional de carga ultrarrápida para campaña masiva con Astro y mínimo JS en cliente.",
          decisions:
            "Elegí Astro + Tailwind CSS para entregar HTML estático con mínimo JavaScript en cliente, asegurando tiempos de carga inmediatos desde dispositivos móviles.",
          impact: "Carga inmediata en dispositivos móviles.",
          tags: ["Astro", "Tailwind CSS", "JS"],
          image: "images/screenshots/screenshot_reebok_lollapalooza.webp",
          imageAlt: "Captura de Reebok Lollapalooza",
        },
        {
          id: "activia-bienestar",
          name: "Activia — Test de Bienestar",
          badge: "EN PRODUCCIÓN",
          role: "Full Stack Developer",
          timeframe: "VML Chile",
          summary:
            "Test interactivo paso a paso en JS nativo conectado a una API ligera en PHP + Slim y MySQL.",
          decisions:
            "Diseñé el flujo paso a paso en JavaScript nativo optimizado integrado con una API ligera en PHP + Slim Framework y MySQL para resultados personalizados.",
          impact: "Campaña nacional estable sin dependencias pesadas.",
          tags: ["JavaScript", "PHP", "Slim", "MySQL"],
          image: "images/screenshots/screenshot_test_bienestar_activia.webp",
          imageAlt: "Captura de Activia Test de Bienestar",
          href: "https://www.activiachile.cl/evalua-tu-flora/test.html",
          linkLabel: "Visitar sitio",
        },
      ],
    },
    process: {
      kicker: "CÓMO TRABAJO",
      heading: "De requerimiento complejo a software predecible.",
      subtitle:
        "Un proceso probado en sistemas críticos donde arquitectura, equipo y negocio hablan el mismo idioma.",
      windowTitle: "workflow — GESPAD / Producción",
      phases: [
        {
          id: "arch",
          tabLabel: "01 Arquitectura",
          tool: "Design Docs · Contratos",
          headline: "Definir contratos antes de escribir código",
          summary:
            "Cada hito arranca con un documento de diseño técnico claro: límites de componentes, contratos API con backend y riesgos identificados temprano.",
          deliverables: [
            "Documento de diseño técnico por hito aprobado con JP",
            "Contratos claros entre UI, estado y servicios backend",
            "Prevención de deuda técnica y estándares WCAG / CWV",
          ],
          metricLabel: "Foco",
          metricValue: "Cero ambigüedad técnica al iniciar sprint",
        },
        {
          id: "lead",
          tabLabel: "02 Liderazgo & QA",
          tool: "Célula · QA · Cliente",
          headline: "Desbloquear al equipo y proteger el alcance",
          summary:
            "Dirección técnica diaria de desarrolladores, code reviews constructivos, acompañamiento directo a QA y negociación transparente con el cliente.",
          deliverables: [
            "Code reviews enfocados en arquitectura y legibilidad",
            "Validación temprana de casos borde junto a QA",
            "Comunicación directa con cliente y JP para reducir riesgos",
          ],
          metricLabel: "Resultado",
          metricValue: "Hitos entregados sin sorpresas en certificación",
        },
        {
          id: "ai",
          tabLabel: "03 Flujo AI-Native",
          tool: "Agentes · Skills · MCP",
          headline: "Multiplicar velocidad sin perder rigor",
          summary:
            "Diseño estándares de ingeniería asistida por IA para equipos: agentes especializados, skills, servidores MCP y memoria compartida guiada por specs.",
          deliverables: [
            "Ecosistema compartido de agentes, skills y reglas de proyecto",
            "Memoria persistente para decisiones de arquitectura",
            "Mentoría práctica para que la IA amplifique criterio humano",
          ],
          metricLabel: "Impacto",
          metricValue: "Mayor velocidad con calidad auditada",
        },
      ],
    },
    stack: {
      kicker: "STACK & CAPACIDADES",
      heading: "Las herramientas en las que confío en producción.",
      subtitle:
        "Selecciona una categoría y explora cada capacidad con contexto real de uso.",
      sinceLabel: "En producción",
      pairsLabel: "Se combina con",
      categories: [
        {
          id: "frontend",
          label: "Frontend",
          items: [
            {
              id: "vue",
              name: "Vue.js & Nuxt",
              since: "2021 — Hoy",
              summary:
                "Mi stack principal para aplicaciones complejas, portales SSR multi-región y modernización de sistemas críticos.",
              bullets: [
                "Arquitectura frontend de GESPAD (Vue + Vuetify) para Internet e Intranet del SII.",
                "Portales multi-país en Nuxt con SEO/SSR e i18n para 10+ mercados de GSK.",
                "Sistemas de componentes reutilizables y formularios complejos validados.",
              ],
              pairsWith: ["TypeScript", "Vuetify", "Spring Boot", "AdonisJS"],
            },
            {
              id: "astro",
              name: "Astro",
              since: "2023 — Hoy",
              summary:
                "Arquitectura orientada a contenido y performance extremo con cero sobrecarga innecesaria de JavaScript.",
              bullets: [
                "Campañas masivas como Reebok Lollapalooza con carga instantánea móvil.",
                "Arquitectura de islas, HTML semántico y Core Web Vitals al máximo.",
                "Este mismo portfolio corre en Astro 5 puro (0 KB React runtime).",
              ],
              pairsWith: ["CSS Architecture", "TypeScript", "Tailwind CSS"],
            },
            {
              id: "react",
              name: "React & Next.js",
              since: "2021 — Hoy",
              summary:
                "Construcción de interfaces interactivas, plataformas de postulación y aplicaciones SPA/SSR escalables.",
              bullets: [
                "Plataforma VML Academy en producción sobre React + MongoDB + Vercel.",
                "Patrones container-presentational, composición limpia y accesibilidad.",
                "Integración fluida con APIs REST y despliegues continuos.",
              ],
              pairsWith: ["TypeScript", "Next.js", "Vercel", "MongoDB"],
            },
          ],
        },
        {
          id: "backend",
          label: "Backend",
          items: [
            {
              id: "spring",
              name: "Spring Boot 4 & Java 25",
              since: "2026 — Hoy",
              summary:
                "Colaboración directa en backend empresarial, contratos API e integración con bases de datos corporativas.",
              bullets: [
                "Integración con servicios core del SII (trámites y gestión documental).",
                "Trabajo conjunto sobre PostgreSQL y Oracle en modernización legacy.",
                "Alineación de contratos DTO/API para desbloquear entregas frontend.",
              ],
              pairsWith: ["PostgreSQL", "Oracle", "Vue.js"],
            },
            {
              id: "node-php",
              name: "AdonisJS & Laravel",
              since: "2019 — Hoy",
              summary:
                "APIs REST seguras, autenticación JWT y servicios backend pragmáticos en Node.js y PHP.",
              bullets: [
                "Backend de portales y calendario interno GSK con AdonisJS + JWT + MySQL.",
                "APIs ligeras en PHP/Slim y plataformas completas en Laravel.",
                "Modelado relacional, seguridad y despliegue en producción.",
              ],
              pairsWith: ["MySQL", "JWT", "Nuxt", "Linux"],
            },
          ],
        },
        {
          id: "leadership",
          label: "Liderazgo",
          items: [
            {
              id: "tech-lead",
              name: "Dirección Técnica & JP",
              since: "2024 — Hoy",
              summary:
                "Puente real entre negocio, Jefatura de Proyecto, QA y equipo de ingeniería.",
              bullets: [
                "Liderazgo actual de célula de 3 desarrolladores en Sonda (GESPAD).",
                "Autoría de documentos de diseño técnico por hito.",
                "Negociación constructiva con cliente para gestionar expectativas y riesgos.",
              ],
              pairsWith: ["QA", "Design Docs", "Mentoría"],
            },
            {
              id: "qa-mentoring",
              name: "Mentoría & Calidad",
              since: "2022 — Hoy",
              summary:
                "Elevar el estándar del equipo con revisiones útiles, criterios claros y cero ego.",
              bullets: [
                "Code reviews orientados a arquitectura, mantenibilidad y accesibilidad.",
                "Coordinación directa con QA para validar criterios de aceptación.",
                "Acompañamiento diario para destrabar bloqueos técnicos.",
              ],
              pairsWith: ["WCAG AA+", "Core Web Vitals", "Git"],
            },
          ],
        },
        {
          id: "ai",
          label: "AI-Native",
          items: [
            {
              id: "agentic",
              name: "Ecosistemas Agénticos",
              since: "2025 — Hoy",
              summary:
                "Estandarización de flujos de desarrollo con IA para equipos de ingeniería reales.",
              bullets: [
                "Configuración de agentes, skills, plugins y servidores MCP compartidos.",
                "Memoria persistente de decisiones técnicas para mantener contexto entre sesiones.",
                "Capacitación práctica para multiplicar productividad sin perder control arquitectónico.",
              ],
              pairsWith: ["MCP", "Specs", "Code Review"],
            },
          ],
        },
      ],
    },
    about: {
      kicker: "SOBRE MÍ",
      heading: "Ingeniería con criterio y vocación de equipo.",
      subtitle:
        "Autodidacta, pragmático y obsesionado con que el software funcione bien para las personas que lo usan y las que lo mantienen.",
      storyTitle: "Dónde se cruzan arquitectura y liderazgo.",
      paragraphs: [
        "Empecé en I+D y servidores Linux, pasé más de 4 años construyendo plataformas multi-país en agencia internacional y hoy lidero técnicamente la modernización de un sistema crítico en Sonda para el SII.",
        "Busco roles de Frontend Lead o Tech Lead donde pueda definir arquitectura clara, elevar el estándar técnico del equipo y construir acuerdos reales entre producto y negocio.",
      ],
      locationLabel: "Ubicación",
      locationValue: "Santiago, Chile",
      languagesLabel: "Idiomas",
      languagesValue: "Español (Nativo) · Inglés (Profesional)",
      timelineTitle: "Recorrido",
      timeline: [
        { years: "2026 — Hoy", role: "Líder Técnico", company: "Sonda (SII)", note: "Célula de 3 devs · GESPAD" },
        { years: "2020 — 2025", role: "Referente Técnico & Full Stack", company: "VML Chile", note: "GSK 10+ países · Campañas" },
        { years: "2019 — 2020", role: "Full Stack Freelance", company: "Psicología Chile & Kuantum", note: "Salud digital & Dashboards" },
        { years: "2017 — 2019", role: "Ingeniero de I+D", company: "América Veintiuno", note: "Linux · Open Source" },
      ],
      openToLabel: "Disponible para",
      openToValue: "Frontend Lead / Tech Lead · Remoto o Híbrido",
    },
    contact: {
      kicker: "CONTACTO",
      heading: "Escríbeme directo.",
      subtitle:
        "¿Buscas un Frontend Lead o Tech Lead para ordenar arquitectura y acelerar tu equipo? Conversemos.",
      composerTitle: "Mensaje rápido a Jean",
      composerPlaceholder: "Cuéntame sobre el rol o proyecto...",
      sendLabel: "Abrir correo",
      quickPrompts: [
        "Buscamos Frontend Lead / Tech Lead",
        "Hablemos 15 min esta semana",
        "Tengo un proyecto de arquitectura web",
      ],
      whereTitle: "DÓNDE ENCONTRARME",
      email: EMAIL,
      copyLabel: "Copiar",
      copiedLabel: "Copiado",
    },
    footer: {
      credit: "Construido en Astro 5 puro (0 KB React runtime) · Santiago, Chile",
      colophon: "CODEBYJEAN · 2026",
    },
    socialLinks: [
      {
        id: "linkedin",
        label: "LinkedIn",
        handle: "/in/codebyjean",
        href: "https://www.linkedin.com/in/codebyjean/",
        ariaLabel: "LinkedIn (nueva pestaña)",
        external: true,
      },
      {
        id: "github",
        label: "GitHub",
        handle: "@CodeByJean",
        href: "https://github.com/CodeByJean",
        ariaLabel: "GitHub (nueva pestaña)",
        external: true,
      },
      {
        id: "getonboard",
        label: "Get on Board",
        handle: "jean-rodriguez",
        href: "https://www.getonbrd.com/p/jean-rodriguez-4634",
        ariaLabel: "Get on Board (nueva pestaña)",
        external: true,
      },
      {
        id: "email",
        label: "Email",
        handle: EMAIL,
        href: `mailto:${EMAIL}`,
        ariaLabel: "Enviar correo a Jean Rodríguez",
        external: false,
      },
    ],
  },
  en: {
    meta: {
      title: "Jean Rodríguez — Frontend Lead & Tech Lead",
      description:
        "Frontend Lead & Tech Lead with 5+ years in production. Web architecture, mission-critical modernization at Sonda (SII), and multi-region deliveries.",
      keywords:
        "frontend lead, tech lead, frontend architecture, Sonda, SII, GESPAD, Vue, Nuxt, React, Astro, Spring Boot, Chile, remote",
      ogLocale: "en_US",
      jobTitle: "Frontend Lead & Tech Lead",
    },
    nav: {
      homeLabel: "CodeByJean — Home",
      skipToContent: "Skip to content",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      ctaLabel: "Say hello",
      langSwitchLabel: "Switch to Spanish",
      links: [
        { id: "projects", href: "#projects", label: "Projects" },
        { id: "process", href: "#process", label: "Process" },
        { id: "stack", href: "#stack", label: "Stack" },
        { id: "about", href: "#about", label: "About" },
      ],
    },
    hero: {
      headline: "Software led with craft down to the last detail",
      subtitle:
        "Jean Rodríguez — Frontend Lead & Tech Lead. Scalable web architecture, aligned squads, and real production delivery.",
      availability: "Available · Remote / Hybrid",
      location: "Santiago, CL",
      modeHint: "Select a mode",
      modes: [
        {
          id: "intro",
          label: "Intro",
          eyebrow: "ACTIVE PROFILE",
          title: "Jean Rodríguez · Frontend Lead & Tech Lead",
          body: "5+ years shipping production web platforms. Currently leading a 3-developer squad at Sonda modernizing a mission-critical system for Chile's IRS (SII).",
          highlights: [
            { k: "Experience", v: "5+ years in production" },
            { k: "Current role", v: "Tech Lead · Sonda (SII)" },
            { k: "Focus", v: "Frontend Architecture & AI-Native" },
          ],
          ctaLabel: "View projects",
          ctaHref: "#projects",
        },
        {
          id: "work",
          label: "Projects",
          eyebrow: "IN PRODUCTION",
          title: "Mission-critical systems & multi-country portals",
          body: "From modernizing SISPAD into GESPAD for Chile's SII (Internet + Intranet) to powering GSK's digital ecosystem across 10+ markets.",
          highlights: [
            { k: "GESPAD (SII)", v: "Vue · Vuetify · Spring Boot 4 · Oracle" },
            { k: "GSK (10+ markets)", v: "Nuxt · AdonisJS · JWT · i18n" },
            { k: "Campaigns", v: "VML Academy · Reebok · Activia" },
          ],
          ctaLabel: "Inspect work",
          ctaHref: "#projects",
        },
        {
          id: "process",
          label: "Process",
          eyebrow: "LEADERSHIP METHOD",
          title: "Milestone design docs, QA & client alignment",
          body: "I author milestone technical design docs, direct QA, make critical calls alongside the PM, and standardize AI-Native workflows for the team.",
          highlights: [
            { k: "Design", v: "Clear UI/API contracts before coding" },
            { k: "Quality", v: "QA direction & WCAG standards" },
            { k: "Team AI", v: "Agents, Skills, MCP & shared memory" },
          ],
          ctaLabel: "See process",
          ctaHref: "#process",
        },
        {
          id: "stack",
          label: "Stack",
          eyebrow: "TOOLKIT",
          title: "Modern frontend backed by Full Stack depth",
          body: "Deep hands-on experience in Vue/Nuxt, React/Next, and Astro, paired with real backend fluency (Spring Boot, AdonisJS, Laravel).",
          highlights: [
            { k: "Frontend", v: "Vue · Nuxt · React · Astro · TypeScript" },
            { k: "Backend", v: "Spring Boot 4 · AdonisJS · Laravel" },
            { k: "Data", v: "PostgreSQL · Oracle · MySQL · MongoDB" },
          ],
          ctaLabel: "Explore stack",
          ctaHref: "#stack",
        },
        {
          id: "journey",
          label: "Journey",
          eyebrow: "2017 — 2026",
          title: "From R&D Engineer to Technical Leadership",
          body: "Nearly a decade solving real engineering problems: Linux infrastructure, global agency platforms, and mission-critical public-sector modernization.",
          highlights: [
            { k: "2026 — Now", v: "Tech Lead · Sonda (SII)" },
            { k: "2020 — 2025", v: "Technical Lead · VML Chile" },
            { k: "2017 — 2020", v: "R&D & Full Stack Freelance" },
          ],
          ctaLabel: "Read about me",
          ctaHref: "#about",
        },
        {
          id: "contact",
          label: "Contact",
          eyebrow: "AVAILABLE",
          title: "Open to Frontend Lead / Tech Lead roles",
          body: "Available for remote or hybrid teams from Santiago, Chile (UTC-3). Direct response via email or LinkedIn.",
          highlights: [
            { k: "Email", v: EMAIL },
            { k: "Timezone", v: "Santiago, CL (UTC-3)" },
            { k: "Setup", v: "Remote / Hybrid" },
          ],
          ctaLabel: "Write now",
          ctaHref: "#contact",
        },
      ],
    },
    projects: {
      kicker: "SELECTED WORK",
      heading: "Projects where I led architecture and delivery.",
      subtitle:
        "Mission-critical systems in production, regional portals, and high-performance web experiences.",
      layerHint: "Tap a layer to inspect",
      items: [
        {
          id: "sonda-gespad",
          name: "GESPAD — SII Modernization",
          featured: true,
          badge: "IN PROGRESS · NDA",
          role: "Tech Lead (3 devs)",
          timeframe: "Sonda · 2026",
          summary:
            "Modernizing the legacy SISPAD platform into GESPAD for Chile's IRS (SII), serving both Internet (taxpayers) and Intranet (officers) portals.",
          decisions:
            "Leading a 3-dev squad owning the Vue + Vuetify architecture while aligning contracts with Spring Boot 4, PostgreSQL, and Oracle. Authoring milestone design docs, directing QA, and standardizing an AI-Native agent/MCP workflow.",
          impact:
            "Scope-aligned milestone deliveries and smooth alignment across client, PM, QA, and engineering.",
          tags: ["Vue.js", "Vuetify", "Spring Boot 4", "Java 25", "PostgreSQL", "Oracle"],
          layers: [
            {
              id: "ui",
              name: "Internet & Intranet Portals",
              stack: "Vue.js · Vuetify · TypeScript",
              detail:
                "Shared frontend architecture powering taxpayer and internal officer portals with reusable components and strict validation.",
            },
            {
              id: "core",
              name: "Backend & SII Core Services",
              stack: "Spring Boot 4 · Java 25 · PostgreSQL · Oracle",
              detail:
                "API contracts and direct integration with core SII case-management and document services.",
            },
            {
              id: "lead",
              name: "Milestone Design & AI-Native",
              stack: "Design Docs · QA · PM · Agents/MCP",
              detail:
                "Milestone technical design docs, QA direction, client negotiation, and standardized agentic workflows for the squad.",
            },
          ],
        },
        {
          id: "gsk-ecosystem",
          name: "GSK Digital Ecosystem",
          featured: true,
          badge: "BUILT & SHIPPED · NDA",
          role: "Technical Lead & Full Stack",
          timeframe: "VML Chile · 10+ countries",
          summary:
            "Health information portals and internal event calendar across 10+ CARICAM and Andean markets with full ES/EN bilingual support.",
          decisions:
            "Consolidated a modular Vue/Nuxt architecture focused on SEO/SSR and i18n, paired with AdonisJS REST APIs, JWT auth, and MySQL, standardizing reusable components across markets.",
          impact:
            "Unified tech foundation across 10+ countries, lower code duplication, and secure event operations.",
          tags: ["Vue.js", "Nuxt", "AdonisJS", "JWT", "MySQL", "i18n ES/EN"],
          layers: [
            {
              id: "ssr",
              name: "Multi-Country SSR Portals",
              stack: "Vue.js · Nuxt · i18n",
              detail:
                "Modular SEO/SSR core powering regional portals across 10 CARICAM countries and 3 Andean markets.",
            },
            {
              id: "api",
              name: "REST API & JWT Calendar",
              stack: "AdonisJS · JWT · MySQL",
              detail:
                "Decoupled services with JWT authentication managing regional content and secure internal event calendars.",
            },
          ],
        },
        {
          id: "vml-academy",
          name: "VML Academy",
          badge: "BUILT & SHIPPED",
          role: "Full Stack Developer",
          timeframe: "VML Chile",
          summary:
            "Application platform for VML Chile's digital talent program built with React and MongoDB.",
          decisions:
            "Built the React interface with MongoDB persistence and continuous Vercel deployments, prioritizing a clear application flow and stability during traffic spikes.",
          impact: "Reliable flow during university traffic peaks.",
          tags: ["React", "MongoDB", "Vercel"],
          image: "images/screenshots/screenshot_vml_academy.webp",
          imageAlt: "Screenshot of VML Academy",
          href: "https://www.vmlacademy.cl/",
          linkLabel: "Visit live",
        },
        {
          id: "reebok-lollapalooza",
          name: "Reebok Lollapalooza",
          badge: "CAMPAIGN",
          role: "Lead Frontend",
          timeframe: "VML Chile",
          summary:
            "Ultra-fast festival promotional landing built with Astro and minimal client JavaScript.",
          decisions:
            "Chose Astro + Tailwind CSS to ship static HTML with minimal client JS, ensuring instant load times on mobile networks during a high-traffic festival campaign.",
          impact: "Instant mobile load performance.",
          tags: ["Astro", "Tailwind CSS", "JS"],
          image: "images/screenshots/screenshot_reebok_lollapalooza.webp",
          imageAlt: "Screenshot of Reebok Lollapalooza",
        },
        {
          id: "activia-bienestar",
          name: "Activia — Wellness Test",
          badge: "BUILT & SHIPPED",
          role: "Full Stack Developer",
          timeframe: "VML Chile",
          summary:
            "Step-by-step interactive test in vanilla JS connected to a lightweight PHP + Slim & MySQL API.",
          decisions:
            "Designed the step-by-step flow in optimized vanilla JavaScript backed by a lightweight PHP + Slim Framework and MySQL API for reliable personalized results.",
          impact: "Stable nationwide campaign with zero heavy dependencies.",
          tags: ["JavaScript", "PHP", "Slim", "MySQL"],
          image: "images/screenshots/screenshot_test_bienestar_activia.webp",
          imageAlt: "Screenshot of Activia Wellness Test",
          href: "https://www.activiachile.cl/evalua-tu-flora/test.html",
          linkLabel: "Visit live",
        },
      ],
    },
    process: {
      kicker: "HOW I WORK",
      heading: "From complex requirements to predictable software.",
      subtitle:
        "A battle-tested method for mission-critical systems where architecture, squad, and business speak one language.",
      windowTitle: "workflow — GESPAD / Production",
      phases: [
        {
          id: "arch",
          tabLabel: "01 Architecture",
          tool: "Design Docs · Contracts",
          headline: "Define contracts before writing code",
          summary:
            "Every milestone starts with a clear technical design document: component boundaries, backend API contracts, and risks surfaced early.",
          deliverables: [
            "Milestone technical design doc aligned with PM",
            "Clear contracts across UI, state, and backend services",
            "Early technical-debt prevention & WCAG / CWV standards",
          ],
          metricLabel: "Focus",
          metricValue: "Zero technical ambiguity at sprint kickoff",
        },
        {
          id: "lead",
          tabLabel: "02 Leadership & QA",
          tool: "Squad · QA · Client",
          headline: "Unblock the squad and protect scope",
          summary:
            "Daily technical leadership, constructive code reviews, hands-on QA coordination, and transparent negotiation with the client.",
          deliverables: [
            "Architecture-first code reviews and daily mentoring",
            "Early edge-case validation alongside QA",
            "Direct client & PM communication to minimize risks",
          ],
          metricLabel: "Outcome",
          metricValue: "Predictable milestones without certification surprises",
        },
        {
          id: "ai",
          tabLabel: "03 AI-Native Flow",
          tool: "Agents · Skills · MCP",
          headline: "Multiply velocity without losing rigor",
          summary:
            "Standardizing AI-assisted engineering for real squads: specialized agents, skills, MCP servers, and spec-driven shared memory.",
          deliverables: [
            "Shared ecosystem of agents, skills, and project rules",
            "Persistent architectural memory across sessions",
            "Hands-on mentoring so AI amplifies human judgment",
          ],
          metricLabel: "Impact",
          metricValue: "Higher delivery speed with audited quality",
        },
      ],
    },
    stack: {
      kicker: "STACK & CAPABILITIES",
      heading: "The tools I rely on in production.",
      subtitle:
        "Pick a category and inspect each capability with real production context.",
      sinceLabel: "In production",
      pairsLabel: "Pairs with",
      categories: [
        {
          id: "frontend",
          label: "Frontend",
          items: [
            {
              id: "vue",
              name: "Vue.js & Nuxt",
              since: "2021 — Now",
              summary:
                "My primary stack for complex apps, multi-region SSR portals, and mission-critical modernizations.",
              bullets: [
                "Frontend architecture for GESPAD (Vue + Vuetify) across SII Internet & Intranet.",
                "Multi-country Nuxt portals with SEO/SSR and i18n for 10+ GSK markets.",
                "Reusable component systems and complex validated forms.",
              ],
              pairsWith: ["TypeScript", "Vuetify", "Spring Boot", "AdonisJS"],
            },
            {
              id: "astro",
              name: "Astro",
              since: "2023 — Now",
              summary:
                "Content-focused architecture and extreme performance with zero unnecessary client JavaScript.",
              bullets: [
                "High-traffic campaigns like Reebok Lollapalooza with instant mobile loads.",
                "Islands architecture, semantic HTML, and top Core Web Vitals.",
                "This portfolio runs on pure Astro 5 (0 KB React runtime).",
              ],
              pairsWith: ["CSS Architecture", "TypeScript", "Tailwind CSS"],
            },
            {
              id: "react",
              name: "React & Next.js",
              since: "2021 — Now",
              summary:
                "Interactive interfaces, application platforms, and scalable SPA/SSR web apps.",
              bullets: [
                "VML Academy platform in production on React + MongoDB + Vercel.",
                "Container-presentational patterns, clean composition, and accessibility.",
                "Seamless REST API integration and continuous deployment.",
              ],
              pairsWith: ["TypeScript", "Next.js", "Vercel", "MongoDB"],
            },
          ],
        },
        {
          id: "backend",
          label: "Backend",
          items: [
            {
              id: "spring",
              name: "Spring Boot 4 & Java 25",
              since: "2026 — Now",
              summary:
                "Hands-on enterprise backend collaboration, API contracts, and corporate database integration.",
              bullets: [
                "Integration with core SII services (case & document management).",
                "Working across PostgreSQL and Oracle in legacy modernization.",
                "DTO/API contract alignment to keep frontend delivery unblocked.",
              ],
              pairsWith: ["PostgreSQL", "Oracle", "Vue.js"],
            },
            {
              id: "node-php",
              name: "AdonisJS & Laravel",
              since: "2019 — Now",
              summary:
                "Secure REST APIs, JWT authentication, and pragmatic backend services in Node.js and PHP.",
              bullets: [
                "GSK regional portals & internal calendar backend on AdonisJS + JWT + MySQL.",
                "Lightweight PHP/Slim APIs and full Laravel platforms.",
                "Relational modeling, security, and production deployments.",
              ],
              pairsWith: ["MySQL", "JWT", "Nuxt", "Linux"],
            },
          ],
        },
        {
          id: "leadership",
          label: "Leadership",
          items: [
            {
              id: "tech-lead",
              name: "Tech Leadership & PM",
              since: "2024 — Now",
              summary:
                "Real bridge between business, Project Management, QA, and engineering.",
              bullets: [
                "Leading a 3-developer squad at Sonda (GESPAD).",
                "Authoring milestone technical design documents.",
                "Constructive client negotiation to align scope and reduce risk.",
              ],
              pairsWith: ["QA", "Design Docs", "Mentoring"],
            },
            {
              id: "qa-mentoring",
              name: "Mentoring & Quality",
              since: "2022 — Now",
              summary:
                "Raising team standards with useful reviews, clear criteria, and zero ego.",
              bullets: [
                "Architecture-focused code reviews and maintainability.",
                "Direct QA coordination to validate acceptance criteria.",
                "Daily hands-on unblocking for developers.",
              ],
              pairsWith: ["WCAG AA+", "Core Web Vitals", "Git"],
            },
          ],
        },
        {
          id: "ai",
          label: "AI-Native",
          items: [
            {
              id: "agentic",
              name: "Agentic Ecosystems",
              since: "2025 — Now",
              summary:
                "Standardizing AI-assisted engineering workflows for real production squads.",
              bullets: [
                "Shared agents, skills, plugins, and MCP server setups.",
                "Persistent architectural memory across sessions.",
                "Hands-on mentoring to multiply velocity without losing control.",
              ],
              pairsWith: ["MCP", "Specs", "Code Review"],
            },
          ],
        },
      ],
    },
    about: {
      kicker: "ABOUT",
      heading: "Engineering with judgment and a team-first mindset.",
      subtitle:
        "Self-taught, pragmatic, and focused on building software that works great for both users and the engineers maintaining it.",
      storyTitle: "Where architecture meets leadership.",
      paragraphs: [
        "I started in R&D and Linux infrastructure, spent 4.5 years shipping multi-country platforms at a global agency, and now serve as Tech Lead modernizing a mission-critical system at Sonda for Chile's IRS (SII).",
        "I am looking for Frontend Lead or Tech Lead roles where I can set clear architectural standards, mentor developers, and build solid technical alignment with product and business.",
      ],
      locationLabel: "Based in",
      locationValue: "Santiago, Chile",
      languagesLabel: "Speaks",
      languagesValue: "Spanish (Native) · English (Professional)",
      timelineTitle: "Timeline",
      timeline: [
        { years: "2026 — Now", role: "Tech Lead", company: "Sonda (SII)", note: "3-dev squad · GESPAD" },
        { years: "2020 — 2025", role: "Tech Lead & Full Stack", company: "VML Chile", note: "GSK 10+ markets · Campaigns" },
        { years: "2019 — 2020", role: "Full Stack Freelance", company: "Psicología Chile & Kuantum", note: "Digital health & Dashboards" },
        { years: "2017 — 2019", role: "R&D Engineer", company: "América Veintiuno", note: "Linux · Open Source" },
      ],
      openToLabel: "Open to",
      openToValue: "Frontend Lead / Tech Lead · Remote or Hybrid",
    },
    contact: {
      kicker: "CONTACT",
      heading: "Write to me.",
      subtitle:
        "Looking for a Frontend Lead or Tech Lead to sharpen architecture and accelerate your team? Let's talk.",
      composerTitle: "Quick message to Jean",
      composerPlaceholder: "Tell me about the role or project...",
      sendLabel: "Open email",
      quickPrompts: [
        "Hiring Frontend Lead / Tech Lead",
        "Let's chat 15 min this week",
        "Web architecture project inquiry",
      ],
      whereTitle: "WHERE TO FIND ME",
      email: EMAIL,
      copyLabel: "Copy",
      copiedLabel: "Copied",
    },
    footer: {
      credit: "Built with pure Astro 5 (0 KB React runtime) · Santiago, Chile",
      colophon: "CODEBYJEAN · 2026",
    },
    socialLinks: [
      {
        id: "linkedin",
        label: "LinkedIn",
        handle: "/in/codebyjean",
        href: "https://www.linkedin.com/in/codebyjean/",
        ariaLabel: "LinkedIn (opens in new tab)",
        external: true,
      },
      {
        id: "github",
        label: "GitHub",
        handle: "@CodeByJean",
        href: "https://github.com/CodeByJean",
        ariaLabel: "GitHub (opens in new tab)",
        external: true,
      },
      {
        id: "getonboard",
        label: "Get on Board",
        handle: "jean-rodriguez",
        href: "https://www.getonbrd.com/p/jean-rodriguez-4634",
        ariaLabel: "Get on Board (opens in new tab)",
        external: true,
      },
      {
        id: "email",
        label: "Email",
        handle: EMAIL,
        href: `mailto:${EMAIL}`,
        ariaLabel: "Send email to Jean Rodríguez",
        external: false,
      },
    ],
  },
};
