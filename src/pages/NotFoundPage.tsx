import { Home } from 'lucide-react'
import { Link } from 'react-router'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLanguage } from '../i18n/useLanguage'

export default function NotFoundPage() {
  const { t } = useLanguage()
  useDocumentTitle(t.notFound.title)

  return (
    <div className="container-page flex min-h-[70vh] flex-col items-center justify-center pt-24 text-center">
      <p className="bg-gradient-to-br from-accent to-fuchsia-500 bg-clip-text font-mono text-8xl font-extrabold text-transparent">404</p>
      <h1 className="mt-4 text-3xl font-bold">{t.notFound.title}</h1>
      <p className="mt-3 max-w-md text-muted">{t.notFound.text}</p>
      <Link to="/" className="btn-primary mt-8 px-6 py-3">
        <Home className="size-4" aria-hidden />
        {t.notFound.home}
      </Link>
    </div>
  )
}
