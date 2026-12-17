'use client'

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollP, smoothstep } from './config'

/* ---------- helpers ---------- */

function makeScreenTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 640
  canvas.height = 400
  const g = canvas.getContext('2d')
  if (!g) return null

  g.fillStyle = '#0b0e14'
  g.fillRect(0, 0, 640, 400)

  g.fillStyle = '#151a24'
  g.fillRect(0, 0, 640, 32)
  g.fillStyle = '#232a38'
  g.fillRect(0, 33, 640, 1)

  g.font = 'bold 14px monospace'
  g.fillStyle = '#ffb454'
  g.fillText('~/clickman-portfolio', 14, 22)
  g.fillStyle = '#6b7080'
  g.fillText('zsh', 560, 22)

  const lines: Array<[string, number, string]> = [
    ['const', 16, '#6c8fd6'],
    ['developer', 70, '#ffb454'],
    ['= {', 148, '#8fa3b8'],
    ['name:', 40, '#7a8aa8'],
    ["'Tokiniaina'", 70, '#ffd93d'],
    ['stack:', 48, '#7a8aa8'],
    ["'React / Node'", 104, '#ffd93d'],
    ['build: (idea) => code', 210, '#ffb454'],
    ['deploy(portfolio)', 160, '#8fa3b8'],
    ['✓ ready in 1.2s', 130, '#ffd08a'],
    ['GET /projects 200', 150, '#7a8aa8'],
    ['GET /contact  200', 150, '#7a8aa8'],
  ]

  let y = 68
  lines.forEach(([text, x, color], i) => {
    g.fillStyle = '#3a4254'
    g.font = '12px monospace'
    g.fillText(String(i + 1).padStart(2, '0'), 10, y)
    g.fillStyle = color
    g.font = '15px monospace'
    g.fillText(text, x, y)
    y += 25
  })

  // soft glow bars, like a live dashboard
  g.fillStyle = 'rgba(255,180,84,0.16)'
  g.fillRect(360, 300, 120, 6)
  g.fillRect(360, 316, 200, 6)
  g.fillRect(360, 332, 70, 6)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

function makePhoneTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 288
  canvas.height = 576
  const g = canvas.getContext('2d')
  if (!g) return null

  const bg = g.createLinearGradient(0, 0, 0, 576)
  bg.addColorStop(0, '#171c28')
  bg.addColorStop(1, '#0b0e14')
  g.fillStyle = bg
  g.fillRect(0, 0, 288, 576)

  g.fillStyle = '#e8c9a0'
  g.font = '11px monospace'
  g.fillText('9:41', 22, 34)

  g.beginPath()
  g.arc(144, 150, 42, 0, Math.PI * 2)
  g.strokeStyle = 'rgba(255,180,84,0.55)'
  g.lineWidth = 2
  g.stroke()
  g.fillStyle = 'rgba(255,180,84,0.12)'
  g.fill()

  g.textAlign = 'center'
  g.fillStyle = '#f0fbf8'
  g.font = 'bold 20px serif'
  g.fillText('Tokiniaina', 144, 232)

  g.fillStyle = '#c2a889'
  g.font = '10px monospace'
  g.fillText('FULLSTACK DEVELOPER', 144, 254)

  g.strokeStyle = 'rgba(255,180,84,0.35)'
  g.lineWidth = 1
  g.strokeRect(66, 288, 156, 34)
  g.fillStyle = '#ffb454'
  g.font = '9px monospace'
  g.fillText('AVAILABLE · REMOTE', 144, 309)

  g.fillStyle = 'rgba(255,255,255,0.06)'
  g.fillRect(32, 352, 224, 1)

  g.fillStyle = '#b8b4aa'
  g.font = '10px monospace'
  g.fillText('itclickmantoky@gmail.com', 144, 388)
  g.fillText('github.com/Toky-Andry', 144, 412)

  g.fillStyle = '#ffb454'
  g.fillRect(32, 452, 224, 40)
  g.fillStyle = '#0b0e14'
  g.font = 'bold 10px monospace'
  g.fillText('SAY HELLO', 144, 477)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function makePosterTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 360
  canvas.height = 500
  const g = canvas.getContext('2d')
  if (!g) return null

  g.fillStyle = '#10151f'
  g.fillRect(0, 0, 360, 500)

  g.strokeStyle = 'rgba(255,180,84,0.35)'
  g.lineWidth = 1
  for (let i = 0; i < 7; i++) {
    g.beginPath()
    g.arc(180, 250, 40 + i * 26, 0, Math.PI * 2)
    g.stroke()
  }
  g.fillStyle = '#ffb454'
  g.beginPath()
  g.arc(180, 250, 6, 0, Math.PI * 2)
  g.fill()

  g.fillStyle = 'rgba(255,180,84,0.5)'
  g.font = '11px monospace'
  g.textAlign = 'center'
  g.fillText('S T A Y   C U R I O U S', 180, 468)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function makeWindowTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 344
  canvas.height = 264
  const g = canvas.getContext('2d')
  if (!g) return null

  const sky = g.createLinearGradient(0, 0, 0, 264)
  sky.addColorStop(0, '#0b1630')
  sky.addColorStop(1, '#2b4f7e')
  g.fillStyle = sky
  g.fillRect(0, 0, 344, 264)

  let seed = 13
  const rnd = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  g.fillStyle = '#dbe8ff'
  for (let i = 0; i < 40; i++) g.fillRect(rnd() * 344, rnd() * 130, 1.5, 1.5)

  g.beginPath()
  g.arc(270, 55, 18, 0, Math.PI * 2)
  g.fill()

  for (let x = 0; x < 344; ) {
    const w = 24 + rnd() * 30
    const h = 50 + rnd() * 90
    g.fillStyle = '#070b14'
    g.fillRect(x, 264 - h, w, h)
    g.fillStyle = '#ffcf7a'
    for (let wy = 272 - h; wy < 256; wy += 12)
      for (let wx = x + 5; wx < x + w - 6; wx += 10) if (rnd() > 0.72) g.fillRect(wx, wy, 4, 5)
    x += w + 3
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function Books({ books }: { books: Array<{ pos: [number, number, number]; size: [number, number, number]; color: string }> }) {
  const ref = useRef<THREE.InstancedMesh>(null)

  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    const item = new THREE.Object3D()
    const color = new THREE.Color()
    books.forEach((b, i) => {
      item.position.set(...b.pos)
      item.scale.set(...b.size)
      item.updateMatrix()
      mesh.setMatrixAt(i, item.matrix)
      mesh.setColorAt(i, color.set(b.color))
    })
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    mesh.computeBoundingSphere()
  }, [books])

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, books.length]}>
      <boxGeometry />
      <meshLambertMaterial />
    </instancedMesh>
  )
}

// Fairy lights on the back wall: one draw call, no extra light source.
function Garland() {
  const ref = useRef<THREE.InstancedMesh>(null)

  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    const item = new THREE.Object3D()
    for (let i = 0; i < 24; i++) {
      item.position.set(-2.1 + i * 0.18, 3.45 - Math.abs(Math.sin((i / 23) * Math.PI * 3)) * 0.18, -4.12)
      item.updateMatrix()
      mesh.setMatrixAt(i, item.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
    mesh.computeBoundingSphere()
  }, [])

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, 24]}>
      <sphereGeometry args={[0.028, 8, 6]} />
      <meshBasicMaterial color="#ffd27a" toneMapped={false} />
    </instancedMesh>
  )
}

function makeFloorTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const g = canvas.getContext('2d')
  if (!g) return null

  let seed = 11
  const rnd = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }

  g.fillStyle = '#6b5540'
  g.fillRect(0, 0, 512, 512)

  const plank = 64
  for (let i = 0; i < 8; i++) {
    const y = i * plank
    const shade = 0.82 + rnd() * 0.36
    g.fillStyle = `rgb(${Math.round(150 * shade)},${Math.round(124 * shade)},${Math.round(98 * shade)})`
    g.fillRect(0, y, 512, plank - 2)

    for (let k = 0; k < 16; k++) {
      g.strokeStyle = `rgba(255,240,220,${0.012 + rnd() * 0.022})`
      g.lineWidth = 1
      const yy = y + 6 + rnd() * (plank - 14)
      g.beginPath()
      g.moveTo(0, yy)
      g.bezierCurveTo(170, yy + (rnd() * 8 - 4), 340, yy + (rnd() * 8 - 4), 512, yy + (rnd() * 6 - 3))
      g.stroke()
    }

    g.fillStyle = 'rgba(28,20,14,0.75)'
    g.fillRect(0, y + plank - 2, 512, 2)
    g.fillRect((i % 2) * 256 + 64, y, 2, plank - 2)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(5, 5)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

function makeRugTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const g = canvas.getContext('2d')
  if (!g) return null

  g.fillStyle = '#33436a'
  g.fillRect(0, 0, 256, 256)
  g.strokeStyle = 'rgba(255,180,84,0.3)'
  g.lineWidth = 2
  g.strokeRect(12, 12, 232, 232)

  let seed = 5
  const rnd = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  for (let i = 0; i < 900; i++) {
    g.fillStyle = `rgba(190,210,245,${0.03 + rnd() * 0.06})`
    g.fillRect(rnd() * 256, rnd() * 256, 1.6, 1.6)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function Dust() {
  const group = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    let seed = 3
    const rnd = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    const arr = new Float32Array(80 * 3)
    for (let i = 0; i < 80; i++) {
      arr[i * 3] = 2.0 + rnd() * 2.8
      arr[i * 3 + 1] = 0.5 + rnd() * 2.6
      arr[i * 3 + 2] = -3.8 + rnd() * 4.2
    }
    return arr
  }, [])

  useFrame(state => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    group.current.rotation.y = Math.sin(t * 0.05) * 0.12
    group.current.position.y = Math.sin(t * 0.22) * 0.06
  })

  return (
    <points ref={group}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.016} color="#c6dcff" transparent opacity={0.35} depthWrite={false} sizeAttenuation />
    </points>
  )
}

function BlinkingCursor() {
  const material = useRef<THREE.MeshBasicMaterial>(null)

  useFrame(({ clock }) => {
    if (!material.current) return
    material.current.opacity = Math.sin(clock.elapsedTime * 3.4) > 0 ? 0.95 : 0
  })

  return (
    <mesh position={[0.12, 1.37, -3.05]}>
      <planeGeometry args={[0.03, 0.06]} />
      <meshBasicMaterial ref={material} color="#ffb454" transparent toneMapped={false} />
    </mesh>
  )
}

// 0 far from the stop, 1 on it. Follows the scroll, so it adds no extra frames.
const near = (stop: number) => smoothstep(1 - Math.abs(scrollP.value - stop))

const WOOD = '#6e4a32'
const WOOD_DARK = '#4a3122'
const METAL = '#2b3345'
const WALL = '#10141d'

/* ---------- the room ---------- */

export default function Room() {
  const screenMat = useRef<THREE.MeshBasicMaterial>(null)
  const phoneMat = useRef<THREE.MeshBasicMaterial>(null)
  const lamp = useRef<THREE.PointLight>(null)

  useFrame(() => {
    screenMat.current?.color.setScalar(0.6 + 0.4 * near(1))
    phoneMat.current?.color.setScalar(0.5 + 0.5 * near(4))
    if (lamp.current) lamp.current.intensity = 6 + 6 * near(3)
  })

  const screenTexture = useMemo(makeScreenTexture, [])
  const phoneTexture = useMemo(makePhoneTexture, [])
  const posterTexture = useMemo(makePosterTexture, [])
  const windowTexture = useMemo(makeWindowTexture, [])
  const floorTexture = useMemo(makeFloorTexture, [])
  const rugTexture = useMemo(makeRugTexture, [])

  useEffect(() => {
    return () => {
      screenTexture?.dispose()
      phoneTexture?.dispose()
      posterTexture?.dispose()
      windowTexture?.dispose()
      floorTexture?.dispose()
      rugTexture?.dispose()
    }
  }, [screenTexture, phoneTexture, posterTexture, windowTexture, floorTexture, rugTexture])

  // Books on the two shelves. Seeded so the layout is always the same.
  const books = useMemo(() => {
    let seed = 7
    const rnd = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    const palette = ['#3f7f6a', '#7a5a99', '#c99a3f', '#b04f45', '#4a6fa5', '#a8adb8']
    const rows = [1.24, 1.94]
    const out: Array<{ pos: [number, number, number]; size: [number, number, number]; color: string }> = []

    rows.forEach((boardY, row) => {
      let z = -2.55
      let i = 0
      while (z < 0.35) {
        const w = 0.06 + rnd() * 0.06
        const h = 0.3 + rnd() * 0.24
        const color = palette[(row * 3 + i) % palette.length]
        out.push({
          pos: [-4.9, boardY + 0.03 + h / 2, z + w / 2],
          size: [0.26, h, w],
          color,
        })
        z += w + 0.012
        i++
      }
    })
    return out
  }, [])

  return (
    <group>
      {/* ---------- shell ---------- */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[26, 26]} />
        {floorTexture ? (
          <meshLambertMaterial map={floorTexture} color="#c9a98c" />
        ) : (
          <meshLambertMaterial color="#0b0e15" />
        )}
      </mesh>

      {/* back wall */}
      <mesh position={[0, 2.5, -4.2]}>
        <planeGeometry args={[16, 5]} />
        <meshLambertMaterial color={WALL} />
      </mesh>

      {/* left wall */}
      <mesh position={[-5.2, 2.5, -0.2]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[8.4, 5]} />
        <meshLambertMaterial color="#0d1119" />
      </mesh>

      {/* window on the back wall */}
      <group position={[3.7, 2.45, -4.14]}>
        <mesh>
          <boxGeometry args={[1.9, 1.5, 0.06]} />
          <meshLambertMaterial color="#0c1220" />
        </mesh>
        <mesh position={[0, 0, 0.04]}>
          <planeGeometry args={[1.72, 1.32]} />
          <meshBasicMaterial map={windowTexture} toneMapped={false} />
        </mesh>
        <mesh position={[0, 0, 0.05]}>
          <boxGeometry args={[0.035, 1.32, 0.02]} />
          <meshLambertMaterial color="#0a0f1a" />
        </mesh>
      </group>

      {/* framed poster */}
      <group position={[-3.0, 2.7, -4.13]}>
        <mesh>
          <boxGeometry args={[1.05, 1.4, 0.05]} />
          <meshLambertMaterial color="#12142a" />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <planeGeometry args={[0.9, 1.25]} />
          {posterTexture ? (
            <meshBasicMaterial map={posterTexture} toneMapped={false} />
          ) : (
            <meshLambertMaterial color="#0b0e14" emissive="#ffb454" emissiveIntensity={0.2} />
          )}
        </mesh>
      </group>

      {/* rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.4, 0.02, -1.6]}>
        <planeGeometry args={[7.2, 5]} />
        {rugTexture ? (
          <meshLambertMaterial map={rugTexture} color="#d5dcf0" />
        ) : (
          <meshLambertMaterial color="#131c2c" />
        )}
      </mesh>

      {/* ---------- desk ---------- */}
      <mesh position={[0.2, 0.92, -2.9]}>
        <boxGeometry args={[5.4, 0.14, 1.9]} />
        <meshLambertMaterial color={WOOD} />
      </mesh>
      {[
        [-2.3, -3.68], [-2.3, -2.12], [2.7, -3.68], [2.7, -2.12],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.44, z]}>
          <boxGeometry args={[0.1, 0.86, 0.1]} />
          <meshLambertMaterial color={WOOD_DARK} />
        </mesh>
      ))}

      {/* desk edge light strip */}
      <mesh position={[0.2, 1.0, -1.94]}>
        <boxGeometry args={[5.2, 0.015, 0.02]} />
        <meshLambertMaterial color="#04080a" emissive="#ffb454" emissiveIntensity={1.4} />
      </mesh>

      {/* ---------- monitor ---------- */}
      <group>
        <mesh position={[0.7, 1.03, -3.0]}>
          <boxGeometry args={[0.52, 0.05, 0.3]} />
          <meshLambertMaterial color={METAL} />
        </mesh>
        <mesh position={[0.7, 1.26, -3.06]}>
          <boxGeometry args={[0.09, 0.44, 0.09]} />
          <meshLambertMaterial color={METAL} />
        </mesh>
        <mesh position={[0.7, 1.75, -3.1]}>
          <boxGeometry args={[1.72, 1.02, 0.08]} />
          <meshLambertMaterial color="#10141d" />
        </mesh>
        <mesh position={[0.7, 1.75, -3.055]}>
          <planeGeometry args={[1.6, 0.9]} />
          {screenTexture ? (
            <meshBasicMaterial ref={screenMat} map={screenTexture} toneMapped={false} />
          ) : (
            <meshBasicMaterial color="#ffb454" toneMapped={false} />
          )}
        </mesh>
        <BlinkingCursor />
      </group>

      {/* keyboard + mouse */}
      <mesh position={[0.7, 1.0, -2.55]}>
        <boxGeometry args={[1.12, 0.035, 0.34]} />
        <meshLambertMaterial color="#151a26" />
      </mesh>
      <mesh position={[1.45, 1.0, -2.5]}>
        <boxGeometry args={[0.14, 0.035, 0.2]} />
        <meshLambertMaterial color="#1b2230" />
      </mesh>

      {/* ---------- lamp ---------- */}
      <group position={[-1.55, 0, -2.95]}>
        <mesh position={[0, 1.02, 0]}>
          <cylinderGeometry args={[0.17, 0.19, 0.05, 20]} />
          <meshLambertMaterial color={METAL} />
        </mesh>
        <mesh position={[0, 1.4, 0]}>
          <cylinderGeometry args={[0.018, 0.018, 0.75, 12]} />
          <meshLambertMaterial color="#39445c" />
        </mesh>
        <mesh position={[0, 1.78, 0.04]} rotation={[0.75, 0, 0]}>
          <coneGeometry args={[0.17, 0.24, 20, 1, true]} />
          <meshLambertMaterial
            color="#3a2f22"
            emissive="#ffb26b"
            emissiveIntensity={0.5}
            side={THREE.DoubleSide}
          />
        </mesh>
        <pointLight ref={lamp} position={[0, 1.68, 0.16]} intensity={6} distance={4.5} color="#ffb26b" />
      </group>

      {/* mug */}
      <group position={[-0.95, 1.07, -2.52]}>
        <mesh>
          <cylinderGeometry args={[0.085, 0.075, 0.18, 18]} />
          <meshLambertMaterial color="#d9d3c7" />
        </mesh>
        <mesh position={[0.1, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.055, 0.015, 8, 16]} />
          <meshLambertMaterial color="#d9d3c7" />
        </mesh>
      </group>

      {/* ---------- shelf + books ---------- */}
      <mesh position={[-4.9, 1.21, -1.1]}>
        <boxGeometry args={[0.34, 0.06, 3.2]} />
        <meshLambertMaterial color={WOOD_DARK} />
      </mesh>
      <mesh position={[-4.9, 1.91, -1.1]}>
        <boxGeometry args={[0.34, 0.06, 3.2]} />
        <meshLambertMaterial color={WOOD_DARK} />
      </mesh>
      <mesh position={[-5.05, 1.56, -2.68]}>
        <boxGeometry args={[0.04, 0.72, 0.04]} />
        <meshLambertMaterial color="#20263a" />
      </mesh>
      <mesh position={[-5.05, 1.56, 0.48]}>
        <boxGeometry args={[0.04, 0.72, 0.04]} />
        <meshLambertMaterial color="#20263a" />
      </mesh>

      <Books books={books} />
      <Garland />

      {/* ---------- chair ---------- */}
      <group position={[0.7, 0, -1.3]}>
        <mesh position={[0, 0.52, 0]}>
          <boxGeometry args={[0.72, 0.09, 0.72]} />
          <meshLambertMaterial color="#1a2233" />
        </mesh>
        <mesh position={[0, 0.92, 0.32]}>
          <boxGeometry args={[0.72, 0.74, 0.09]} />
          <meshLambertMaterial color="#1a2233" />
        </mesh>
        <mesh position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.055, 0.055, 0.5, 12]} />
          <meshLambertMaterial color="#2b3345" />
        </mesh>
        <mesh position={[0, 0.06, 0]}>
          <cylinderGeometry args={[0.34, 0.3, 0.05, 20]} />
          <meshLambertMaterial color="#161c29" />
        </mesh>
      </group>

      {/* ---------- side table + phone ---------- */}
      <group>
        <mesh position={[2.95, 0.75, -1.4]}>
          <boxGeometry args={[0.58, 0.05, 0.58]} />
          <meshLambertMaterial color={WOOD} />
        </mesh>
        <mesh position={[2.95, 0.36, -1.4]}>
          <boxGeometry args={[0.09, 0.72, 0.09]} />
          <meshLambertMaterial color={WOOD_DARK} />
        </mesh>
        <group position={[2.95, 0.79, -1.4]} rotation={[0, 0.32, 0]}>
          <mesh>
            <boxGeometry args={[0.32, 0.022, 0.6]} />
            <meshLambertMaterial color="#0c1018" />
          </mesh>
          <mesh position={[0, 0.014, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.27, 0.53]} />
            {phoneTexture ? (
              <meshBasicMaterial ref={phoneMat} map={phoneTexture} toneMapped={false} />
            ) : (
              <meshLambertMaterial
                color="#0b0e14"
                emissive="#ffb454"
                emissiveIntensity={0.6}
              />
            )}
          </mesh>
        </group>
      </group>

      {/* ---------- wall clock ---------- */}
      <group position={[2.5, 3.25, -4.13]}>
        <mesh>
          <circleGeometry args={[0.26, 32]} />
          <meshLambertMaterial color="#0e1420" />
        </mesh>
        <mesh position={[0, 0, 0.012]}>
          <ringGeometry args={[0.25, 0.265, 40]} />
          <meshLambertMaterial color="#3b465e" emissive="#ffb454" emissiveIntensity={0.12} />
        </mesh>
        <mesh position={[0.02, 0.07, 0.015]}>
          <boxGeometry args={[0.008, 0.15, 0.004]} />
          <meshLambertMaterial color="#c9d6e0" />
        </mesh>
        <mesh position={[0.07, 0.02, 0.016]} rotation={[0, 0, -1.1]}>
          <boxGeometry args={[0.006, 0.11, 0.004]} />
          <meshLambertMaterial color="#ffb454" emissive="#ffb454" emissiveIntensity={0.4} />
        </mesh>
      </group>

      {/* ---------- plant ---------- */}
      <group position={[-4.3, 0, 1.4]}>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.19, 0.15, 0.44, 18]} />
          <meshLambertMaterial color="#2b2a36" />
        </mesh>
        <mesh position={[0, 0.46, 0]}>
          <cylinderGeometry args={[0.17, 0.17, 0.03, 18]} />
          <meshLambertMaterial color="#12141c" />
        </mesh>
        {[
          [0, 0.78, 0, 0.1, 0.55, 0.3],
          [0.13, 0.72, 0.08, -0.35, 0.6, 0.4],
          [-0.12, 0.74, -0.06, 0.45, 0.62, -0.3],
          [0.04, 0.9, -0.1, 0.1, 0.45, -0.5],
        ].map(([x, y, z, rx, h, rz], i) => (
          <mesh key={i} position={[x, y, z]} rotation={[rx, 0, rz]}>
            <coneGeometry args={[0.11, h, 6]} />
            <meshLambertMaterial color={i % 2 ? '#4f8a4c' : '#35703f'} />
          </mesh>
        ))}
      </group>

      {/* ---------- papers on the desk ---------- */}
      <group position={[-2.15, 1.0, -3.15]} rotation={[0, 0.22, 0]}>
        <mesh>
          <boxGeometry args={[0.42, 0.01, 0.58]} />
          <meshLambertMaterial color="#c8cdd8" />
        </mesh>
        <mesh position={[0.03, 0.012, 0.02]} rotation={[0, -0.12, 0]}>
          <boxGeometry args={[0.42, 0.01, 0.58]} />
          <meshLambertMaterial color="#aeb5c4" />
        </mesh>
        <mesh position={[-0.14, 0.02, 0.16]} rotation={[0, 0.3, 0]}>
          <boxGeometry args={[0.06, 0.008, 0.06]} />
          <meshLambertMaterial color="#e0913a" emissive="#ffb454" emissiveIntensity={0.25} />
        </mesh>
      </group>

      {/* ---------- lights ---------- */}
      <ambientLight intensity={2.4} color="#8492c8" />
      <hemisphereLight args={['#8fa6d0', '#3a2c22', 1.6]} />

      <directionalLight position={[4.5, 7, 5]} intensity={3.2} color="#c3dbff" />
      <pointLight position={[0.7, 1.8, -2.7]} intensity={5} distance={5} color="#ffb454" />

      <Dust />
    </group>
  )
}
