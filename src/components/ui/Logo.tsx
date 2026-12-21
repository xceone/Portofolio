import { useId } from 'react'
import { cn } from '@/lib/cn'

/** Custom "CL" monogram — a C arc, an L stroke, and the brand's full stop. */
export function Monogram({ className }: { className?: string }) {
  const id = useId()
  return (
    <svg viewBox="0 0 32 32" fill="none" className={cn('size-8', className)} aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--accent)" />
          <stop offset="1" stopColor="var(--accent-2)" />
        </linearGradient>
      </defs>
      <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="9.25" stroke={`url(#${id})`} strokeWidth="1.5" />
      <path d="M13 10.5a5.5 5.5 0 1 0 0 11" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M16.5 10.5V21.5H21" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="24" cy="21.5" r="1.5" fill="var(--accent-2)" />
    </svg>
  )
}

export default function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 text-fg', className)}>
      <Monogram />
      <span className="font-display text-[17px] font-semibold tracking-[-0.02em]">
        Clarisa<span className="text-accent-2">.</span>
      </span>
    </span>
  )
}
