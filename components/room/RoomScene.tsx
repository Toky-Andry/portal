'use client'

import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import Room from './Room'
import { STOPS, scrollP, smoothstep } from './config'

const posA = new THREE.Vector3()
const posB = new THREE.Vector3()
const lookA = new THREE.Vector3()
const lookB = new THREE.Vector3()
const targetPos = new THREE.Vector3()
const targetLook = new THREE.Vector3()
const currentLook = new THREE.Vector3(0, 1.45, -2.6)

function CameraRig() {
  const { camera, size, invalidate, setDpr } = useThree()
  const perf = useRef({ frames: 0, time: 0, low: false })
  const pointer = useRef({ x: 0, y: 0 })
  const reduceMotion = useRef(false)
  const moved = useRef(true)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    reduceMotion.current = media.matches
    const onMedia = () => { reduceMotion.current = media.matches }
    media.addEventListener('change', onMedia)

    // Pointer parallax is skipped on small screens: the 3D is mostly hidden.
    const onMove = (e: PointerEvent) => {
      pointer.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      }
      moved.current = true
      invalidate()
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    // A scroll moves the camera, so ask for new frames.
    const onScroll = () => {
      moved.current = true
      invalidate()
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      media.removeEventListener('change', onMedia)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [invalidate])

  useFrame((state, delta) => {
    // Slow machine: after 30 moving frames under ~40 fps, draw fewer pixels.
    const m = perf.current
    if (!m.low && delta < 0.1) {
      m.frames += 1
      m.time += delta
      if (m.frames === 30) {
        if (m.time / m.frames > 0.025) {
          m.low = true
          setDpr(0.6)
        }
        m.frames = 0
        m.time = 0
      }
    }

    const last = STOPS.length - 1
    const p = Math.max(0, Math.min(last, scrollP.value))
    const i = Math.min(Math.floor(p), last)
    const j = Math.min(i + 1, last)
    const f = smoothstep(p - i)

    posA.fromArray(STOPS[i].pos)
    posB.fromArray(STOPS[j].pos)
    lookA.fromArray(STOPS[i].look)
    lookB.fromArray(STOPS[j].look)

    targetPos.lerpVectors(posA, posB, f)
    targetLook.lerpVectors(lookA, lookB, f)

    // On narrow screens the content panel sits at the bottom:
    // aim a little lower so the object shows above it.
    if (size.width < 1024 && p > 0.15) targetLook.y -= 0.5

    // small mouse parallax
    targetPos.x += pointer.current.x * 0.16
    targetPos.y -= pointer.current.y * 0.1

    const k = reduceMotion.current ? 1 : 1 - Math.pow(0.0015, Math.min(delta, 0.1))
    camera.position.lerp(targetPos, k)
    currentLook.lerp(targetLook, k)
    camera.lookAt(currentLook)

    const settled =
      camera.position.distanceToSquared(targetPos) < 0.00002 &&
      currentLook.distanceToSquared(targetLook) < 0.00002

    if (settled && !moved.current) {
      // Nothing moves now: ask for the next frame only on scroll or pointer move.
      return false
    }
    moved.current = false
    invalidate()
  })

  return null
}

export default function RoomScene({ onReady }: { onReady?: () => void }) {
  // Fewer pixels than a full screen: the room is dark and soft, the loss is small.
  const dpr = useMemo<[number, number]>(() => [0.75, 1], [])

  return (
    <Canvas
      dpr={dpr}
      frameloop="demand"
      gl={{ antialias: false, stencil: false }}
      camera={{ position: [1.6, 3.5, 8.2], fov: 46, near: 0.1, far: 60 }}
      onCreated={({ invalidate }) => {
        invalidate()
        // Wait for two frames: the room is drawn, then the veil can fade out.
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            invalidate()
            onReady?.()
          })
        })
      }}
    >
      <color attach="background" args={['#0b0e14']} />
      <fog attach="fog" args={['#0b0e14', 9, 26]} />
      <CameraRig />
      <Room />
    </Canvas>
  )
}
