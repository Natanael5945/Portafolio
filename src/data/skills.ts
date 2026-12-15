import { Brain, Cloud, Database, Handshake, LayoutTemplate, MessageSquare, RefreshCw, Server, Target, Wrench } from 'lucide-react'
import type { SkillCategory, SoftSkill } from './types'

// ✏️  Agrupa tus tecnologías por categoría. Los nombres deben coincidir con src/data/tech.ts
// Consejo de reclutador: pon solo lo que podrías defender en una entrevista técnica.

export const skillCategories: SkillCategory[] = [
  {
    title: { es: 'Frontend', en: 'Frontend' },
    icon: LayoutTemplate,
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Redux'],
  },
  {
    title: { es: 'Backend', en: 'Backend' },
    icon: Server,
    items: ['Node.js', 'Express', 'NestJS', 'Python', 'FastAPI', 'Java', 'Spring Boot'],
  },
  {
    title: { es: 'Bases de datos', en: 'Databases' },
    icon: Database,
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Firebase', 'Prisma'],
  },
  {
    title: { es: 'DevOps y Cloud', en: 'DevOps & Cloud' },
    icon: Cloud,
    items: ['Docker', 'GitHub Actions', 'AWS', 'Linux'],
  },
  {
    title: { es: 'Herramientas', en: 'Tools' },
    icon: Wrench,
    items: ['Git', 'GitHub', 'Postman', 'Swagger', 'Jest', 'Figma', 'Jira'],
  },
]

export const softSkills: SoftSkill[] = [
  {
    title: { es: 'Resolución de problemas', en: 'Problem solving' },
    description: {
      es: 'Divido problemas complejos en partes pequeñas y medibles.',
      en: 'I break complex problems into small, measurable pieces.',
    },
    icon: Brain,
  },
  {
    title: { es: 'Comunicación', en: 'Communication' },
    description: {
      es: 'Explico decisiones técnicas a perfiles no técnicos.',
      en: 'I explain technical decisions to non-technical people.',
    },
    icon: MessageSquare,
  },
  {
    title: { es: 'Trabajo en equipo', en: 'Teamwork' },
    description: {
      es: 'Code reviews, pair programming y metodologías ágiles.',
      en: 'Code reviews, pair programming and agile methods.',
    },
    icon: Handshake,
  },
  {
    title: { es: 'Orientación a resultados', en: 'Results-driven' },
    description: {
      es: 'Priorizo lo que aporta más valor al usuario y al negocio.',
      en: 'I prioritize what brings the most value to users and the business.',
    },
    icon: Target,
  },
  {
    title: { es: 'Aprendizaje continuo', en: 'Continuous learning' },
    description: {
      es: 'Me adapto rápido a nuevas tecnologías y dominios.',
      en: 'I quickly adapt to new technologies and domains.',
    },
    icon: RefreshCw,
  },
]
