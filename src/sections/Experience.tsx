import { Award, Briefcase, ExternalLink, GraduationCap } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { TechBadge } from '../components/TechBadge'
import { certifications, education, experience } from '../data/experience'
import { useLanguage } from '../i18n/useLanguage'
import { formatMonth } from '../lib/utils'

export function Experience() {
  const { t, l, lang } = useLanguage()
  const range = (start: string, end?: string) =>
    `${formatMonth(start, lang)} — ${end ? formatMonth(end, lang) : t.experience.present}`

  return (
    <Section id="experience" eyebrow={t.experience.eyebrow} title={t.experience.title} className="bg-surface-2/50">
      {/* Línea de tiempo laboral */}
      <ol className="relative space-y-8 border-l border-border pl-8 sm:ml-2">
        {experience.map((job, i) => (
          <li key={job.company + job.start} className="relative">
            <span className="absolute -left-[49px] top-1 grid size-8 place-items-center rounded-full border border-border bg-surface text-accent">
              <Briefcase className="size-4" aria-hidden />
            </span>
            <Reveal delay={i * 0.05}>
              <div className="card p-6">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <div>
                    <h3 className="text-lg font-semibold">{l(job.role)}</h3>
                    <p className="font-medium text-accent">{job.company}</p>
                  </div>
                  <div className="text-sm text-muted sm:text-right">
                    <p className="font-mono">{range(job.start, job.end)}</p>
                    <p>
                      {l(job.type)} · {l(job.location)}
                    </p>
                  </div>
                </div>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-muted marker:text-accent">
                  {l(job.achievements).map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
                {job.stack.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {job.stack.map((name) => (
                      <TechBadge key={name} name={name} />
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      {/* Formación y certificaciones */}
      <div className="mt-16 grid gap-8 lg:grid-cols-2">
        <Reveal>
          <h3 className="mb-5 flex items-center gap-2 text-xl font-semibold">
            <GraduationCap className="size-6 text-accent" aria-hidden />
            {t.experience.education}
          </h3>
          <ul className="space-y-4">
            {education.map((ed) => (
              <li key={ed.institution + ed.start} className="card p-5">
                <p className="font-semibold">{l(ed.degree)}</p>
                <p className="text-accent">{ed.institution}</p>
                <p className="mt-1 font-mono text-sm text-muted">{range(ed.start, ed.end)}</p>
                {ed.detail && <p className="mt-2 text-sm text-muted">{l(ed.detail)}</p>}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08}>
          <h3 className="mb-5 flex items-center gap-2 text-xl font-semibold">
            <Award className="size-6 text-accent" aria-hidden />
            {t.experience.certifications}
          </h3>
          <ul className="space-y-3">
            {certifications.map((c) => (
              <li key={c.name} className="card flex items-center justify-between gap-4 p-4">
                <div>
                  <p className="font-semibold">{c.name}</p>
                  <p className="text-sm text-muted">
                    {c.issuer} · <span className="font-mono">{formatMonth(c.date, lang)}</span>
                  </p>
                </div>
                {c.url && (
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.experience.viewCredential}: ${c.name}`}
                    title={t.experience.viewCredential}
                    className="grid size-9 shrink-0 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-accent"
                  >
                    <ExternalLink className="size-4" aria-hidden />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
