import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router'

export function scrollToSection(id: string) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const behavior: ScrollBehavior = reduce ? 'auto' : 'smooth'
  if (id === 'home') {
    window.scrollTo({ top: 0, behavior })
    return
  }
  document.getElementById(id)?.scrollIntoView({ behavior, block: 'start' })
}

/** Scrolls to a homepage section, navigating home first when on another page. */
export function useSectionNavigator() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  return useCallback(
    (id: string) => {
      if (pathname !== '/') {
        navigate('/', { state: { scrollTo: id } })
        return
      }
      scrollToSection(id)
    },
    [navigate, pathname],
  )
}
