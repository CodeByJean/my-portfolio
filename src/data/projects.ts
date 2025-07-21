export interface Project {
  name: string;
  description: string;
  tags: string[];
  live: string;
  source: string;
  image: string;
}

export const projects: Project[] = [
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
];
