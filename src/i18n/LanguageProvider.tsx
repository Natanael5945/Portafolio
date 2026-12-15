import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Lang } from '../data/types'
import { LanguageContext } from './context'
import { ui } from './ui'

const STORAGE_KEY = 'lang'

function getInitialLang(): Lang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'es' || stored === 'en') return stored
  } catch {
    // localStorage no disponible (modo privado estricto): usamos el navegador
  }
  return navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // ignorar
    }
  }, [lang])

  const setLang = useCallback((next: Lang) => setLangState(next), [])
  const toggleLang = useCallback(() => setLangState((prev) => (prev === 'es' ? 'en' : 'es')), [])

  const value = useMemo(
    () => ({
      lang,
      setLang,
      toggleLang,
      t: ui[lang],
      l: <T,>(v: Record<Lang, T>) => v[lang],
    }),
    [lang, setLang, toggleLang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
