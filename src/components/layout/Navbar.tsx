import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState, type MouseEvent } from 'react'
import { Link, useLocation } from 'react-router'
import { navLinks, profile } from '@/data/profile'
import { useActiveSection, useScrolled } from '@/lib/hooks'
import { useSectionNavigator } from '@/lib/scroll'
import { cn } from '@/lib/cn'
import { useTheme } from '@/components/theme/ThemeProvider'
import Button from '@/components/ui/Button'
import Logo from '@/components/ui/Logo'
import SocialLinks from '@/components/ui/SocialIcon'
import { easeOut } from '@/components/ui/Reveal'

const SECTIONS = ['home', 'about', 'skills', 'projects', 'experience', 'contact']
const sectionToNav: Record<string, string> = { skills: 'about' }

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme()
  const next = theme === 'dark' ? 'light' : 'dark'
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className={cn(
        'relative grid size-10 place-items-center overflow-hidden rounded-full border border-line text-fg-2 transition-colors duration-200 hover:border-line-strong hover:text-fg',
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 14, opacity: 0, rotate: -45 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -14, opacity: 0, rotate: 45 }}
          transition={{ duration: 0.22 }}
          className="grid place-items-center"
        >
          {theme === 'dark' ? <Moon className="size-4" /> : <Sun className="size-4" />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

export default function Navbar() {
  const scrolled = useScrolled(24)
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const activeRaw = useActiveSection(SECTIONS, onHome)
  const active = onHome ? (sectionToNav[activeRaw] ?? activeRaw) : pathname.startsWith('/projects') ? 'projects' : ''
  const [open, setOpen] = useState(false)
  const go = useSectionNavigator()

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  useEffect(() => setOpen(false), [pathname])

  const handle = (id: string) => (e: MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    go(id)
  }

  const compact = scrolled || open

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-4 sm:pt-4">
        <nav
          aria-label="Primary"
          className={cn(
            'flex w-full items-center justify-between gap-4 rounded-2xl border backdrop-blur-xl transition-[max-width,padding,background-color,border-color,box-shadow] duration-500 ease-out',
            compact
              ? 'max-w-[1040px] border-line-strong bg-[var(--glass)] py-2 pr-2 pl-4 shadow-float'
              : 'max-w-[1200px] border-line bg-[color-mix(in_oklab,var(--bg)_40%,transparent)] py-3 pr-3 pl-5',
          )}
        >
          <Link to="/" onClick={onHome ? handle('home') : undefined} aria-label={`${profile.name} — home`} className="shrink-0">
            <Logo />
          </Link>

          <ul className="hidden items-center lg:flex">
            {navLinks.map((l) => {
              const isActive = active === l.id
              return (
                <li key={l.id}>
                  <a
                    href={`/#${l.id}`}
                    onClick={handle(l.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'group relative block px-3.5 py-2 text-sm transition-colors duration-200',
                      isActive ? 'text-fg' : 'text-fg-2 hover:text-fg',
                    )}
                  >
                    {l.label}
                    <span
                      aria-hidden
                      className="absolute right-3.5 bottom-1 left-3.5 h-px origin-left scale-x-0 bg-fg-3 transition-transform duration-300 ease-out group-hover:scale-x-100"
                    />
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        aria-hidden
                        className="absolute right-3.5 bottom-0.5 left-3.5 h-[2px] rounded-full bg-gradient-to-r from-accent to-accent-2"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              size="sm"
              magnetic
              onClick={() => go('contact')}
              icon={<ArrowUpRight className="size-4" />}
              className="hidden h-10 sm:inline-flex"
            >
              Let's Talk
            </Button>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid size-10 place-items-center rounded-full border border-line text-fg transition-colors hover:border-line-strong lg:hidden"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-[color-mix(in_oklab,var(--bg)_94%,transparent)] px-6 pt-28 pb-10 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav aria-label="Mobile">
              <ul className="flex flex-col">
                {navLinks.map((l, i) => (
                  <motion.li
                    key={l.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.05 + i * 0.05, ease: easeOut }}
                    className="border-b border-line"
                  >
                    <a
                      href={`/#${l.id}`}
                      onClick={handle(l.id)}
                      className={cn(
                        'flex items-baseline justify-between py-4 font-display text-[clamp(2rem,9vw,3rem)] font-medium tracking-[-0.03em]',
                        active === l.id ? 'text-fg' : 'text-fg-2',
                      )}
                    >
                      {l.label}
                      <span className="font-mono text-xs text-fg-3">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="mt-auto flex flex-col gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
            >
              <Button onClick={() => { setOpen(false); go('contact') }} icon={<ArrowUpRight className="size-4" />} className="w-full">
                Let's Talk
              </Button>
              <div className="flex items-center justify-between">
                <SocialLinks />
                <span className="label-mono">{profile.location.timezoneLabel}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
