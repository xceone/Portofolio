import { Mail } from 'lucide-react'
import { FaLinkedinIn } from 'react-icons/fa6'
import { SiGithub, SiInstagram } from 'react-icons/si'
import type { SocialKind } from '@/data/profile'
import { profile } from '@/data/profile'
import { cn } from '@/lib/cn'

export function SocialIcon({ kind, className }: { kind: SocialKind; className?: string }) {
  const cls = cn('size-[18px]', className)
  switch (kind) {
    case 'github':
      return <SiGithub className={cls} aria-hidden />
    case 'linkedin':
      return <FaLinkedinIn className={cls} aria-hidden />
    case 'instagram':
      return <SiInstagram className={cls} aria-hidden />
    case 'email':
      return <Mail className={cls} aria-hidden strokeWidth={1.75} />
  }
}

export default function SocialLinks({ className, size = 'md' }: { className?: string; size?: 'sm' | 'md' }) {
  return (
    <ul className={cn('flex items-center gap-2', className)}>
      {profile.socials.map((s) => (
        <li key={s.kind}>
          <a
            href={s.href}
            target={s.kind === 'email' ? undefined : '_blank'}
            rel={s.kind === 'email' ? undefined : 'noreferrer noopener'}
            aria-label={s.label}
            title={s.label}
            className={cn(
              'grid place-items-center rounded-full border border-line text-fg-2 transition-[color,border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:bg-fg/[0.04] hover:text-fg',
              size === 'md' ? 'size-11' : 'size-10',
            )}
          >
            <SocialIcon kind={s.kind} />
          </a>
        </li>
      ))}
    </ul>
  )
}
