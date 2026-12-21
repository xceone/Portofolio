import { useId, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** CSS tooltip shown on hover and keyboard focus. The wrapper is the focus target. */
export default function Tooltip({
  content,
  children,
  className,
  focusable = true,
}: {
  content: ReactNode
  children: ReactNode
  className?: string
  focusable?: boolean
}) {
  const id = useId()
  return (
    <span
      className={cn('group/tt relative inline-flex', className)}
      tabIndex={focusable ? 0 : undefined}
      aria-describedby={id}
    >
      {children}
      <span
        role="tooltip"
        id={id}
        className="pointer-events-none absolute bottom-[calc(100%+10px)] left-1/2 z-30 w-max max-w-[220px] -translate-x-1/2 translate-y-1 rounded-xl border border-line-strong bg-bg-2/95 px-3 py-2 text-left text-xs leading-snug text-fg-2 opacity-0 shadow-float backdrop-blur-md transition-[opacity,transform] duration-200 group-hover/tt:translate-y-0 group-hover/tt:opacity-100 group-focus-visible/tt:translate-y-0 group-focus-visible/tt:opacity-100"
      >
        {content}
      </span>
    </span>
  )
}
