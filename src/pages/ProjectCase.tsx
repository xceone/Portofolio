import { motion } from 'motion/react'
import { ArrowLeft, ArrowUpRight, ExternalLink, ImagePlus, Maximize2 } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { SiGithub } from 'react-icons/si'
import { Link, useParams } from 'react-router'
import { categoryLabel, PLACEHOLDER_NOTE, projects } from '@/data/projects'
import { techStack } from '@/data/tech'
import { cn } from '@/lib/cn'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import Reveal, { SplitWords, easeOut } from '@/components/ui/Reveal'
import Tag, { StatusPill } from '@/components/ui/Tag'
import NotFound from './NotFound'

function CaseSection({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-line pt-10 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-32">
          <p className="font-mono text-xs text-accent-soft">{n}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">{title}</h2>
        </div>
      </div>
      <Reveal className="lg:col-span-8">{children}</Reveal>
    </section>
  )
}

function Note({ text }: { text: string }) {
  const placeholder = text === PLACEHOLDER_NOTE
  return (
    <li
      className={cn(
        'rounded-2xl border p-5 text-[15px] leading-relaxed',
        placeholder ? 'border-dashed border-line-strong text-fg-3' : 'border-line bg-card text-fg-2',
      )}
    >
      {placeholder && <span className="label-mono mb-1 block text-[10px]">Placeholder</span>}
      {text}
    </li>
  )
}

export default function ProjectCase() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]
  const [lightbox, setLightbox] = useState<{ pos: string; scale: number } | null>(null)

  useEffect(() => {
    if (!project) return
    const prev = document.title
    document.title = `${project.title} — Clarisa`
    return () => {
      document.title = prev
    }
  }, [project])

  if (!project) return <NotFound />
  const next = projects[(index + 1) % projects.length]
  const cs = project.caseStudy
  const gallery = [
    { pos: '50% 50%', scale: 1, label: 'Preview', span: 'md:col-span-2 md:row-span-2' },
    { pos: '20% 40%', scale: 1.8, label: 'Detail 01', span: '' },
    { pos: '80% 65%', scale: 1.8, label: 'Detail 02', span: '' },
  ]

  return (
    <article className="pt-32 md:pt-40">
      <div className="container-page">
        <Link
          to="/"
          state={{ scrollTo: 'projects' }}
          className="group inline-flex h-10 items-center gap-2 rounded-full border border-line pr-4 pl-3 text-sm text-fg-2 transition-colors hover:border-line-strong hover:text-fg"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
          All work
        </Link>

        <div className="mt-12 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="label-mono">
              Case study · {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </p>
            <h1 className="mt-5 text-[clamp(2.75rem,7vw,6.25rem)] leading-[0.95] font-semibold tracking-[-0.045em]">
              <SplitWords text={project.title} inView={false} delay={0.1} />
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-lg leading-relaxed text-fg-2">{project.summary}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.liveUrl && (
                <Button href={project.liveUrl} target="_blank" rel="noreferrer noopener" size="sm" icon={<ExternalLink className="size-3.5" />}>
                  Live Demo
                </Button>
              )}
              {project.githubUrl && (
                <Button href={project.githubUrl} target="_blank" rel="noreferrer noopener" size="sm" variant="secondary" iconLeft={<SiGithub className="size-3.5" />}>
                  GitHub
                </Button>
              )}
              {!project.liveUrl && !project.githubUrl && <p className="label-mono text-[11px]">Links will be added when available</p>}
            </div>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-6 border-y border-line py-6 md:grid-cols-4">
          <div>
            <dt className="label-mono text-[10px]">Category</dt>
            <dd className="mt-2 text-sm text-fg">{project.categories.map((c) => categoryLabel[c]).join(' · ')}</dd>
          </div>
          <div>
            <dt className="label-mono text-[10px]">Role</dt>
            <dd className="mt-2 text-sm text-fg">{cs.role.slice(0, 2).join(', ')}</dd>
          </div>
          <div>
            <dt className="label-mono text-[10px]">Status</dt>
            <dd className="mt-2">
              <StatusPill status={project.status} />
            </dd>
          </div>
          <div>
            <dt className="label-mono text-[10px]">Stack</dt>
            <dd className="mt-2 text-sm text-fg">{project.tags.slice(0, 3).join(', ')}</dd>
          </div>
        </dl>
      </div>

      <div className="container-page mt-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: easeOut }}
          className="overflow-hidden rounded-3xl border border-line bg-card"
        >
          <img src={project.image} alt={project.imageAlt} className="aspect-[16/10] w-full object-cover md:aspect-[16/8]" />
        </motion.div>
      </div>

      <div className="container-page mt-24 space-y-20 md:mt-32 md:space-y-28">
        <CaseSection n="01" title="Overview">
          <p className="font-display text-2xl leading-snug tracking-[-0.02em] text-fg md:text-[30px]">{cs.overview}</p>
        </CaseSection>

        <CaseSection n="02" title="Problem & solution">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-line bg-card p-7">
              <p className="label-mono text-[10px] text-danger">Problem</p>
              <p className="mt-4 text-[15px] leading-relaxed text-fg-2">{cs.problem}</p>
            </div>
            <div className="rounded-3xl border border-line bg-card p-7">
              <p className="label-mono text-[10px] text-success">Solution</p>
              <p className="mt-4 text-[15px] leading-relaxed text-fg-2">{cs.solution}</p>
            </div>
          </div>
        </CaseSection>

        <CaseSection n="03" title="My role">
          <ul className="divide-y divide-line border-y border-line">
            {cs.role.map((r, i) => (
              <li key={r} className="flex items-baseline gap-6 py-4">
                <span className="font-mono text-xs text-fg-3">{String(i + 1).padStart(2, '0')}</span>
                <span className={cn('text-lg', r.includes(PLACEHOLDER_NOTE) ? 'text-fg-3' : 'text-fg')}>{r}</span>
              </li>
            ))}
          </ul>
        </CaseSection>

        <CaseSection n="04" title="Technology">
          <ul className="flex flex-wrap gap-3">
            {project.tags.map((t) => {
              const tech = techStack.find((x) => x.name.toLowerCase() === t.toLowerCase())
              const Icon = tech?.icon
              return (
                <li key={t} className="inline-flex h-12 items-center gap-3 rounded-2xl border border-line bg-card px-4 text-[15px] text-fg">
                  {Icon && <Icon className="size-4" style={{ color: tech?.color ?? undefined }} aria-hidden />}
                  {t}
                </li>
              )
            })}
          </ul>
        </CaseSection>

        <CaseSection n="05" title="Process">
          <ol className="grid gap-4 md:grid-cols-3">
            {cs.process.map((s, i) => (
              <li key={s.title} className="relative rounded-3xl border border-line bg-card p-6">
                <span className="font-display text-5xl font-semibold tracking-[-0.04em] text-fg/10">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-6 text-lg font-medium text-fg">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-2">{s.body}</p>
              </li>
            ))}
          </ol>
        </CaseSection>

        <CaseSection n="06" title="Gallery">
          <div className="grid auto-rows-[180px] grid-cols-2 gap-4 md:auto-rows-[200px] md:grid-cols-3">
            {gallery.map((g) => (
              <button
                key={g.label}
                type="button"
                onClick={() => setLightbox(g)}
                className={cn('group relative overflow-hidden rounded-2xl border border-line bg-card', g.span, g.span ? 'col-span-2' : '')}
                aria-label={`Open ${g.label} in viewer`}
              >
                <img
                  src={project.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                  style={{ objectPosition: g.pos, transform: `scale(${g.scale})`, transformOrigin: g.pos }}
                />
                <span className="label-mono absolute bottom-3 left-3 rounded-full bg-black/50 px-2.5 py-1 text-[10px] text-white/90 backdrop-blur">
                  {g.label}
                </span>
                <span className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="size-4" />
                </span>
              </button>
            ))}
            <div className="col-span-2 flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-line-strong p-6 text-center md:col-span-3">
              <ImagePlus className="size-5 text-fg-3" strokeWidth={1.5} />
              <p className="text-sm text-fg-2">Add process shots</p>
              <p className="label-mono text-[10px]">Wireframes · renders · screenshots</p>
            </div>
          </div>
        </CaseSection>

        <CaseSection n="07" title="Challenges & lessons">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <p className="label-mono mb-4 text-[10px]">Challenges</p>
              <ul className="space-y-3">
                {cs.challenges.map((c, i) => (
                  <Note key={i} text={c} />
                ))}
              </ul>
            </div>
            <div>
              <p className="label-mono mb-4 text-[10px]">Lessons learned</p>
              <ul className="space-y-3">
                {cs.lessons.map((c, i) => (
                  <Note key={i} text={c} />
                ))}
              </ul>
            </div>
          </div>
        </CaseSection>

        <CaseSection n="08" title="Final result">
          <div className="rounded-3xl border border-dashed border-line-strong p-7">
            <span className="label-mono text-[10px]">To be added</span>
            <p className="mt-3 text-lg leading-relaxed text-fg-2">{cs.result}</p>
          </div>
        </CaseSection>
      </div>

      {/* Next project */}
      <Link to={`/projects/${next.slug}`} className="group mt-28 block border-t border-line md:mt-40">
        <div className="container-page grid items-center gap-8 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <p className="label-mono">Next project</p>
            <p className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] font-semibold tracking-[-0.045em] text-fg transition-colors duration-300 group-hover:text-accent-soft">
              {next.title}
            </p>
            <span className="mt-8 inline-flex items-center gap-3 text-sm text-fg-2">
              <span className="grid size-12 place-items-center rounded-full border border-line-strong transition-[transform,background-color,color] duration-500 ease-out-expo group-hover:rotate-45 group-hover:bg-fg group-hover:text-bg">
                <ArrowUpRight className="size-5" />
              </span>
              View case study
            </span>
          </div>
          <div className="overflow-hidden rounded-3xl border border-line md:col-span-5">
            <img
              src={next.image}
              alt=""
              loading="lazy"
              className="aspect-[16/10] w-full object-cover transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.05]"
            />
          </div>
        </div>
      </Link>

      <Modal open={!!lightbox} onClose={() => setLightbox(null)} title={`${project.title} — gallery`}>
        <div className="p-4">
          <div className="overflow-hidden rounded-2xl">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="aspect-[16/10] w-full object-cover"
              style={lightbox ? { objectPosition: lightbox.pos, transform: `scale(${lightbox.scale})`, transformOrigin: lightbox.pos } : undefined}
            />
          </div>
        </div>
      </Modal>
    </article>
  )
}
