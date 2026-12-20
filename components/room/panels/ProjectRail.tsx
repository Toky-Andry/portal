'use client'

import { useEffect, useRef, useState } from 'react'
import { body, display, mono, TAG_STYLE } from '../ui'
import { ArrowUpRightIcon, ChevronLeftIcon, ChevronRightIcon, GlobeIcon } from '../icons'

type RailProject = {
  id: string
  title: string
  category: string
  color: string
  description: string
  tags: readonly string[]
  images: readonly string[]
  live?: string | null
  cover?: string | null
  inProgress: boolean
  confidential: boolean
}

export default function ProjectRail({
  projects,
  fr,
  onOpen,
}: {
  projects: readonly RailProject[]
  fr: boolean
  onOpen: (project: RailProject) => void
}) {
  const railRef = useRef<HTMLDivElement>(null)
  const drag = useRef({ active: false, x: 0, left: 0, moved: 0 })
  const skipClick = useRef(false)
  const [state, setState] = useState({ start: true, end: false, progress: 0 })

  const read = () => {
    const el = railRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setState({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft >= max - 4,
      progress: max > 0 ? el.scrollLeft / max : 0,
    })
  }

  useEffect(() => {
    read()
    const onResize = () => read()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const move = (dir: 1 | -1) => {
    const el = railRef.current
    if (!el) return
    const card = el.querySelector('.cf-slide') as HTMLElement | null
    const step = card ? card.offsetWidth + 14 : el.clientWidth * 0.8
    el.scrollBy({ left: dir * step, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = railRef.current
    if (!el || e.button !== 0 || e.pointerType === 'touch') return
    skipClick.current = false
    drag.current = { active: true, x: e.clientX, left: el.scrollLeft, moved: 0 }
    el.style.scrollSnapType = 'none'
    el.style.scrollBehavior = 'auto'
    el.style.cursor = 'grabbing'
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = railRef.current
    if (!el || !drag.current.active) return
    const dx = e.clientX - drag.current.x
    drag.current.moved = Math.max(drag.current.moved, Math.abs(dx))
    if (drag.current.moved > 6) {
      el.setPointerCapture(e.pointerId)
      el.scrollLeft = drag.current.left - dx
    }
  }

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = railRef.current
    if (!el || !drag.current.active) return
    drag.current.active = false
    el.style.scrollSnapType = ''
    el.style.scrollBehavior = ''
    el.style.cursor = ''
    if (drag.current.moved > 6) {
      skipClick.current = true
      window.setTimeout(() => { skipClick.current = false }, 0)
    }
    if (el.hasPointerCapture?.(e.pointerId)) el.releasePointerCapture(e.pointerId)
    read()
  }

  return (
    <div onClickCapture={e => { if (skipClick.current) { e.stopPropagation(); e.preventDefault(); skipClick.current = false } }}>
      <div className="mb-2 flex items-center justify-between gap-3">
        <span style={{ ...mono, fontSize: 11, color: 'var(--secondary)', letterSpacing: '0.14em' }}>
          {fr ? 'GLISSE POUR TOUT VOIR' : 'SWIPE TO SEE ALL'}
        </span>
        <div className="flex gap-1.5">
          <button
            onClick={() => move(-1)}
            disabled={state.start}
            aria-label={fr ? 'Projets précédents' : 'Previous projects'}
            className="cf-arrow flex h-7 w-7 items-center justify-center"
          >
            <ChevronLeftIcon size={13} />
          </button>
          <button
            onClick={() => move(1)}
            disabled={state.end}
            aria-label={fr ? 'Projets suivants' : 'Next projects'}
            className="cf-arrow flex h-7 w-7 items-center justify-center"
          >
            <ChevronRightIcon size={13} />
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        onScroll={read}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onDragStart={e => e.preventDefault()}
        className="cf-rail no-bar flex cursor-grab gap-3.5 overflow-x-auto pb-2"
        style={{ touchAction: 'pan-x pan-y' }}
      >
        {projects.map((project, i) => {
          const extra = project.tags.length - 3
          return (
            <article
              key={project.id}
              onClick={() => onOpen(project)}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onOpen(project)
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`${project.title} — ${fr ? 'Détails' : 'Details'}`}
              className="cf-slide group relative flex w-[84%] shrink-0 cursor-pointer select-none flex-col overflow-hidden sm:w-[50%] lg:w-[64%]"
              style={{
                minHeight: 292,
                borderRadius: 14,
                background: '#111111',
                boxShadow: 'inset 0 0 0 1px rgba(var(--rgb),0.08)',
              }}
            >
              {/* visual background */}
              <div className="cf-slide-bg absolute inset-0" aria-hidden>
                {project.cover || project.images[0] ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={(project.cover ?? project.images[0]) as string}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="h-full w-full object-cover"
                    style={{ opacity: 0.6, objectPosition: project.cover ? 'center' : 'top center' }}
                  />
                ) : (
                  <div
                    className="h-full w-full"
                    style={{
                      background: `radial-gradient(120% 95% at 12% 0%, ${project.color}3d, transparent 62%), radial-gradient(90% 80% at 100% 100%, ${project.color}26, transparent 60%), linear-gradient(160deg, #111111, #111111)`,
                    }}
                  />
                )}
                <span
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(7,7,7,0.97) 12%, rgba(7,7,7,0.72) 46%, rgba(7,7,7,0.18) 78%, transparent 100%)',
                  }}
                />
                <span
                  className="absolute right-3 top-1"
                  style={{
                    ...display,
                    fontSize: '3.6rem',
                    lineHeight: 1,
                    color: project.color,
                    opacity: 0.16,
                  }}
                >
                  {project.id}
                </span>
                <span
                  className="absolute left-0 top-0 h-[2px] w-full"
                  style={{ background: `linear-gradient(90deg, ${project.color}, transparent 70%)`, opacity: 0.75 }}
                />
              </div>

              {/* content */}
              <div className="relative mt-auto flex flex-col gap-2 p-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className="inline-flex items-center gap-1"
                    style={{
                      ...mono,
                      fontSize: 11,
                      padding: '3px 8px',
                      borderRadius: 999,
                      color: project.color,
                      background: `${project.color}1a`,
                      boxShadow: `inset 0 0 0 1px ${project.color}3d`,
                    }}
                  >
                    {project.category}
                  </span>
                  {project.inProgress && (
                    <span style={{ ...mono, fontSize: 11, color: 'var(--ink)' }}>
                      {fr ? 'En cours' : 'In progress'}
                    </span>
                  )}
                  {project.confidential && (
                    <span style={{ ...mono, fontSize: 11, color: 'var(--secondary)' }}>NDA</span>
                  )}
                </div>

                <h3 style={{ ...display, fontSize: '1.15rem', lineHeight: 1.2 }}>{project.title}</h3>

                <p
                  style={{
                    ...body,
                    fontSize: '0.72rem',
                    lineHeight: 1.55,
                    color: 'var(--secondary)',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical' as const,
                    overflow: 'hidden',
                  }}
                >
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1">
                  {project.tags.slice(0, 3).map(tag => (
                    <span key={tag} style={{ ...TAG_STYLE, fontSize: 11, padding: '2px 6px' }}>
                      {tag}
                    </span>
                  ))}
                  {extra > 0 && (
                    <span style={{ ...TAG_STYLE, fontSize: 11, padding: '2px 6px', color: project.color, borderColor: `${project.color}33` }}>
                      +{extra}
                    </span>
                  )}
                </div>

                <div className="mt-1 flex items-center justify-between gap-2">
                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={e => e.stopPropagation()}
                      className="inline-flex items-center gap-1"
                      style={{ ...mono, fontSize: 11, color: 'var(--ink)' }}
                    >
                      <GlobeIcon size={10} />
                      {fr ? 'En ligne' : 'Live'}
                    </a>
                  ) : (
                    <span />
                  )}
                  <span
                    className="inline-flex items-center gap-1 transition-transform duration-300 group-hover:translate-x-0.5"
                    style={{ ...mono, fontSize: 11, color: project.color, whiteSpace: 'nowrap' }}
                  >
                    {fr ? 'Détails' : 'Details'}
                    <ArrowUpRightIcon size={10} />
                  </span>
                </div>
              </div>

              <span
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                style={{ boxShadow: `inset 0 0 0 1px ${project.color}77, 0 18px 40px rgba(0,0,0,0.45)`, borderRadius: 14 }}
                aria-hidden
              />
            </article>
          )
        })}
      </div>

      <div className="mt-1 h-px w-full overflow-hidden" style={{ background: 'rgba(var(--rgb),0.07)' }}>
        <div
          className="h-full"
          style={{
            width: `${Math.max(12, state.progress * 100)}%`,
            background: 'linear-gradient(90deg, var(--ink), var(--ink))',
            transition: 'width .2s linear',
            opacity: 0.7,
          }}
        />
      </div>
    </div>
  )
}
