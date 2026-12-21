import * as THREE from 'three'
import { makeArtifact } from './artifact'

// HDR studio. Rectangular light cards with feathered edges, in linear RGB.
// Three prefilters this once for the different material roughness levels.
function studioMap() {
  const w = 512
  const h = w / 2
  const pixels = new Float32Array(w * h * 4)
  function card(
    az: number,
    el: number,
    width: number,
    height: number,
    feather: number,
    r: number,
    g: number,
    b: number,
    angle = 0,
  ) {
    const cos = Math.cos(angle)
    const sin = Math.sin(angle)
    const row = Math.round(h * (0.5 + el / 180))
    const col = Math.round(w * (0.5 + az / 360))
    const extent = Math.ceil(((Math.max(width, height) + feather) * w) / 360)
    for (let y = Math.max(0, row - extent); y <= Math.min(h - 1, row + extent); y++) {
      for (let x = col - extent; x <= col + extent; x++) {
        const dx = ((x - col) * 360) / w
        const dy = ((y - row) * 360) / w
        const u = Math.abs(cos * dx + sin * dy) - width / 2
        const v = Math.abs(cos * dy - sin * dx) - height / 2
        const f = 1 - THREE.MathUtils.smoothstep(Math.max(u, v), 0, feather)
        const i = (y * w + ((x + w) % w)) * 4
        pixels[i] += r * f
        pixels[i + 1] += g * f
        pixels[i + 2] += b * f
        pixels[i + 3] = 1
      }
    }
  }
  card(30, 68, 238, 9, 20, 2.8, 3.2, 4)
  card(130, 39, 82, 12, 4, 14, 15, 17, 0.37)
  card(130, 51, 80, 2, 2, 9, 11, 15, 0.37)
  card(80, 10, 18, 40, 24, 0.48, 0.46, 0.75, -0.35)
  card(30, 6, 6, 96, 4, 4, 4.3, 6, 0.45)
  card(39, 16, 1.5, 68, 1, 7.5, 8, 8, 0.45)
  card(8, 10, 13, 65, 10, 0.6, 1.7, 3.2, 0.45)
  card(-48, 28, 18, 90, 5, 8, 6, 15, -0.4)
  card(162, 10, 8, 42, 6, 1.6, 5.6, 8, 0.2)
  card(-76, -24, 70, 24, 25, 1.4, 0.32, 6)
  card(-157, 4, 12, 88, 8, 1.2, 1.4, 3, 0.2)
  card(-172, 4, 4, 80, 2, 8, 7, 12, 0.2)
  card(144, -23, 52, 20, 16, 0.58, 0.26, 1.6, -0.2)
  card(129, -18, 12, 34, 6, 2.2, 0.67, 1.38, -0.22)
  card(58, -46, 90, 7, 8, 1.42, 0.3, 7, 0.22)
  card(40, -66, 160, 9, 12, 0.44, 0.36, 0.74)
  const map = new THREE.DataTexture(
    Uint16Array.from(pixels, THREE.DataUtils.toHalfFloat),
    w,
    h,
    THREE.RGBAFormat,
    THREE.HalfFloatType,
  )
  map.mapping = THREE.EquirectangularReflectionMapping
  map.needsUpdate = true
  return map
}

function createStudio(canvas: OffscreenCanvas, context: WebGL2RenderingContext) {
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true, stencil: false })
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.94
  renderer.transmissionResolutionScale = 0.8
  const scene = new THREE.Scene()
  const env = studioMap()
  scene.environment = env
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 40)
  camera.position.z = 15.8
  const { body, light, finish, shadowSamples, cage } = makeArtifact()
  const pivot = new THREE.Group()
  pivot.add(body)
  scene.add(pivot)
  let wire: ReturnType<typeof cage> | undefined
  function setWire(enabled: boolean, dark: boolean) {
    if (enabled && !wire) {
      wire = cage()
      pivot.add(wire.group)
    }
    if (wire) {
      wire.group.visible = enabled
      wire.lines.color.set(dark ? 0xc3afff : 0x51318b)
    }
    body.visible = !enabled
  }
  const bounce = new THREE.PointLight(0x7334ff, 14, 8)
  bounce.position.set(0, -4, 1.5)
  scene.add(bounce)

  function render(x = 0, y = 0, z = 0, lift = 0, energy = 0) {
    pivot.rotation.set(x, y, z)
    pivot.position.y = lift
    light.emissiveIntensity = 1.3 + energy
    renderer.render(scene, camera)
  }

  // Approximate the footprint with a Gaussian fitted to samples of the
  // rotated spine, weighted toward the floor. No shadow map or blur passes.
  const sample = new THREE.Vector3()
  function projectShadow() {
    let sum = 0,
      x = 0,
      xx = 0,
      height = 0
    for (const point of shadowSamples) {
      sample.copy(point).applyMatrix4(pivot.matrixWorld)
      const gap = sample.y + 3.1
      const weight = Math.exp(-gap * 2.8)
      sum += weight
      x += weight * sample.x
      xx += weight * sample.x * sample.x
      height += weight * gap
    }
    x /= sum
    height /= sum
    const spread = Math.sqrt(Math.max(0, xx / sum - x * x))
    const width = 0.64 + 0.36 * spread + 0.16 * height
    return {
      transform: `translateX(${x * 13}%) scale(${width}, ${0.8 + 0.4 * height})`,
      opacity: String(THREE.MathUtils.clamp(1.08 - height * 0.44, 0.25, 1)),
    }
  }

  function dispose() {
    body.children.forEach((child) => {
      if (child instanceof THREE.Mesh) {
        child.geometry.dispose()
        child.material.dispose()
      }
    })
    wire?.dispose()
    finish.dispose()
    env.dispose()
    renderer.dispose()
  }
  return { renderer, render, setWire, projectShadow, dispose }
}

export type StudioInput =
  | { type: 'init'; canvas: OffscreenCanvas }
  | { type: 'wire'; enabled: boolean; dark: boolean }
  | { type: 'frame'; resolution: number; x: number; y: number; z: number; lift: number; energy: number }

export type StudioOutput = ReturnType<ReturnType<typeof createStudio>['projectShadow']> | null

let studio: ReturnType<typeof createStudio> | undefined
let size = 0

function fail() {
  studio?.dispose()
  studio = undefined
  self.postMessage(null)
}

self.onmessage = ({ data }: MessageEvent<StudioInput>) => {
  try {
    if (data.type === 'init') {
      const context = data.canvas.getContext('webgl2', { antialias: true, alpha: true, stencil: false })
      if (!context) return fail()
      data.canvas.addEventListener('webglcontextlost', fail)
      studio = createStudio(data.canvas, context)
    } else if (studio && data.type === 'wire') {
      studio.setWire(data.enabled, data.dark)
    } else if (studio && data.type === 'frame') {
      if (data.resolution > 0 && data.resolution !== size) {
        size = data.resolution
        studio.renderer.setSize(size, size, false)
        studio.renderer.transmissionResolutionScale = size > 680 ? 0.72 : 0.85
      }
      studio.render(data.x, data.y, data.z, data.lift, data.energy)
      self.postMessage(studio.projectShadow())
    }
  } catch {
    fail()
  }
}
