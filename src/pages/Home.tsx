import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { scrollToSection } from '@/lib/scroll'
import Hero from '@/components/hero/Hero'
import About from '@/components/sections/About'
import Skills from '@/components/sections/Skills'
import Projects from '@/components/sections/Projects'
import Journey from '@/components/sections/Journey'
import Contact from '@/components/sections/Contact'

export default function Home() {
  const location = useLocation()

  // Arriving from another page with a target section (state or #hash).
  useEffect(() => {
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo ?? (location.hash ? location.hash.slice(1) : null)
    if (!target) return
    const t = window.setTimeout(() => scrollToSection(target), 80)
    return () => window.clearTimeout(t)
  }, [location])

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Journey />
      <Contact />
    </>
  )
}
