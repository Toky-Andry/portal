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
  const [webgl, setWebgl] = useState(false)
  const [flat, setFlat] = useState(false)
  const [ready, setReady] = useState(false)
  const [veilGone, setVeilGone] = useState(false)
  const readyRef = useRef(false)

  const markReady = useCallback(() => {
    if (readyRef.current) return
    readyRef.current = true
    setReady(true)
    window.setTimeout(() => setVeilGone(true), 750)
  }, [])

  // Safety net: never keep the loading veil for more than 5 seconds.
  useEffect(() => {
    const timer = window.setTimeout(markReady, 5000)
    return () => window.clearTimeout(timer)
  }, [markReady])

  // Keep the page language in sync with the toggle.
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  // Old phone, save-data or no WebGL: keep the content, drop the 3D.
  useEffect(() => {
    try {
      const coarse = window.matchMedia('(pointer: coarse)').matches
      const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
      const weak = coarse || conn?.saveData === true
      const canvas = document.createElement('canvas')
      const ok = !weak && !!(canvas.getContext('webgl2') || canvas.getContext('webgl'))
      setWebgl(ok)
      setFlat(!ok)
      if (!ok) markReady()
    } catch {
      setWebgl(false)
      setFlat(true)
      markReady()
    }
  }, [markReady])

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
      {/* fixed background: 3D room if the device can handle it, else gradient */}
      <div
        className="fixed inset-0 z-0"
        style={{ background: 'radial-gradient(ellipse at 50% 30%, #12283c 0%, #080b12 55%, #05060a 100%)' }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 22% 58%, rgba(0,255,204,0.10), transparent 45%), radial-gradient(circle at 72% 42%, rgba(155,93,229,0.10), transparent 45%)',
          }}
        />
        {flat && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/room-poster.svg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-70" />
        )}
        {webgl && <RoomScene onReady={markReady} />}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 45%, rgba(5,6,10,0) 35%, rgba(5,6,10,0.55) 100%)',
          }}
        />
      </div>

      {/* loading veil: blurred content until the 3D scene is ready */}
      {!veilGone && (
        <div
          aria-hidden
          className={`pointer-events-none fixed inset-0 z-30 flex items-center justify-center transition-opacity duration-700 ${
            ready ? 'opacity-0' : 'opacity-100'
          }`}
          style={{
            background: 'rgba(5,6,10,0.92)',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              letterSpacing: '0.4em',
              textTransform: 'uppercase',
              color: '#00ffcc',
            }}
          >
            {lang === 'fr' ? 'Ouverture de la chambre' : 'Opening the room'}
          </span>
        </div>
      )}

      {/* content, one panel per stop */}
      <div className="relative z-10">
        {STOPS.map((stop, i) => (
          <section
            key={stop.id}
            id={stop.id}
            data-stop={i}
            className="stop-section relative flex w-full items-end justify-center px-4 pb-6 pt-20 sm:px-8 sm:pt-24 lg:items-center lg:pb-10"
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
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.2em', color: '#00ffcc' }}>
          {String(active + 1).padStart(2, '0')}
        </span>
        <span className="h-px w-6" style={{ background: 'rgba(255,255,255,0.22)' }} />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.16em', color: '#7f8aa8' }}>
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
              style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: active === i ? '#00ffcc' : '#8a90ad' }}
            >
              {stop.label[lang === 'fr' ? 0 : 1]}
            </span>
            <span
              className="block h-1.5 w-1.5"
              style={{
                background: active === i ? '#00ffcc' : 'rgba(255,255,255,0.28)',
                boxShadow: active === i ? '0 0 10px #00ffcc' : 'none',
                transition: 'background 0.3s',
              }}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
