import { createContext } from 'react'
import type { Lang } from '../data/types'
import type { UI } from './ui'

export interface LanguageContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  toggleLang: () => void
  /** Textos fijos de la interfaz en el idioma activo */
  t: UI
  /** Devuelve el valor de un campo { es, en } en el idioma activo */
  l: <T>(value: Record<Lang, T>) => T
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
