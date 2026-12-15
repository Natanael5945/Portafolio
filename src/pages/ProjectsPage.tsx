import { Search, X } from 'lucide-react'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { projects } from '../data/projects'
import type { ProjectCategory } from '../data/types'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLanguage } from '../i18n/useLanguage'
import { cn } from '../lib/utils'

// Solo mostramos las categorías y tecnologías que existen en tus proyectos
const categories = [...new Set(projects.map((p) => p.category))]
const techs = [...new Set(projects.flatMap((p) => p.stack))].sort((a, b) => a.localeCompare(b))

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

export default function ProjectsPage() {
  const { t, l } = useLanguage()
  useDocumentTitle(t.projects.allTitle)

  // Los filtros viven en la URL: se conservan al volver desde un proyecto y se pueden compartir
  const [params, setParams] = useSearchParams()
  const category = params.get('cat') as ProjectCategory | null
  const techFilter = params.get('tech') ?? ''
  const query = params.get('q') ?? ''

  const update = (key: string, value: string | null) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (value) next.set(key, value)
        else next.delete(key)
        return next
      },
      { replace: true },
    )
  }

  const filtered = useMemo(() => {
    const q = normalize(query.trim())
    return projects.filter((p) => {
      if (category && p.category !== category) return false
      if (techFilter && !p.stack.includes(techFilter)) return false
      if (!q) return true
      const haystack = normalize([l(p.title), l(p.summary), ...p.stack].join(' '))
      return haystack.includes(q)
    })
  }, [category, techFilter, query, l])

  const hasFilters = Boolean(category || techFilter || query)
  const chip = (active: boolean) =>
    cn(
      'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors',
      active ? 'border-accent bg-accent text-accent-fg' : 'border-border bg-surface text-muted hover:border-accent hover:text-fg',
    )

  return (
    <div className="container-page pb-24 pt-32">
      <Reveal className="mb-10 max-w-2xl">
        <p className="mb-3 font-mono text-sm font-medium text-accent">{t.projects.eyebrow}</p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{t.projects.allTitle}</h1>
        <p className="mt-4 text-lg text-muted">{t.projects.allSubtitle}</p>
      </Reveal>

      {/* Filtros */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="relative flex-1">
            <span className="sr-only">{t.projects.searchPlaceholder}</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => update('q', e.target.value)}
              placeholder={t.projects.searchPlaceholder}
              className="w-full rounded-xl border border-border bg-surface py-2.5 pl-10 pr-4 text-fg placeholder:text-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
            />
          </label>
          <label className="sm:w-60">
            <span className="sr-only">{t.projects.technology}</span>
            <select
              value={techFilter}
              onChange={(e) => update('tech', e.target.value)}
              className="w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-fg focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
            >
              <option value="">{t.projects.anyTech}</option>
              {techs.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t.projects.eyebrow}>
          <button type="button" aria-pressed={!category} onClick={() => update('cat', null)} className={chip(!category)}>
            {t.projects.all}
          </button>
          {categories.map((c) => (
            <button key={c} type="button" aria-pressed={category === c} onClick={() => update('cat', category === c ? null : c)} className={chip(category === c)}>
              {t.categories[c]}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between text-sm text-muted">
          <p aria-live="polite">{t.projects.results(filtered.length)}</p>
          {hasFilters && (
            <button type="button" onClick={() => setParams({}, { replace: true })} className="inline-flex items-center gap-1 font-medium hover:text-accent">
              <X className="size-4" aria-hidden />
              {t.projects.clearFilters}
            </button>
          )}
        </div>
      </div>

      {filtered.length > 0 ? (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="card flex flex-col items-center gap-4 p-12 text-center">
          <p className="text-muted">{t.projects.empty}</p>
          <button type="button" onClick={() => setParams({}, { replace: true })} className="btn-secondary">
            {t.projects.clearFilters}
          </button>
        </div>
      )}
    </div>
  )
}
