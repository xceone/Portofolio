import { ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { Link } from 'react-router'
import { categoryLabel, type Project } from '@/data/projects'
import { cn } from '@/lib/cn'
import Button from '@/components/ui/Button'
import Tag, { StatusPill } from '@/components/ui/Tag'

function Actions({ project, href }: { project: Project; href: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button to={href} variant="secondary" size="sm" icon={<ArrowRight className="size-3.5" />}>
        View Details
      </Button>
      {project.liveUrl && (
        <Button href={project.liveUrl} target="_blank" rel="noreferrer noopener" variant="ghost" size="sm" icon={<ExternalLink className="size-3.5" />}>
          Live Demo
        </Button>
      )}
      {project.githubUrl && (
        <Button href={project.githubUrl} target="_blank" rel="noreferrer noopener" variant="ghost" size="sm" iconLeft={<SiGithub className="size-3.5" />}>
          GitHub
        </Button>
      )}
    </div>
  )
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {tags.map((t) => (
        <li key={t}>
          <Tag>{t}</Tag>
        </li>
      ))}
    </ul>
  )
}

export default function ProjectCard({
  project,
  index,
  feature = false,
  tall = false,
}: {
  project: Project
  index: number
  feature?: boolean
  tall?: boolean
}) {
  const href = `/projects/${project.slug}`
  const num = String(index + 1).padStart(2, '0')
  const category = categoryLabel[project.categories[0]]

  const frame = (
    <Link
      to={href}
      tabIndex={-1}
      aria-hidden
      className={cn(
        'relative block overflow-hidden rounded-3xl border border-line bg-card transition-[border-color,box-shadow] duration-500 group-hover:border-accent/50 group-hover:shadow-glow',
        feature
          ? 'h-[420px] sm:h-[520px] lg:h-[640px]'
          : tall
            ? 'h-[320px] sm:h-[420px] lg:h-[520px]'
            : 'h-[280px] sm:h-[360px] lg:h-[420px]',
      )}
    >
      <img
        src={project.image}
        alt={project.imageAlt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out-expo group-hover:scale-[1.05]"
      />
      <div
        className={cn(
          'absolute inset-0 transition-opacity duration-500',
          feature
            ? 'bg-[linear-gradient(to_top,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.35)_40%,rgba(0,0,0,0.1)_70%,rgba(0,0,0,0.3)_100%)]'
            : 'bg-gradient-to-t from-black/70 via-black/5 to-black/25',
        )}
      />
      <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-3 md:inset-x-5 md:top-5">
        <span className="inline-flex h-7 items-center rounded-full border border-white/15 bg-black/40 px-3 font-mono text-[11px] tracking-wide text-white/90 backdrop-blur-md">
          {category}
        </span>
        <StatusPill status={project.status} />
      </div>

      {feature ? (
        <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-6 md:inset-x-10 md:bottom-10">
          <div>
            <p className="font-mono text-xs text-white/60">({num}) — Featured</p>
            <p className="mt-3 font-display text-[clamp(2.25rem,6vw,5.5rem)] leading-[0.9] font-medium tracking-[-0.05em] text-white">
              {project.title}
            </p>
          </div>
          <span className="hidden size-16 shrink-0 place-items-center rounded-full bg-white text-black transition-transform duration-500 ease-out-expo group-hover:rotate-45 md:grid">
            <ArrowUpRight className="size-6" />
          </span>
        </div>
      ) : (
        <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
          <span className="translate-y-3 text-sm font-medium text-white opacity-0 transition-[opacity,transform] duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100">
            View case study
          </span>
          <span className="grid size-12 place-items-center rounded-full bg-white text-black transition-transform duration-500 ease-out-expo group-hover:rotate-45">
            <ArrowUpRight className="size-5" />
          </span>
        </div>
      )}
    </Link>
  )

  if (feature) {
    return (
      <div className="group">
        {frame}
        <div className="mt-8 grid gap-6 md:grid-cols-12 md:gap-8">
          <h3 className="sr-only">{project.title}</h3>
          <p className="text-lg leading-relaxed text-fg-2 md:col-span-5">{project.summary}</p>
          <div className="flex flex-col gap-5 md:col-span-6 md:col-start-7 md:items-end">
            <Tags tags={project.tags} />
            <Actions project={project} href={href} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="group">
      {frame}
      <div className="mt-6 flex items-center justify-between border-b border-line pb-4 font-mono text-[11px] tracking-wide text-fg-3 uppercase">
        <span>
          ({num}) — {category}
        </span>
        <span>{project.tags[0]}</span>
      </div>
      <h3 className="mt-5 text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1] tracking-[-0.04em]">
        <Link to={href} className="transition-colors hover:text-accent-soft">
          {project.title}
        </Link>
      </h3>
      <p className="mt-3 max-w-[500px] text-[15px] leading-relaxed text-fg-2">{project.summary}</p>
      <div className="mt-5">
        <Tags tags={project.tags} />
      </div>
      <div className="mt-6">
        <Actions project={project} href={href} />
      </div>
    </div>
  )
}
