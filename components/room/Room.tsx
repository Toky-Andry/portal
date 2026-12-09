'use client'

import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

/* ---------- helpers ---------- */

function makeScreenTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 640
  canvas.height = 400
  const g = canvas.getContext('2d')
  if (!g) return null

  g.fillStyle = '#04100d'
  g.fillRect(0, 0, 640, 400)

  g.fillStyle = '#071d18'
  g.fillRect(0, 0, 640, 32)
  g.fillStyle = '#0a2e26'
  g.fillRect(0, 33, 640, 1)

  g.font = 'bold 14px monospace'
  g.fillStyle = '#00ffcc'
  g.fillText('~/clickman-portfolio', 14, 22)
  g.fillStyle = '#4a6b62'
  g.fillText('zsh', 560, 22)

  const lines: Array<[string, number, string]> = [
    ['const', 16, '#9b5de5'],
    ['developer', 70, '#00ffcc'],
    ['= {', 148, '#8fa3b8'],
    ['name:', 40, '#7a8aa8'],
    ["'Tokiniaina'", 70, '#ffd93d'],
    ['stack:', 48, '#7a8aa8'],
    ["'React / Node'", 104, '#ffd93d'],
    ['build: (idea) => code', 210, '#00ffcc'],
    ['deploy(portfolio)', 160, '#8fa3b8'],
    ['✓ ready in 1.2s', 130, '#5eead4'],
    ['GET /projects 200', 150, '#7a8aa8'],
    ['GET /contact  200', 150, '#7a8aa8'],
  ]

  let y = 68
  lines.forEach(([text, x, color], i) => {
    g.fillStyle = '#0b231d'
    g.font = '12px monospace'
    g.fillText(String(i + 1).padStart(2, '0'), 10, y)
    g.fillStyle = color
    g.font = '15px monospace'
    g.fillText(text, x, y)
    y += 25
  })

  // soft glow bars, like a live dashboard
  g.fillStyle = 'rgba(0,255,204,0.16)'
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
  bg.addColorStop(0, '#08201b')
  bg.addColorStop(1, '#04100d')
  g.fillStyle = bg
  g.fillRect(0, 0, 288, 576)

  g.fillStyle = '#8fd8c7'
  g.font = '11px monospace'
  g.fillText('9:41', 22, 34)

  g.beginPath()
  g.arc(144, 150, 42, 0, Math.PI * 2)
  g.strokeStyle = 'rgba(0,255,204,0.55)'
  g.lineWidth = 2
  g.stroke()
  g.fillStyle = 'rgba(0,255,204,0.12)'
  g.fill()

  g.textAlign = 'center'
  g.fillStyle = '#f0fbf8'
  g.font = 'bold 20px serif'
  g.fillText('Tokiniaina', 144, 232)

  g.fillStyle = '#7fb3a8'
  g.font = '10px monospace'
  g.fillText('FULLSTACK DEVELOPER', 144, 254)

  g.strokeStyle = 'rgba(0,255,204,0.35)'
  g.lineWidth = 1
  g.strokeRect(66, 288, 156, 34)
  g.fillStyle = '#00ffcc'
  g.font = '9px monospace'
  g.fillText('AVAILABLE · REMOTE', 144, 309)

  g.fillStyle = 'rgba(255,255,255,0.06)'
  g.fillRect(32, 352, 224, 1)

  g.fillStyle = '#9fb8b2'
  g.font = '10px monospace'
  g.fillText('itclickmantoky@gmail.com', 144, 388)
  g.fillText('github.com/Toky-Andry', 144, 412)

  g.fillStyle = '#00ffcc'
  g.fillRect(32, 452, 224, 40)
  g.fillStyle = '#04100d'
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

  g.fillStyle = '#08151a'
  g.fillRect(0, 0, 360, 500)

  g.strokeStyle = 'rgba(0,255,204,0.35)'
  g.lineWidth = 1
  for (let i = 0; i < 7; i++) {
    g.beginPath()
    g.arc(180, 250, 40 + i * 26, 0, Math.PI * 2)
    g.stroke()
  }
  g.fillStyle = '#00ffcc'
  g.beginPath()
  g.arc(180, 250, 6, 0, Math.PI * 2)
  g.fill()

  g.fillStyle = 'rgba(0,255,204,0.5)'
  g.font = '11px monospace'
  g.textAlign = 'center'
  g.fillText('S T A Y   C U R I O U S', 180, 468)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

const WOOD = '#2a2536'
const WOOD_DARK = '#1b1826'
const METAL = '#2b3345'
const WALL = '#0b0d15'

/* ---------- the room ---------- */

export default function Room() {
  const screenTexture = useMemo(makeScreenTexture, [])
  const phoneTexture = useMemo(makePhoneTexture, [])
  const posterTexture = useMemo(makePosterTexture, [])

  useEffect(() => {
    return () => {
      screenTexture?.dispose()
      phoneTexture?.dispose()
      posterTexture?.dispose()
    }
  }, [screenTexture, phoneTexture, posterTexture])

  // Books on the two shelves. Seeded so the layout is always the same.
  const books = useMemo(() => {
    let seed = 7
    const rnd = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    const palette = ['#2f5f55', '#5c4a72', '#8a7a4a', '#7a4a4a', '#3d4f70', '#a8adb8']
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
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[26, 26]} />
        <meshStandardMaterial color="#0a0c13" roughness={0.9} metalness={0.1} />
      </mesh>

      <gridHelper args={[26, 52, '#12312c', '#0d1a1c']} position={[0, 0.012, 0]} />

      {/* back wall */}
      <mesh position={[0, 2.5, -4.2]} receiveShadow>
        <planeGeometry args={[16, 5]} />
        <meshStandardMaterial color={WALL} roughness={1} />
      </mesh>

      {/* left wall */}
      <mesh position={[-5.2, 2.5, -0.2]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[8.4, 5]} />
        <meshStandardMaterial color="#090b12" roughness={1} />
      </mesh>

      {/* window on the back wall */}
      <group position={[3.7, 2.45, -4.14]}>
        <mesh>
          <boxGeometry args={[1.9, 1.5, 0.06]} />
          <meshStandardMaterial color="#0c1220" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0, 0.04]}>
          <planeGeometry args={[1.72, 1.32]} />
          <meshStandardMaterial
            color="#14283f"
            emissive="#27517d"
            emissiveIntensity={0.55}
            roughness={0.35}
          />
        </mesh>
        <mesh position={[0, 0, 0.05]}>
          <boxGeometry args={[0.035, 1.32, 0.02]} />
          <meshStandardMaterial color="#0a0f1a" />
        </mesh>
      </group>

      {/* framed poster */}
      <group position={[-3.0, 2.7, -4.13]}>
        <mesh>
          <boxGeometry args={[1.05, 1.4, 0.05]} />
          <meshStandardMaterial color="#12142a" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <planeGeometry args={[0.9, 1.25]} />
          {posterTexture ? (
            <meshBasicMaterial map={posterTexture} toneMapped={false} />
          ) : (
            <meshStandardMaterial color="#07120f" emissive="#00ffcc" emissiveIntensity={0.2} />
          )}
        </mesh>
      </group>

      {/* rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.4, 0.02, -1.6]}>
        <planeGeometry args={[7.2, 5]} />
        <meshStandardMaterial color="#0b1120" roughness={1} />
      </mesh>

      {/* ---------- desk ---------- */}
      <mesh position={[0.2, 0.92, -2.9]} castShadow receiveShadow>
        <boxGeometry args={[5.4, 0.14, 1.9]} />
        <meshStandardMaterial color={WOOD} roughness={0.65} metalness={0.15} />
      </mesh>
      {[
        [-2.3, -3.68], [-2.3, -2.12], [2.7, -3.68], [2.7, -2.12],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.44, z]} castShadow>
          <boxGeometry args={[0.1, 0.86, 0.1]} />
          <meshStandardMaterial color={WOOD_DARK} roughness={0.8} />
        </mesh>
      ))}

      {/* desk edge light strip */}
      <mesh position={[0.2, 1.0, -1.94]}>
        <boxGeometry args={[5.2, 0.015, 0.02]} />
        <meshStandardMaterial color="#04080a" emissive="#00ffcc" emissiveIntensity={1.4} />
      </mesh>

      {/* ---------- monitor ---------- */}
      <group>
        <mesh position={[0.7, 1.03, -3.0]} castShadow>
          <boxGeometry args={[0.52, 0.05, 0.3]} />
          <meshStandardMaterial color={METAL} metalness={0.6} roughness={0.4} />
        </mesh>
        <mesh position={[0.7, 1.26, -3.06]} castShadow>
          <boxGeometry args={[0.09, 0.44, 0.09]} />
          <meshStandardMaterial color={METAL} metalness={0.6} roughness={0.4} />
        </mesh>
        <mesh position={[0.7, 1.75, -3.1]} castShadow>
          <boxGeometry args={[1.72, 1.02, 0.08]} />
          <meshStandardMaterial color="#10141d" metalness={0.35} roughness={0.5} />
        </mesh>
        <mesh position={[0.7, 1.75, -3.055]}>
          <planeGeometry args={[1.6, 0.9]} />
          {screenTexture ? (
            <meshBasicMaterial map={screenTexture} toneMapped={false} />
          ) : (
            <meshBasicMaterial color="#00ffcc" toneMapped={false} />
          )}
        </mesh>
      </group>

      {/* keyboard + mouse */}
      <mesh position={[0.7, 1.0, -2.55]} castShadow>
        <boxGeometry args={[1.12, 0.035, 0.34]} />
        <meshStandardMaterial color="#151a26" roughness={0.7} />
      </mesh>
      <mesh position={[1.45, 1.0, -2.5]} castShadow>
        <boxGeometry args={[0.14, 0.035, 0.2]} />
        <meshStandardMaterial color="#1b2230" roughness={0.6} />
      </mesh>

      {/* ---------- lamp ---------- */}
      <group position={[-1.55, 0, -2.95]}>
        <mesh position={[0, 1.02, 0]} castShadow>
          <cylinderGeometry args={[0.17, 0.19, 0.05, 20]} />
          <meshStandardMaterial color={METAL} metalness={0.7} roughness={0.35} />
        </mesh>
        <mesh position={[0, 1.4, 0]} castShadow>
          <cylinderGeometry args={[0.018, 0.018, 0.75, 12]} />
          <meshStandardMaterial color="#39445c" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0, 1.78, 0.04]} rotation={[0.75, 0, 0]} castShadow>
          <coneGeometry args={[0.17, 0.24, 20, 1, true]} />
          <meshStandardMaterial
            color="#3a2f22"
            emissive="#ffb26b"
            emissiveIntensity={0.5}
            side={THREE.DoubleSide}
            roughness={0.5}
          />
        </mesh>
        <pointLight position={[0, 1.68, 0.16]} intensity={6} distance={4.5} color="#ffb26b" />
      </group>

      {/* mug */}
      <group position={[-0.95, 1.07, -2.52]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.085, 0.075, 0.18, 18]} />
          <meshStandardMaterial color="#d9d3c7" roughness={0.6} />
        </mesh>
        <mesh position={[0.1, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.055, 0.015, 8, 16]} />
          <meshStandardMaterial color="#d9d3c7" roughness={0.6} />
        </mesh>
      </group>

      {/* ---------- shelf + books ---------- */}
      <mesh position={[-4.9, 1.21, -1.1]} castShadow receiveShadow>
        <boxGeometry args={[0.34, 0.06, 3.2]} />
        <meshStandardMaterial color={WOOD_DARK} roughness={0.8} />
      </mesh>
      <mesh position={[-4.9, 1.91, -1.1]} castShadow receiveShadow>
        <boxGeometry args={[0.34, 0.06, 3.2]} />
        <meshStandardMaterial color={WOOD_DARK} roughness={0.8} />
      </mesh>
      <mesh position={[-5.05, 1.56, -2.68]} castShadow>
        <boxGeometry args={[0.04, 0.72, 0.04]} />
        <meshStandardMaterial color="#20263a" />
      </mesh>
      <mesh position={[-5.05, 1.56, 0.48]} castShadow>
        <boxGeometry args={[0.04, 0.72, 0.04]} />
        <meshStandardMaterial color="#20263a" />
      </mesh>

      {books.map((b, i) => (
        <mesh key={i} position={b.pos} castShadow>
          <boxGeometry args={b.size} />
          <meshStandardMaterial color={b.color} roughness={0.75} />
        </mesh>
      ))}

      {/* ---------- chair ---------- */}
      <group position={[0.7, 0, -1.3]}>
        <mesh position={[0, 0.52, 0]} castShadow>
          <boxGeometry args={[0.72, 0.09, 0.72]} />
          <meshStandardMaterial color="#1a2233" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.92, 0.32]} castShadow>
          <boxGeometry args={[0.72, 0.74, 0.09]} />
          <meshStandardMaterial color="#1a2233" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.055, 0.055, 0.5, 12]} />
          <meshStandardMaterial color="#2b3345" metalness={0.6} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.06, 0]} castShadow>
          <cylinderGeometry args={[0.34, 0.3, 0.05, 20]} />
          <meshStandardMaterial color="#161c29" metalness={0.4} roughness={0.6} />
        </mesh>
      </group>

      {/* ---------- side table + phone ---------- */}
      <group>
        <mesh position={[2.95, 0.75, -1.4]} castShadow receiveShadow>
          <boxGeometry args={[0.58, 0.05, 0.58]} />
          <meshStandardMaterial color={WOOD} roughness={0.7} />
        </mesh>
        <mesh position={[2.95, 0.36, -1.4]} castShadow>
          <boxGeometry args={[0.09, 0.72, 0.09]} />
          <meshStandardMaterial color={WOOD_DARK} />
        </mesh>
        <group position={[2.95, 0.79, -1.4]} rotation={[0, 0.32, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.32, 0.022, 0.6]} />
            <meshStandardMaterial color="#0c1018" metalness={0.5} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.014, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.27, 0.53]} />
            {phoneTexture ? (
              <meshBasicMaterial map={phoneTexture} toneMapped={false} />
            ) : (
              <meshStandardMaterial
                color="#04120f"
                emissive="#00ffcc"
                emissiveIntensity={0.6}
                roughness={0.3}
              />
            )}
          </mesh>
          <pointLight position={[0, 0.22, 0]} intensity={1.6} distance={1.4} color="#00ffcc" />
        </group>
      </group>

      {/* ---------- lights ---------- */}
      <ambientLight intensity={0.75} color="#7d8cc2" />
      <hemisphereLight args={['#2a3c5c', '#05060a', 0.8]} />

      <directionalLight
        position={[4.5, 7, 5]}
        intensity={1.9}
        color="#c3dbff"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0005}
      >
        <orthographicCamera attach="shadow-camera" args={[-10, 10, 10, -10, 0.5, 30]} />
      </directionalLight>

      <pointLight position={[0.7, 1.8, -2.7]} intensity={5} distance={5} color="#00ffcc" />
      <pointLight position={[2.6, 2.2, 1.5]} intensity={2.2} distance={9} color="#9b5de5" />
    </group>
  )
}
