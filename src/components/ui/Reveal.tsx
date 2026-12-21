import { motion } from 'motion/react'
import type { ReactNode } from 'react'

export const easeOut = [0.22, 1, 0.36, 1] as const

export default function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  )
}

/** Word-by-word masked reveal. Screen readers get the plain text. */
export function SplitWords({
  text,
  className,
  delay = 0,
  inView = true,
}: {
  text: string
  className?: string
  delay?: number
  inView?: boolean
}) {
  const words = text.split(' ')
  const animateProps = inView
    ? { whileInView: { y: '0%' }, viewport: { once: true, margin: '-60px' } }
    : { animate: { y: '0%' } }
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i}>
            <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
              <motion.span
                className="inline-block"
                initial={{ y: '110%' }}
                {...animateProps}
                transition={{ duration: 0.75, delay: delay + i * 0.06, ease: easeOut }}
              >
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 && ' '}
          </span>
        ))}
      </span>
    </span>
  )
}
