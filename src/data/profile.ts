import type { Profile } from './types'

// ✏️  EDITA ESTE ARCHIVO con tus datos reales.
// Todos los textos van en español (es) e inglés (en).

export const profile: Profile = {
  name: 'Alex Rivera',
  role: {
    es: 'Ingeniero de Sistemas · Desarrollador Full-Stack',
    en: 'Systems Engineer · Full-Stack Developer',
  },
  tagline: {
    es: 'Construyo aplicaciones web rápidas, accesibles y fáciles de mantener, desde la base de datos hasta la interfaz.',
    en: 'I build fast, accessible and maintainable web applications, from the database to the user interface.',
  },
  location: { es: 'Ciudad, País', en: 'City, Country' },
  available: true,
  email: 'alex.rivera@example.com',
  photo: '', // p. ej. 'avatar.jpg' (colócala en /public)
  social: {
    github: 'https://github.com/tu-usuario',
    linkedin: 'https://www.linkedin.com/in/tu-usuario',
  },
  cv: {
    es: 'cv/CV_ES.pdf',
    en: 'cv/CV_EN.pdf',
  },
  bio: [
    {
      es: 'Soy Ingeniero de Sistemas con más de 2 años de experiencia desarrollando aplicaciones web y APIs. Me gusta entender el problema de negocio antes de escribir código y entregar soluciones que se puedan medir.',
      en: 'I am a Systems Engineer with 2+ years of experience building web applications and APIs. I like to understand the business problem before writing code and to ship solutions with measurable impact.',
    },
    {
      es: 'He trabajado en equipos ágiles con Scrum, haciendo revisiones de código, pruebas automatizadas y despliegues continuos. Fuera del trabajo contribuyo a proyectos open source y sigo aprendiendo sobre arquitectura de software y cloud.',
      en: 'I have worked in agile Scrum teams, doing code reviews, automated testing and continuous deployment. Outside of work I contribute to open-source projects and keep learning about software architecture and the cloud.',
    },
  ],
  lookingFor: {
    es: 'Busco un rol como Desarrollador Full-Stack o Frontend (remoto o híbrido) en un equipo donde pueda aportar desde el primer día y seguir creciendo.',
    en: 'I am looking for a Full-Stack or Frontend Developer role (remote or hybrid) in a team where I can contribute from day one and keep growing.',
  },
  stats: [
    { value: '2+', label: { es: 'años de experiencia', en: 'years of experience' } },
    { value: '15+', label: { es: 'proyectos completados', en: 'completed projects' } },
    { value: '3', label: { es: 'certificaciones', en: 'certifications' } },
  ],
  languages: [
    { name: { es: 'Español', en: 'Spanish' }, level: { es: 'Nativo', en: 'Native' } },
    { name: { es: 'Inglés', en: 'English' }, level: { es: 'B2 · Intermedio alto', en: 'B2 · Upper intermediate' } },
  ],
  formspreeId: '',
}
