import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router'

export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

export let scrollTarget: HTMLElement | undefined
let stopScroll: (() => void) | undefined

export function cancelScroll() {
  stopScroll?.()
}

function sectionTop(target: HTMLElement) {
  if (target.id === 'home') return 0
  const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
  return Math.max(
    0,
    Math.min(
      target.getBoundingClientRect().top + window.scrollY - padding,
      document.documentElement.scrollHeight - window.innerHeight,
    ),
  )
}

/** Ease only deliberate section jumps. Wheel, touch, and keyboard scrolling stay native. */
export function scrollToSection(id: string) {
  cancelScroll()
  const target = document.getElementById(id) ?? (id === 'home' ? document.getElementById('main') : null)
  if (!target) return
  const start = window.scrollY
  const end = id === 'home' ? 0 : sectionTop(target)
  const distance = end - start
  const move = (top: number) => window.scrollTo({ top, behavior: 'instant' })

  // Continue tabbing at the destination, even for sections that have no focusable children.
  target.tabIndex = -1
  target.focus({ preventScroll: true })
  if (reducedMotion.matches || Math.abs(distance) < 3) {
    move(end)
    return
  }

  scrollTarget = target
  const duration = Math.min(820, 330 + Math.sqrt(Math.abs(distance)) * 7)
  const began = performance.now()
  const events = new AbortController()
  let frame: number
  stopScroll = () => {
    cancelAnimationFrame(frame)
    events.abort()
    stopScroll = undefined
    scrollTarget = undefined
  }
  const options = { passive: true, signal: events.signal }
  for (const event of ['wheel', 'touchstart', 'pointerdown', 'keydown', 'pagehide']) {
    window.addEventListener(event, cancelScroll, options)
  }
  // Mobile browser bars can change the viewport height mid-scroll.
  const width = window.innerWidth
  window.addEventListener(
    'resize',
    () => {
      if (window.innerWidth !== width) cancelScroll()
    },
    options,
  )
  reducedMotion.addEventListener('change', cancelScroll, options)
  function tick(now: number) {
    const t = Math.min(1, Math.max(0, (now - began) / duration))
    // A short acceleration, then a long, quiet ease into the heading.
    const progress = t * t * (6 - 8 * t + 3 * t * t)
    move(start + distance * progress)
    if (t < 1) frame = requestAnimationFrame(tick)
    else cancelScroll()
  }
  frame = requestAnimationFrame(tick)
}

export function useSectionNavigator() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  return useCallback(
    (id: string) => {
      if (pathname !== '/') {
        navigate('/', {
          state: { scrollTo: id },
          viewTransition: !reducedMotion.matches && typeof document.startViewTransition === 'function',
        })
        return
      }
      scrollToSection(id)
    },
    [navigate, pathname],
  )
}
