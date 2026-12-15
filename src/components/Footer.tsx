import { profile } from '../data/profile'
import { useLanguage } from '../i18n/useLanguage'
import { SocialLinks } from './SocialLinks'

export function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-border">
      <div className="container-page flex flex-col items-center justify-between gap-4 py-8 text-sm text-muted sm:flex-row">
        <div className="text-center sm:text-left">
          <p>
            © {year} {profile.name}. {t.footer.rights}
          </p>
          <p className="mt-1 text-xs">{t.footer.built}</p>
        </div>
        <SocialLinks />
      </div>
    </footer>
  )
}
