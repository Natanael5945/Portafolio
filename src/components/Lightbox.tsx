import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef, type KeyboardEvent, type MouseEvent } from 'react'
import type { ProjectImage } from '../data/types'
import { useLanguage } from '../i18n/useLanguage'
import { asset } from '../lib/utils'

interface LightboxProps {
  images: ProjectImage[]
  /** Índice de la imagen abierta, o null si está cerrado */
  index: number | null
  onChange: (index: number | null) => void
}

/** Visor de imágenes a pantalla completa. Usa <dialog> nativo: Escape y foco atrapado vienen gratis. */
export function Lightbox({ images, index, onChange }: LightboxProps) {
  const { t, l } = useLanguage()
  const ref = useRef<HTMLDialogElement>(null)
  const isOpen = index !== null
  const count = images.length

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const go = (delta: number) => {
    if (index === null) return
    onChange((index + delta + count) % count)
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(1)
    if (e.key === 'ArrowLeft') go(-1)
  }

  // clic en el fondo oscuro = cerrar
  const onClick = (e: MouseEvent) => {
    if (e.target === e.currentTarget) onChange(null)
  }

  const image = index !== null ? images[index] : null
  const navBtn =
    'grid size-12 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20'

  return (
    <dialog
      ref={ref}
      onClose={() => onChange(null)}
      onKeyDown={onKeyDown}
      onClick={onClick}
      aria-label={image ? l(image.alt) : undefined}
      className="m-0 size-full max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/85 backdrop:backdrop-blur-sm"
    >
      {image && (
        <div className="flex size-full flex-col items-center justify-center gap-4 p-4 sm:p-10" onClick={onClick}>
          <button type="button" onClick={() => onChange(null)} aria-label={t.lightbox.close} className={`${navBtn} absolute right-4 top-4`} autoFocus>
            <X className="size-6" aria-hidden />
          </button>

          <figure className="flex max-h-full max-w-6xl flex-col items-center gap-3">
            <img src={asset(image.src)} alt={l(image.alt)} className="max-h-[78vh] w-auto rounded-xl object-contain shadow-2xl" />
            <figcaption className="text-center text-sm text-white/80">
              {l(image.alt)}
              {count > 1 && <span className="ml-2 text-white/50">· {t.lightbox.counter(index! + 1, count)}</span>}
            </figcaption>
          </figure>

          {count > 1 && (
            <>
              <button type="button" onClick={() => go(-1)} aria-label={t.lightbox.previous} className={`${navBtn} absolute left-3 top-1/2 -translate-y-1/2 sm:left-6`}>
                <ChevronLeft className="size-6" aria-hidden />
              </button>
              <button type="button" onClick={() => go(1)} aria-label={t.lightbox.next} className={`${navBtn} absolute right-3 top-1/2 -translate-y-1/2 sm:right-6`}>
                <ChevronRight className="size-6" aria-hidden />
              </button>
            </>
          )}
        </div>
      )}
    </dialog>
  )
}
