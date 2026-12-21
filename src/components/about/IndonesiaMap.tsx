import { useMemo, useState, type PointerEvent } from 'react'
import { profile } from '@/data/profile'

// Very rough island outlines (lon, lat) — enough for a dot-matrix silhouette.
const islands: [number, number][][] = [
  // Sumatra
  [[95.3, 5.6], [97.5, 5.2], [100.3, 2.5], [103.8, -1], [106, -3], [105.8, -5.9], [104.5, -5.9], [102, -4], [100.3, -1.2], [98.6, 1.7], [96, 3.8]],
  // Java
  [[105.2, -6.7], [106.5, -5.9], [108.3, -6.2], [110.5, -6.5], [112.6, -6.8], [114.5, -7.6], [114.4, -8.7], [112, -8.4], [109, -7.8], [106.4, -7.4]],
  // Bali & Nusa Tenggara
  [[114.6, -8.0], [119, -8.2], [123, -8.1], [127, -8.0], [127, -8.9], [124, -10.3], [119, -9.4], [114.6, -8.9]],
  // Borneo
  [[108.8, 1.5], [109.6, 2], [111, 1.6], [113, 3.1], [115.5, 5], [117.3, 6.8], [119, 5.3], [117.8, 4], [118, 1], [117.5, 0], [116.5, -2], [116, -3.9], [114.5, -4], [113, -3.2], [111, -3], [110, -1.8], [109, -0.5]],
  // Sulawesi (body + arms)
  [[119.2, -0.6], [121, 0.2], [121.3, -1.5], [120.6, -3], [121.6, -4.5], [122.5, -5.6], [120.4, -5.7], [119.4, -5.4], [119.6, -3.5], [118.8, -2.6]],
  [[120, 0.4], [121, 1.2], [125, 1.6], [125.1, 0.8], [121, 0.1]],
  [[121, -0.9], [123.5, -0.7], [123.1, -1.8], [121.3, -1.8]],
  [[121.4, -3.6], [123.2, -4], [123.1, -5.4], [122, -4.9]],
  // Maluku
  [[127.4, 2.1], [128.6, 1.5], [128.1, 0], [128.6, -0.9], [127.4, -0.6], [127.5, 1]],
  [[127.9, -2.7], [130.9, -3], [130.7, -3.7], [127.9, -3.6]],
  [[125.9, -3], [127.3, -3.1], [127.1, -3.9], [125.9, -3.8]],
  // Papua (Indonesian half)
  [[131, -0.9], [132.5, -0.3], [134, -0.7], [135, -3.1], [137.5, -1.4], [141, -2.5], [141, -9.1], [139, -8.1], [138, -8.4], [137.8, -7], [136, -4.8], [134, -3.9], [133, -4.1], [132, -2.9], [132.8, -2.2], [131, -1.6]],
]

const K = 10
const project = (lon: number, lat: number) => [(lon - 95) * K, (6.5 - lat) * K] as const
const unproject = (x: number, y: number) => [x / K + 95, 6.5 - y / K] as const

function inside(x: number, y: number, poly: [number, number][]) {
  let hit = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i]
    const [xj, yj] = poly[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit
  }
  return hit
}

export default function IndonesiaMap() {
  const [cursor, setCursor] = useState<string | null>(null)
  const [mx, my] = project(profile.location.lon, profile.location.lat)

  const dots = useMemo(() => {
    const out: { x: number; y: number; d: number }[] = []
    const step = 6.5
    for (let y = 2; y < 170; y += step) {
      for (let x = 2; x < 462; x += step) {
        const [lon, lat] = unproject(x, y)
        if (islands.some((p) => inside(lon, lat, p))) out.push({ x, y, d: Math.hypot(x - mx, y - my) })
      }
    }
    return out
  }, [mx, my])

  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width) * 462
    const y = ((e.clientY - r.top) / r.height) * 172
    const [lon, lat] = unproject(x, y)
    setCursor(`${Math.abs(lat).toFixed(1)}°${lat < 0 ? 'S' : 'N'}  ${lon.toFixed(1)}°E`)
  }

  return (
    <div className="relative">
      <svg
        viewBox="0 0 462 172"
        className="w-full"
        role="img"
        aria-label={`Dot map of ${profile.location.country} with a marker on ${profile.name}'s location`}
        onPointerMove={onMove}
        onPointerLeave={() => setCursor(null)}
      >
        {dots.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={1.7}
            fill={p.d < 40 ? 'var(--accent-soft)' : 'var(--fg)'}
            opacity={p.d < 40 ? 0.9 - p.d / 60 : 0.2}
          />
        ))}
        <circle cx={mx} cy={my} r={5} fill="var(--accent-2)" className="ping-ring" />
        <circle cx={mx} cy={my} r={5} fill="var(--accent-2)" className="ping-ring" style={{ animationDelay: '1.2s' }} />
        <circle cx={mx} cy={my} r={4.5} fill="var(--accent-2)" stroke="var(--card)" strokeWidth={2} />
      </svg>
      <span
        className="label-mono pointer-events-none absolute top-0 right-0 text-[10px] tabular-nums transition-opacity"
        style={{ opacity: cursor ? 1 : 0 }}
      >
        {cursor ?? '—'}
      </span>
    </div>
  )
}
