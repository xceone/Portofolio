import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { useState, type CSSProperties } from 'react'
import { techCategories, techStack, type Tech, type TechCategory } from '@/data/tech'
import { cn } from '@/lib/cn'
import { trackSpotlight } from '@/lib/hooks'
import Reveal, { easeOut } from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import Tooltip from '@/components/ui/Tooltip'
import GlowRule from '@/components/ui/GlowRule'

const categoryName = Object.fromEntries(techCategories.map((c) => [c.id, c.label])) as Record<string, string>

/** Slow, hollow-type ticker of tool names. Purely decorative. */
function Marquee() {
  const names = techStack.map((t) => t.name)
  const row = (
    <div className="marquee-track flex shrink-0 items-center">
      {[...names, ...names].map((n, i) => (
        <span key={i} className="flex items-center">
          <span className="outline-text px-6 font-display text-[clamp(3rem,7vw,6.5rem)] leading-none font-medium tracking-[-0.05em] whitespace-nowrap md:px-10">
            {n}
          </span>
          <span className="size-2 shrink-0 rounded-full bg-accent/60" />
        </span>
      ))}
    </div>
  )
  return (
    <div
      aria-hidden
      className="marquee relative flex overflow-hidden py-4 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]"
    >
      {row}
    </div>
  )
}

function TechTile({ tech, index }: { tech: Tech; index: number }) {
  const Icon = tech.icon
  const brand = tech.color ?? 'var(--fg)'
  return (
    <Tooltip
      className="flex w-full"
      content={
        <>
          <span className="block font-medium text-fg">{tech.name}</span>
          {tech.description}
        </>
      }
    >
      <div
        onPointerMove={trackSpotlight}
        style={{ '--spot': brand, '--brand': brand } as CSSProperties}
        className="spotlight group relative flex h-[136px] w-full flex-col justify-between overflow-hidden bg-bg p-4 ring-1 ring-line transition-colors duration-300 hover:bg-card sm:h-[156px] sm:p-5"
      >
        {/* brand hairline on hover */}
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-[var(--brand)] transition-transform duration-500 ease-out-expo group-hover:scale-x-100"
        />
        <div className="relative flex items-start justify-between">
          <Icon
            className="size-7 text-fg-3 transition-[color,transform] duration-300 group-hover:scale-110 group-hover:text-[var(--brand)]"
            aria-hidden
          />
          <span className="font-mono text-[10px] text-fg-3">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <div className="relative">
          <p className="font-display text-[17px] font-medium tracking-[-0.02em] text-fg">{tech.name}</p>
          <p className="mt-0.5 font-mono text-[10px] tracking-wide text-fg-3 uppercase">{categoryName[tech.category]}</p>
        </div>
      </div>
    </Tooltip>
  )
}

export default function Skills() {
  const [filter, setFilter] = useState<TechCategory | 'all'>('all')
  const list = filter === 'all' ? techStack : techStack.filter((t) => t.category === filter)

  return (
    <section id="skills" className="relative overflow-hidden bg-bg-2/40 py-28 md:py-44">
      <GlowRule align="right" />
      <div aria-hidden className="pointer-events-none absolute top-1/3 -left-40 h-[480px] w-[480px] rounded-full bg-accent-2/[0.06] blur-[140px]" />

      <div className="container-page">
        <SectionHeading
          label="Toolkit"
          index={String(techStack.length)}
          title="Tools behind my work."
          description="The languages, frameworks and tools I reach for when building — from interfaces to microcontrollers. A sample list; no skill levels implied."
        />
      </div>

      <Reveal className="mt-16 md:mt-24" y={0}>
        <Marquee />
      </Reveal>

      <div className="container-page mt-12 md:mt-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <LayoutGroup id="tech-filter">
            <div
              role="group"
              aria-label="Filter technologies"
              className="-mx-6 flex gap-1 overflow-x-auto px-6 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0"
            >
              {techCategories.map((c) => {
                const active = filter === c.id
                const count = c.id === 'all' ? techStack.length : techStack.filter((t) => t.category === c.id).length
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setFilter(c.id)}
                    aria-pressed={active}
                    className={cn(
                      'relative inline-flex h-10 shrink-0 items-center gap-2.5 rounded-full px-4 text-sm transition-colors duration-200',
                      active ? 'text-fg' : 'text-fg-2 hover:text-fg',
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="tech-pill"
                        className="absolute inset-0 rounded-full border border-line-strong bg-card"
                        transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      />
                    )}
                    <span className="relative">{c.label}</span>
                    <span className="relative font-mono text-[10px] text-fg-3">{String(count).padStart(2, '0')}</span>
                  </button>
                )
              })}
            </div>
          </LayoutGroup>
          <p className="label-mono text-[10px]">Hover or focus a tile for details</p>
        </div>

        {/* Hairline matrix: adjacent rings merge into single 1px rules */}
        <motion.ul layout className="mt-8 grid grid-cols-2 gap-px p-px sm:grid-cols-3 lg:grid-cols-6">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((t, i) => (
              <motion.li
                key={t.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: easeOut }}
                className="flex"
              >
                <TechTile tech={t} index={i} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  )
}
