export interface ExperienceItem {
  id: string;
  position: string;
  company: string;
  years: string;
  functions: string[];
  tech: string[];
}

const experience: ExperienceItem[] = [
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
];

export default experience;
