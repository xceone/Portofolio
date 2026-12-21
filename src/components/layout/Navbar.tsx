import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState, useRef } from 'react'
import { Link, useLocation } from 'react-router'
import { navLinks, profile } from '@/data/profile'
import { useSectionNavigator } from '@/lib/scroll'
import { useMediaQuery, useScrolled } from '@/lib/hooks'
import { useTheme } from '@/components/theme/ThemeProvider'
import Logo from '@/components/ui/Logo'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
  return (
    <button className="invert-theme" aria-label={label} title={label} onClick={toggle}>
      <svg viewBox="0 0 22 22" width="21" height="21" fill="none" stroke="currentColor" aria-hidden>
        <circle cx="11" cy="11" r="9" strokeWidth="1.5" />
        <path fill="currentColor" d="M11 2A9 9 0 0 1 11 20Z" />
      </svg>
    </button>
  )
}

export default function Navbar() {
  const { pathname } = useLocation()
  const go = useSectionNavigator()
  const scrolled = useScrolled(8)
  const mobile = useMediaQuery('(max-width:760px)')
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => setOpen(false), [mobile, pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  function jump(id: string) {
    setOpen(false)
    go(id)
  }
  return (
    <header
      className={scrolled || open ? 'mast compact' : 'mast'}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <nav className="wrap" aria-label="Primary">
        <Link
          aria-label={profile.name + ' home'}
          to="/"
          onClick={(e) => {
            e.preventDefault()
            jump('home')
          }}
        >
          <Logo />
        </Link>
        <div className="mast-actions">
          <ThemeToggle />
          {mobile && (
            <button
              ref={trigger}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          )}
        </div>
        <div id="mobile-menu" className="nav-links" hidden={mobile && !open}>
          {navLinks
            .filter((l) => l.id !== 'home')
            .map((l) => (
              <a
                key={l.id}
                href={`/#${l.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  jump(l.id)
                }}
              >
                {l.label}
                {l.id === 'contact' && <ArrowUpRight size={17} strokeWidth={1.7} />}
              </a>
            ))}
        </div>
      </nav>
    </header>
  )
}
