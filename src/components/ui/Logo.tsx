import { profile } from '@/data/profile'

// The three lobes follow the same trefoil as the sculpture.
export function Monogram({ className }: { className?: string }) {
  const path =
    Array.from({ length: 121 }, (_, i) => {
      const t = (i * Math.PI) / 60
      const x = 28 + 8.6 * (Math.sin(t) + 2 * Math.sin(2 * t))
      const y = 30 - 8.6 * (Math.cos(t) - 2 * Math.cos(2 * t))
      return (i ? 'L' : 'M') + x.toFixed(2) + ' ' + y.toFixed(2)
    }).join('') + 'Z'
  return (
    <svg viewBox="0 0 56 56" className={className} aria-hidden fill="none">
      <path d={path} transform="rotate(-18 28 28)" stroke="currentColor" strokeWidth="5.25" strokeLinejoin="round" />
    </svg>
  )
}

export default function Logo() {
  return (
    <span className="logo">
      <Monogram />
      {profile.name}
    </span>
  )
}
