import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { lazy, Suspense } from 'react'
import { HashRouter, Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { LanguageProvider } from './i18n/LanguageProvider'
import HomePage from './pages/HomePage'
import { ThemeProvider } from './theme/ThemeProvider'

// Las páginas secundarias se descargan solo cuando se visitan (carga inicial más rápida)
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

// HashRouter: las URLs quedan como /#/projects/mi-proyecto.
// GitHub Pages solo sirve archivos estáticos, y así recargar cualquier página funciona sin trucos.
export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <LazyMotion features={domAnimation} strict>
          <MotionConfig reducedMotion="user">
            <HashRouter>
              <Suspense fallback={<div className="min-h-dvh" />}>
                <Routes>
                  <Route element={<Layout />}>
                    <Route index element={<HomePage />} />
                    <Route path="projects" element={<ProjectsPage />} />
                    <Route path="projects/:slug" element={<ProjectDetailPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Route>
                </Routes>
              </Suspense>
            </HashRouter>
          </MotionConfig>
        </LazyMotion>
      </LanguageProvider>
    </ThemeProvider>
  )
}
