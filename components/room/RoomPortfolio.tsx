'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import Navbar from '../ui/Navbar'
import { useLangStore } from '@/store/useLangStore'
import { STOPS, scrollP } from './config'
import Guide from './Guide'
import HeroPanel from './panels/HeroPanel'
import ServicesPanel from './panels/ServicesPanel'
import ProjectsPanel from './panels/ProjectsPanel'
import JourneyPanel, { SkillsPanel } from './panels/JourneyPanel'
import PersonalPanel from './panels/PersonalPanel'
import ContactPanel from './panels/ContactPanel'

const RoomScene = dynamic(() => import('./RoomScene'), {
  ssr: false,
})
const panels = [
  HeroPanel,
  ServicesPanel,
  ProjectsPanel,
  JourneyPanel,
  SkillsPanel,
  PersonalPanel,
  ContactPanel,
]

export default function RoomPortfolio() {
  const { lang } = useLangStore()
  const [active, setActive] = useState(0)
  const [projectId, setProjectId] = useState<string | null>(null)
  const [live, setLive] = useState(false)
  const orbit = useRef<HTMLDivElement>(null)
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    const check = () =>
      setLive(!motion.matches && !connection?.saveData && 'WebGL2RenderingContext' in window)
    check()
    motion.addEventListener('change', check)

    // Only remeasure when layout changes. The scroll handler reads cached
    // section positions, even when fonts load or a service expands.
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-stop]'))
    let anchors: number[] = []
    let frame = 0
    let lastOpacity = -1
    let lastBreakup = -1
    let docked = false
    const portrait = matchMedia('(max-width: 760px) and (orientation: portrait)')
    const update = () => {
      frame = 0
      const y = Math.max(0, window.scrollY)
      orbit.current?.parentElement?.toggleAttribute('data-scrolled', y > 20)
      let i = 0
      while (i + 1 < anchors.length && anchors[i + 1] <= y) i++
      const next = anchors[i + 1]
      const fraction = next === undefined ? 0 : (y - anchors[i]) / (next - anchors[i])
      scrollP.value = i + fraction
      setActive(i + (next !== undefined && next - y < window.innerHeight * 0.4 ? 1 : 0))
      const height = window.innerHeight
      const mobile = portrait.matches && !motion.matches
      const shouldDock = mobile && y >= anchors[1] && y < anchors[3]
      if (shouldDock !== docked) {
        orbit.current?.toggleAttribute('data-docked', shouldDock)
        docked = shouldDock
      }
      // Both the 3D pieces and the scene opacity follow the same scroll position.
      const entry = (y + height * (mobile ? 0.93 : 1) - anchors[2]) / (height * 0.32)
      const breakup = y < anchors[2] && !motion.matches ? Math.min(1, Math.max(0, entry)) : 0
      scrollP.breakup = breakup
      if (breakup !== lastBreakup) {
        orbit.current?.style.setProperty('--breakup', String(breakup))
        lastBreakup = breakup
      }
      const fadeIn = Math.max(0, (anchors[3] - y) / (height * 0.24))
      const fadeOut = Math.max(0, (entry - 0.2) / 0.8)
      const opacity = 1 - Math.min(1, fadeOut, fadeIn)
      if (opacity !== lastOpacity) {
        orbit.current?.style.setProperty('--scene-opacity', String(opacity))
        orbit.current?.toggleAttribute('data-obscured', opacity === 0)
        lastOpacity = opacity
      }
      const travel = Math.max(0, Math.min(1, (y / window.innerHeight - 0.24) / 0.74))
      orbit.current?.style.setProperty('--travel', String(travel * travel * (3 - 2 * travel)))
    }
    const measure = () => {
      const end = document.documentElement.scrollHeight - window.innerHeight
      anchors = sections.map((el) => Math.min(end, el.offsetTop))
      orbit.current?.style.setProperty('--dock-top', `${anchors[2] - 107}px`)
      schedule()
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const observer = new ResizeObserver(measure)
    sections.forEach((el) => observer.observe(el))
    measure()
    // Realign a direct section URL after the local fonts settle, unless
    // the visitor has started navigating or restored a history entry.
    const hash = location.hash
    const target = sections.find((el) => '#' + el.id === hash)
    const inputs = new AbortController()
    const cancel = () => inputs.abort()
    for (const event of ['pointerdown', 'wheel', 'touchstart', 'keydown']) {
      window.addEventListener(event, cancel, { passive: true, signal: inputs.signal })
    }
    const navigation = performance.getEntriesByType('navigation')[0] as
      | PerformanceNavigationTiming
      | undefined
    document.fonts.ready.then(() => {
      if (!inputs.signal.aborted && target && hash === location.hash && navigation?.type === 'navigate') {
        window.scrollTo({ top: target.offsetTop, behavior: 'instant' })
      }
      document.documentElement.setAttribute('data-scroll-ready', '')
      cancel()
    })
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)
    motion.addEventListener('change', measure)
    return () => {
      motion.removeEventListener('change', check)
      motion.removeEventListener('change', measure)
      cancel()
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
      cancelAnimationFrame(frame)
    }
  }, [])
  return (
    <div className={active ? 'exploring' : ''}>
      <Navbar active={active} />

      <div className="orbit" ref={orbit} data-covered={!!projectId}>
        {live && <RoomScene />}
        <div className="still" aria-hidden />
        <Guide lang={lang} />
      </div>
      {STOPS.map(({ id }, i) => {
        const Panel = panels[i]
        return (
          <section className="stop-section" key={id} id={id} data-stop={i}>
            <div className="copy">
              <Panel lang={lang} active={active === i} projectId={projectId} onProject={setProjectId} />
            </div>
          </section>
        )
      })}
    </div>
  )
}
