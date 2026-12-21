import { Canvas, useFrame } from '@react-three/fiber'
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  MeshTransmissionMaterial,
  PerformanceMonitor,
  Sparkles,
} from '@react-three/drei'
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import * as THREE from 'three'
import { ConvexGeometry } from 'three/examples/jsm/geometries/ConvexGeometry.js'

/* ------------------------------------------------------------------
   Shared input state (mutated by window listeners, read in useFrame —
   no React re-renders on pointer movement).
   ------------------------------------------------------------------ */
const input = {
  x: 0, // pointer, window-normalized −1…1
  y: 0,
  near: 0, // 0…1 proximity of the pointer to the sculpture
  pulse: 0, // click impulse, decays to 0
}

type Tier = 'high' | 'low'
type Palette = { accent: string; accentSoft: string; accent2: string; bg: THREE.Color }

/* ------------------------------- Geometry ------------------------------- */

/** Irregular seven-sided crystal; slight twist + jitter so facets catch light unevenly. */
function buildCrystal() {
  const pts: THREE.Vector3[] = [new THREE.Vector3(0, 1.55, 0), new THREE.Vector3(0.04, -1.45, 0)]
  const rings: [number, number, number][] = [
    [-0.78, 0.52, 0.2],
    [-0.05, 0.8, 0],
    [0.55, 0.68, 0.35],
  ]
  const sides = 7
  for (const [y, r, twist] of rings) {
    for (let i = 0; i < sides; i++) {
      const a = (i / sides) * Math.PI * 2 + twist
      const jitter = 1 + Math.sin(i * 12.9898 + y * 78.233) * 0.06
      pts.push(new THREE.Vector3(Math.cos(a) * r * jitter, y, Math.sin(a) * r * jitter))
    }
  }
  return new ConvexGeometry(pts)
}

/** Flat, bevelled band — reads as a machined gimbal ring rather than a tube. */
function buildBand(radius: number, width: number, depth: number) {
  const shape = new THREE.Shape()
  shape.absarc(0, 0, radius, 0, Math.PI * 2, false)
  const hole = new THREE.Path()
  hole.absarc(0, 0, radius - width, 0, Math.PI * 2, true)
  shape.holes.push(hole)
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSize: 0.008,
    bevelThickness: 0.008,
    bevelSegments: 2,
    curveSegments: 128,
  })
  geo.center()
  return geo
}

/** Soft radial sprite used for the energy halo (no postprocessing needed). */
function buildHaloTexture() {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')!
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.25, 'rgba(255,255,255,0.45)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/* ------------------------------- Pieces ------------------------------- */

function GimbalRing({
  radius,
  width,
  depth,
  metal,
  inlay,
  nodes = 0,
}: {
  radius: number
  width: number
  depth: number
  metal: THREE.Material
  inlay: THREE.Material
  nodes?: number
}) {
  const band = useMemo(() => buildBand(radius, width, depth), [radius, width, depth])
  const groove = useMemo(() => new THREE.TorusGeometry(radius - width / 2, 0.0055, 6, 180), [radius, width])
  const node = useMemo(() => new THREE.CylinderGeometry(0.028, 0.028, depth + 0.03, 16), [depth])
  const z = depth / 2 + 0.01
  return (
    <group>
      <mesh geometry={band} material={metal} />
      <mesh geometry={groove} material={inlay} position={[0, 0, z]} />
      <mesh geometry={groove} material={inlay} position={[0, 0, -z]} />
      {Array.from({ length: nodes }, (_, i) => {
        const a = (i / nodes) * Math.PI * 2 + Math.PI / 4
        const r = radius - width / 2
        return <mesh key={i} geometry={node} material={inlay} position={[Math.cos(a) * r, Math.sin(a) * r, 0]} rotation={[Math.PI / 2, 0, 0]} />
      })}
    </group>
  )
}

function Artifact({ palette, tier }: { palette: Palette; tier: Tier }) {
  const tilt = useRef<THREE.Group>(null!)
  const crystalSpin = useRef<THREE.Group>(null!)
  const core = useRef<THREE.Group>(null!)
  const gimbalOuter = useRef<THREE.Group>(null!)
  const gimbalInner = useRef<THREE.Group>(null!)
  const halo = useRef<THREE.Sprite>(null!)
  const orbit = useRef<THREE.Group>(null!)
  const energy = useRef(0)

  const crystal = useMemo(buildCrystal, [])
  const crystalEdges = useMemo(() => new THREE.EdgesGeometry(crystal, 8), [crystal])
  const coreGeo = useMemo(() => new THREE.DodecahedronGeometry(0.36, 0), [])
  const coreEdges = useMemo(() => new THREE.EdgesGeometry(coreGeo), [coreGeo])
  const shardGeo = useMemo(() => new THREE.OctahedronGeometry(1, 0), [])
  const haloTex = useMemo(buildHaloTexture, [])

  // Shared PBR materials — created once, mutated per frame where needed.
  const mats = useMemo(() => {
    const darkMetal = new THREE.MeshPhysicalMaterial({
      color: '#17141f',
      metalness: 1,
      roughness: 0.28,
      clearcoat: 0.6,
      clearcoatRoughness: 0.2,
      envMapIntensity: 1.6,
    })
    const chrome = new THREE.MeshPhysicalMaterial({
      color: '#b9bcc8',
      metalness: 1,
      roughness: 0.12,
      iridescence: 0.6,
      iridescenceIOR: 1.6,
      iridescenceThicknessRange: [200, 600],
      envMapIntensity: 1.3,
    })
    const coreMetal = new THREE.MeshPhysicalMaterial({
      color: '#0f0d16',
      metalness: 1,
      roughness: 0.18,
      flatShading: true,
      emissive: new THREE.Color(palette.accent),
      emissiveIntensity: 0.15,
      envMapIntensity: 1.8,
    })
    const inlay = new THREE.MeshBasicMaterial({ color: palette.accentSoft, toneMapped: false, transparent: true, opacity: 0.85 })
    const edge = new THREE.LineBasicMaterial({ color: palette.accentSoft, transparent: true, opacity: 0.45, toneMapped: false })
    const coreEdge = new THREE.LineBasicMaterial({ color: palette.accentSoft, transparent: true, opacity: 0.9, toneMapped: false })
    return { darkMetal, chrome, coreMetal, inlay, edge, coreEdge }
  }, [palette.accent, palette.accentSoft])

  useEffect(
    () => () => {
      Object.values(mats).forEach((m) => m.dispose())
      haloTex.dispose()
    },
    [mats, haloTex],
  )

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.05)
    const t = state.clock.elapsedTime

    // Energy rises as the cursor approaches; clicks add a decaying pulse.
    input.pulse = THREE.MathUtils.damp(input.pulse, 0, 2.2, d)
    energy.current = THREE.MathUtils.damp(energy.current, Math.min(1, input.near + input.pulse), 2.5, d)
    const e = energy.current
    const speed = 1 + e * 2.2

    // Mouse-follow: eased tilt + slight parallax drift.
    const tg = tilt.current
    tg.rotation.x = THREE.MathUtils.damp(tg.rotation.x, -input.y * 0.32, 2.8, d)
    tg.rotation.y = THREE.MathUtils.damp(tg.rotation.y, input.x * 0.55, 2.8, d)
    tg.rotation.z = THREE.MathUtils.damp(tg.rotation.z, -input.x * 0.1, 2.8, d)
    tg.position.x = THREE.MathUtils.damp(tg.position.x, input.x * 0.18, 2.4, d)
    tg.position.y = THREE.MathUtils.damp(tg.position.y, input.y * 0.12, 2.4, d)

    crystalSpin.current.rotation.y += d * 0.14 * speed
    core.current.rotation.x -= d * 0.4 * speed
    core.current.rotation.y -= d * 0.55 * speed
    gimbalOuter.current.rotation.x += d * 0.22 * speed
    gimbalInner.current.rotation.y += d * 0.34 * speed
    orbit.current.rotation.y -= d * 0.18 * speed
    orbit.current.children.forEach((c, i) => {
      c.rotation.x = t * (0.4 + i * 0.15)
      c.rotation.y = t * (0.3 + i * 0.1)
    })

    // Emissive breathing.
    const breathe = 0.5 + Math.sin(t * 1.6) * 0.5
    mats.inlay.opacity = 0.55 + e * 0.45 * (0.7 + breathe * 0.3)
    mats.coreMetal.emissiveIntensity = 0.12 + e * 0.5 + breathe * 0.06
    mats.coreEdge.opacity = 0.6 + e * 0.4
    const s = 1.5 + e * 0.9 + breathe * 0.15
    halo.current.scale.set(s, s, 1)
    ;(halo.current.material as THREE.SpriteMaterial).opacity = 0.35 + e * 0.45
  })

  return (
    <group ref={tilt}>
      <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.8} floatingRange={[-0.14, 0.14]}>
        {/* ---- crystal + core ---- */}
        <group ref={crystalSpin}>
          <mesh geometry={crystal}>
            <MeshTransmissionMaterial
              samples={tier === 'high' ? 6 : 3}
              resolution={tier === 'high' ? 512 : 256}
              background={palette.bg}
              transmission={1}
              thickness={0.85}
              roughness={0.05}
              ior={1.45}
              chromaticAberration={tier === 'high' ? 0.07 : 0.03}
              anisotropicBlur={0.08}
              distortion={0.05}
              distortionScale={0.4}
              temporalDistortion={0}
              clearcoat={1}
              clearcoatRoughness={0.04}
              iridescence={1}
              iridescenceIOR={1.32}
              iridescenceThicknessRange={[120, 820]}
              attenuationColor={palette.accentSoft}
              attenuationDistance={4}
              color="#ffffff"
              envMapIntensity={1.15}
              flatShading
            />
          </mesh>
          <lineSegments geometry={crystalEdges} material={mats.edge} scale={1.002} />

          <group ref={core}>
            <mesh geometry={coreGeo} material={mats.coreMetal} />
            <lineSegments geometry={coreEdges} material={mats.coreEdge} scale={1.004} />
          </group>
          <sprite ref={halo}>
            <spriteMaterial
              map={haloTex}
              color={palette.accent}
              transparent
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              toneMapped={false}
            />
          </sprite>
          <pointLight color={palette.accent} intensity={3.5} distance={2.4} decay={2} />
        </group>

        {/* ---- nested gimbals: outer spins on X, inner on Y ---- */}
        <group rotation={[0.35, 0.2, 0.1]}>
          <group ref={gimbalOuter}>
            <GimbalRing radius={1.95} width={0.1} depth={0.05} metal={mats.darkMetal} inlay={mats.inlay} nodes={4} />
            <group ref={gimbalInner} rotation={[0, 0, Math.PI / 2]}>
              <group rotation={[0, Math.PI / 2, 0]}>
                <GimbalRing radius={1.72} width={0.075} depth={0.045} metal={mats.darkMetal} inlay={mats.inlay} nodes={2} />
              </group>
            </group>
          </group>
        </group>
        {/* hairline chrome halo ring */}
        <mesh rotation={[1.42, -0.32, 0.2]} material={mats.chrome}>
          <torusGeometry args={[2.4, 0.007, 8, 220]} />
        </mesh>

        {/* ---- orbiting fragments ---- */}
        <group ref={orbit}>
          {[
            { p: [2.55, 0.85, 0.3], s: 0.13 },
            { p: [-2.35, -0.7, 0.8], s: 0.18 },
            { p: [0.5, -1.55, -2.3], s: 0.1 },
          ].map(({ p, s }, i) => (
            <mesh key={i} geometry={shardGeo} material={i === 1 ? mats.chrome : mats.darkMetal} position={p as [number, number, number]} scale={[s, s * 1.6, s]} />
          ))}
        </group>
      </Float>
    </group>
  )
}

/* ------------------------------- Scene ------------------------------- */

function useInput(wrap: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    let rect = wrap.current?.getBoundingClientRect()
    const measure = () => (rect = wrap.current?.getBoundingClientRect())
    const onMove = (e: PointerEvent) => {
      input.x = (e.clientX / window.innerWidth) * 2 - 1
      input.y = -((e.clientY / window.innerHeight) * 2 - 1)
      if (!rect) return
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy) / (Math.max(rect.width, rect.height) * 0.55)
      input.near = Math.max(0, Math.min(1, 1 - dist))
    }
    const onDown = () => {
      if (input.near > 0.35) input.pulse = 1
    }
    const onLeave = () => (input.near = 0)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [wrap])
}

export default function HeroScene({ theme }: { theme: 'dark' | 'light' }) {
  const wrap = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const [tier, setTier] = useState<Tier>('high')
  useInput(wrap)

  const palette = useMemo<Palette>(
    () =>
      theme === 'dark'
        ? { accent: '#8b5cf6', accentSoft: '#a78bfa', accent2: '#22d3ee', bg: new THREE.Color('#08090d') }
        : { accent: '#7c3aed', accentSoft: '#8b5cf6', accent2: '#0891b2', bg: new THREE.Color('#f6f6f8') },
    [theme],
  )

  // Only render while the hero is on screen.
  useEffect(() => {
    if (!wrap.current) return
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '80px' })
    io.observe(wrap.current)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={tier === 'high' ? [1, 1.75] : 1}
        camera={{ position: [0, 0, 7.6], fov: 36 }}
        gl={{ antialias: tier === 'high', alpha: true, stencil: false, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.toneMappingExposure = 1.05
        }}
        aria-hidden
      >
        {/* Drop to a cheaper tier if the frame rate can't keep up. */}
        <PerformanceMonitor onDecline={() => setTier('low')} onFallback={() => setTier('low')} flipflops={2} />

        <ambientLight intensity={0.12} />
        <directionalLight position={[2.5, 6, 4]} intensity={1.5} />
        <pointLight position={[-4.5, 1.5, 2]} color={palette.accent} intensity={16} />
        <pointLight position={[4, -2, 2.5]} color={palette.accent2} intensity={5} />

        <group scale={0.95}>
          <Artifact palette={palette} tier={tier} />
        </group>

        <Sparkles
          count={tier === 'high' ? 40 : 16}
          scale={[7, 6, 5]}
          size={1.7}
          speed={0.18}
          opacity={0.5}
          color={theme === 'dark' ? '#c4b5fd' : '#7c3aed'}
        />

        <ContactShadows
          position={[0, -2.75, 0]}
          opacity={theme === 'dark' ? 0.65 : 0.35}
          scale={9}
          blur={2.6}
          far={5}
          resolution={tier === 'high' ? 512 : 256}
          frames={tier === 'high' ? Infinity : 1}
          color="#000000"
        />

        {/* Studio lighting baked once into an env map — no network HDRI. */}
        <Environment resolution={256} frames={1}>
          <Lightformer form="rect" intensity={4} position={[0, 5, -2]} scale={[10, 1.2, 1]} />
          <Lightformer form="rect" intensity={2} position={[-4, 2, 3]} rotation-y={Math.PI / 3} scale={[0.5, 6, 1]} />
          <Lightformer form="rect" intensity={1.2} position={[4, 3, 2]} rotation-y={-Math.PI / 3} scale={[0.4, 5, 1]} />
          <Lightformer form="rect" intensity={1.5} color={palette.accent} position={[-5, -1, 0]} rotation-y={Math.PI / 2} scale={[4, 2, 1]} />
          <Lightformer form="rect" intensity={1} color={palette.accent2} position={[5, -1, 1]} rotation-y={-Math.PI / 2} scale={[4, 2, 1]} />
          <Lightformer form="ring" intensity={1.2} position={[2, 1, 6]} scale={2} />
        </Environment>
      </Canvas>
    </div>
  )
}
