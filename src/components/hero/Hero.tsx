import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, ArrowRight, Download } from 'lucide-react'
import { lazy, Suspense, useMemo, useRef } from 'react'
import { profile } from '@/data/profile'
import { hasWebGL, useMediaQuery, useNow } from '@/lib/hooks'
import { scrollToSection } from '@/lib/scroll'
import { useTheme } from '@/components/theme/ThemeProvider'
import Button from '@/components/ui/Button'
import SocialLinks from '@/components/ui/SocialIcon'
import { easeOut } from '@/components/ui/Reveal'
import StaticCrystal from './StaticCrystal'

const HeroScene = lazy(() => import('./HeroScene'))

function Word({ children, i, className }: { children: string; i: number; className?: string }) {
  return (
    <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
      <motion.span
        className={className ?? 'inline-block'}
        initial={{ y: '108%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 1, delay: 0.2 + i * 0.08, ease: easeOut }}
      >
        {children}
      </motion.span>
    </span>
  )
}

function LedgerTime() {
  const now = useNow(30_000)
  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone: profile.location.timezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(now)
  return <span className="tabular-nums">{time}</span>
}

export default function Hero() {
  const { theme } = useTheme()
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const reduce = useReducedMotion()
  // Full 3D only where it will run well: desktop-width, WebGL, motion allowed,
  // no data-saver, and a reasonably capable CPU. Everyone else gets the SVG.
  const capable = useMemo(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } }
    return hasWebGL() && !nav.connection?.saveData && (navigator.hardwareConcurrency ?? 8) >= 4
  }, [])
  const use3D = isDesktop && !reduce && capable

  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const lightY = useTransform(scrollYProgress, [0, 1], [0, 220])
  const objectY = useTransform(scrollYProgress, [0, 1], [0, -120])
  const textY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  const ledger = [
    { k: 'Role', v: 'Full-Stack & Creative Developer' },
    { k: 'Practice', v: 'Web · 3D · Games · IoT' },
    {
      k: 'Based in',
      v: (
        <>
          {profile.location.country} — <LedgerTime /> WIB
        </>
      ),
    },
  ]

  return (
    <section id="home" ref={ref} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-24 pb-8 md:pt-28">
      {/* ---------- Lighting ---------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_55%_at_68%_42%,black,transparent)]" />
        <motion.div style={{ y: lightY }} className="absolute inset-0">
          {/* key light — a soft beam falling onto the sculpture */}
          <div
            className="absolute -top-[20%] right-[4%] h-[110%] w-[60%] blur-2xl"
            style={{
              background:
                'conic-gradient(from 180deg at 50% 0%, transparent 43%, color-mix(in oklab, var(--accent) 22%, transparent) 49%, color-mix(in oklab, var(--accent-2) 10%, transparent) 52%, transparent 58%)',
              animation: 'beam 9s ease-in-out infinite',
            }}
          />
          {/* rim glow behind the object */}
          <div className="absolute top-[14%] right-[12%] h-[560px] w-[560px] rounded-full bg-accent/20 blur-[150px]" />
          <div className="absolute top-[40%] right-[34%] h-[260px] w-[260px] rounded-full bg-accent-2/10 blur-[110px]" />
          {/* fill light on the type side */}
          <div className="absolute bottom-[10%] -left-[12%] h-[420px] w-[520px] rounded-full bg-accent/[0.07] blur-[130px]" />
        </motion.div>
        {/* horizon */}
        <div className="absolute right-[-10%] bottom-[24%] h-[220px] w-[85%] rounded-[100%] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_22%,transparent),transparent)] blur-2xl" />
        <div className="absolute right-0 bottom-[30%] h-px w-[62%] bg-gradient-to-r from-transparent via-accent-soft/45 to-transparent" />
        {/* floor fade */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
      </div>

      {/* ---------- Sculpture (behind the type, never boxed) ---------- */}
      <motion.div
        aria-hidden
        style={{ y: objectY }}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, delay: 0.15, ease: easeOut }}
        className="pointer-events-none absolute top-[6%] right-[-22%] -z-[5] h-[440px] w-[90%] sm:right-[-12%] sm:w-[70%] md:top-[4%] md:right-[-6%] md:h-[78%] md:w-[60%] lg:right-[-2%] lg:w-[54%]"
      >
        {use3D ? (
          <Suspense fallback={<StaticCrystal className="absolute inset-0 p-16 opacity-80" />}>
            <HeroScene theme={theme} />
          </Suspense>
        ) : (
          <StaticCrystal className="absolute inset-0 opacity-90" animated={!reduce} />
        )}
      </motion.div>

      <motion.div style={{ opacity: fade, y: textY }} className="container-page relative flex flex-1 flex-col">
        {/* meta row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-8 md:pt-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="inline-flex h-9 items-center gap-2.5 rounded-full border border-line bg-card/40 pr-4 pl-3 text-[13px] text-fg-2 backdrop-blur-md"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-success" />
            </span>
            {profile.available ? 'Available for opportunities' : 'Currently busy — say hi anyway'}
          </motion.div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="label-mono hidden md:block"
          >
            Portfolio · {new Date().getFullYear()}
          </motion.span>
        </div>

        {/* headline block */}
        <div className="mt-auto pt-[clamp(8rem,22vh,14rem)] md:pt-[clamp(6rem,16vh,12rem)]">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: easeOut }}
            className="mb-6 font-mono text-sm text-fg-2 md:mb-8"
          >
            <span className="text-accent-soft">~/</span> Hey there, I'm {profile.name}.
          </motion.p>

          <h1 className="text-[clamp(2.6rem,10vw,10.25rem)] leading-[0.86] tracking-[-0.06em] text-fg">
            <span className="sr-only">I build digital experiences.</span>
            <span aria-hidden className="block">
              <span className="block whitespace-nowrap">
                <Word i={0}>I</Word> <Word i={1}>build</Word> <Word i={2}>digital</Word>
              </span>
              <span className="flex items-end gap-6 whitespace-nowrap lg:pl-[16.66%]">
                {/* marginal annotation sitting in the indent */}
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.9 }}
                  className="mb-[0.32em] hidden shrink-0 flex-col gap-1 font-mono text-[11px] leading-tight tracking-[0.06em] text-fg-3 uppercase lg:-ml-[16.66%] lg:flex lg:w-[16.66%]"
                >
                  {profile.roles.slice(1).map((r) => (
                    <span key={r}>{r}</span>
                  ))}
                </motion.span>
                <Word i={3} className="text-gradient inline-block pr-[0.05em]">
                  experiences.
                </Word>
              </span>
            </span>
          </h1>
        </div>

        {/* intro / actions / social */}
        <div className="mt-12 grid gap-8 md:mt-16 lg:grid-cols-12 lg:items-end lg:gap-8">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: easeOut }}
            className="max-w-[420px] text-base leading-relaxed text-fg-2 md:text-[17px] lg:col-span-4"
          >
            A developer and digital creator exploring the intersection of web development, interactive experiences, and 3D
            design.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: easeOut }}
            className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:col-start-6"
          >
            <Button size="lg" magnetic onClick={() => scrollToSection('projects')} icon={<ArrowRight className="size-4" />}>
              Explore My Work
            </Button>
            <Button size="lg" variant="secondary" magnetic href={profile.cvUrl} download iconLeft={<Download className="size-4" />}>
              Download CV
            </Button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="lg:col-span-3 lg:justify-self-end"
          >
            <SocialLinks />
          </motion.div>
        </div>

        {/* ledger */}
        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1 }}
          className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-5 md:mt-16 md:grid-cols-12"
        >
          {ledger.map((l, i) => (
            <div key={l.k} className={i === 0 ? 'md:col-span-4' : i === 1 ? 'md:col-span-3 md:col-start-6' : 'md:col-span-3'}>
              <dt className="label-mono text-[10px]">{l.k}</dt>
              <dd className="mt-1.5 text-[13px] text-fg">{l.v}</dd>
            </div>
          ))}
          <div className="col-span-2 flex items-end md:col-span-1 md:justify-end">
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="group flex items-center gap-3 text-fg-3 transition-colors hover:text-fg"
              aria-label="Scroll to About section"
            >
              <span className="label-mono text-[10px] transition-colors group-hover:text-fg md:hidden">Scroll</span>
              <span className="relative grid size-10 place-items-center overflow-hidden rounded-full border border-line transition-colors group-hover:border-line-strong">
                <ArrowDown className="size-4" style={{ animation: 'float-y 2.4s ease-in-out infinite' }} />
              </span>
            </button>
          </div>
        </motion.dl>
      </motion.div>
    </section>
  )
}
