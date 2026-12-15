import type { Certification, Education, Experience } from './types'

// ✏️  Experiencia: del más reciente al más antiguo.
// Consejo de reclutador: empieza cada logro con un verbo de acción y, si puedes, añade una cifra.

export const experience: Experience[] = [
  {
    role: { es: 'Desarrollador Full-Stack', en: 'Full-Stack Developer' },
    company: 'TechNova Solutions',
    location: { es: 'Remoto', en: 'Remote' },
    type: { es: 'Tiempo completo', en: 'Full-time' },
    start: '2024-03',
    achievements: {
      es: [
        'Desarrollé un módulo de facturación en React y NestJS usado por más de 1.200 clientes.',
        'Reduje en 40 % el tiempo de carga del panel principal con code-splitting y caché en Redis.',
        'Implementé un pipeline de CI/CD con GitHub Actions y Docker que redujo los despliegues de 1 hora a 10 minutos.',
      ],
      en: [
        'Built a billing module with React and NestJS used by 1,200+ customers.',
        'Cut the main dashboard load time by 40% using code-splitting and Redis caching.',
        'Set up a CI/CD pipeline with GitHub Actions and Docker that cut deployments from 1 hour to 10 minutes.',
      ],
    },
    stack: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Redis', 'Docker'],
  },
  {
    role: { es: 'Desarrollador Backend Junior', en: 'Junior Backend Developer' },
    company: 'DataBridge S.A.',
    location: { es: 'Híbrido', en: 'Hybrid' },
    type: { es: 'Tiempo completo', en: 'Full-time' },
    start: '2023-02',
    end: '2024-02',
    achievements: {
      es: [
        'Diseñé y documenté 25+ endpoints REST con Spring Boot y Swagger.',
        'Escribí pruebas unitarias y de integración que elevaron la cobertura del 35 % al 80 %.',
        'Migré procesos manuales en Excel a tareas automáticas, ahorrando 15 horas semanales al área de operaciones.',
      ],
      en: [
        'Designed and documented 25+ REST endpoints with Spring Boot and Swagger.',
        'Wrote unit and integration tests that raised coverage from 35% to 80%.',
        'Migrated manual Excel processes to automated jobs, saving the operations team 15 hours per week.',
      ],
    },
    stack: ['Java', 'Spring Boot', 'MySQL', 'Swagger', 'Git'],
  },
  {
    role: { es: 'Practicante de Desarrollo de Software', en: 'Software Development Intern' },
    company: 'Universidad · Oficina de TI',
    location: { es: 'Presencial', en: 'On-site' },
    type: { es: 'Prácticas', en: 'Internship' },
    start: '2022-06',
    end: '2022-12',
    achievements: {
      es: [
        'Desarrollé un sistema de reservas de laboratorios usado por 3.000+ estudiantes.',
        'Brindé soporte y mantenimiento a aplicaciones internas en PHP y MySQL.',
      ],
      en: [
        'Built a lab booking system used by 3,000+ students.',
        'Supported and maintained internal PHP and MySQL applications.',
      ],
    },
    stack: ['PHP', 'MySQL', 'JavaScript'],
  },
]

export const education: Education[] = [
  {
    degree: { es: 'Ingeniería de Sistemas', en: 'B.Sc. in Systems Engineering' },
    institution: 'Universidad Nacional',
    start: '2018-03',
    end: '2023-03',
    detail: {
      es: 'Tesis: plataforma web para la gestión de inventarios en pymes. Promedio destacado.',
      en: 'Thesis: web platform for SME inventory management. Graduated with honors.',
    },
  },
]

export const certifications: Certification[] = [
  { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', date: '2024-08', url: 'https://aws.amazon.com/certification/' },
  { name: 'Professional Scrum Master I (PSM I)', issuer: 'Scrum.org', date: '2024-01', url: 'https://www.scrum.org/' },
  { name: 'Meta Front-End Developer', issuer: 'Coursera · Meta', date: '2023-06', url: 'https://www.coursera.org/' },
]
