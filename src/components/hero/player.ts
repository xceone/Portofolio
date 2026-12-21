import StudioWorker from './studio.ts?worker'
import type { StudioInput, StudioOutput } from './studio'

const clamp = (x: number, min: number, max: number) => Math.min(max, Math.max(min, x))
const damp = (x: number, y: number, rate: number, dt: number) => y + (x - y) * Math.exp(-rate * dt)

// The main thread only owns input and pacing. Allow at most one frame in flight,
// even while the GPU is warming up or the page is under load.
export function play(canvas: HTMLCanvasElement, shadow: HTMLDivElement, onReady: () => void, onFailure: () => void) {
  const surface = canvas.transferControlToOffscreen()
  const worker = new StudioWorker()
  const send = (message: StudioInput) => worker.postMessage(message, message.type === 'init' ? [message.canvas] : [])
  let busy = false
  let ready = false
  worker.onerror = onFailure
  worker.onmessage = ({ data }: MessageEvent<StudioOutput>) => {
    if (!data) return onFailure()
    busy = false
    shadow.style.transform = data.transform
    shadow.style.opacity = data.opacity
    if (!ready) {
      ready = true
      onReady()
    }
  }
  send({ type: 'init', canvas: surface })
  let size = 0
  let resolution = 0
  let budget = 980
  const resize = () => {
    size = canvas.clientWidth
    resolution = Math.min(budget, Math.round(size * clamp(devicePixelRatio, 1.25, 1.6)))
  }
  resize()
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  let pointerX = 0,
    pointerY = 0
  let pitch = 0,
    yaw = 0,
    roll = 0
  let manualPitch = 0,
    manualYaw = 0
  let drag: { id: number; x: number; y: number } | null = null
  let lastInput = 0
  let time = 0,
    lastFrame = 0,
    frameId = 0
  let slowFrames = 0
  const events = new AbortController()
  const options = { signal: events.signal }

  function resetPointer() {
    pointerX = pointerY = 0
    drag = null
  }
  window.addEventListener('blur', resetPointer, options)
  document.documentElement.addEventListener('pointerleave', resetPointer, options)
  window.addEventListener(
    'pointermove',
    (e) => {
      if (!frameId || !size || !e.isPrimary) return
      lastInput = performance.now()
      if (drag && e.pointerId === drag.id) {
        manualYaw += ((e.clientX - drag.x) * 5) / size
        manualPitch = clamp(manualPitch + ((e.clientY - drag.y) * 4) / size, -1.35, 1.35)
        drag.x = e.clientX
        drag.y = e.clientY
      } else if (e.pointerType !== 'touch') {
        pointerX = (e.clientX / innerWidth) * 2 - 1
        pointerY = (e.clientY / innerHeight) * 2 - 1
      }
    },
    options,
  )
  canvas.addEventListener(
    'pointerdown',
    (e) => {
      if (e.button !== 0 || !e.isPrimary) return
      canvas.setPointerCapture(e.pointerId)
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY }
    },
    options,
  )
  canvas.addEventListener(
    'lostpointercapture',
    () => {
      drag = null
    },
    options,
  )
  function resetRotation() {
    manualYaw = Math.round(yaw / (2 * Math.PI)) * 2 * Math.PI
    manualPitch = 0
    lastInput = performance.now()
  }
  canvas.addEventListener('dblclick', resetRotation, options)
  canvas.addEventListener(
    'keydown',
    (e) => {
      switch (e.key) {
        case 'Home':
          resetRotation()
          break
        case 'ArrowLeft':
          manualYaw -= 0.24
          break
        case 'ArrowRight':
          manualYaw += 0.24
          break
        case 'ArrowUp':
          manualPitch = Math.max(-1.35, manualPitch - 0.24)
          break
        case 'ArrowDown':
          manualPitch = Math.min(1.35, manualPitch + 0.24)
          break
        default:
          return
      }
      e.preventDefault()
      lastInput = performance.now()
    },
    options,
  )

  function draw(now: number) {
    frameId = requestAnimationFrame(draw)
    const interacting = drag !== null || now - lastInput < 1200
    const elapsed = now - lastFrame
    if (busy || elapsed < (interacting ? 1000 / 60 : 1000 / 30) - 1.5) return
    const dt = Math.min(0.064, elapsed / 1000)
    lastFrame = now
    time += dt
    // Step down on sustained load, ignoring isolated compilation / layout stalls.
    if (budget > 540 && time > 1) {
      slowFrames = elapsed > 46 ? slowFrames + 1 : Math.max(0, slowFrames - 1)
      if (slowFrames >= 12) {
        budget = Math.max(540, Math.round(resolution * 0.76))
        slowFrames = 0
        resize()
      }
    }
    const wave = Math.sin(time * 1.08)
    const rate = drag ? 14 : 5.5
    pitch = damp(pitch, manualPitch + pointerY * 0.23, rate, dt)
    yaw = damp(yaw, manualYaw + pointerX * 0.32, rate, dt)
    roll = damp(roll, pointerX * -0.085, 4, dt)
    busy = true
    send({
      type: 'frame',
      resolution,
      x: pitch + Math.sin(time * 0.55) * 0.075,
      y: yaw + Math.sin(time * 0.42) * 0.11,
      z: 0.57 + roll + Math.sin(time * 0.31) * 0.125,
      lift: wave * 0.108,
      energy: 0.3 * wave + (drag ? 0.65 : 0),
    })
  }

  function setPlaying(playing: boolean) {
    if (playing && !frameId) {
      lastFrame = performance.now() - 34
      draw(performance.now())
    } else if (!playing && frameId) {
      cancelAnimationFrame(frameId)
      frameId = 0
      resetPointer()
    }
  }

  function dispose() {
    setPlaying(false)
    observer.disconnect()
    events.abort()
    worker.terminate()
  }
  function setWire(enabled: boolean, dark: boolean) {
    send({ type: 'wire', enabled, dark })
  }
  return { setWire, resetRotation, setPlaying, dispose }
}
