import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState, type MouseEvent } from 'react'
import { Link, useLocation } from 'react-router'
import { profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import { useLanguage } from '../i18n/useLanguage'
import { asset, cn, initials, scrollToSection } from '../lib/utils'
import { useTheme } from '../theme/useTheme'

const SECTION_IDS = ['about', 'skills', 'projects', 'experience', 'contact'] as const
type SectionId = (typeof SECTION_IDS)[number]

export function Navbar() {
  const { t, lang, toggleLang } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const isHome = location.pathname === '/'
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const activeOnHome = useActiveSection(['home', ...SECTION_IDS], isHome)
  const active = isHome ? activeOnHome : location.pathname.startsWith('/projects') ? 'projects' : null

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Cerrar el menú móvil al cambiar de página o con Escape
  const [lastPath, setLastPath] = useState(location.pathname)
  if (lastPath !== location.pathname) {
    setLastPath(location.pathname)
    setOpen(false)
  }
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const labels: Record<SectionId, string> = {
    about: t.nav.about,
    skills: t.nav.skills,
    projects: t.nav.projects,
    experience: t.nav.experience,
    contact: t.nav.contact,
  }

  const handleSectionClick = (id: string) => (e: MouseEvent) => {
    setOpen(false)
    if (isHome) {
      e.preventDefault()
      scrollToSection(id)
    }
    // Si no estamos en el inicio, <Link> navega a "/" y HomePage hace el scroll (state.scrollTo).
  }

  const themeLabel = theme === 'dark' ? t.controls.themeToLight : t.controls.themeToDark
  const iconBtn =
    'grid size-10 place-items-center rounded-xl text-muted transition-colors hover:bg-surface-2 hover:text-fg'

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300',
        scrolled || open ? 'border-border bg-bg/80 backdrop-blur-lg' : 'border-transparent bg-transparent',
      )}
    >
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('main')?.focus()
        }}
        className="sr-only left-4 top-3 z-50 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-fg focus:not-sr-only focus:absolute"
      >
        {t.nav.skipToContent}
      </a>

      <nav className="container-page flex h-16 items-center justify-between gap-4" aria-label="Principal">
        <Link
          to="/"
          state={{ scrollTo: 'home' }}
          onClick={handleSectionClick('home')}
          className="flex items-center gap-2.5 font-semibold"
        >
          <span className="grid size-9 place-items-center rounded-xl bg-accent font-mono text-sm font-bold text-accent-fg">
            {initials(profile.name)}
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {SECTION_IDS.map((id) => (
            <li key={id}>
              <Link
                to="/"
                state={{ scrollTo: id }}
                onClick={handleSectionClick(id)}
                aria-current={active === id ? 'true' : undefined}
                className={cn(
                  'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  active === id ? 'text-accent' : 'text-muted hover:text-fg',
                )}
              >
                {labels[id]}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <button type="button" onClick={toggleLang} aria-label={t.controls.language} title={t.controls.language} className={cn(iconBtn, 'font-mono text-xs font-bold')}>
            {t.controls.langShort}
          </button>
          <button type="button" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel} className={iconBtn}>
            {theme === 'dark' ? <Sun className="size-[18px]" aria-hidden /> : <Moon className="size-[18px]" aria-hidden />}
          </button>
          <a href={asset(profile.cv[lang])} download className="btn-primary ml-2 hidden px-4 py-2 lg:inline-flex">
            <Download className="size-4" aria-hidden />
            CV
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            className={cn(iconBtn, 'md:hidden')}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-border md:hidden">
          <ul className="container-page flex flex-col gap-1 py-4">
            {SECTION_IDS.map((id) => (
              <li key={id}>
                <Link
                  to="/"
                  state={{ scrollTo: id }}
                  onClick={handleSectionClick(id)}
                  aria-current={active === id ? 'true' : undefined}
                  className={cn(
                    'block rounded-xl px-4 py-3 text-base font-medium',
                    active === id ? 'bg-accent-soft text-accent' : 'text-fg hover:bg-surface-2',
                  )}
                >
                  {labels[id]}
                </Link>
              </li>
            ))}
            <li className="mt-2">
              <a href={asset(profile.cv[lang])} download className="btn-primary w-full py-3">
                <Download className="size-4" aria-hidden />
                {t.hero.downloadCv}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
