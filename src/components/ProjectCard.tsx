import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { Link } from 'react-router'
import type { Project } from '../data/types'
import { useLanguage } from '../i18n/useLanguage'
import { asset } from '../lib/utils'
import { TechBadge } from './TechBadge'

const MAX_BADGES = 4

/**
 * Tarjeta de la galería. Toda la tarjeta es clicable (enlace "estirado" sobre el título),
 * y los enlaces de demo/código quedan por encima para poder pulsarlos por separado.
 */
export function ProjectCard({ project }: { project: Project }) {
  const { t, l } = useLanguage()
  const extra = project.stack.length - MAX_BADGES

  return (
    <article className="group card relative flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10 has-[h3_a:focus-visible]:outline-2 has-[h3_a:focus-visible]:outline-offset-2 has-[h3_a:focus-visible]:outline-accent">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-surface-2">
        <img
          src={asset(project.cover)}
          alt=""
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          <span className="rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
            {t.categories[project.category]}
          </span>
          {project.status === 'in-progress' && (
            <span className="rounded-full bg-amber-400/90 px-2.5 py-1 text-xs font-semibold text-amber-950">
              {t.projects.inProgress}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold leading-snug">
            <Link
              to={`/projects/${project.slug}`}
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
            >
              {l(project.title)}
            </Link>
          </h3>
          <ArrowUpRight
            aria-hidden
            className="size-5 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          />
        </div>
        <p className="mb-4 text-sm leading-relaxed text-muted">{l(project.summary)}</p>

        <div className="mt-auto flex flex-wrap gap-1.5">
          {project.stack.slice(0, MAX_BADGES).map((name) => (
            <TechBadge key={name} name={name} />
          ))}
          {extra > 0 && <span className="chip">+{extra}</span>}
        </div>

        {(project.links.demo || project.links.repo) && (
          <div className="relative z-10 mt-4 flex gap-4 border-t border-border pt-4 text-sm font-medium">
            {project.links.demo && (
              <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-accent">
                <ExternalLink className="size-4" aria-hidden /> {t.projects.demo}
              </a>
            )}
            {project.links.repo && (
              <a href={project.links.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-accent">
                <FaGithub className="size-4" aria-hidden /> {t.projects.code}
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
