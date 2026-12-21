import { ArrowUp } from 'lucide-react'
import type { MouseEvent } from 'react'
import { Link } from 'react-router'
import { navLinks, profile } from '@/data/profile'
import { useSectionNavigator, scrollToSection } from '@/lib/scroll'
import Logo from '@/components/ui/Logo'
import SocialLinks from '@/components/ui/SocialIcon'
import Magnetic from '@/components/ui/Magnetic'
import GlowRule from '@/components/ui/GlowRule'

export default function Footer() {
  const go = useSectionNavigator()
  const year = new Date().getFullYear()
  const handle = (id: string) => (e: MouseEvent) => {
    e.preventDefault()
    go(id)
  }

  return (
    <footer className="relative isolate overflow-hidden bg-bg">
      <GlowRule />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 left-1/2 -z-10 h-[420px] w-[80%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_18%,transparent),transparent)] blur-2xl" />
      <div className="container-page grid gap-12 pt-16 pb-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-5 max-w-[320px] text-sm leading-relaxed text-fg-2">
            Developer and digital creator working across web, interactive experiences and 3D — from {profile.location.country}.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <p className="label-mono mb-4">Navigate</p>
          <ul className="grid grid-cols-2 gap-y-2.5 md:grid-cols-1">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`/#${l.id}`} onClick={handle(l.id)} className="text-sm text-fg-2 transition-colors hover:text-fg">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <Link to="/design-system" className="text-sm text-fg-2 transition-colors hover:text-fg">
                Design system
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex flex-col gap-6 md:col-span-4 md:items-end">
          <div className="md:text-right">
            <p className="label-mono mb-4">Elsewhere</p>
            <SocialLinks size="sm" />
          </div>
          <Magnetic>
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              className="group inline-flex h-11 items-center gap-3 rounded-full border border-line pr-2 pl-5 text-sm text-fg-2 transition-colors hover:border-line-strong hover:text-fg"
            >
              Back to top
              <span className="grid size-8 place-items-center rounded-full bg-fg/[0.06] transition-transform duration-300 group-hover:-translate-y-0.5">
                <ArrowUp className="size-4" />
              </span>
            </button>
          </Magnetic>
        </div>
      </div>

      <div className="container-page flex flex-col gap-2 border-t border-line py-6 text-[13px] text-fg-3 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {profile.name}. All rights reserved.
        </p>
        <p>
          Designed & developed by <span className="text-fg-2">Clarisa.</span>
        </p>
      </div>

      <div aria-hidden className="pointer-events-none select-none">
        <p className="-mb-[0.22em] text-center font-display text-[clamp(5rem,21vw,19rem)] leading-none font-medium tracking-[-0.07em] outline-text-lit">
          Clarisa.
        </p>
      </div>
    </footer>
  )
}
