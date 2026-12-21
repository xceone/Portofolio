import { AnimatePresence, motion, useInView, useScroll, useSpring } from 'motion/react'
import { Award, Briefcase, Flag, GraduationCap, Rocket, Users, ZoomIn, type LucideIcon } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { certificates, journey, journeyTypeLabel, type Certificate, type JourneyItem, type JourneyType } from '@/data/journey'
import { cn } from '@/lib/cn'
import Reveal from '@/components/ui/Reveal'
import SectionHeading, { SectionLabel } from '@/components/ui/SectionHeading'
import Tag from '@/components/ui/Tag'
import Modal from '@/components/ui/Modal'
import Button from '@/components/ui/Button'
import { Monogram } from '@/components/ui/Logo'
import GlowRule from '@/components/ui/GlowRule'
import { easeOut } from '@/components/ui/Reveal'

const typeIcon: Record<JourneyType, LucideIcon> = {
  education: GraduationCap,
  organization: Users,
  project: Rocket,
  internship: Briefcase,
  certification: Award,
  milestone: Flag,
}

function TimelineItem({ item, onActive }: { item: JourneyItem; onActive: () => void }) {
  const ref = useRef<HTMLLIElement>(null)
  const active = useInView(ref, { margin: '-45% 0px -45% 0px' })
  const seen = useInView(ref, { once: true, margin: '-40% 0px -40% 0px' })
  const Icon = typeIcon[item.type]

  useEffect(() => {
    if (active) onActive()
  }, [active, onActive])

  return (
    <li ref={ref} className="relative grid pl-10 md:grid-cols-[200px_1fr] md:pl-0">
      <span
        aria-hidden
        className={cn(
          'absolute top-8 left-0 size-[15px] rounded-full border-[3px] border-bg transition-[background-color,box-shadow] duration-500 md:left-[192px]',
          seen ? 'bg-accent' : 'bg-line-strong',
          active && 'shadow-[0_0_0_6px_color-mix(in_oklab,var(--accent)_22%,transparent)]',
        )}
      />

      <Reveal className="hidden pt-6 pr-10 md:block" y={12}>
        <p className="font-mono text-sm text-fg">{item.date}</p>
        <p className="mt-2 inline-flex items-center gap-2 text-[13px] text-fg-3">
          <Icon className="size-3.5" strokeWidth={1.7} />
          {journeyTypeLabel[item.type]}
        </p>
      </Reveal>

      <Reveal className="md:ml-10">
        <article
          className={cn(
            'rounded-3xl border bg-card p-6 transition-[border-color,transform] duration-300 hover:border-line-strong md:p-7',
            active ? 'border-line-strong' : 'border-line',
          )}
        >
          <div className="mb-4 flex items-center justify-between gap-3 md:hidden">
            <span className="font-mono text-xs text-fg">{item.date}</span>
            <span className="inline-flex items-center gap-1.5 text-xs text-fg-3">
              <Icon className="size-3.5" strokeWidth={1.7} />
              {journeyTypeLabel[item.type]}
            </span>
          </div>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-[22px] leading-tight tracking-[-0.03em] text-fg md:text-[26px]">{item.title}</h3>
              <p className="mt-1 text-sm text-fg-2">{item.org}</p>
            </div>
            {item.placeholder && (
              <span className="rounded-full border border-dashed border-line-strong px-2.5 py-1 font-mono text-[10px] text-fg-3 uppercase">
                Placeholder
              </span>
            )}
          </div>
          <p className="mt-4 max-w-[620px] text-[15px] leading-relaxed text-fg-2">{item.description}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {item.tech.map((t) => (
              <li key={t}>
                <Tag>{t}</Tag>
              </li>
            ))}
          </ul>
        </article>
      </Reveal>
    </li>
  )
}

const hueStyles: Record<Certificate['hue'], string> = {
  violet: 'from-accent/35 via-accent/5',
  cyan: 'from-accent-2/30 via-accent-2/5',
  mono: 'from-fg/15 via-fg/[0.03]',
  warm: 'from-amber-500/25 via-amber-500/5',
}

function CertificateArt({ cert, large }: { cert: Certificate; large?: boolean }) {
  if (cert.image) return <img src={cert.image} alt={cert.title} className="h-full w-full object-cover" />
  return (
    <div className={cn('relative h-full w-full bg-gradient-to-br to-transparent', hueStyles[cert.hue])}>
      <div className={cn('absolute rounded-xl border border-line-strong', large ? 'inset-5' : 'inset-3')} />
      <div className={cn('absolute flex flex-col', large ? 'inset-10' : 'inset-6')}>
        <span className={cn('font-mono tracking-[0.2em] text-fg-3 uppercase', large ? 'text-xs' : 'text-[8px]')}>Certificate</span>
        <span className={cn('mt-2 block rounded-full bg-fg/25', large ? 'h-3 w-2/3' : 'h-1.5 w-2/3')} />
        <span className={cn('mt-2 block rounded-full bg-fg/10', large ? 'h-2 w-1/2' : 'h-1 w-1/2')} />
        <span className={cn('mt-1.5 block rounded-full bg-fg/10', large ? 'h-2 w-2/5' : 'h-1 w-2/5')} />
        <div className="mt-auto flex items-end justify-between">
          <Monogram className={cn('text-fg/60', large ? 'size-10' : 'size-5')} />
          <span className={cn('grid place-items-center rounded-full border border-line-strong text-fg-2', large ? 'size-16' : 'size-8')}>
            <Award className={large ? 'size-7' : 'size-3.5'} strokeWidth={1.4} />
          </span>
        </div>
      </div>
    </div>
  )
}

function Certifications() {
  const [active, setActive] = useState<Certificate | null>(null)
  const last = useRef<Certificate | null>(null)
  if (active) last.current = active
  const shown = active ?? last.current

  return (
    <div className="mt-24 md:mt-32">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Reveal y={12}>
            <SectionLabel>Certifications</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h3 className="mt-5 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">Proof of learning.</h3>
          </Reveal>
        </div>
        <p className="label-mono text-[11px]">Placeholders · click to preview</p>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
        {certificates.map((c, i) => (
          <li key={c.id}>
            <Reveal delay={i * 0.06}>
              <button type="button" onClick={() => setActive(c)} className="group w-full text-left" aria-label={`Preview ${c.title}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-card transition-[border-color,transform] duration-300 group-hover:-translate-y-1 group-hover:border-line-strong">
                  <CertificateArt cert={c} />
                  <span className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-bg/80 text-fg opacity-0 backdrop-blur transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <ZoomIn className="size-4" />
                  </span>
                </div>
                <p className="mt-3 truncate text-sm font-medium text-fg">{c.title}</p>
                <p className="text-[13px] text-fg-3">
                  {c.issuer} · <span className="font-mono text-xs">{c.date}</span>
                </p>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      <Modal open={!!active} onClose={() => setActive(null)} title={shown?.title ?? 'Certificate'}>
        {shown && (
          <div className="p-6">
            <div className="aspect-[16/11] overflow-hidden rounded-2xl border border-line bg-card">
              <CertificateArt cert={shown} large />
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div>
                <dt className="label-mono text-[10px]">Issuer</dt>
                <dd className="mt-1 text-sm text-fg">{shown.issuer}</dd>
              </div>
              <div>
                <dt className="label-mono text-[10px]">Issued</dt>
                <dd className="mt-1 font-mono text-sm text-fg">{shown.date}</dd>
              </div>
              <div className="col-span-2 sm:col-span-1 sm:text-right">
                {shown.credentialUrl ? (
                  <Button href={shown.credentialUrl} target="_blank" rel="noreferrer noopener" size="sm" variant="secondary">
                    Verify credential
                  </Button>
                ) : (
                  <Button size="sm" variant="secondary" disabled>
                    No credential link yet
                  </Button>
                )}
              </div>
            </dl>
            <p className="mt-6 text-[13px] text-fg-3">Placeholder preview — add certificate images and links in src/data/journey.ts.</p>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default function Journey() {
  const ref = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 55%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  const total = String(journey.length).padStart(2, '0')
  const cur = journey[current]

  return (
    <section id="experience" className="relative py-28 md:py-44">
      <GlowRule align="center" />
      <div className="container-page">
        <SectionHeading
          label="03 / Journey"
          title="My journey so far."
          description="Education, communities, projects and learning milestones. Entries marked placeholder are waiting for real details."
        />

        <div className="mt-16 grid gap-8 md:mt-28 lg:grid-cols-12">
          {/* Sticky chapter counter in the left margin */}
          <div aria-hidden className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-36">
              <div className="flex items-end gap-3">
                <div className="relative h-[7.5rem] overflow-hidden">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={current}
                      initial={{ y: '100%' }}
                      animate={{ y: '0%' }}
                      exit={{ y: '-100%' }}
                      transition={{ duration: 0.5, ease: easeOut }}
                      className="block font-display text-[7.5rem] leading-none font-medium tracking-[-0.07em] text-fg"
                    >
                      {String(current + 1).padStart(2, '0')}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="pb-4 font-mono text-sm text-fg-3">/ {total}</span>
              </div>
              <p className="label-mono mt-4 text-[11px] text-fg-2">{journeyTypeLabel[cur.type]}</p>
              <p className="mt-1 font-mono text-xs text-fg-3">{cur.date}</p>
            </div>
          </div>

          <div ref={ref} className="relative lg:col-span-9">
            <div aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-line md:left-[199px]" />
            <motion.div
              aria-hidden
              style={{ scaleY }}
              className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-gradient-to-b from-accent via-accent-soft to-accent-2 md:left-[199px]"
            />
            <ol className="space-y-6 md:space-y-8">
              {journey.map((item, i) => (
                <TimelineItem key={i} item={item} onActive={() => setCurrent(i)} />
              ))}
            </ol>
          </div>
        </div>

        <Certifications />
      </div>
    </section>
  )
}
