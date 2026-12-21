import { AnimatePresence, motion } from 'motion/react'
import { CircleAlert } from 'lucide-react'
import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

type Common = { label: string; error?: string; hint?: string; className?: string }
type InputProps = Common & { multiline?: false } & Omit<InputHTMLAttributes<HTMLInputElement>, 'className'>
type TextareaProps = Common & { multiline: true } & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'className'>

export const controlClasses =
  'w-full rounded-2xl border bg-bg/50 px-4 text-[15px] text-fg placeholder:text-fg-3 outline-none focus-visible:outline-none ' +
  'transition-[border-color,box-shadow,background-color] duration-200 ease-out ' +
  'hover:border-[color-mix(in_oklab,var(--fg)_22%,transparent)] focus:bg-bg disabled:cursor-not-allowed disabled:opacity-50'

const okState =
  'border-line-strong focus:border-accent/70 focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--accent)_18%,transparent)]'
const errState =
  'border-danger/60 focus:border-danger focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--danger)_16%,transparent)]'

export default function Field(props: InputProps | TextareaProps) {
  const id = useId()
  const { label, error, hint, className } = props
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined

  let control
  if (props.multiline) {
    const { label: _l, error: _e, hint: _h, className: _c, multiline: _m, ...rest } = props
    control = (
      <textarea
        id={id}
        aria-invalid={!!error || undefined}
        aria-describedby={describedBy}
        className={cn(controlClasses, 'min-h-[148px] resize-y py-3.5 leading-relaxed', error ? errState : okState)}
        {...rest}
      />
    )
  } else {
    const { label: _l, error: _e, hint: _h, className: _c, multiline: _m, ...rest } = props
    control = (
      <input
        id={id}
        aria-invalid={!!error || undefined}
        aria-describedby={describedBy}
        className={cn(controlClasses, 'h-12', error ? errState : okState)}
        {...rest}
      />
    )
  }

  return (
    <div className={cn('group/field', className)}>
      <label
        htmlFor={id}
        className={cn(
          'mb-2 block font-mono text-[11px] tracking-[0.08em] uppercase transition-colors duration-200',
          error ? 'text-danger' : 'text-fg-3 group-focus-within/field:text-accent-soft',
        )}
      >
        {label}
      </label>
      {control}
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            key="err"
            id={`${id}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-1.5 overflow-hidden pt-2 text-[13px] text-danger"
          >
            <CircleAlert className="size-3.5 shrink-0" aria-hidden />
            {error}
          </motion.p>
        ) : hint ? (
          <p id={`${id}-hint`} className="pt-2 text-[13px] text-fg-3">
            {hint}
          </p>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
