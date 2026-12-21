import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { statusLabel, type ProjectStatus } from '@/data/projects'

export default function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex h-7 items-center rounded-full border border-line bg-fg/[0.02] px-3 font-mono text-[11px] tracking-wide text-fg-2',
        className,
      )}
    >
      {children}
    </span>
  )
}

const statusStyles: Record<ProjectStatus, string> = {
  tbc: 'border-dashed border-line-strong text-fg-3',
  'in-progress': 'border-accent-2/30 text-accent-2',
  completed: 'border-success/30 text-success',
  concept: 'border-accent/30 text-accent-soft',
}

export function StatusPill({ status, className }: { status: ProjectStatus; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex h-7 items-center gap-2 rounded-full border bg-bg/70 px-3 font-mono text-[11px] tracking-wide backdrop-blur-md',
        statusStyles[status],
        className,
      )}
      title={status === 'tbc' ? 'Status to be confirmed — edit in src/data/projects.ts' : undefined}
    >
      <span className={cn('size-1.5 rounded-full bg-current', status === 'in-progress' && 'animate-pulse')} aria-hidden />
      {statusLabel[status]}
    </span>
  )
}
