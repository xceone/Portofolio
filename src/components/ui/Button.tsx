import { LoaderCircle } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router'
import { cn } from '@/lib/cn'
import Magnetic from './Magnetic'

export type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon'

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> & {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  magnetic?: boolean
  /** Trailing icon; nudges diagonally on hover. */
  icon?: ReactNode
  iconLeft?: ReactNode
  className?: string
  to?: string
  state?: unknown
  href?: string
  download?: boolean | string
  target?: string
  rel?: string
}

const base =
  'group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium select-none ' +
  'transition-[background-color,color,box-shadow,border-color,transform] duration-200 ease-out active:scale-[0.97] ' +
  'disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45'

const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-[13px]',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-[15px]',
  icon: 'h-11 w-11',
}

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-fg text-bg hover:shadow-[0_10px_36px_-10px_color-mix(in_oklab,var(--accent)_80%,transparent)] hover:bg-[color-mix(in_oklab,var(--fg)_90%,var(--accent))]',
  accent: 'bg-accent text-white hover:shadow-glow hover:bg-[color-mix(in_oklab,var(--accent)_88%,white)]',
  secondary:
    'border border-line-strong bg-card/50 text-fg backdrop-blur-md hover:border-[color-mix(in_oklab,var(--fg)_28%,transparent)] hover:bg-card',
  ghost: 'text-fg-2 hover:text-fg hover:bg-fg/[0.06]',
}

export function buttonClasses(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', className?: string) {
  return cn(base, sizes[size], variants[variant], className)
}

export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  magnetic = false,
  icon,
  iconLeft,
  className,
  children,
  to,
  state,
  href,
  download,
  target,
  rel,
  type = 'button',
  disabled,
  ...rest
}: ButtonProps) {
  const classes = buttonClasses(variant, size, className)
  const content = (
    <>
      {loading ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : iconLeft}
      {children}
      {icon && !loading && (
        <span
          aria-hidden
          className="inline-flex transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
        >
          {icon}
        </span>
      )}
    </>
  )

  const anyRest = rest as Record<string, unknown>
  let el: ReactNode
  if (to) {
    el = (
      <Link to={to} state={state} className={classes} {...anyRest}>
        {content}
      </Link>
    )
  } else if (href) {
    el = (
      <a href={href} download={download} target={target} rel={rel} className={classes} {...anyRest}>
        {content}
      </a>
    )
  } else {
    el = (
      <button type={type} disabled={disabled || loading} aria-busy={loading || undefined} className={classes} {...rest}>
        {content}
      </button>
    )
  }

  return magnetic ? <Magnetic>{el}</Magnetic> : el
}
