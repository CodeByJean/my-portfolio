export const translations = {
  es: {
    navbar: {
      home: "Inicio",
      about: "Sobre mí",
      experience: "Experiencia",
      projects: "Proyectos",
      quote: "Frase",
      contact: "Contacto",
      language: "Idioma",
    },
    hero: {
      title: `Soy Jean Rodríguez, un <span class='text-primary text-bold'>desarrollador web</span>, construyendo perfil de <span class='text-primary text-bold'>teach lead</span>`,
      description:
        "Construyo experiencias digitales que combinan estilo, simplicidad y rendimiento.",
      available: "Disponible para trabajar",
      alt: "Jean Rodríguez - Desarrollador Web Full Stack",
    },
    socialLinks: {
      ariaLabel: "Enlaces a redes sociales",
      linkedin: {
        title: "Visitar mi perfil de LinkedIn",
        ariaLabel: "Perfil de LinkedIn (se abre en una nueva pestaña)",
        label: "LinkedIn",
      },
      github: {
        title: "Ver mis proyectos en GitHub",
        ariaLabel: "Perfil de GitHub (se abre en una nueva pestaña)",
        label: "GitHub",
      },
      getonboard: {
        title: "Visitar mi perfil de Get on Board",
        ariaLabel: "Perfil de Get on Board (se abre en una nueva pestaña)",
        label: "Get on Board",
      },
      email: {
        title: "Enviarme un correo electrónico",
        ariaLabel: "Correo electrónico (se abre en una nueva pestaña)",
        label: "Correo electrónico",
      },
    },
    quote: {
      quote:
        "Hay dos maneras de escribir código sin errores; solo la tercera funciona.",
    },
    experience: {
      heading: "Experiencia laboral",
      companyLabel: "Empresa:",
      functionsLabel: "Funciones principales",
      techLabel: "Tecnologías utilizadas",
      techAria: "Tecnología: ",
      experienceItem: [
        {
          id: "vml-chile",
          position: "Desarrollador Full Stack",
          company: "VML Chile",
          years: "Diciembre 2020 - Julio 2025",
          functions: [
            "Desarrollo de interfaces web modernas utilizando Astro, Tailwind y JavaScript con Vue/React.",
            "Implementación de soluciones de backend con AdonisJS, PHP y Slim Framework.",
            "Liderazgo y participación activa en proyectos de pequeña y mediana escala con enfoque de autogestión.",
            "Integración de APIs REST eficientes para conectar sistemas frontend y backend.",
            "Colaboración en equipos multidisciplinarios con enfoque ágil.",
          ],
          tech: [
            "Astro",
            "Tailwind CSS",
            "Vue.js",
            "React",
            "JavaScript",
            "AdonisJS",
            "PHP",
            "Slim Framework",
            "Laravel",
          ],
        },
        {
          id: "psicologia-chile",
          position: "Desarrollador Freelance",
          company: "Psicología Chile",
          years: "Junio 2020 - Diciembre 2020",
          functions: [
            "Mantenimiento del sistema de agendamiento y reuniones para consultas psicológicas online.",
            "Desarrollo de nuevas funcionalidades enfocadas en mejorar la experiencia del usuario y el rendimiento del sistema.",
            "Creación de una landing page para conectar a los usuarios con el sistema de agendamiento.",
          ],
          tech: ["PHP", "Laravel", "HTML", "CSS", "JavaScript"],
        },
        {
          id: "kuantum",
          position: "Desarrollador Freelance",
          company: "Kuantum",
          years: "Agosto 2019 - Mayo 2020",
          functions: [
            "Participación en proyectos de desarrollo para clientes privados y entidades gubernamentales.",
            "Diseño y desarrollo de dashboards para visualización de datos de medidores inteligentes.",
            "Creación de aplicaciones para la gestión y filtrado de productos, optimizando la experiencia entre usuarios y vendedores.",
          ],
          tech: ["PHP", "Laravel", "JavaScript", "HTML", "CSS", "MySQL"],
        },
        {
          id: "america-veintiuno",
          position: "Ingeniero de Investigación y Desarrollo",
          company: "América Veintiuno",
          years: "Marzo 2017 - Junio 2019",
          functions: [
            "Investigación, testeo e implementación de herramientas open source para clientes variados.",
            "Configuración personalizada de software de gestión de proyectos y seguimiento de bugs/tickets.",
            "Adaptación de soluciones tecnológicas según los requerimientos específicos de cada cliente.",
          ],
          tech: ["PHP", "Laravel", "Linux", "MySQL", "Apache"],
        },
      ],
    },
    about: {
      heading: "Sobre <span>mí</span>",
      description: "¡Hola! Soy Jean Rodríguez",
      description2:
        "Desarrollador autodidacta con experiencia creando aplicaciones web modernas, eficientes y visualmente armoniosas. He trabajado con tecnologías como <strong>Astro</strong>, <strong>Tailwind CSS</strong>, <strong>Vue.js</strong>, <strong>React.js</strong> y <strong>PHP (Laravel, Slim Framework)</strong>, siempre buscando soluciones que equilibren diseño y rendimiento.",
      description3:
        "Más allá del código, me motiva adaptarme a nuevos desafíos y transformar la complejidad en soluciones prácticas que generen impacto real.",
      description4:
        "Estoy fortaleciendo mi perfil técnico y proponiendo <strong>liderazgo</strong> en proyectos como parte de mi camino hacia el rol de <strong>tech lead</strong>.",
      imageLabel: "Jean Rodríguez - Desarrollador Web Full Stack",
    },
    footer: {
      imageLabel: "CodeByJean - Volver al inicio",
      linkLabel: "Inicio",
      astroLabel: "Astro (se abre en una nueva pestaña)",
      text: "Construido con <span class='text-primary'>&hearts;</span> usando",
    },
    project: {
      heading: "Proyectos",
      allLabel: "Todos",
      projectItems: [
        {
          name: "VML Academy",
          description:
            "Programa de formación para estudiantes universitarios y jóvenes profesionales que desean aprender sobre la industria digital.",
          tags: ["React", "CSS", "JavaScript", "MongoDB", "Vercel"],
          live: "https://www.vmlacademy.cl/",
          source: "",
          image: "./images/screenshots/screenshot_vml_academy.webp",
        },
        {
          name: "Aramoonlight",
          description:
            "Landing page para mostrar trabajos artísticos relacionados con el tatuaje.",
          tags: ["NextJS", "Tailwind", "CSS", "JavaScript", "Vercel"],
          live: "https://aramoonlight.vercel.app/",
          source: "",
          image: "./images/screenshots/screenshot_aramoonlight.webp",
        },
        {
          name: "Test de bienestar",
          description:
            "Test interactivo para evaluar los hábitos de bienestar de una persona para Activia.",
          tags: ["HTML", "CSS", "JavaScript", "PHP", "Slim", "MySQL"],
          live: "https://www.activiachile.cl/evalua-tu-flora/test.html",
          source: "",
          image: "./images/screenshots/screenshot_test_bienestar_activia.webp",
        },
        {
          name: "GSK Calendar",
          description:
            "Calendario para gestionar eventos internos tales como reuniones, webinars, etc.",
          tags: ["Vue", "Nuxt", "Adonis", "MySQL", "JWT"],
          live: "",
          source: "https://github.com/CodeByJean/gsk-calendar",
          image: "./images/screenshots/screenshot_gsk.webp",
        },
        {
          name: "GSK Salud para ti",
          description:
            "Portal de Pacientes con información sobre salud y enfermedades para 3 países (Chile, Perú y Ecuador).",
          tags: ["Vue", "Nuxt", "Adonis"],
          live: "",
          source: "https://github.com/CodeByJean/gsk-salud-para-ti",
          image: "./images/screenshots/screenshot_gsk.webp",
        },
        {
          name: "GSK Caricam",
          description:
            "Portal de Pacientes con información sobre salud y enfermedades para 10 países, incluye traducciones al español e inglés.",
          tags: ["Vue", "Nuxt"],
          live: "",
          source: "https://github.com/CodeByJean/gsk-caricam",
          image: "./images/screenshots/screenshot_gsk.webp",
        },
        {
          name: "Reebok Lollapalooza",
          description:
            "Landing page para mostrar información y participar por entradas para Lollapalooza.",
          tags: ["Astro", "Tailwind", "JavaScript"],
          live: "https://classics.cl/",
          source: "",
          image: "./images/screenshots/screenshot_reebok_lollapalooza.webp",
        },
      ],
    },
  },
  en: {
    navbar: {
      home: "Home",
      about: "About",
      experience: "Experience",
      projects: "Projects",
      quote: "Quote",
      contact: "Contact",
      language: "Language",
    },
    hero: {
      title: `I'm Jean Rodríguez, a <span class='text-primary text-bold'>web developer</span>, building a <span class='text-primary text-bold'>tech lead</span> profile`,
      description:
        "I build digital experiences that combine style, simplicity, and performance.",
      available: "Available for work",
      alt: "Jean Rodríguez - Full Stack Web Developer",
    },
    socialLinks: {
      ariaLabel: "Social links",
      linkedin: {
        title: "Visit my LinkedIn profile",
        ariaLabel: "LinkedIn profile (opens in a new tab)",
        label: "LinkedIn",
      },
      github: {
        title: "View my projects on GitHub",
        ariaLabel: "GitHub profile (opens in a new tab)",
        label: "GitHub",
      },
      getonboard: {
        title: "Visit my Get on Board profile",
        ariaLabel: "Get on Board profile (opens in a new tab)",
        label: "Get on Board",
      },
      email: {
        title: "Send me an email",
        ariaLabel: "Email (se abre en una nueva pestaña)",
        label: "Email",
      },
    },
    quote: {
      quote:
        "There are two ways to write error-free code; only the third one works.",
    },
    experience: {
      heading: "Work experience",
      companyLabel: "Company:",
      functionsLabel: "Main functions",
      techLabel: "Technologies used",
      techAria: "Technology:",
      ariaLabel: "Work experience timeline",
      experienceItem: [
        {
          id: "vml-chile",
          position: "Full Stack Developer",
          company: "VML Chile",
          years: "December 2020 - July 2025",
          functions: [
            "Develop modern web interfaces using Astro, Tailwind and JavaScript with Vue/React.",
            "Implement backend solutions with AdonisJS, PHP and Slim Framework.",
            "Leadership and active participation in small and medium-scale projects with self-management focus.",
            "Efficient integration of REST APIs to connect frontend and backend systems.",
            "Collaboration in multidisciplinary teams with agile focus.",
          ],
          tech: [
            "Astro",
            "Tailwind CSS",
            "Vue.js",
            "React",
            "JavaScript",
            "AdonisJS",
            "PHP",
            "Slim Framework",
            "Laravel",
          ],
        },
        {
          id: "psicologia-chile",
          position: "Full Stack Developer",
          company: "Psicología Chile",
          years: "December 2020 - July 2025",
          functions: [
            "Maintenance of the appointment and meeting system for psychological consultations online.",
            "Development of new features focused on improving the user experience and system performance.",
            "Creation of a landing page to connect users to the appointment system.",
          ],
          tech: ["PHP", "Laravel", "HTML", "CSS", "JavaScript"],
        },
        {
          id: "kuantum",
          position: "Full Stack Developer",
          company: "Kuantum",
          years: "August 2019 - May 2020",
          functions: [
            "Participation in development projects for private clients and government entities.",
            "Design and development of dashboards for the visualization of data from intelligent meters.",
            "Creation of applications for the management and filtering of products, optimizing the experience between users and sellers.",
          ],
          tech: ["PHP", "Laravel", "JavaScript", "HTML", "CSS", "MySQL"],
        },
        {
          id: "america-veintiuno",
          position: "Research and Development Engineer",
          company: "América Veintiuno",
          years: "March 2017 - June 2019",
          functions: [
            "Research, testing and implementation of open source tools for various clients.",
            "Custom configuration of project management and bug/ticket tracking software.",
            "Adaptation of technological solutions according to the specific needs of each client.",
          ],
          tech: ["PHP", "Laravel", "Linux", "MySQL", "Apache"],
        },
      ],
    },
    about: {
      heading: "About <span>me</span>",
      description: "Hello! I'm Jean Rodríguez",
      description2:
        "I'm a self-taught developer with experience creating modern, efficient, and visually harmonious web applications. I've worked with technologies like <strong>Astro</strong>, <strong>Tailwind CSS</strong>, <strong>Vue.js</strong>, <strong>React.js</strong> and <strong>PHP (Laravel, Slim Framework)</strong>, always seeking solutions that balance design and performance.",
      description3:
        "Beyond the code, I'm motivated to adapt to new challenges and transform complexity into practical solutions that generate real impact.",
      description4:
        "I'm strengthening my technical profile and proposing <strong>leadership</strong> in projects as part of my path towards the role of <strong>tech lead</strong>.",
      imageLabel: "Jean Rodríguez - Full Stack Web Developer",
    },
    footer: {
      imageLabel: "CodeByJean - Home",
      linkLabel: "Home",
      astroLabel: "Astro (opens in a new tab)",
      text: "Built with <span class='text-primary'>&hearts;</span> using",
    },
    project: {
      heading: "Projects",
      allLabel: "All",
      projectItems: [
        {
          name: "VML Academy",
          description:
            "Training program for university students and young professionals who want to learn about the digital industry.",
          tags: ["React", "CSS", "JavaScript", "MongoDB", "Vercel"],
          live: "https://www.vmlacademy.cl/",
          source: "",
          image: "./images/screenshots/screenshot_vml_academy.webp",
        },
        {
          name: "Aramoonlight",
          description:
            "Landing page to show artistic works related to tattoos.",
          tags: ["NextJS", "Tailwind", "CSS", "JavaScript", "Vercel"],
          live: "https://aramoonlight.vercel.app/",
          source: "",
          image: "./images/screenshots/screenshot_aramoonlight.webp",
        },
        {
          name: "Test de bienestar",
          description:
            "Interactive test to evaluate a person's well-being habits for Activia.",
          tags: ["HTML", "CSS", "JavaScript", "PHP", "Slim", "MySQL"],
          live: "https://www.activiachile.cl/evalua-tu-flora/test.html",
          source: "",
          image: "./images/screenshots/screenshot_test_bienestar_activia.webp",
        },
        {
          name: "GSK Calendar",
          description:
            "Calendar to manage internal events such as meetings, webinars, etc.",
          tags: ["Vue", "Nuxt", "Adonis", "MySQL", "JWT"],
          live: "",
          source: "https://github.com/CodeByJean/gsk-calendar",
          image: "./images/screenshots/screenshot_gsk.webp",
        },
        {
          name: "GSK Salud para ti",
          description:
            "Patient portal with information about health and diseases for 3 countries (Chile, Peru and Ecuador).",
          tags: ["Vue", "Nuxt", "Adonis"],
          live: "",
          source: "https://github.com/CodeByJean/gsk-salud-para-ti",
          image: "./images/screenshots/screenshot_gsk.webp",
        },
        {
          name: "GSK Caricam",
          description:
            "Patient portal with information about health and diseases for 10 countries, including translations to Spanish and English.",
          tags: ["Vue", "Nuxt"],
          live: "",
          source: "https://github.com/CodeByJean/gsk-caricam",
          image: "./images/screenshots/screenshot_gsk.webp",
        },
        {
          name: "Reebok Lollapalooza",
          description:
            "Landing page to show information and enter for Lollapalooza.",
          tags: ["Astro", "Tailwind", "JavaScript"],
          live: "https://classics.cl/",
          source: "",
          image: "./images/screenshots/screenshot_reebok_lollapalooza.webp",
        },
      ],
    },
  },
};
