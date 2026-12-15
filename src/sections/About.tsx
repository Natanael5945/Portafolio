import { Globe, MapPin, Sparkles } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { profile } from '../data/profile'
import { useLanguage } from '../i18n/useLanguage'

export function About() {
  const { t, l } = useLanguage()

  return (
    <Section id="about" eyebrow={t.about.eyebrow} title={t.about.title}>
      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
          {profile.bio.map((p, i) => (
            <p key={i}>{l(p)}</p>
          ))}

          <div className="rounded-2xl border border-accent/30 bg-accent-soft p-5">
            <p className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-accent">
              <Sparkles className="size-4" aria-hidden />
              {t.about.lookingFor}
            </p>
            <p className="text-base text-fg">{l(profile.lookingFor)}</p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="space-y-4">
          <dl className="grid grid-cols-3 gap-3">
            {profile.stats.map((s) => (
              <div key={s.value + s.label.en} className="card flex flex-col-reverse p-4 text-center">
                <dt className="mt-1 text-xs leading-tight text-muted">{l(s.label)}</dt>
                <dd className="text-3xl font-bold text-accent">{s.value}</dd>
              </div>
            ))}
          </dl>

          <div className="card divide-y divide-border">
            <div className="flex items-center gap-3 p-4">
              <MapPin className="size-5 shrink-0 text-accent" aria-hidden />
              <div>
                <p className="text-xs text-muted">{t.about.location}</p>
                <p className="font-medium">{l(profile.location)}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4">
              <Globe className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
              <div className="flex-1">
                <p className="text-xs text-muted">{t.about.languages}</p>
                <ul className="mt-1 space-y-1">
                  {profile.languages.map((lg) => (
                    <li key={lg.name.en} className="flex justify-between gap-3">
                      <span className="font-medium">{l(lg.name)}</span>
                      <span className="text-sm text-muted">{l(lg.level)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
