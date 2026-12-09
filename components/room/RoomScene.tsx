'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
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
  const { camera, size } = useThree()
  const pointer = useRef({ x: 0, y: 0 })
  const reduceMotion = useRef(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    reduceMotion.current = media.matches
    const onMedia = () => { reduceMotion.current = media.matches }
    media.addEventListener('change', onMedia)

    const onMove = (e: PointerEvent) => {
      pointer.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      }
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      media.removeEventListener('change', onMedia)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  useFrame((state, delta) => {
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

    // slow breathing, so the room is never fully still
    const t = state.clock.elapsedTime
    targetPos.y += Math.sin(t * 0.32) * 0.025
    targetPos.x += Math.cos(t * 0.24) * 0.02

    const k = reduceMotion.current ? 1 : 1 - Math.pow(0.0015, Math.min(delta, 0.1))
    camera.position.lerp(targetPos, k)
    currentLook.lerp(targetLook, k)
    camera.lookAt(currentLook)
  })

  return null
}

export default function RoomScene({ onReady }: { onReady?: () => void }) {
  // Old phone or weak machine: fewer pixels, no shadows.
  const lowPower = useMemo(() => {
    if (typeof window === 'undefined') return false
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const cores = navigator.hardwareConcurrency || 8
    return coarse || cores <= 4
  }, [])

  const dpr = useMemo<[number, number]>(() => [1, lowPower ? 1.25 : 1.5], [lowPower])

  // Stop the render loop when the tab is in the background.
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const onVisibility = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  return (
    <Canvas
      shadows={!lowPower}
      dpr={dpr}
      frameloop={visible ? 'always' : 'never'}
      gl={{ antialias: !lowPower, powerPreference: lowPower ? 'default' : 'high-performance' }}
      camera={{ position: [1.6, 3.5, 8.2], fov: 46, near: 0.1, far: 60 }}
      onCreated={({ gl }) => {
        // Nothing in the room moves, so the shadow maps are computed once.
        gl.shadowMap.autoUpdate = true
        gl.shadowMap.needsUpdate = true
        window.setTimeout(() => {
          gl.shadowMap.autoUpdate = false
        }, 1200)
        onReady?.()
      }}
    >
      <color attach="background" args={['#05060a']} />
      <fog attach="fog" args={['#05060a', 9, 26]} />
      <CameraRig />
      <Room />
    </Canvas>
  )
}
