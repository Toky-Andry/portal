import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRightIcon, LockIcon } from '../icons'

type RailProject = {
  id: string
  title: string
  category: string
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
  const list = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const project = projects[index]
  const image = project.cover ?? project.images[0]

  useEffect(() => {
    const rows = Array.from(list.current!.children)
    // Watch a narrow strip across the viewport. No layout reads on scroll.
    let observer: IntersectionObserver
    const measure = () => {
      observer?.disconnect()
      const first = rows[0].getBoundingClientRect()
      const top = rows[0].closest('section')!.getBoundingClientRect().top
      const y = Math.round(Math.min(innerHeight * 0.8, first.top - top + first.height * 0.42))
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries.find((item) => item.isIntersecting)
          if (entry) setIndex(rows.indexOf(entry.target))
        },
        { rootMargin: `-${y}px 0px -${innerHeight - y - 3}px 0px` },
      )
      rows.forEach((row) => observer.observe(row))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  return (
    <div className="work-index">
      <div className="work-stage">
        <button
          className="work-screen"
          aria-haspopup="dialog"
          aria-label={project.title}
          onClick={() => onOpen(project)}
        >
          {image && (
            <Image
              src={image}
              alt=""
              fill
              unoptimized
              sizes="(max-width:799px) 92vw, 45vw"
              onLoad={(event) => {
                if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
                  event.currentTarget.animate([{ transform: 'scale(1.035)' }, { transform: 'scale(1)' }], {
                    duration: 320,
                    easing: 'ease-out',
                  })
              }}
            />
          )}
          <span className="open-case">
            {fr ? 'Voir le projet' : 'Open project'} <ArrowUpRightIcon size={17} />
          </span>
        </button>
        <div className="work-caption">
          <strong>{project.title.split(' — ')[0]}</strong>
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer">
              {fr ? 'Site en ligne' : 'Live site'} <ArrowUpRightIcon size={16} />
            </a>
          )}
          {project.confidential && (
            <span>
              <LockIcon /> NDA
            </span>
          )}
          <small>
            {index + 1} / {projects.length}
          </small>
        </div>
        <p>{project.tags.slice(0, 4).join(' · ')}</p>
      </div>
      <div ref={list} className="work-list">
        {projects.map((item, i) => {
          const [title, detail] = item.title.split(' — ')
          return (
            <button
              key={item.id}
              className="work-row"
              aria-haspopup="dialog"
              data-selected={i === index}
              onPointerMove={(event) => {
                if (event.pointerType === 'mouse' && i !== index) setIndex(i)
              }}
              onFocus={() => setIndex(i)}
              onClick={() => onOpen(item)}
            >
              <span className="work-name">{title}</span>
              <span className="work-type">
                {detail || item.category}
                {item.inProgress && (fr ? ' · En cours' : ' · In progress')}
                {item.confidential && ' · NDA'}
              </span>
              <ArrowUpRightIcon size={26} />
            </button>
          )
        })}
      </div>
    </div>
  )
}
