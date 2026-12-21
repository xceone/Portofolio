import { useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType, useViewTransitionState } from 'react-router'
import { useMediaQuery } from './hooks'
import { cancelScroll, reducedMotion, scrollTarget } from './scroll'

export function useTransitions() {
  const reduce = useMediaQuery(reducedMotion.media)
  return !reduce && typeof document.startViewTransition === 'function'
}

let observer: IntersectionObserver | undefined

/** React 19 callback ref. Content starts visible, including when observers are unavailable. */
export function reveal(node: Element | null) {
  if (!node || !('IntersectionObserver' in window)) return
  observer ??= new IntersectionObserver(
    (entries, io) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const element = entry.target
        // Keep intermediate sections quiet on a long jump, ready for a later visit.
        if (scrollTarget && !scrollTarget.contains(element)) continue
        io.unobserve(element)
        // Skip restored positions, keyboard jumps and fast scrolling past a section.
        if (
          !element.isConnected ||
          reducedMotion.matches ||
          element.matches(':focus-within') ||
          entry.boundingClientRect.top < window.innerHeight * 0.6
        )
          continue
        element.classList.add('arrive')
        const clear = (event: Event) => {
          if (event.target !== element) return
          element.classList.remove('arrive')
          element.removeEventListener('animationend', clear)
          element.removeEventListener('animationcancel', clear)
        }
        element.addEventListener('animationend', clear)
        element.addEventListener('animationcancel', clear)
      }
    },
    { rootMargin: '0px 0px 12px' },
  )
  observer.observe(node)
  return () => observer?.unobserve(node)
}

export function usePageMotion() {
  const { key, state, hash, pathname } = useLocation()
  const navigation = useNavigationType()
  const onHomeTransition = useViewTransitionState('/')
  const inTransition = useViewTransitionState(pathname)
  const firstKey = useRef<string | null>(key)
  useLayoutEffect(() => {
    cancelScroll()
    const section = document.getElementById(state?.scrollTo || hash.slice(1))
    const main = document.getElementById('main')!
    const initial = key === firstKey.current
    if (!initial) firstKey.current = null
    // The router restores history before this effect runs. Only explicit section links override it.
    if (navigation !== 'POP' && section) section.scrollIntoView({ behavior: 'instant', block: 'start' })
    if (!initial) {
      const destination = navigation !== 'POP' && section ? section : main
      destination.tabIndex = -1
      destination.focus({ preventScroll: true })
    }

    // Keep the initial introduction out of subsequent transitions and history restores.
    if (initial && !reducedMotion.matches && !window.scrollY && pathname === '/') {
      main.classList.add('introduction')
    } else if (!initial && !inTransition && !reducedMotion.matches && main.animate) {
      main.animate(
        [
          { opacity: 0.45, translate: '0 7px' },
          { opacity: 1, translate: 'none' },
        ],
        { duration: 260, easing: 'cubic-bezier(.21,.71,.24,1)' },
      )
    }

    return () => {
      cancelScroll()
      main.classList.remove('introduction')
    }
    // Only navigation should restore scroll. The transition state also changes before and after it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  useLayoutEffect(() => {
    // Only pair large, visible images. An offscreen cover should never fly across the viewport.
    if (!onHomeTransition || reducedMotion.matches) return
    const artwork = document.querySelector<HTMLElement>('.work-link.transitioning:not(.entry) .cover, .case-image')
    if (!artwork) return
    const rect = artwork.getBoundingClientRect()
    if (rect.top > window.innerHeight - 56 || rect.bottom < 130) return
    artwork.style.viewTransitionName = 'artwork'
    return () => {
      artwork.style.removeProperty('view-transition-name')
    }
  }, [key, onHomeTransition])
}
