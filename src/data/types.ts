import type { LucideIcon } from 'lucide-react'

export type Lang = 'es' | 'en'

/** Texto traducido: { es: '...', en: '...' } */
export type Localized = Record<Lang, string>
/** Lista de textos traducidos: { es: ['...'], en: ['...'] } */
export type LocalizedList = Record<Lang, string[]>

export interface Stat {
  value: string
  label: Localized
}

export interface SpokenLanguage {
  name: Localized
  level: Localized
}

export interface Profile {
  name: string
  role: Localized
  tagline: Localized
  location: Localized
  available: boolean
  email: string
  /** Ruta dentro de /public, p. ej. 'avatar.jpg'. Déjalo vacío para mostrar tus iniciales. */
  photo?: string
  social: {
    github: string
    linkedin: string
  }
  /** Rutas dentro de /public a tu CV en cada idioma */
  cv: Record<Lang, string>
  bio: Localized[]
  lookingFor: Localized
  stats: Stat[]
  languages: SpokenLanguage[]
  /** ID de Formspree (https://formspree.io). Si lo dejas vacío, el formulario abre el cliente de correo. */
  formspreeId?: string
}

export interface SkillCategory {
  title: Localized
  icon: LucideIcon
  /** Nombres que existen en src/data/tech.ts */
  items: string[]
}

export interface SoftSkill {
  title: Localized
  description: Localized
  icon: LucideIcon
}

export type ProjectCategory = 'web' | 'mobile' | 'backend' | 'data' | 'desktop'

export interface ProjectImage {
  /** Ruta dentro de /public */
  src: string
  alt: Localized
}

export interface Project {
  /** Identificador para la URL: /#/projects/<slug> (minúsculas y guiones) */
  slug: string
  title: Localized
  /** Una línea para la tarjeta de la galería */
  summary: Localized
  /** Párrafo de introducción en la página de detalle */
  description: Localized
  category: ProjectCategory
  featured: boolean
  year: number
  status: 'completed' | 'in-progress'
  role: Localized
  duration: Localized
  team: Localized
  stack: string[]
  cover: string
  images: ProjectImage[]
  links: {
    demo?: string
    repo?: string
  }
  problem: Localized
  solution: Localized
  features: LocalizedList
  challenges: LocalizedList
  results: LocalizedList
  learnings: LocalizedList
}

export interface Experience {
  role: Localized
  company: string
  location: Localized
  type: Localized
  /** Formato 'AAAA-MM' */
  start: string
  /** Formato 'AAAA-MM'; omítelo si es el trabajo actual */
  end?: string
  achievements: LocalizedList
  stack: string[]
}

export interface Education {
  degree: Localized
  institution: string
  start: string
  end?: string
  detail?: Localized
}

export interface Certification {
  name: string
  issuer: string
  /** Formato 'AAAA-MM' */
  date: string
  url?: string
}
