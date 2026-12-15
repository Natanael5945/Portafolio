import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { projects } from '../data/projects'
import { useLanguage } from '../i18n/useLanguage'

const featured = projects.filter((p) => p.featured)

export function FeaturedProjects() {
  const { t } = useLanguage()

  return (
    <Section id="projects" eyebrow={t.projects.eyebrow} title={t.projects.title} subtitle={t.projects.subtitle}>
      <ul className="grid gap-6 md:grid-cols-2">
        {featured.map((p, i) => (
          <li key={p.slug}>
            <Reveal delay={(i % 2) * 0.08} className="h-full">
              <ProjectCard project={p} />
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mt-10 flex justify-center">
        <Link to="/projects" className="btn-secondary px-6 py-3">
          {t.projects.viewAll} ({projects.length})
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </Reveal>
    </Section>
  )
}
