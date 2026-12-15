import { useLayoutEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { BackToTop } from './BackToTop'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

/** Al cambiar de página, vuelve arriba (salvo que se pida ir a una sección del inicio). */
function ScrollToTopOnNavigate() {
  const { pathname, state } = useLocation()
  const scrollTo = (state as { scrollTo?: string } | null)?.scrollTo
  useLayoutEffect(() => {
    if (!scrollTo) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, scrollTo])
  return null
}

export function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <ScrollToTopOnNavigate />
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
