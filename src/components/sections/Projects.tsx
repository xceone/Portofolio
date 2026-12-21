import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { useState } from 'react'
import { projectCategories, projects, type ProjectCategory } from '@/data/projects'
import { cn } from '@/lib/cn'
import Reveal, { easeOut } from '@/components/ui/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import GlowRule from '@/components/ui/GlowRule'
import ProjectCard from '@/components/projects/ProjectCard'

/**
 * Layout rhythm: the first project is a full-bleed feature, the rest
 * alternate 7/5 and 5/7 with the narrow card dropped lower, and any
 * leftover single card closes the grid full-width.
 */
function layoutFor(i: number, total: number) {
  const featured = total >= 3 && i === 0
  if (featured) return { cls: 'md:col-span-12', feature: true, tall: false }
  const offset = total >= 3 ? 1 : 0
  const j = i - offset
  const remaining = total - offset
  if (remaining % 2 === 1 && j === remaining - 1) return { cls: 'md:col-span-12', feature: true, tall: false }
  const pair = Math.floor(j / 2)
  const first = j % 2 === 0
  const wide = pair % 2 === 0 ? first : !first
  return {
    cls: cn(wide ? 'md:col-span-7' : 'md:col-span-5', !wide && 'md:mt-32'),
    feature: false,
    tall: wide,
  }
}

export default function Projects() {
  const [filter, setFilter] = useState<ProjectCategory | 'all'>('all')
  const list = filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))

  return (
    <section id="projects" className="relative py-28 md:py-44">
      <GlowRule align="left" />
      <div className="container-page">
        <SectionHeading
          label="02 / Selected work"
          title="Things I've built."
          description="A mix of web, IoT, game and 3D work. Each project opens into a case study with the process behind it."
        />

        <Reveal delay={0.1}>
          <LayoutGroup id="project-filter">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="-mx-6 mt-12 flex gap-2 overflow-x-auto px-6 pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0"
            >
              {projectCategories.map((c) => {
                const active = filter === c.id
                const count = c.id === 'all' ? projects.length : projects.filter((p) => p.categories.includes(c.id as ProjectCategory)).length
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setFilter(c.id)}
                    aria-pressed={active}
                    className={cn(
                      'relative inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm transition-colors duration-200',
                      active ? 'border-transparent text-bg' : 'border-line text-fg-2 hover:border-line-strong hover:text-fg',
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="project-pill"
                        className="absolute inset-0 rounded-full bg-fg"
                        transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      />
                    )}
                    <span className="relative">{c.label}</span>
                    <sup className={cn('relative font-mono text-[10px]', active ? 'text-bg/60' : 'text-fg-3')}>{count}</sup>
                  </button>
                )
              })}
            </div>
          </LayoutGroup>
        </Reveal>

        <motion.div layout className="mt-10 grid grid-cols-1 gap-x-6 gap-y-20 md:mt-14 md:grid-cols-12 md:gap-y-28">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, i) => {
              const l = layoutFor(i, list.length)
              return (
                <motion.article
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.55, ease: easeOut }}
                  className={l.cls}
                >
                  <ProjectCard project={p} index={projects.indexOf(p)} feature={l.feature} tall={l.tall} />
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
