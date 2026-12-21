import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import Reveal, { SplitWords } from './Reveal'

export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('label-mono flex items-center gap-3', className)}>
      <span className="h-px w-8 bg-gradient-to-r from-accent to-accent-2" aria-hidden />
      {children}
    </div>
  )
}

/**
 * Editorial heading: oversized hollow index in a narrow left column,
 * headline across the remaining nine columns, and the description
 * offset further right so the block never reads as centered/stacked.
 * `label` accepts "01 / About me"; pass `index` to override the numeral.
 */
export default function SectionHeading({
  label,
  title,
  description,
  className,
  aside,
  index: indexOverride,
}: {
  label: string
  title: string
  description?: ReactNode
  className?: string
  aside?: ReactNode
  index?: string
}) {
  const parts = label.split('/').map((s) => s.trim())
  const index = indexOverride ?? (parts.length > 1 ? parts[0] : null)
  const name = parts.length > 1 ? parts.slice(1).join(' / ') : parts[0]

  return (
    <div className={cn('grid gap-y-8 lg:grid-cols-12 lg:gap-x-8', className)}>
      <Reveal y={16} className="lg:col-span-3">
        <div className="flex items-end gap-5 lg:flex-col lg:items-start lg:gap-6">
          {index && (
            <span
              aria-hidden
              className="outline-text-lit font-display text-[clamp(4rem,8vw,7.5rem)] leading-[0.78] font-medium tracking-[-0.07em] select-none"
            >
              {index}
            </span>
          )}
          <SectionLabel className="pb-1.5 lg:pb-0">{name}</SectionLabel>
        </div>
      </Reveal>

      <div className="lg:col-span-9">
        <h2 className="text-[clamp(2.75rem,7vw,7rem)] leading-[0.9] tracking-[-0.05em] text-fg">
          <SplitWords text={title} />
        </h2>
        {(description || aside) && (
          <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-9 md:items-end">
            {description && (
              <Reveal delay={0.15} className="md:col-span-6 md:col-start-4">
                <div className="flex gap-5">
                  <span className="mt-[0.8em] h-px w-10 shrink-0 bg-line-strong" aria-hidden />
                  <p className="max-w-[520px] text-base leading-relaxed text-fg-2 md:text-lg">{description}</p>
                </div>
              </Reveal>
            )}
            {aside && <Reveal delay={0.2}>{aside}</Reveal>}
          </div>
        )}
      </div>
    </div>
  )
}
