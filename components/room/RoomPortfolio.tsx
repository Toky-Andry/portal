'use client'

import dynamic from 'next/dynamic'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useLangStore } from '@/store/useLangStore'
import { STOPS, scrollP } from './config'
import HeroPanel from './panels/HeroPanel'
import ProjectsPanel from './panels/ProjectsPanel'
import JourneyPanel from './panels/JourneyPanel'
import PersonalPanel from './panels/PersonalPanel'
import ContactPanel from './panels/ContactPanel'

const RoomScene = dynamic(() => import('./RoomScene'), { ssr: false })

export default function RoomPortfolio() {
  const { lang } = useLangStore()
  const [active, setActive] = useState(0)
  const [ready, setReady] = useState(false)
  const [webgl, setWebgl] = useState(true)

  // Keep the page language in sync with the toggle.
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  const readyRef = useRef(false)
  const progressRef = useRef<HTMLDivElement>(null)

  const markReady = useCallback(() => {
    if (readyRef.current) return
    readyRef.current = true
    setReady(true)
  }, [])

  // If WebGL never starts, do not block the page.
  useEffect(() => {
    const timer = window.setTimeout(markReady, 4000)
    return () => window.clearTimeout(timer)
  }, [markReady])

  // Old PC or old phone without WebGL: keep the content, drop the 3D.
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas')
      const ok = !!(canvas.getContext('webgl2') || canvas.getContext('webgl'))
      setWebgl(ok)
      if (!ok) markReady()
    } catch {
      setWebgl(false)
      markReady()
    }
  }, [markReady])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => {
    let raf = 0
    let stepHeight = window.innerHeight || 1

    const measure = () => {
      const first = document.querySelector<HTMLElement>('[data-stop="0"]')
      stepHeight = first?.offsetHeight || window.innerHeight || 1
    }

    const update = () => {
      raf = 0
      const p = Math.max(0, Math.min(STOPS.length - 1, window.scrollY / stepHeight))
      scrollP.value = p
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${p / (STOPS.length - 1)})`
      }
      const index = Math.max(0, Math.min(STOPS.length - 1, Math.round(p)))
      setActive(prev => (prev === index ? prev : index))
    }

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update)
    }

    const onResize = () => {
      measure()
      onScroll()
    }

    measure()
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [])

  const goTo = (index: number) => {
    const sections = document.querySelectorAll<HTMLElement>('[data-stop]')
    sections[index]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="relative">
      {/* scroll progress */}
      <div
        ref={progressRef}
        className="pointer-events-none fixed left-0 top-0 z-[60] h-[2px] w-full origin-left"
        style={{ background: 'linear-gradient(90deg, #00ffcc, #9b5de5)', transform: 'scaleX(0)' }}
      />
      {/* fixed 3D layer */}
      <div
        className="fixed inset-0 z-0"
        style={{ background: 'radial-gradient(ellipse at 50% 32%, #0e2030 0%, #05060a 68%)' }}
      >
        {webgl ? (
          <RoomScene onReady={markReady} />
        ) : (
          <div
            className="absolute inset-0"
            style={{ background: 'radial-gradient(ellipse at 50% 30%, #16324a 0%, #080b12 55%, #05060a 100%)' }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 22% 58%, rgba(0,255,204,0.12), transparent 45%), radial-gradient(circle at 72% 42%, rgba(155,93,229,0.12), transparent 45%)',
              }}
            />
          </div>
        )}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 45%, rgba(5,6,10,0) 35%, rgba(5,6,10,0.55) 100%)',
          }}
        />
      </div>

      {/* loading veil */}
      <div
        className={`pointer-events-none fixed inset-0 z-30 flex items-center justify-center transition-opacity duration-700 ${
          ready ? 'opacity-0' : 'opacity-100'
        }`}
        style={{ background: '#05060a' }}
      >
        <span style={{ fontFamily: 'Space Mono, monospace', fontSize: 10, letterSpacing: '0.4em', textTransform: 'uppercase', color: '#00ffcc' }}>
          {lang === 'fr' ? 'Ouverture de la chambre' : 'Opening the room'}
        </span>
      </div>

      {/* content, one panel per camera stop */}
      <div className="relative z-10">
        {STOPS.map((stop, i) => (
          <section
            key={stop.id}
            id={stop.id}
            data-stop={i}
            className="stop-section relative flex w-full items-end justify-center px-4 pb-8 pt-24 sm:px-8 lg:items-center lg:pb-20"
          >
            {i === 0 && (
              <div
                className="pointer-events-none absolute inset-0 -z-10"
                style={{
                  background:
                    'linear-gradient(to bottom, rgba(4,5,9,0) 22%, rgba(4,5,9,0.45) 48%, rgba(4,5,9,0.88) 88%)',
                }}
              />
            )}
            <div className="mx-auto flex w-full max-w-[1180px] items-end lg:items-center">
              <div
                className={`w-full lg:max-w-[560px] ${
                  stop.side === 'right' ? 'lg:ml-auto' : stop.side === 'center' ? 'mx-auto' : ''
                }`}
              >
                {i === 0 && <HeroPanel lang={lang} active={active === i} />}
                {i === 1 && <ProjectsPanel lang={lang} active={active === i} />}
                {i === 2 && <JourneyPanel lang={lang} active={active === i} />}
                {i === 3 && <PersonalPanel lang={lang} active={active === i} />}
                {i === 4 && <ContactPanel lang={lang} active={active === i} />}
              </div>
            </div>
            {i === 2 && <span id="skills" className="absolute left-0 top-0" aria-hidden />}
          </section>
        ))}
      </div>

      {/* stop counter */}
      <div className="pointer-events-none fixed bottom-5 left-5 z-40 hidden items-center gap-2 md:flex">
        <span style={{ fontFamily: 'Space Mono, monospace', fontSize: 9, letterSpacing: '0.2em', color: '#00ffcc' }}>
          {String(active + 1).padStart(2, '0')}
        </span>
        <span className="h-px w-6" style={{ background: 'rgba(255,255,255,0.22)' }} />
        <span style={{ fontFamily: 'Space Mono, monospace', fontSize: 9, letterSpacing: '0.16em', color: '#7f8aa8' }}>
          {String(STOPS.length).padStart(2, '0')} · {STOPS[active].label[lang === 'fr' ? 0 : 1]}
        </span>
      </div>

      {/* stop navigation */}
      <div className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 md:flex">
        {STOPS.map((stop, i) => (
          <button
            key={stop.id}
            onClick={() => goTo(i)}
            aria-label={stop.label[lang === 'fr' ? 0 : 1]}
            className="group flex items-center gap-2"
          >
            <span
              className="opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ fontFamily: 'Space Mono, monospace', fontSize: 8, letterSpacing: '0.16em', textTransform: 'uppercase', color: active === i ? '#00ffcc' : '#8a90ad' }}
            >
              {stop.label[lang === 'fr' ? 0 : 1]}
            </span>
            <span
              className="block h-1.5 w-1.5"
              style={{
                background: active === i ? '#00ffcc' : 'rgba(255,255,255,0.28)',
                boxShadow: active === i ? '0 0 10px #00ffcc' : 'none',
                transition: 'all 0.3s',
              }}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
