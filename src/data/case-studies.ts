import type { Locale } from "@/data/content";

export type CaseStudySlug = "gespad" | "gsk";

export interface CaseStudyDetail {
  slug: CaseStudySlug;
  nextSlug: CaseStudySlug;
  nextTitle: string;
  badge: string;
  title: string;
  subtitle: string;
  role: string;
  timeframe: string;
  scope: string;
  stack: string[];
  challengeTitle: string;
  challenge: string;
  architectureTitle: string;
  architecturePoints: { label: string; detail: string }[];
  leadershipTitle: string;
  leadershipPoints: string[];
  impactTitle: string;
  impactPoints: string[];
}

export interface CaseStudyUiCopy {
  backLabel: string;
  roleLabel: string;
  timeframeLabel: string;
  scopeLabel: string;
  nextLabel: string;
  ctaTitle: string;
  ctaButton: string;
}

export const caseStudyUi: Record<Locale, CaseStudyUiCopy> = {
  es: {
    backLabel: "Volver a proyectos",
    roleLabel: "Rol",
    timeframeLabel: "Periodo",
    scopeLabel: "Alcance",
    nextLabel: "Siguiente caso de estudio",
    ctaTitle: "¿Buscas liderazgo técnico para un desafío similar?",
    ctaButton: "Conversemos",
  },
  en: {
    backLabel: "Back to projects",
    roleLabel: "Role",
    timeframeLabel: "Timeframe",
    scopeLabel: "Scope",
    nextLabel: "Next case study",
    ctaTitle: "Looking for technical leadership on a similar challenge?",
    ctaButton: "Let's talk",
  },
};

export const caseStudies: Record<Locale, Record<CaseStudySlug, CaseStudyDetail>> = {
  es: {
    gespad: {
      slug: "gespad",
      nextSlug: "gsk",
      nextTitle: "Ecosistema Digital GSK",
      badge: "EN CURSO · NDA",
      title: "GESPAD — Modernización de Sistema Crítico (Sonda · SII)",
      subtitle:
        "Transición del sistema legacy SISPAD hacia una plataforma moderna de Gestión de Peticiones Administrativas para contribuyentes (Internet) y funcionarios (Intranet).",
      role: "Líder Técnico (célula de 3 desarrolladores)",
      timeframe: "Enero 2026 — Actualidad",
      scope: "Sector público crítico · Internet + Intranet",
      stack: ["Vue.js", "Vuetify", "TypeScript", "Spring Boot 4", "Java 25", "PostgreSQL", "Oracle"],
      challengeTitle: "El reto",
      challenge:
        "Modernizar una puerta de entrada crítica para el Servicio de Impuestos Internos sin interrumpir la continuidad operativa ni perder reglas de negocio acumuladas en el sistema legacy SISPAD, coordinando dos portales (Internet e Intranet) e integraciones con múltiples servicios core institucionales.",
      architectureTitle: "Decisiones de arquitectura",
      architecturePoints: [
        {
          label: "Núcleo Frontend Compartido (Vue + Vuetify)",
          detail:
            "Diseño de una arquitectura modular que alimenta tanto el portal de contribuyentes como el de funcionarios, compartiendo componentes validados, reglas de accesibilidad y contratos de estado.",
        },
        {
          label: "Alineación Backend & Servicios Core (Spring Boot 4 + Java 25)",
          detail:
            "Definición temprana de contratos API e integración directa con servicios transversales del SII (gestión de trámites, gestión documental y ecosistemas internos) sobre PostgreSQL y Oracle.",
        },
        {
          label: "Ecosistema Agéntico AI-Native",
          detail:
            "Estandarización de agentes, skills, servidores MCP y memoria compartida para la célula, acelerando entregas sin sacrificar legibilidad ni control arquitectónico.",
        },
      ],
      leadershipTitle: "Liderazgo, QA y relación con cliente",
      leadershipPoints: [
        "Autoría de los documentos de diseño técnico por cada hito antes de iniciar implementación.",
        "Toma de decisiones críticas de arquitectura y alcance en conjunto con el Jefe de Proyecto (JP).",
        "Dirección técnica de QA para validar criterios de aceptación y casos borde antes de certificación.",
        "Comunicación directa, transparente y constructiva con el cliente para negociar expectativas y mitigar riesgos.",
      ],
      impactTitle: "Impacto",
      impactPoints: [
        "Entregas por hito alineadas a alcance con visibilidad técnica clara para JP y cliente.",
        "Reducción temprana de riesgos de integración en la transición desde el sistema legacy.",
        "Equipo de 3 desarrolladores operando bajo estándares compartidos de arquitectura y flujos AI-Native.",
      ],
    },
    gsk: {
      slug: "gsk",
      nextSlug: "gespad",
      nextTitle: "GESPAD — Modernización SII",
      badge: "PRODUCCIÓN · NDA",
      title: "Ecosistema Digital GSK — Portales Multi-Región & Calendario",
      subtitle:
        "Arquitectura desacoplada para portales informativos de salud y gestión de eventos internos en más de 10 mercados de Latinoamérica y el Caribe.",
      role: "Referente Técnico & Full Stack Developer",
      timeframe: "VML Chile · Multi-región",
      scope: "10 países CARICAM + 3 Región Andina · ES/EN",
      stack: ["Vue.js", "Nuxt", "AdonisJS", "JWT", "MySQL", "i18n ES/EN"],
      challengeTitle: "El reto",
      challenge:
        "Desplegar y mantener portales informativos de salud en múltiples países con requerimientos regulatorios, soporte bilingüe (ES/EN) y un calendario interno seguro, evitando duplicar bases de código por mercado.",
      architectureTitle: "Decisiones de arquitectura",
      architecturePoints: [
        {
          label: "Portales Multi-País en Nuxt (SSR / SEO)",
          detail:
            "Consolidación de una arquitectura modular orientada a SSR, SEO e internacionalización para operar 10 mercados de CARICAM y 3 de Región Andina desde un núcleo compartido.",
        },
        {
          label: "API REST Desacoplada & Calendario Seguro (AdonisJS + JWT)",
          detail:
            "Servicios REST en AdonisJS con autenticación JWT y persistencia en MySQL para administrar contenidos regionales y calendario de eventos internos con control de acceso.",
        },
      ],
      leadershipTitle: "Rol técnico y coordinación",
      leadershipPoints: [
        "Referente técnico en decisiones de arquitectura frontend y backend junto a UX/UI, QA y cuentas.",
        "Estandarización de componentes reutilizables para acelerar el onboarding de nuevos países.",
        "Gestión de despliegues multi-región manteniendo estabilidad y consistencia visual.",
      ],
      impactTitle: "Impacto",
      impactPoints: [
        "Unificación tecnológica en más de 10 países reduciendo drásticamente la duplicación de código.",
        "Operación segura y desacoplada de calendarios y portales bilingües en producción.",
        "Menor tiempo de salida a producción para nuevos mercados regionales.",
      ],
    },
  },
  en: {
    gespad: {
      slug: "gespad",
      nextSlug: "gsk",
      nextTitle: "GSK Digital Ecosystem",
      badge: "IN PROGRESS · NDA",
      title: "GESPAD — Mission-Critical Modernization (Sonda · SII)",
      subtitle:
        "Modernizing the legacy SISPAD platform into an Administrative Petitions Management system serving both taxpayers (Internet) and internal officers (Intranet).",
      role: "Tech Lead (3-developer squad)",
      timeframe: "January 2026 — Present",
      scope: "Mission-critical public sector · Internet + Intranet",
      stack: ["Vue.js", "Vuetify", "TypeScript", "Spring Boot 4", "Java 25", "PostgreSQL", "Oracle"],
      challengeTitle: "The challenge",
      challenge:
        "Modernize a mission-critical entry point for Chile's IRS (SII) without disrupting operational continuity or losing legacy business rules from SISPAD, coordinating two portals (Internet and Intranet) and integrations across core institutional services.",
      architectureTitle: "Architectural decisions",
      architecturePoints: [
        {
          label: "Shared Frontend Core (Vue + Vuetify)",
          detail:
            "Modular frontend architecture powering both taxpayer and internal officer portals with shared validated components, accessibility standards, and clear state contracts.",
        },
        {
          label: "Backend & Core Services Alignment (Spring Boot 4 + Java 25)",
          detail:
            "Early API contract definition and direct integration with core SII services (case management, document management, and internal ecosystems) across PostgreSQL and Oracle.",
        },
        {
          label: "AI-Native Agentic Workflow",
          detail:
            "Standardized agents, skills, MCP servers, and shared memory for the squad—accelerating delivery while preserving readability and architectural control.",
        },
      ],
      leadershipTitle: "Leadership, QA & client alignment",
      leadershipPoints: [
        "Authoring milestone technical design documents prior to implementation.",
        "Making critical architecture and scope calls alongside the Project Manager (PM).",
        "Directing QA validation to verify acceptance criteria and edge cases before certification.",
        "Direct, transparent communication with the client to align expectations and mitigate risks.",
      ],
      impactTitle: "Impact",
      impactPoints: [
        "Scope-aligned milestone deliveries with clear technical visibility for PM and client.",
        "Early mitigation of integration risks during the legacy transition.",
        "3-developer squad operating under shared architectural standards and AI-Native workflows.",
      ],
    },
    gsk: {
      slug: "gsk",
      nextSlug: "gespad",
      nextTitle: "GESPAD — SII Modernization",
      badge: "BUILT & SHIPPED · NDA",
      title: "GSK Digital Ecosystem — Multi-Region Portals & Calendar",
      subtitle:
        "Decoupled architecture powering health information portals and internal event management across 10+ LATAM and Caribbean markets.",
      role: "Technical Lead & Full Stack Developer",
      timeframe: "VML Chile · Multi-region",
      scope: "10 CARICAM + 3 Andean markets · ES/EN",
      stack: ["Vue.js", "Nuxt", "AdonisJS", "JWT", "MySQL", "i18n ES/EN"],
      challengeTitle: "The challenge",
      challenge:
        "Deploy and maintain health portals across multiple countries with regional requirements, full ES/EN bilingual support, and a secure internal calendar without duplicating codebases per market.",
      architectureTitle: "Architectural decisions",
      architecturePoints: [
        {
          label: "Multi-Country Nuxt Portals (SSR / SEO)",
          detail:
            "Modular SSR, SEO, and i18n architecture powering 10 CARICAM markets and 3 Andean countries from a single shared core.",
        },
        {
          label: "Decoupled REST API & Secure Calendar (AdonisJS + JWT)",
          detail:
            "AdonisJS REST services with JWT authentication and MySQL persistence managing regional content and access-controlled internal event calendars.",
        },
      ],
      leadershipTitle: "Technical ownership & coordination",
      leadershipPoints: [
        "Technical reference for frontend and backend architecture alongside UX/UI, QA, and account teams.",
        "Standardized reusable components to speed up regional rollouts.",
        "Managed multi-region deployments while keeping visual consistency and stability.",
      ],
      impactTitle: "Impact",
      impactPoints: [
        "Unified tech foundation across 10+ countries with significantly less code duplication.",
        "Secure, decoupled operation of bilingual portals and internal calendars in production.",
        "Faster time-to-production when onboarding new regional markets.",
      ],
    },
  },
};
