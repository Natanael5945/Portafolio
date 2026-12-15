import type { Lang } from '../data/types'

/** Convierte una ruta de /public en una URL que funciona con cualquier `base` de Vite. */
export function asset(path: string): string {
  if (/^(https?:)?\/\//.test(path)) return path
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}

/** 'AAAA-MM' → 'mar. 2024' / 'Mar 2024' */
export function formatMonth(ym: string, lang: Lang): string {
  const [y, m] = ym.split('-').map(Number)
  const date = new Date(y, (m || 1) - 1, 1)
  return new Intl.DateTimeFormat(lang === 'es' ? 'es' : 'en', { month: 'short', year: 'numeric' }).format(date)
}

/** Iniciales a partir del nombre: 'Alex Rivera' → 'AR' */
export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('')
}

/** Une clases CSS ignorando valores falsos */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}

/** Desplaza suavemente hasta una sección del inicio, compensando la barra fija. */
export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
