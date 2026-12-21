import { cn } from '@/lib/cn'

/** Section divider: a hairline with a soft light pooled at one point. */
export default function GlowRule({ className, align = 'center' }: { className?: string; align?: 'left' | 'center' | 'right' }) {
  const pos = align === 'left' ? 'left-[12%]' : align === 'right' ? 'right-[12%]' : 'left-1/2 -translate-x-1/2'
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-x-0 top-0', className)}>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-line-strong to-transparent" />
      <div className={cn('absolute top-0 h-px w-[34%] bg-gradient-to-r from-transparent via-accent-soft/70 to-transparent', pos)} />
      <div className={cn('absolute -top-10 h-20 w-[40%] rounded-full bg-accent/10 blur-3xl', pos)} />
    </div>
  )
}
