import { useEffect } from 'react'
import { profile } from '../data/profile'

/** Cambia el título de la pestaña: "Proyecto · Nombre" */
export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${profile.name}` : `${profile.name} · Portfolio`
  }, [title])
}
