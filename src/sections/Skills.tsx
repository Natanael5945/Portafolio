import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { TechBadge } from '../components/TechBadge'
import { skillCategories, softSkills } from '../data/skills'
import { useLanguage } from '../i18n/useLanguage'

export function Skills() {
  const { t, l } = useLanguage()

  return (
    <Section id="skills" eyebrow={t.skills.eyebrow} title={t.skills.title} subtitle={t.skills.subtitle} className="bg-surface-2/50">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat, i) => (
          <Reveal key={cat.title.en} delay={i * 0.05} className="h-full">
            <div className="card h-full p-6 transition-colors hover:border-accent/40">
              <div className="mb-4 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
                  <cat.icon className="size-5" aria-hidden />
                </span>
                <h3 className="text-lg font-semibold">{l(cat.title)}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {cat.items.map((name) => (
                  <li key={name}>
                    <TechBadge name={name} size="md" />
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14">
        <h3 className="mb-6 text-xl font-semibold">{t.skills.soft}</h3>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {softSkills.map((s) => (
            <li key={s.title.en} className="card p-5">
              <s.icon className="mb-3 size-6 text-accent" aria-hidden />
              <p className="font-semibold">{l(s.title)}</p>
              <p className="mt-1 text-sm text-muted">{l(s.description)}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
