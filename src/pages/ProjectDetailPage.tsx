import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock, ExternalLink, Lightbulb, Maximize2, Puzzle, UserRound, Users } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { FaGithub } from 'react-icons/fa6'
import { Link, useParams } from 'react-router'
import { Lightbox } from '../components/Lightbox'
import { Reveal } from '../components/Reveal'
import { TechBadge } from '../components/TechBadge'
import { projects } from '../data/projects'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLanguage } from '../i18n/useLanguage'
import { asset } from '../lib/utils'
import NotFoundPage from './NotFoundPage'

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal>
      <section>
        <h2 className="mb-4 text-2xl font-bold tracking-tight">{title}</h2>
        {children}
      </section>
    </Reveal>
  )
}

function BulletList({ items, icon }: { items: string[]; icon: ReactNode }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-muted">
          <span className="mt-0.5 shrink-0 text-accent">{icon}</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default function ProjectDetailPage() {
  const { slug } = useParams()
  const { t, l } = useLanguage()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = index >= 0 ? projects[index] : undefined
  const [lightbox, setLightbox] = useState<number | null>(null)

  useDocumentTitle(project ? l(project.title) : t.notFound.title)

  if (!project) return <NotFoundPage />

  const prev = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]

  const facts = [
    { icon: UserRound, label: t.detail.role, value: l(project.role) },
    { icon: Clock, label: t.detail.duration, value: l(project.duration) },
    { icon: Users, label: t.detail.team, value: l(project.team) },
    { icon: Calendar, label: t.detail.year, value: String(project.year) },
  ]

  return (
    <article className="pb-24 pt-28">
      {/* Encabezado */}
      <header className="container-page">
        <Link to="/projects" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-accent">
          <ArrowLeft className="size-4" aria-hidden />
          {t.detail.back}
        </Link>

        <Reveal className="max-w-3xl">
          <div className="mb-4 flex flex-wrap gap-2">
            <span className="chip">{t.categories[project.category]}</span>
            <span className="chip font-mono">{project.year}</span>
            {project.status === 'in-progress' && (
              <span className="chip border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-400">{t.projects.inProgress}</span>
            )}
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{l(project.title)}</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">{l(project.description)}</p>

          {(project.links.demo || project.links.repo) && (
            <div className="mt-7 flex flex-wrap gap-3">
              {project.links.demo && (
                <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="btn-primary px-6 py-3">
                  <ExternalLink className="size-4" aria-hidden />
                  {t.detail.liveDemo}
                </a>
              )}
              {project.links.repo && (
                <a href={project.links.repo} target="_blank" rel="noopener noreferrer" className="btn-secondary px-6 py-3">
                  <FaGithub className="size-4" aria-hidden />
                  {t.detail.sourceCode}
                </a>
              )}
            </div>
          )}
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <img
            src={asset(project.cover)}
            alt={l(project.title)}
            className="aspect-[16/9] w-full rounded-2xl border border-border bg-surface-2 object-cover shadow-2xl shadow-accent/10 sm:aspect-[16/8]"
          />
        </Reveal>
      </header>

      {/* Contenido + ficha lateral */}
      <div className="container-page mt-16 grid gap-12 lg:grid-cols-[1fr_300px]">
        <div className="order-2 space-y-14 lg:order-1">
          <Block title={t.detail.problem}>
            <p className="text-lg leading-relaxed text-muted">{l(project.problem)}</p>
          </Block>

          <Block title={t.detail.solution}>
            <p className="text-lg leading-relaxed text-muted">{l(project.solution)}</p>
          </Block>

          <Block title={t.detail.features}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {l(project.features).map((f) => (
                <li key={f} className="card flex gap-3 p-4">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </Block>

          <Block title={t.detail.challenges}>
            <BulletList items={l(project.challenges)} icon={<Puzzle className="size-5" aria-hidden />} />
          </Block>

          <Block title={t.detail.results}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {l(project.results).map((r) => (
                <li key={r} className="rounded-2xl border border-accent/30 bg-accent-soft p-5 font-medium">
                  {r}
                </li>
              ))}
            </ul>
          </Block>

          <Block title={t.detail.learnings}>
            <BulletList items={l(project.learnings)} icon={<Lightbulb className="size-5" aria-hidden />} />
          </Block>

          {project.images.length > 0 && (
            <Block title={t.detail.gallery}>
              <ul className="grid gap-4 sm:grid-cols-2">
                {project.images.map((img, i) => (
                  <li key={img.src + i}>
                    <button
                      type="button"
                      onClick={() => setLightbox(i)}
                      aria-label={`${t.detail.openImage}: ${l(img.alt)}`}
                      className="group relative block w-full overflow-hidden rounded-xl border border-border bg-surface-2"
                    >
                      <img src={asset(img.src)} alt={l(img.alt)} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <span className="absolute inset-0 grid place-items-center bg-black/0 opacity-0 transition-all group-hover:bg-black/40 group-hover:opacity-100">
                        <Maximize2 className="size-7 text-white" aria-hidden />
                      </span>
                    </button>
                    <p className="mt-2 text-sm text-muted">{l(img.alt)}</p>
                  </li>
                ))}
              </ul>
            </Block>
          )}
        </div>

        <aside className="order-1 lg:order-2">
          <div className="card space-y-5 p-6 lg:sticky lg:top-24">
            <dl className="space-y-4">
              {facts.map((f) => (
                <div key={f.label} className="flex gap-3">
                  <f.icon className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-muted">{f.label}</dt>
                    <dd className="font-medium">{f.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <div className="border-t border-border pt-5">
              <p className="mb-3 text-xs uppercase tracking-wide text-muted">{t.detail.stack}</p>
              <ul className="flex flex-wrap gap-1.5">
                {project.stack.map((name) => (
                  <li key={name}>
                    <TechBadge name={name} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>

      {/* Navegación entre proyectos */}
      {projects.length > 1 && (
        <nav aria-label={t.projects.eyebrow} className="container-page mt-20 grid gap-4 border-t border-border pt-10 sm:grid-cols-2">
          <Link to={`/projects/${prev.slug}`} className="card group p-5 transition-colors hover:border-accent">
            <span className="flex items-center gap-1.5 text-sm text-muted">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden />
              {t.detail.previous}
            </span>
            <span className="mt-1 block font-semibold group-hover:text-accent">{l(prev.title)}</span>
          </Link>
          <Link to={`/projects/${next.slug}`} className="card group p-5 text-right transition-colors hover:border-accent">
            <span className="flex items-center justify-end gap-1.5 text-sm text-muted">
              {t.detail.next}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
            <span className="mt-1 block font-semibold group-hover:text-accent">{l(next.title)}</span>
          </Link>
        </nav>
      )}

      <Lightbox images={project.images} index={lightbox} onChange={setLightbox} />
    </article>
  )
}
