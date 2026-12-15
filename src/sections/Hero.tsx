import { ArrowRight, Download, MapPin } from 'lucide-react'
import * as m from 'motion/react-m'
import { Link } from 'react-router'
import { SocialLinks } from '../components/SocialLinks'
import { TechBadge } from '../components/TechBadge'
import { profile } from '../data/profile'
import { skillCategories } from '../data/skills'
import { useLanguage } from '../i18n/useLanguage'
import { asset, initials, scrollToSection } from '../lib/utils'

// Las primeras tecnologías de cada categoría, como "vista rápida" del stack
const highlightTech = skillCategories.flatMap((c) => c.items.slice(0, 2)).slice(0, 8)

export function Hero() {
  const { t, l, lang } = useLanguage()

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: 'easeOut' as const, delay },
  })

  return (
    <section id="home" aria-label={profile.name} className="relative scroll-mt-20 overflow-hidden pb-8 pt-32 sm:pb-12 sm:pt-40">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 opacity-60" />
      <div aria-hidden className="absolute left-1/2 top-0 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />

      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <m.div {...fadeUp(0)}>
            {profile.available ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75 motion-reduce:animate-none" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                {t.hero.available}
              </span>
            ) : (
              <span className="chip">{t.hero.notAvailable}</span>
            )}
          </m.div>

          <m.h1 {...fadeUp(0.08)} className="mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl">
            <span className="block text-lg font-medium text-muted sm:text-xl">{t.hero.greeting}</span>
            {profile.name}
          </m.h1>

          <m.p {...fadeUp(0.16)} className="mt-4 bg-gradient-to-r from-accent to-fuchsia-500 bg-clip-text text-xl font-semibold text-transparent sm:text-2xl">
            {l(profile.role)}
          </m.p>

          <m.p {...fadeUp(0.24)} className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            {l(profile.tagline)}
          </m.p>

          <m.p {...fadeUp(0.28)} className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted">
            <MapPin className="size-4" aria-hidden />
            {l(profile.location)}
          </m.p>

          <m.div {...fadeUp(0.32)} className="mt-8 flex flex-wrap gap-3">
            <Link to="/" onClick={(e) => { e.preventDefault(); scrollToSection('projects') }} className="btn-primary px-6 py-3">
              {t.hero.viewProjects}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a href={asset(profile.cv[lang])} download className="btn-secondary px-6 py-3">
              <Download className="size-4" aria-hidden />
              {t.hero.downloadCv}
            </a>
          </m.div>

          <m.div {...fadeUp(0.4)} className="mt-8">
            <SocialLinks />
          </m.div>
        </div>

        <m.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="card relative overflow-hidden p-6 shadow-2xl shadow-accent/10">
            <div className="mx-auto mb-6 size-40 rounded-full bg-gradient-to-br from-accent to-fuchsia-500 p-1">
              {profile.photo ? (
                <img src={asset(profile.photo)} alt={profile.name} className="size-full rounded-full border-4 border-surface object-cover" />
              ) : (
                <div className="grid size-full place-items-center rounded-full border-4 border-surface bg-surface-2 text-5xl font-bold text-accent">
                  {initials(profile.name)}
                </div>
              )}
            </div>
            <p className="mb-3 text-center font-mono text-xs uppercase tracking-wider text-muted">stack</p>
            <div className="flex flex-wrap justify-center gap-1.5">
              {highlightTech.map((name) => (
                <TechBadge key={name} name={name} />
              ))}
            </div>
          </div>
        </m.div>
      </div>
    </section>
  )
}
