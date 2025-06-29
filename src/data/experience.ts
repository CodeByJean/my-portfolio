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
    id: 'frontend',
    position: 'Desarrollador Frontend',
    company: 'Tech Solutions S.A.',
    years: '2023 - Actualidad',
    functions: [
      'Desarrollo de interfaces web accesibles y responsivas.',
      'Implementación de buenas prácticas de UI/UX en modo oscuro.',
      'Colaboración en equipos multidisciplinarios ágiles.'
    ],
    tech: ['Astro', 'React', 'TypeScript', 'CSS Modules']
  },
  {
    id: 'software',
    position: 'Ingeniero de Software',
    company: 'InnovaDev',
    years: '2021 - 2023',
    functions: [
      'Automatización de procesos internos con herramientas web.',
      'Mantenimiento y refactorización de código legacy.',
      'Participación en la migración a tecnologías modernas.'
    ],
    tech: ['JavaScript', 'Sass', 'Vite']
  }
];

export default experience;
