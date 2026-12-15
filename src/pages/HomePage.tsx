import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { scrollToSection } from '../lib/utils'
import { About } from '../sections/About'
import { Contact } from '../sections/Contact'
import { Experience } from '../sections/Experience'
import { FeaturedProjects } from '../sections/FeaturedProjects'
import { Hero } from '../sections/Hero'
import { Skills } from '../sections/Skills'

export default function HomePage() {
  useDocumentTitle()
  const location = useLocation()
  const scrollTo = (location.state as { scrollTo?: string } | null)?.scrollTo

  // Al llegar desde otra página con "ir a la sección X"
  useEffect(() => {
    if (!scrollTo) return
    const id = requestAnimationFrame(() => scrollToSection(scrollTo))
    return () => cancelAnimationFrame(id)
  }, [scrollTo, location.key])

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <FeaturedProjects />
      <Experience />
      <Contact />
    </>
  )
}
