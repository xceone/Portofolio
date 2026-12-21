import * as THREE from 'three'

const tau = Math.PI * 2
const segments = 240

// A closed trefoil. Each point carries its own frame so that all the layers
// of the sweep stay registered through the twists and underpasses.
function spine(t: number) {
  return new THREE.Vector3(
    Math.sin(t) + 2 * Math.sin(t * 2),
    Math.cos(t) - 2 * Math.cos(t * 2),
    -1.12 * Math.sin(t * 3),
  )
}

function frame(i: number) {
  const t = (i / segments) * tau
  const p = spine(t)
  const tangent = spine(t + 0.001)
    .sub(spine(t - 0.001))
    .normalize()
  const u = new THREE.Vector3(tangent.y, -tangent.x, 0).normalize()
  u.applyAxisAngle(tangent, t * 2 + 0.55 * Math.sin(3 * t + 0.4))
  const v = new THREE.Vector3().crossVectors(tangent, u)
  return { p, u, v }
}

// Rounded, slightly crowned cross sections give the studio reflections a
// gradual rolloff on the broad faces and a sharper edge along the bevels.
function oval(x: number, y: number, w: number, h: number, power: number, sides = 24) {
  const profile = []
  for (let i = 0; i < sides; i++) {
    const a = (i * tau) / sides
    const c = Math.cos(a)
    const s = Math.sin(a)
    const curve = (k: number) => Math.sign(k) * Math.abs(k) ** (2 / power)
    profile.push(new THREE.Vector2(x + w * curve(c), y + h * curve(s)))
  }
  return profile
}

// One repeating strip along the metal housing. Pack the violet inlay in
// blue, the brushed finish in green and the machined relief in red.
function finishMap() {
  const w = 512
  const h = 512
  const data = new Uint8Array(w * h * 4)
  for (let y = 0; y < h; y++) {
    const d = Math.abs(y - 256)
    const groove = Math.abs(d - 38)
    const edge = Math.abs(d - 51)
    const grain = Math.sin(164 * y) * 13
    for (let x = 0; x < w; x++) {
      const i = 4 * (w * y + x)
      const seam = x < 2
      const led = groove < 3 && x > 12 && (y < 256 ? x < 272 || (x < 310 && x % 12 < 6) : x > 320 && x < 484)
      const stripe = d > 72 && d < 100 && x % 8 < 3
      const cut = seam || stripe || groove < 5 || edge < 2
      data[i] = cut ? 18 : 190 + grain
      data[i + 1] = cut ? 90 : 205 + grain + 19 * Math.cos(x * 33 + y * 8)
      data[i + 2] = led ? 255 : 0
      data[i + 3] = 255
    }
  }
  const tex = new THREE.DataTexture(data, w, h)
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.minFilter = THREE.LinearMipmapLinearFilter
  tex.magFilter = THREE.LinearFilter
  tex.generateMipmaps = true
  tex.anisotropy = 4
  tex.needsUpdate = true
  return tex
}

export function makeArtifact() {
  const frames = Array.from({ length: segments }, (_, i) => frame(i))
  const body = new THREE.Group()
  // All the sweeps that share a material are drawn in one batch.
  function batch(material: THREE.Material, ...profiles: THREE.Vector2[][]) {
    const positions = []
    const colors = []
    const indices = []
    const uv = []
    const mapped = material === graphite
    const rows = mapped ? segments + 1 : segments
    const point = new THREE.Vector3()
    const dir = new THREE.Vector3()
    const delta = new THREE.Vector3()
    for (const section of profiles) {
      const base = positions.length / 3
      const n = section.length
      const stride = mapped ? n + 1 : n
      for (let i = 0; i < rows; i++) {
        const { p, u, v } = frames[i % segments]
        for (let j = 0; j < stride; j++) {
          const { x, y } = section[j % n]
          if (mapped) uv.push((i * 6) / segments, j / n)
          point
            .copy(p)
            .addScaledVector(u, x * 0.94)
            .addScaledVector(v, y * 0.94)
          positions.push(point.x, point.y, point.z)

          // Static ambient occlusion from nearby, non-adjacent spans.
          if (material.vertexColors) {
            dir.copy(point).sub(p).normalize()
            let shade = 0
            for (let k = 20; k <= segments - 20; k += 5) {
              delta.copy(frames[(i + k) % segments].p).sub(point)
              const dist2 = delta.lengthSq()
              if (dist2 < 9) shade += Math.max(0, dir.dot(delta)) * (1 / dist2 - 1 / 9) ** 2
            }
            const ao = 1 / (1 + 1.3 * shade)
            colors.push(ao, ao, ao)
          }
          if (i === segments || j === n) continue
          const a = base + i * stride
          const b = base + ((i + 1) % rows) * stride
          const l = (j + 1) % stride
          indices.push(a + j, a + l, b + j, b + j, a + l, b + l)
        }
      }
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    if (colors.length) geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
    geo.setIndex(indices)
    geo.computeVertexNormals()
    if (mapped) {
      // The housing has a UV seam. Average the normals across both boundaries.
      const n = profiles[0].length
      const stride = n + 1
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
      const normal = geo.getAttribute('normal')
      const stitch = (a: number, b: number) => {
        dir.fromBufferAttribute(normal, a).add(delta.fromBufferAttribute(normal, b)).normalize()
        normal.setXYZ(a, dir.x, dir.y, dir.z)
        normal.setXYZ(b, dir.x, dir.y, dir.z)
      }
      for (let i = 0; i < rows; i++) stitch(i * stride, i * stride + n)
      for (let j = 0; j < stride; j++) stitch(j, segments * stride + j)
    }
    body.add(new THREE.Mesh(geo, material))
  }

  const finish = finishMap()
  const graphite = new THREE.MeshPhysicalMaterial({
    color: 0x39383c,
    metalness: 1,
    roughness: 0.308,
    vertexColors: true,
    roughnessMap: finish,
    bumpMap: finish,
    bumpScale: 0.04,
    emissive: new THREE.Color(0.32, 0.076, 1),
    emissiveMap: finish,
    emissiveIntensity: 3,
    clearcoat: 0.32,
    clearcoatRoughness: 0.12,
    iridescence: 0.119,
    iridescenceIOR: 1.35,
    iridescenceThicknessMaximum: 390,
  })
  graphite.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <emissivemap_fragment>',
      'totalEmissiveRadiance *= texture2D(emissiveMap, vEmissiveMapUv).b;',
    )
  }
  const silver = new THREE.MeshPhysicalMaterial({
    color: 0x9999a8,
    metalness: 1,
    roughness: 0.14,
    vertexColors: true,
    iridescence: 0.79,
    iridescenceIOR: 1.49,
    iridescenceThicknessMaximum: 410,
  })
  const core = new THREE.MeshStandardMaterial({
    color: 0x191821,
    roughness: 0.36,
    metalness: 0.92,
    vertexColors: true,
  })
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xdad9ff,
    transmission: 0.99,
    thickness: 0.695,
    ior: 1.51,
    attenuationColor: new THREE.Color(0x9476ff),
    attenuationDistance: 1.15,
    iridescence: 0.8,
    iridescenceIOR: 1.54,
    iridescenceThicknessMaximum: 445,
    clearcoat: 0.35,
    clearcoatRoughness: 0.062,
    roughness: 0.051,
    dispersion: 2.6,
    envMapIntensity: 0.63,
  })
  const light = new THREE.MeshStandardMaterial({
    color: 0x290372,
    roughness: 0.24,
    metalness: 0.45,
    emissive: 0x7f33ff,
    emissiveIntensity: 2.2,
  })

  batch(graphite, oval(-0.455, 0, 0.388, 0.594, 4.6, 32))
  batch(core, oval(0.067, 0, 0.39, 0.423, 3, 16))
  batch(glass, oval(0.486, 0, 0.305, 0.535, 4.3, 32))
  batch(
    silver,
    oval(-0.036, 0, 0.022, 0.554, 4, 12),
    oval(0.46, 0, 0.078, 0.416, 3.2, 16),
    oval(0.683, 0.26, 0.015, 0.117, 2, 8),
    oval(0.683, -0.26, 0.015, 0.117, 2, 8),
  )
  batch(
    light,
    oval(0.07, 0.44, 0.023, 0.022, 2, 6),
    oval(0.07, -0.44, 0.023, 0.022, 2, 6),
    oval(0.585, 0.38, 0.014, 0.014, 2, 6),
    oval(0.585, -0.38, 0.014, 0.014, 2, 6),
  )
  // A lightweight cage for the construction view. Sample only the two
  // outer shells, omitting face diagonals and internal parts.
  function cage() {
    const group = new THREE.Group()
    const lines = new THREE.LineBasicMaterial({ color: 0xc3afff, transparent: true, opacity: 0.86, toneMapped: false })
    const depth = new THREE.MeshBasicMaterial({
      colorWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 2,
    })
    const vertices: number[] = []
    function edge(attribute: THREE.BufferAttribute | THREE.InterleavedBufferAttribute, i: number, j: number) {
      for (const k of [i, j]) vertices.push(attribute.getX(k), attribute.getY(k), attribute.getZ(k))
    }
    for (const mesh of body.children) {
      if (!(mesh instanceof THREE.Mesh)) continue
      group.add(new THREE.Mesh(mesh.geometry, depth))
      if (mesh.material !== graphite && mesh.material !== glass) continue
      const positions = mesh.geometry.getAttribute('position')
      const stride = mesh.material === graphite ? 33 : 32
      for (let i = 0; i < segments; i++) {
        for (let j = 0; j < 32; j += 2) {
          const a = i * stride + j
          edge(positions, a, ((i + 1) % segments) * stride + j)
          if (i % 3 === 0) {
            edge(positions, a, a + 1)
            edge(positions, a + 1, i * stride + ((j + 2) % 32))
          }
        }
      }
    }
    const wire = new THREE.BufferGeometry()
    wire.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
    group.add(new THREE.LineSegments(wire, lines))
    return {
      group,
      lines,
      dispose() {
        lines.dispose()
        wire.dispose()
        depth.dispose()
      },
    }
  }
  const shadowSamples = frames.filter((_, i) => i % 5 === 0).map(({ p }) => p)
  return { body, light, finish, shadowSamples, cage }
}
