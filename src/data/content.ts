export type Locale = "es" | "en";

export type ProjectCategory = "all" | "architecture" | "frontend" | "fullstack";

export interface SocialLinkItem {
  id: "linkedin" | "github" | "getonboard" | "email";
  label: string;
  href: string;
  ariaLabel: string;
  external: boolean;
}

export interface ProjectLink {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

export interface ProjectCaseStudy {
  id: string;
  name: string;
  featured?: boolean;
  visualType: "architecture-sonda" | "architecture-gsk" | "screenshot";
  image?: string;
  imageAlt: string;
  role: string;
  timeframe: string;
  categories: Exclude<ProjectCategory, "all">[];
  challenge: string;
  decisions: string;
  impact: string;
  tags: string[];
  statusBadge?: string;
  links: ProjectLink[];
}

export interface LeadershipPillar {
  icon: "layers" | "users" | "compass" | "zap";
  title: string;
  summary: string;
  bullets: string[];
}

export interface ExperienceEntry {
  id: string;
  position: string;
  company: string;
  years: string;
  summary: string;
  functions: string[];
  tech: string[];
}

export interface CapabilityGroup {
  title: string;
  items: string[];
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
    links: { href: string; label: string; id: string }[];
    langSwitchLabel: string;
  };
  hero: {
    availability: string;
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    titleEnd: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    metrics: { value: string; label: string; detail: string }[];
  };
  projects: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    filters: { id: ProjectCategory; label: string }[];
    labels: {
      role: string;
      challenge: string;
      decisions: string;
      impact: string;
      sondaBadge: string;
      sondaTitle: string;
      sondaSubtitle: string;
      gskBadge: string;
      gskTitle: string;
      gskSubtitle: string;
    };
    items: ProjectCaseStudy[];
  };
  leadership: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    pillars: LeadershipPillar[];
  };
  experience: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: ExperienceEntry[];
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    capabilitiesHeading: string;
    capabilities: CapabilityGroup[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    description: string;
    locationBadge: string;
    email: string;
    copyLabel: string;
    copiedLabel: string;
    emailCta: string;
  };
  footer: {
    tagline: string;
    builtWith: string;
    backToTop: string;
  };
  socialLinks: SocialLinkItem[];
}

const EMAIL = "codebyjean@gmail.com";

export const content: Record<Locale, PortfolioContent> = {
  es: {
    meta: {
      title: "Jean Rodríguez | Frontend Lead & Tech Lead",
      description:
        "Frontend Lead & Tech Lead con más de 5 años de experiencia liderando arquitectura web, modernización de sistemas legacy en Sonda (SII) y entregas digitales multi-región.",
      keywords:
        "frontend lead, tech lead, arquitectura frontend, liderazgo técnico, Sonda, SII, GESPAD, Vue, Vuetify, Spring Boot, React, Astro, Chile, remoto",
      ogLocale: "es_CL",
      jobTitle: "Frontend Lead & Tech Lead",
    },
    nav: {
      homeLabel: "CodeByJean — Volver al inicio",
      skipToContent: "Saltar al contenido principal",
      openMenu: "Abrir menú de navegación",
      closeMenu: "Cerrar menú de navegación",
      langSwitchLabel: "Selector de idioma",
      links: [
        { id: "projects", href: "#projects", label: "Casos de estudio" },
        { id: "leadership", href: "#leadership", label: "Liderazgo" },
        { id: "experience", href: "#experience", label: "Experiencia" },
        { id: "about", href: "#about", label: "Capacidades" },
        { id: "contact", href: "#contact", label: "Contacto" },
      ],
    },
    hero: {
      availability: "Abierto a oportunidades · Frontend Lead / Tech Lead · Remoto",
      eyebrow: "JEAN RODRÍGUEZ · SANTIAGO, CHILE",
      titleStart: "Transformo objetivos de negocio en ",
      titleHighlight: "arquitectura web y equipos",
      titleEnd: " de alto rendimiento.",
      description:
        "Más de 5 años construyendo plataformas en producción. Actualmente lidero técnicamente en Sonda un equipo de 3 desarrolladores en la modernización de un sistema crítico para el SII (GESPAD), definiendo diseño por hito, coordinando QA, tomando decisiones clave con JP y gestionando expectativas con cliente.",
      primaryCta: "Ver casos de estudio",
      secondaryCta: "Contactar",
      metrics: [
        {
          value: "5+ años",
          label: "Trayectoria en producción",
          detail: "Sector público crítico (SII), agencia internacional y consultoría.",
        },
        {
          value: "Tech Lead",
          label: "Liderazgo técnico actual",
          detail: "Liderando equipo de 3 devs en Sonda (diseño por hito, QA y JP).",
        },
        {
          value: "10+ mercados",
          label: "Plataformas multi-región",
          detail: "Portales bilingües y despliegues regionales (GSK).",
        },
        {
          value: "AI-Native",
          label: "Ecosistema agéntico",
          detail: "Estándares de IA para equipos: agentes, skills, MCP y memoria compartida.",
        },
      ],
    },
    projects: {
      eyebrow: "01 / CASOS DE ESTUDIO",
      heading: "Proyectos donde lideré arquitectura y entrega",
      subtitle:
        "Selección enfocada en liderazgo técnico, decisiones de arquitectura y soluciones en producción.",
      filters: [
        { id: "all", label: "Todos" },
        { id: "architecture", label: "Arquitectura & Liderazgo" },
        { id: "frontend", label: "Frontend & Performance" },
        { id: "fullstack", label: "Full Stack" },
      ],
      labels: {
        role: "Rol",
        challenge: "Reto",
        decisions: "Decisiones técnicas y liderazgo",
        impact: "Impacto",
        sondaBadge: "Proyecto insignia actual · Sector público crítico",
        sondaTitle: "GESPAD — Modernización de SISPAD (Sonda · SII)",
        sondaSubtitle: "Puerta de entrada para contribuyentes (Internet) y funcionarios (Intranet)",
        gskBadge: "Arquitectura multi-región · 10+ países",
        gskTitle: "Ecosistema Digital GSK (CARICAM · Región Andina · Calendar)",
        gskSubtitle: "Arquitectura desacoplada Nuxt + AdonisJS + JWT",
      },
      items: [
        {
          id: "sonda-gespad",
          name: "GESPAD — Modernización de Sistema Legacy (Sonda · SII)",
          featured: true,
          visualType: "architecture-sonda",
          imageAlt: "Diagrama de arquitectura de GESPAD para Internet e Intranet sobre Vue, Spring Boot, PostgreSQL y Oracle",
          role: "Líder Técnico (Proyecto GESPAD)",
          timeframe: "Sonda · En curso",
          categories: ["architecture", "frontend", "fullstack"],
          challenge:
            "Modernizar el sistema legacy SISPAD hacia GESPAD (Gestión de Peticiones Administrativas) para el Servicio de Impuestos Internos (SII), operando como puerta de entrada tanto para contribuyentes (Internet) como para funcionarios asignados (Intranet).",
          decisions:
            "Lidero un equipo de 3 personas asumiendo la arquitectura frontend en Vue + Vuetify y colaborando activamente con el backend (Spring Boot 4, Java 25, PostgreSQL y Oracle) e integraciones con múltiples servicios core del SII (gestión de trámites, gestión documental y plataformas internas). Redacto los documentos de diseño técnico de cada hito, dirijo la coordinación con QA y actores del proyecto, tomo decisiones críticas de implementación junto al JP, llevo la comunicación directa con el cliente y lidero la adopción de un ecosistema agéntico estandarizado (agentes, skills, MCP y memoria compartida) para multiplicar la productividad.",
          impact:
            "Entregas por hito alineadas a alcance, reducción de riesgos técnicos en la transición del legacy y coordinación fluida entre cliente, JP, QA y desarrollo.",
          tags: ["Vue.js", "Vuetify", "Spring Boot 4", "Java 25", "PostgreSQL", "Oracle"],
          statusBadge: "En curso · Código privado (NDA)",
          links: [],
        },
        {
          id: "gsk-ecosystem",
          name: "Ecosistema GSK — Portales de Salud Multi-País & Calendario Interno",
          featured: false,
          visualType: "architecture-gsk",
          imageAlt: "Diagrama de arquitectura multi-región para el ecosistema GSK",
          role: "Referente Técnico & Desarrollador Full Stack",
          timeframe: "VML Chile",
          categories: ["architecture", "frontend", "fullstack"],
          challenge:
            "Desplegar portales informativos de salud y herramientas internas para múltiples mercados de Latinoamérica y el Caribe (10 países en CARICAM y 3 en Región Andina) con soporte bilingüe (ES/EN) y gestión segura de eventos internos.",
          decisions:
            "Consolidé una arquitectura modular en Vue/Nuxt orientada a SEO/SSR e i18n, conectada a APIs REST en AdonisJS con autenticación JWT y MySQL, estandarizando componentes reutilizables entre mercados.",
          impact:
            "Unificación tecnológica en 10+ países, menor duplicación de código entre portales regionales y operación segura de calendarios internos.",
          tags: ["Vue.js", "Nuxt", "AdonisJS", "JWT", "MySQL", "i18n ES/EN"],
          statusBadge: "Código privado · NDA",
          links: [],
        },
        {
          id: "vml-academy",
          name: "VML Academy",
          visualType: "screenshot",
          image: "images/screenshots/screenshot_vml_academy.webp",
          imageAlt: "Captura del sitio web VML Academy",
          role: "Frontend & Full Stack Developer",
          timeframe: "VML Chile",
          categories: ["frontend", "fullstack"],
          challenge:
            "Crear la plataforma digital del programa de formación de VML Chile para postulaciones de estudiantes universitarios y jóvenes profesionales.",
          decisions:
            "Implementé la interfaz en React con persistencia en MongoDB y despliegue continuo en Vercel, priorizando claridad del flujo de postulación y estabilidad en picos de tráfico.",
          impact:
            "Plataforma activa en producción para captación y gestión de nuevas generaciones de talento digital.",
          tags: ["React", "JavaScript", "CSS", "MongoDB", "Vercel"],
          links: [
            {
              label: "Ver en producción",
              href: "https://www.vmlacademy.cl/",
              variant: "primary",
            },
          ],
        },
        {
          id: "reebok-lollapalooza",
          name: "Reebok Lollapalooza",
          visualType: "screenshot",
          image: "images/screenshots/screenshot_reebok_lollapalooza.webp",
          imageAlt: "Captura de la landing page Reebok Lollapalooza",
          role: "Lead Frontend Implementation",
          timeframe: "VML Chile",
          categories: ["frontend", "architecture"],
          challenge:
            "Lanzar una experiencia promocional de alto impacto visual y carga ultrarrápida para campaña masiva de Lollapalooza en tiempo acotado.",
          decisions:
            "Elegí Astro + Tailwind CSS para entregar HTML estático con mínimo JavaScript en cliente, asegurando tiempos de carga inmediatos desde dispositivos móviles.",
          impact:
            "Entrega puntual para campaña masiva con alta fluidez móvil y excelente rendimiento percibido.",
          tags: ["Astro", "Tailwind CSS", "JavaScript"],
          statusBadge: "Campaña finalizada",
          links: [],
        },
        {
          id: "activia-bienestar",
          name: "Activia — Test de Bienestar",
          visualType: "screenshot",
          image: "images/screenshots/screenshot_test_bienestar_activia.webp",
          imageAlt: "Captura del Test de Bienestar para Activia",
          role: "Full Stack Developer",
          timeframe: "VML Chile",
          categories: ["fullstack", "frontend"],
          challenge:
            "Construir un test interactivo de hábitos de bienestar conectado a almacenamiento confiable de respuestas y resultados personalizados.",
          decisions:
            "Diseñé el flujo paso a paso en JavaScript nativo optimizado integrado con una API ligera en PHP + Slim Framework y MySQL.",
          impact:
            "Experiencia interactiva estable en campaña nacional sin sobrecarga de dependencias externas.",
          tags: ["JavaScript", "PHP", "Slim Framework", "MySQL", "HTML/CSS"],
          links: [
            {
              label: "Ver en producción",
              href: "https://www.activiachile.cl/evalua-tu-flora/test.html",
              variant: "primary",
            },
          ],
        },
      ],
    },
    leadership: {
      eyebrow: "02 / PROPUESTA DE LIDERAZGO",
      heading: "Cómo aporto valor como Frontend Lead / Tech Lead",
      subtitle:
        "Más allá de escribir código, mi foco es multiplicar la efectividad del equipo, alinear al cliente y reducir la fricción técnica.",
      pillars: [
        {
          icon: "layers",
          title: "Arquitectura Frontend & Diseño Técnico",
          summary:
            "Elaboración de documentos de diseño técnico por hito, estándares de componentes compartidos y alineación directa con la arquitectura backend.",
          bullets: [
            "Definición de contratos claros entre UI, estado y servicios/APIs.",
            "Selección pragmática del stack y prevención temprana de deuda técnica.",
          ],
        },
        {
          icon: "users",
          title: "Liderazgo de Equipo & Coordinación QA",
          summary:
            "Dirección técnica cotidiana de células de desarrollo, articulando el trabajo entre desarrolladores, QA y distintos actores del proyecto.",
          bullets: [
            "Code reviews constructivos, desbloqueo técnico diario y mentoría cercana.",
            "Acompañamiento a QA para validar criterios de aceptación y casos borde.",
          ],
        },
        {
          icon: "compass",
          title: "Gestión con JP & Negociación con Cliente",
          summary:
            "Comunicación activa, colaborativa y constructiva con cliente y Jefatura de Proyecto para negociar expectativas y minimizar riesgos.",
          bullets: [
            "Toma de decisiones críticas de implementación con respaldo total del JP.",
            "Traducción de requerimientos complejos en hitos alcanzables y predecibles.",
          ],
        },
        {
          icon: "zap",
          title: "Ingeniería Agéntica & Adopción de IA en Equipos",
          summary:
            "Diseño de estándares y ecosistemas de desarrollo con IA para multiplicar la velocidad de entrega sin sacrificar arquitectura, performance ni accesibilidad.",
          bullets: [
            "Estandarización de memoria compartida, agentes, skills, plugins y servidores MCP para equipos.",
            "Capacitación y mentoría práctica para guiar a desarrolladores en flujos guiados por specs, Core Web Vitals y calidad en producción.",
          ],
        },
      ],
    },
    experience: {
      eyebrow: "03 / TRAYECTORIA",
      heading: "Experiencia laboral",
      subtitle:
        "Evolución desde ingeniería I+D y Full Stack hasta liderazgo técnico en modernizaciones de alto impacto.",
      items: [
        {
          id: "sonda",
          position: "Desarrollador de Software · Líder Técnico (Proyecto GESPAD)",
          company: "Sonda (Cliente: SII — Servicio de Impuestos Internos)",
          years: "Enero 2026 — Actualidad",
          summary:
            "Modernización del sistema legacy SISPAD hacia GESPAD (Gestión de Peticiones Administrativas), puerta de entrada para contribuyentes vía Internet y funcionarios vía Intranet.",
          functions: [
            "Liderazgo técnico de un equipo de 3 personas en el proyecto GESPAD, tomando decisiones críticas de implementación junto al Jefe de Proyecto (JP).",
            "Responsable principal de la arquitectura y desarrollo frontend (Vue + Vuetify), colaborando activamente con backend (Spring Boot 4, Java 25, PostgreSQL, Oracle) para cumplir los alcances de cada hito.",
            "Colaboración directa en integraciones con múltiples servicios core del SII (gestión de trámites, gestión documental y ecosistemas internos).",
            "Creación del documento de diseño técnico para cada hito y dirección técnica de QA y actores involucrados en el proyecto.",
            "Definición de un ecosistema estándar de desarrollo agéntico con IA (memoria compartida, agentes, skills, plugins y MCP), guiando al equipo para multiplicar la productividad manteniendo rigor técnico.",
            "Comunicación activa, colaborativa y constructiva con el cliente para alcanzar acuerdos, negociar expectativas y minimizar riesgos.",
          ],
          tech: [
            "Vue.js",
            "Vuetify",
            "Spring Boot 4",
            "Java 25",
            "PostgreSQL",
            "Oracle",
          ],
        },
        {
          id: "vml-chile",
          position: "Desarrollador Full Stack & Referente Técnico",
          company: "VML Chile",
          years: "Diciembre 2020 — Julio 2025",
          summary:
            "Más de 4 años y medio en agencia digital desarrollando e impulsando técnicamente plataformas web y campañas para marcas de alto alcance.",
          functions: [
            "Liderazgo técnico y autogestión de proyectos web de pequeña y mediana escala, coordinando decisiones de arquitectura y tiempos de entrega.",
            "Diseño y desarrollo de arquitecturas frontend modernas con Astro, Tailwind CSS, Vue/Nuxt y React.",
            "Implementación de servicios backend y APIs REST seguras con AdonisJS, PHP, Laravel y Slim Framework.",
            "Colaboración directa con equipos multidisciplinarios (UX/UI, QA, cuentas y producto) bajo metodologías ágiles.",
          ],
          tech: [
            "Astro",
            "React",
            "Vue.js / Nuxt",
            "Tailwind CSS",
            "JavaScript",
            "AdonisJS",
            "PHP / Laravel",
            "Slim Framework",
          ],
        },
        {
          id: "psicologia-chile",
          position: "Desarrollador Full Stack Freelance",
          company: "Psicología Chile",
          years: "Junio 2020 — Diciembre 2020",
          summary:
            "Modernización de plataforma de salud digital enfocada en reservas y consultas psicológicas online.",
          functions: [
            "Evolución y mantenimiento del sistema de agendamiento y sesiones online en producción.",
            "Desarrollo de nuevas funcionalidades orientadas a reducir fricción de reserva y mejorar el rendimiento.",
            "Creación de landing page optimizada para conectar tráfico orgánico con el flujo de agendamiento.",
          ],
          tech: ["PHP", "Laravel", "JavaScript", "HTML", "CSS"],
        },
        {
          id: "kuantum",
          position: "Desarrollador Full Stack Freelance",
          company: "Kuantum",
          years: "Agosto 2019 — Mayo 2020",
          summary:
            "Desarrollo de software a medida para clientes corporativos y entidades gubernamentales.",
          functions: [
            "Diseño y desarrollo de dashboards analíticos para visualización de datos de medidores inteligentes.",
            "Construcción de aplicaciones de gestión y filtrado avanzado de catálogos entre usuarios y vendedores.",
          ],
          tech: ["PHP", "Laravel", "JavaScript", "MySQL", "HTML", "CSS"],
        },
        {
          id: "america-veintiuno",
          position: "Ingeniero de Investigación y Desarrollo",
          company: "América Veintiuno",
          years: "Marzo 2017 — Junio 2019",
          summary:
            "Base sólida en infraestructura Linux, evaluación tecnológica e implementación de soluciones open source.",
          functions: [
            "Investigación, evaluación e implementación de herramientas open source adaptadas a requerimientos de negocio.",
            "Configuración y personalización de plataformas de gestión de proyectos y seguimiento de tickets/bugs.",
          ],
          tech: ["PHP", "Laravel", "Linux", "MySQL", "Apache"],
        },
      ],
    },
    about: {
      eyebrow: "04 / PERFIL & STACK",
      heading: "Sobre mí y capacidades técnicas",
      paragraphs: [
        "Soy Jean Rodríguez, ingeniero de software autodidacta con más de 5 años de trayectoria en producción. Actualmente en Sonda lidero técnicamente un equipo de 3 desarrolladores en la modernización de SISPAD hacia GESPAD para el SII, combinando arquitectura frontend, documentación técnica por hito, coordinación con QA y relación directa con cliente junto al JP.",
        "Busco dar el salto formal hacia una posición de Frontend Lead o Tech Lead donde pueda consolidar estas responsabilidades: definir arquitectura escalable, elevar los estándares de ingeniería y construir acuerdos técnicos sólidos entre negocio, producto y equipo.",
      ],
      capabilitiesHeading: "Mapa de capacidades",
      capabilities: [
        {
          title: "Frontend & Arquitectura",
          items: [
            "Vue.js, Vuetify, Nuxt, React, Next.js, Astro",
            "TypeScript, JavaScript ES+, HTML5 semántico",
            "Tailwind CSS, Design Systems, CSS Architecture",
            "Core Web Vitals, SSR/SSG, Accesibilidad (WCAG)",
          ],
        },
        {
          title: "Backend & Datos",
          items: [
            "Spring Boot 4, Java 25, Node.js, AdonisJS",
            "APIs REST, JWT Auth, PHP (Laravel, Slim)",
            "PostgreSQL, Oracle, MySQL, MongoDB",
            "Linux, Apache, Vercel, GitHub Actions CI/CD",
          ],
        },
        {
          title: "Liderazgo & Delivery",
          items: [
            "Liderazgo de células técnicas y mentoría",
            "Documentos de diseño técnico por hito",
            "Ecosistema de IA para equipos (agentes, skills, plugins, MCP y memoria compartida)",
            "Coordinación de QA, JP y stakeholders",
            "Negociación de expectativas y gestión de riesgos",
          ],
        },
      ],
    },
    contact: {
      eyebrow: "05 / CONTACTO",
      heading: "¿Buscas un Frontend Lead o Tech Lead para tu equipo?",
      description:
        "Estoy abierto a conversar sobre oportunidades remotas o híbridas donde pueda liderar arquitectura frontend, ordenar procesos técnicos y potenciar equipos de desarrollo.",
      locationBadge: "Santiago, Chile (UTC-3) · Remoto / Híbrido",
      email: EMAIL,
      copyLabel: "Copiar correo",
      copiedLabel: "¡Correo copiado!",
      emailCta: "Enviar correo",
    },
    footer: {
      tagline: "Frontend Lead & Tech Lead · Arquitectura Web & Liderazgo Técnico",
      builtWith: "Construido con Astro puro (0 KB React runtime).",
      backToTop: "Volver arriba",
    },
    socialLinks: [
      {
        id: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/codebyjean/",
        ariaLabel: "Perfil de LinkedIn (se abre en una nueva pestaña)",
        external: true,
      },
      {
        id: "github",
        label: "GitHub",
        href: "https://github.com/CodeByJean",
        ariaLabel: "Perfil de GitHub (se abre en una nueva pestaña)",
        external: true,
      },
      {
        id: "getonboard",
        label: "Get on Board",
        href: "https://www.getonbrd.com/p/jean-rodriguez-4634",
        ariaLabel: "Perfil de Get on Board (se abre en una nueva pestaña)",
        external: true,
      },
      {
        id: "email",
        label: "Email",
        href: `mailto:${EMAIL}`,
        ariaLabel: "Enviar correo electrónico a Jean Rodríguez",
        external: false,
      },
    ],
  },
  en: {
    meta: {
      title: "Jean Rodríguez | Frontend Lead & Tech Lead",
      description:
        "Frontend Lead & Tech Lead with 5+ years of experience leading web architecture, legacy system modernization at Sonda (SII), and multi-region digital deliveries.",
      keywords:
        "frontend lead, tech lead, frontend architecture, technical leadership, Sonda, SII, GESPAD, Vue, Vuetify, Spring Boot, React, Astro, Chile, remote",
      ogLocale: "en_US",
      jobTitle: "Frontend Lead & Tech Lead",
    },
    nav: {
      homeLabel: "CodeByJean — Back to top",
      skipToContent: "Skip to main content",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      langSwitchLabel: "Language switcher",
      links: [
        { id: "projects", href: "#projects", label: "Case Studies" },
        { id: "leadership", href: "#leadership", label: "Leadership" },
        { id: "experience", href: "#experience", label: "Experience" },
        { id: "about", href: "#about", label: "Capabilities" },
        { id: "contact", href: "#contact", label: "Contact" },
      ],
    },
    hero: {
      availability: "Open to opportunities · Frontend Lead / Tech Lead · Remote",
      eyebrow: "JEAN RODRÍGUEZ · SANTIAGO, CHILE",
      titleStart: "Turning business goals into ",
      titleHighlight: "scalable web architecture & high-performing",
      titleEnd: " teams.",
      description:
        "5+ years shipping production web platforms. Currently serving as Tech Lead on the GESPAD project at Sonda for a 3-developer team modernizing a mission-critical public system for Chile's IRS (SII), authoring milestone design docs, directing QA, making critical decisions with the PM, and managing client expectations.",
      primaryCta: "Explore case studies",
      secondaryCta: "Get in touch",
      metrics: [
        {
          value: "5+ years",
          label: "Production experience",
          detail: "Mission-critical public sector (SII), global agency & consulting.",
        },
        {
          value: "Tech Lead",
          label: "Current project leadership",
          detail: "Leading a 3-dev team at Sonda (milestone specs, QA & PM).",
        },
        {
          value: "10+ markets",
          label: "Multi-region platforms",
          detail: "Bilingual portals and regional rollouts (GSK).",
        },
        {
          value: "AI-Native",
          label: "Agentic ecosystem",
          detail: "Team AI standards: agents, skills, MCP & shared memory.",
        },
      ],
    },
    projects: {
      eyebrow: "01 / CASE STUDIES",
      heading: "Selected work where I led architecture & delivery",
      subtitle:
        "Case studies focused on technical leadership, architectural trade-offs, and production impact.",
      filters: [
        { id: "all", label: "All" },
        { id: "architecture", label: "Architecture & Lead" },
        { id: "frontend", label: "Frontend & Performance" },
        { id: "fullstack", label: "Full Stack" },
      ],
      labels: {
        role: "Role",
        challenge: "Challenge",
        decisions: "Technical & leadership decisions",
        impact: "Impact",
        sondaBadge: "Current Flagship Project · Mission-critical public sector",
        sondaTitle: "GESPAD — SISPAD Legacy Modernization (Sonda · SII)",
        sondaSubtitle: "Unified entry point for taxpayers (Internet) & tax officials (Intranet)",
        gskBadge: "Multi-region architecture · 10+ countries",
        gskTitle: "GSK Digital Ecosystem (CARICAM · Andean Region · Calendar)",
        gskSubtitle: "Decoupled Nuxt + AdonisJS + JWT architecture",
      },
      items: [
        {
          id: "sonda-gespad",
          name: "GESPAD — Legacy System Modernization (Sonda · SII)",
          featured: true,
          visualType: "architecture-sonda",
          imageAlt: "GESPAD architecture diagram for Internet and Intranet on Vue, Spring Boot, PostgreSQL and Oracle",
          role: "Tech Lead (GESPAD Project)",
          timeframe: "Sonda · Ongoing",
          categories: ["architecture", "frontend", "fullstack"],
          challenge:
            "Modernize the legacy SISPAD system into GESPAD (Administrative Requests Management) for Chile's Internal Revenue Service (SII), serving as the core entry point for taxpayers over the Internet and assigned officials via Intranet.",
          decisions:
            "Leading a 3-engineer team while owning frontend architecture (Vue + Vuetify) and collaborating closely with backend (Spring Boot 4, Java 25, PostgreSQL, Oracle) and integrations across multiple core SII services (case/workflow management, document management, and internal institutional platforms). I author technical design documents for each milestone, direct QA and project stakeholders, make critical implementation decisions alongside the PM, manage client expectations, and drive an internal agentic AI standard (agents, skills, MCP & shared memory) to multiply delivery velocity.",
          impact:
            "On-scope milestone execution, reduced technical risk during legacy transition, and tight alignment across client, PM, QA, and engineering.",
          tags: ["Vue.js", "Vuetify", "Spring Boot 4", "Java 25", "PostgreSQL", "Oracle"],
          statusBadge: "Ongoing · Private code (NDA)",
          links: [],
        },
        {
          id: "gsk-ecosystem",
          name: "GSK Ecosystem — Multi-Country Health Portals & Internal Calendar",
          featured: false,
          visualType: "architecture-gsk",
          imageAlt: "Multi-region architecture diagram for the GSK digital ecosystem",
          role: "Technical Lead & Full Stack Developer",
          timeframe: "VML Chile",
          categories: ["architecture", "frontend", "fullstack"],
          challenge:
            "Ship patient health portals and internal scheduling tools across Latin America & the Caribbean (10 countries in CARICAM and 3 in the Andean region) with ES/EN localization and secure event management.",
          decisions:
            "Standardized a modular Vue/Nuxt architecture for SEO/SSR and i18n portals paired with AdonisJS REST APIs, JWT authentication, and MySQL, maximizing component reuse across markets.",
          impact:
            "Unified technical foundation across 10+ countries, reduced cross-market code duplication, and secured internal event operations.",
          tags: ["Vue.js", "Nuxt", "AdonisJS", "JWT", "MySQL", "i18n ES/EN"],
          statusBadge: "Private code · NDA",
          links: [],
        },
        {
          id: "vml-academy",
          name: "VML Academy",
          visualType: "screenshot",
          image: "images/screenshots/screenshot_vml_academy.webp",
          imageAlt: "Screenshot of VML Academy web application",
          role: "Frontend & Full Stack Developer",
          timeframe: "VML Chile",
          categories: ["frontend", "fullstack"],
          challenge:
            "Build the digital platform for VML Chile's training program to handle applications from university students and young professionals.",
          decisions:
            "Implemented the React frontend backed by MongoDB and deployed on Vercel, focusing on application flow clarity and stability during traffic spikes.",
          impact:
            "Production platform actively supporting talent intake and onboarding for new digital cohorts.",
          tags: ["React", "JavaScript", "CSS", "MongoDB", "Vercel"],
          links: [
            {
              label: "Live site",
              href: "https://www.vmlacademy.cl/",
              variant: "primary",
            },
          ],
        },
        {
          id: "reebok-lollapalooza",
          name: "Reebok Lollapalooza",
          visualType: "screenshot",
          image: "images/screenshots/screenshot_reebok_lollapalooza.webp",
          imageAlt: "Screenshot of Reebok Lollapalooza campaign landing page",
          role: "Lead Frontend Implementation",
          timeframe: "VML Chile",
          categories: ["frontend", "architecture"],
          challenge:
            "Launch a high-impact promotional campaign page for Lollapalooza under tight agency timelines with instant mobile load times.",
          decisions:
            "Selected Astro + Tailwind CSS to deliver static HTML with minimal client-side JavaScript, ensuring fast rendering on mobile networks.",
          impact:
            "On-time campaign launch with smooth mobile responsiveness and strong perceived performance.",
          tags: ["Astro", "Tailwind CSS", "JavaScript"],
          statusBadge: "Completed campaign",
          links: [],
        },
        {
          id: "activia-bienestar",
          name: "Activia — Wellness Assessment",
          visualType: "screenshot",
          image: "images/screenshots/screenshot_test_bienestar_activia.webp",
          imageAlt: "Screenshot of Activia interactive wellness test",
          role: "Full Stack Developer",
          timeframe: "VML Chile",
          categories: ["fullstack", "frontend"],
          challenge:
            "Build an interactive wellness assessment with personalized results and reliable response persistence for a national brand campaign.",
          decisions:
            "Engineered a lightweight multi-step vanilla JavaScript UI connected to a PHP Slim Framework API and MySQL database.",
          impact:
            "Reliable national campaign experience with zero unnecessary frontend framework overhead.",
          tags: ["JavaScript", "PHP", "Slim Framework", "MySQL", "HTML/CSS"],
          links: [
            {
              label: "Live site",
              href: "https://www.activiachile.cl/evalua-tu-flora/test.html",
              variant: "primary",
            },
          ],
        },
      ],
    },
    leadership: {
      eyebrow: "02 / LEADERSHIP VALUE",
      heading: "How I add value as a Frontend Lead / Tech Lead",
      subtitle:
        "Beyond writing code, my focus is multiplying team effectiveness, aligning stakeholders, and removing technical friction.",
      pillars: [
        {
          icon: "layers",
          title: "Frontend Architecture & Technical Design",
          summary:
            "Authoring milestone technical design documents, shared component standards, and close alignment with backend architecture.",
          bullets: [
            "Clear contracts across UI, state management, and REST/data layers.",
            "Pragmatic stack decisions and proactive tech-debt prevention.",
          ],
        },
        {
          icon: "users",
          title: "Team Leadership & QA Coordination",
          summary:
            "Day-to-day technical leadership for engineering squads, coordinating developers, QA, and project stakeholders.",
          bullets: [
            "Constructive code reviews, daily unblocking, and hands-on mentoring.",
            "Partnering with QA on acceptance criteria, edge cases, and release quality.",
          ],
        },
        {
          icon: "compass",
          title: "PM Alignment & Client Negotiation",
          summary:
            "Active, collaborative, and constructive client communication alongside the Project Manager to align expectations and minimize risk.",
          bullets: [
            "Trusted by the PM to make critical architectural and implementation calls.",
            "Translating complex requirements into realistic, predictable milestones.",
          ],
        },
        {
          icon: "zap",
          title: "Agentic Engineering & Team AI Enablement",
          summary:
            "Designing AI development standards and ecosystems that multiply team delivery velocity without compromising architecture, performance, or accessibility.",
          bullets: [
            "Standardizing shared memory, agents, skills, plugins, and MCP servers across engineering teams.",
            "Hands-on enablement and mentoring to guide developers through spec-driven workflows, Core Web Vitals, and production quality.",
          ],
        },
      ],
    },
    experience: {
      eyebrow: "03 / CAREER TRACK",
      heading: "Work experience",
      subtitle:
        "Progression from R&D and Full Stack engineering to technical leadership on high-impact modernizations.",
      items: [
        {
          id: "sonda",
          position: "Software Developer · Tech Lead (GESPAD Project)",
          company: "Sonda (Client: SII — Chilean IRS)",
          years: "January 2026 — Present",
          summary:
            "Leading the modernization of legacy SISPAD into GESPAD (Administrative Requests Management), the entry point for taxpayers (Internet) and officials (Intranet).",
          functions: [
            "Technical lead for a 3-developer team on the GESPAD project, entrusted by the Project Manager to make critical architectural and implementation decisions.",
            "Primary owner of frontend architecture (Vue + Vuetify) while actively collaborating with backend (Spring Boot 4, Java 25, PostgreSQL, Oracle) to meet milestone scope.",
            "Active collaboration on integrations with multiple core SII institutional services (workflow/case management, document management, and internal platforms).",
            "Authored technical design documents per milestone and directed QA and cross-functional project stakeholders.",
            "Defined a standardized agentic AI development ecosystem (shared memory, agents, skills, plugins & MCP), coaching the team to multiply productivity with architectural rigor.",
            "Led active, constructive client communication to reach agreements, negotiate expectations, and mitigate delivery risks.",
          ],
          tech: [
            "Vue.js",
            "Vuetify",
            "Spring Boot 4",
            "Java 25",
            "PostgreSQL",
            "Oracle",
          ],
        },
        {
          id: "vml-chile",
          position: "Full Stack Developer & Technical Lead (Internal)",
          company: "VML Chile",
          years: "December 2020 — July 2025",
          summary:
            "4.5+ years in a global digital agency architecting and delivering web platforms and regional campaigns.",
          functions: [
            "Technical leadership and autonomous ownership of small and mid-scale web projects, driving architectural decisions and delivery timelines.",
            "Designed and built modern frontend architectures with Astro, Tailwind CSS, Vue/Nuxt, and React.",
            "Implemented backend services and secure REST APIs using AdonisJS, PHP, Laravel, and Slim Framework.",
            "Partnered directly with multidisciplinary teams (UX/UI, QA, account & product) in agile workflows.",
          ],
          tech: [
            "Astro",
            "React",
            "Vue.js / Nuxt",
            "Tailwind CSS",
            "JavaScript",
            "AdonisJS",
            "PHP / Laravel",
            "Slim Framework",
          ],
        },
        {
          id: "psicologia-chile",
          position: "Freelance Full Stack Developer",
          company: "Psicología Chile",
          years: "June 2020 — December 2020",
          summary:
            "Modernized a digital healthcare platform focused on online psychological consultations.",
          functions: [
            "Maintained and evolved the production appointment scheduling and online session platform.",
            "Shipped new features aimed at reducing booking friction and improving overall system performance.",
            "Built a conversion-focused landing page connecting organic visitors to the booking flow.",
          ],
          tech: ["PHP", "Laravel", "JavaScript", "HTML", "CSS"],
        },
        {
          id: "kuantum",
          position: "Freelance Full Stack Developer",
          company: "Kuantum",
          years: "August 2019 — May 2020",
          summary:
            "Custom software engineering for private-sector clients and government institutions.",
          functions: [
            "Designed and developed analytical dashboards to visualize telemetry data from smart meters.",
            "Built catalog management and advanced filtering applications connecting buyers and sellers.",
          ],
          tech: ["PHP", "Laravel", "JavaScript", "MySQL", "HTML", "CSS"],
        },
        {
          id: "america-veintiuno",
          position: "Research and Development Engineer",
          company: "América Veintiuno",
          years: "March 2017 — June 2019",
          summary:
            "Foundational engineering experience in Linux infrastructure, R&D, and open-source integration.",
          functions: [
            "Researched, tested, and deployed open-source tools tailored to diverse client workflows.",
            "Customized project management and bug/ticket tracking platforms for enterprise teams.",
          ],
          tech: ["PHP", "Laravel", "Linux", "MySQL", "Apache"],
        },
      ],
    },
    about: {
      eyebrow: "04 / PROFILE & STACK",
      heading: "About me & core capabilities",
      paragraphs: [
        "I'm Jean Rodríguez, a self-taught software engineer with over 5 years of experience shipping production web systems. Currently at Sonda, I serve as Tech Lead on the GESPAD project for a 3-person team modernizing SISPAD for Chile's Internal Revenue Service (SII)—owning frontend architecture, authoring milestone technical design docs, directing QA, and managing client expectations alongside the PM.",
        "I am now ready to step into a formal Frontend Lead or Tech Lead role where I can bring architectural clarity, elevate engineering standards, and align business, product, and engineering teams toward reliable delivery.",
      ],
      capabilitiesHeading: "Capability matrix",
      capabilities: [
        {
          title: "Frontend & Architecture",
          items: [
            "Vue.js, Vuetify, Nuxt, React, Next.js, Astro",
            "TypeScript, Modern JavaScript, Semantic HTML",
            "Tailwind CSS, Design Systems, CSS Architecture",
            "Core Web Vitals, SSR/SSG, Accessibility (WCAG)",
          ],
        },
        {
          title: "Backend & Data",
          items: [
            "Spring Boot 4, Java 25, Node.js, AdonisJS",
            "REST APIs, JWT Auth, PHP (Laravel, Slim)",
            "PostgreSQL, Oracle, MySQL, MongoDB",
            "Linux, Apache, Vercel, GitHub Actions CI/CD",
          ],
        },
        {
          title: "Leadership & Delivery",
          items: [
            "Engineering squad leadership & mentoring",
            "Milestone technical design documents",
            "Team AI ecosystem (agents, skills, plugins, MCP & shared memory)",
            "QA, PM & cross-stakeholder coordination",
            "Client expectation & risk management",
          ],
        },
      ],
    },
    contact: {
      eyebrow: "05 / CONTACT",
      heading: "Looking for a Frontend Lead or Tech Lead?",
      description:
        "I'm open to remote or hybrid opportunities where I can lead frontend architecture, establish sustainable engineering practices, and help product teams ship faster with confidence.",
      locationBadge: "Santiago, Chile (UTC-3) · Remote / Hybrid",
      email: EMAIL,
      copyLabel: "Copy email",
      copiedLabel: "Email copied!",
      emailCta: "Send email",
    },
    footer: {
      tagline: "Frontend Lead & Tech Lead · Web Architecture & Technical Leadership",
      builtWith: "Built with pure Astro (0 KB React runtime).",
      backToTop: "Back to top",
    },
    socialLinks: [
      {
        id: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/codebyjean/",
        ariaLabel: "LinkedIn profile (opens in a new tab)",
        external: true,
      },
      {
        id: "github",
        label: "GitHub",
        href: "https://github.com/CodeByJean",
        ariaLabel: "GitHub profile (opens in a new tab)",
        external: true,
      },
      {
        id: "getonboard",
        label: "Get on Board",
        href: "https://www.getonbrd.com/p/jean-rodriguez-4634",
        ariaLabel: "Get on Board profile (opens in a new tab)",
        external: true,
      },
      {
        id: "email",
        label: "Email",
        href: `mailto:${EMAIL}`,
        ariaLabel: "Send an email to Jean Rodríguez",
        external: false,
      },
    ],
  },
};
