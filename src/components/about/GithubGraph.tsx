import { useMemo } from 'react'

function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const levelStyle = ['bg-fg/[0.06]', 'bg-accent/30', 'bg-accent/55', 'bg-accent/80', 'bg-accent-2']

/**
 * PLACEHOLDER contribution graph generated from a fixed seed.
 * Replace `cells` with data from the GitHub GraphQL API
 * (contributionsCollection.contributionCalendar) to show real activity.
 */
export default function GithubGraph({ weeks = 20 }: { weeks?: number }) {
  const cells = useMemo(() => {
    const rand = mulberry32(42)
    return Array.from({ length: weeks * 7 }, (_, i) => {
      const week = Math.floor(i / 7)
      const wave = Math.sin(week / 3) * 0.25 + 0.35
      const r = rand()
      return r < 0.3 ? 0 : Math.max(0, Math.min(4, Math.floor((r - 0.3 + wave * 0.5) * 4.5)))
    })
  }, [weeks])

  return (
    <div
      className="grid grid-flow-col gap-[3px]"
      style={{ gridTemplateRows: 'repeat(7, minmax(0, 1fr))', gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}
      aria-hidden
    >
      {cells.map((lvl, i) => (
        <span
          key={i}
          className={`aspect-square rounded-[3px] ${levelStyle[lvl]}`}
          style={{ animation: `cell-in 500ms ${Math.floor(i / 7) * 25}ms both cubic-bezier(0.22,1,0.36,1)` }}
        />
      ))}
    </div>
  )
}
