import { useEffect, useRef, useState } from 'react'
import { Box, MoveHorizontal, RotateCcw } from 'lucide-react'
import { useMediaQuery } from '@/lib/hooks'
import { play } from './player'
import poster from '@/assets/sculpture.webp'

import { useTheme } from '@/components/theme/ThemeProvider'
export default function HeroScene() {
  const { theme } = useTheme()
  const [wire, setWire] = useState(false)
  const controls = useRef<ReturnType<typeof play> | null>(null)
  const stage = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const shadow = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const desktop = useMediaQuery(
    '(min-width: 768px) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)',
  )
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number }
  const enabled =
    desktop &&
    typeof Worker !== 'undefined' &&
    typeof HTMLCanvasElement.prototype.transferControlToOffscreen === 'function' &&
    !nav.connection?.saveData &&
    (nav.hardwareConcurrency ?? 8) >= 4 &&
    (nav.deviceMemory ?? 8) >= 4

  useEffect(() => {
    controls.current?.setWire(wire, theme === 'dark')
  }, [wire, theme, ready])
  useEffect(() => {
    const element = canvas.current
    const floor = shadow.current
    const root = stage.current
    if (!element || !floor || !root || !enabled || !('IntersectionObserver' in window)) return

    let active = true
    let visible = false
    let started = false
    let player: ReturnType<typeof play> | undefined
    const stop = () => {
      player?.dispose()
      player = undefined
      controls.current = null
      floor.removeAttribute('style')
      setReady(false)
    }

    const start = () => {
      started = true
      try {
        player = play(
          element,
          floor,
          () => {
            if (active) setReady(true)
          },
          stop,
        )
        controls.current = player
        player.setPlaying(visible && !document.hidden)
      } catch {
        // A GPU or worker failure should leave the poster in place.
        if (active) stop()
      }
    }

    function update() {
      if (!started && visible && !document.hidden) start()
      player?.setPlaying(visible && !document.hidden)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(root)
    document.addEventListener('visibilitychange', update)
    return () => {
      active = false
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
      stop()
    }
  }, [enabled])

  return (
    <>
      <div className="hero-stage" ref={stage} data-live={ready && enabled}>
        <div className="hero-floor" aria-hidden>
          <div ref={shadow} />
        </div>
        <img
          className="hero-poster"
          src={poster}
          alt=""
          width="704"
          height="704"
          fetchPriority="high"
          draggable={false}
        />
        {enabled && (
          <canvas
            ref={canvas}
            aria-hidden={!ready}
            tabIndex={ready ? 0 : -1}
            role="img"
            aria-label="Floating glass and titanium sculpture. Drag or use arrow keys to rotate. Press Home to reset."
          />
        )}
      </div>
      {enabled && ready && (
        <div className="object-bar">
          <span>
            <MoveHorizontal size={19} />
            Drag to rotate
          </span>
          <button aria-pressed={wire} onClick={() => setWire(!wire)}>
            <Box size={16} />
            Wireframe
          </button>
          <button aria-label="Reset rotation" title="Reset rotation" onClick={() => controls.current?.resetRotation()}>
            <RotateCcw size={16} />
          </button>
        </div>
      )}
    </>
  )
}
