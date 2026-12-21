import { useId } from 'react'
import { cn } from '@/lib/cn'

// Ellipse halves let the rings pass behind and in front of the crystal.
const ringA = { cx: 200, cy: 262, rx: 178, ry: 48, rot: -12 }
const ringB = { cx: 200, cy: 250, rx: 64, ry: 196, rot: 30 }

function half(r: typeof ringA, side: 'back' | 'front', vertical = false) {
  if (!vertical) {
    const sweep = side === 'back' ? 1 : 0
    return `M ${r.cx - r.rx} ${r.cy} A ${r.rx} ${r.ry} 0 0 ${sweep} ${r.cx + r.rx} ${r.cy}`
  }
  const sweep = side === 'back' ? 0 : 1
  return `M ${r.cx} ${r.cy - r.ry} A ${r.rx} ${r.ry} 0 0 ${sweep} ${r.cx} ${r.cy + r.ry}`
}

/**
 * Lightweight vector rendition of the hero artifact (~3 KB, no WebGL).
 * Used on mobile, with reduced motion, without WebGL / on data-saver,
 * and as the loading state for the 3D scene. Theme-aware via CSS vars.
 */
export default function StaticCrystal({ className, animated = true }: { className?: string; animated?: boolean }) {
  const id = useId().replace(/:/g, '')
  const u = (n: string) => `url(#${id}-${n})`

  const Ring = ({ r, side, vertical, width }: { r: typeof ringA; side: 'back' | 'front'; vertical?: boolean; width: number }) => (
    <g transform={`rotate(${r.rot} ${r.cx} ${r.cy})`} opacity={side === 'back' ? 0.7 : 1}>
      <path d={half(r, side, vertical)} fill="none" stroke={u('metal')} strokeWidth={width} strokeLinecap="round" />
      <path d={half(r, side, vertical)} fill="none" stroke="#ffffff" strokeOpacity="0.18" strokeWidth={width * 0.25} transform={`translate(0 ${-width * 0.28})`} />
      <path
        d={half(r, side, vertical)}
        fill="none"
        stroke="var(--accent-soft)"
        strokeWidth="1.3"
        style={animated ? { animation: 'inlay-breathe 3.8s ease-in-out infinite' } : undefined}
      />
    </g>
  )

  return (
    <svg viewBox="0 0 400 520" className={cn('h-full w-full', className)} aria-hidden>
      <defs>
        <radialGradient id={`${id}-glow`} cx="50%" cy="48%" r="50%">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0.4" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-core`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="0.3" stopColor="var(--accent-soft)" stopOpacity="0.8" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a3646" />
          <stop offset="0.35" stopColor="#14121b" />
          <stop offset="0.6" stopColor="#5b5670" />
          <stop offset="1" stopColor="#100e16" />
        </linearGradient>
        {/* thin-film iridescence on glass facets */}
        <linearGradient id={`${id}-irid`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c4b5fd" stopOpacity="0.45" />
          <stop offset="0.4" stopColor="#67e8f9" stopOpacity="0.25" />
          <stop offset="0.7" stopColor="#f0abfc" stopOpacity="0.25" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id={`${id}-glassA`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id={`${id}-glassB`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c0a14" stopOpacity="0.55" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0.18" />
        </linearGradient>
        <radialGradient id={`${id}-shadow`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#000" stopOpacity="0.5" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="200" cy="492" rx="130" ry="14" fill={u('shadow')} />
      <circle cx="200" cy="250" r="210" fill={u('glow')} />

      <g style={animated ? { animation: 'float-y 6.5s ease-in-out infinite' } : undefined}>
        {/* back halves of the gimbals */}
        <Ring r={ringA} side="back" width={9} />
        <Ring r={ringB} side="back" vertical width={7} />

        {/* energy core */}
        <circle cx="200" cy="246" r="74" fill={u('core')} style={animated ? { animation: 'core-pulse 3.8s ease-in-out infinite', transformOrigin: '200px 246px' } : undefined} />
        <polygon points="200,214 228,234 218,268 182,268 172,234" fill="#0f0d16" stroke="var(--accent-soft)" strokeWidth="1.2" />
        <polygon points="200,214 228,234 200,244" fill="var(--accent)" opacity="0.45" />

        {/* glass crystal */}
        <g stroke="var(--accent-soft)" strokeOpacity="0.7" strokeWidth="1" strokeLinejoin="round">
          <polygon points="200,70 128,212 174,232" fill={u('glassB')} />
          <polygon points="200,70 174,232 232,228" fill={u('irid')} />
          <polygon points="200,70 232,228 278,206" fill={u('glassA')} />
          <polygon points="128,212 142,298 186,314 174,232" fill={u('glassB')} />
          <polygon points="174,232 186,314 232,228" fill={u('glassA')} />
          <polygon points="232,228 186,314 264,294" fill={u('irid')} />
          <polygon points="232,228 264,294 278,206" fill={u('glassB')} />
          <polygon points="142,298 200,424 186,314" fill={u('irid')} />
          <polygon points="186,314 200,424 264,294" fill={u('glassB')} />
        </g>
        <path d="M200 70 L174 232" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.2" />

        {/* front halves */}
        <Ring r={ringB} side="front" vertical width={7} />
        <Ring r={ringA} side="front" width={9} />

        {/* hairline chrome ring */}
        <ellipse cx="200" cy="270" rx="196" ry="34" fill="none" stroke="#cbd5e1" strokeOpacity="0.35" strokeWidth="1" transform="rotate(8 200 270)" />
      </g>

      {[
        [62, 120, 1.6],
        [346, 92, 1.2],
        [334, 392, 1.8],
        [52, 360, 1.2],
        [306, 150, 1],
        [100, 446, 1.4],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="var(--accent-soft)" opacity="0.7" />
      ))}
    </svg>
  )
}
