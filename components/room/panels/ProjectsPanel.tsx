'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { T } from '@/lib/translations'
import type { Lang } from '@/store/useLangStore'
import { body, display, mono, TAG_STYLE } from '../ui'
import ProjectRail from './ProjectRail'
import {
  ArrowUpRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  GitHubIcon,
  GitLabIcon,
  GlobeIcon,
  ImageIcon,
  LockIcon,
} from '../icons'

type Project = {
  id: string
  title: string
  category: string
  color: string
  description: string
  tags: readonly string[]
  images: readonly string[]
  github: string | null
  gitlab: string | null
  live?: string | null
  logo?: string | null
  cover?: string | null
  inProgress: boolean
  confidential: boolean
}

const studies: Record<string, { fr: string[]; en: string[] }> = {
  '10': {
    fr: [
      'Repérer les anomalies sur plusieurs serveurs.',
      'Un agent Node.js relève les métriques. Fastify et un service Python traitent les mesures et les alertes.',
      'Le prototype réunit courbes de charge, incidents et vue 3D des serveurs. Le développement continue.',
    ],
    en: [
      'Spot unusual activity across servers.',
      'A Node.js agent collects metrics. Fastify and a Python service process readings and alerts.',
      'The working prototype combines load charts, incident history and a 3D server view. Development is ongoing.',
    ],
  },
  '11': {
    fr: [
      'Montrer les créations interactives d’un studio dès la visite de son site.',
      'J’ai associé chaque section à une scène Three.js avec Vite et JavaScript.',
      'Le visiteur explore les scènes 3D directement dans son navigateur, sans installer d’application.',
    ],
    en: [
      'Show an interactive studio’s work directly on its website.',
      'I paired each section with a Three.js scene using Vite and JavaScript.',
      'Visitors explore real-time 3D scenes in their browser without installing an app.',
    ],
  },
  '01': {
    fr: [
      'Planifier les repas de la semaine même sans connexion.',
      'J’ai créé une application Android hors ligne avec 52 plats malgaches et une page de téléchargement.',
      'Le planning génère la liste de courses. Les utilisateurs peuvent aussi partager leurs menus via WhatsApp.',
    ],
    en: [
      'Plan a week of meals without relying on a data connection.',
      'I built an offline Android planner with 52 Malagasy dishes and a download page.',
      'The weekly plan generates a shopping list. Users can also share menus via WhatsApp.',
    ],
  },
}

function ProjectModal({
  project,
  t,
  fr,
  onClose,
}: {
  project: Project
  t: { see: string; inProgress: string; stack: string; links: string; noShots: string }
  fr: boolean
  onClose: () => void
}) {
  const [index, setIndex] = useState(0)
  const study = studies[project.id]?.[fr ? 'fr' : 'en']
  const total = project.images.length
  const hasImages = total > 0

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') setIndex((i) => Math.max(0, i - 1))
      if (e.key === 'ArrowRight') setIndex((i) => Math.min(total - 1, i + 1))
    }
    window.addEventListener('keydown', onKey)
    const main = document.querySelector('main')
    const previous = document.activeElement
    if (main) main.inert = true
    document.querySelector<HTMLButtonElement>('[role="dialog"] button')?.focus({ preventScroll: true })
    document.documentElement.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
      if (main) main.inert = false
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true })
    }
  }, [total, onClose])

  return (
    <div
      className="project-window fixed inset-0 z-[80] flex items-stretch justify-center sm:items-center sm:p-6"
      style={{ background: 'rgba(7,7,7,0.97)' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className="modal-in relative flex h-full w-full flex-col overflow-hidden sm:h-auto sm:max-h-[92vh] sm:max-w-[1240px]"
        style={{
          background: 'linear-gradient(165deg, #111111 0%, #111111 100%)',
          border: '1px solid rgba(var(--rgb),0.09)',
          boxShadow: `0 50px 120px rgba(0,0,0,0.7), 0 0 0 1px ${project.color}14`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <span
          className="absolute left-0 top-0 z-10 h-[2px] w-full opacity-70"
          style={{ background: `linear-gradient(90deg, ${project.color}, transparent 60%)` }}
        />
        {/* header */}
        <header
          className="flex shrink-0 items-start justify-between gap-4 px-5 py-4"
          style={{ borderBottom: '1px solid rgba(var(--rgb),0.07)' }}
        >
          <div className="min-w-0">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <span style={{ ...mono, fontSize: 11, color: project.color }}>{project.id}</span>
              <span
                style={{
                  ...mono,
                  fontSize: 11,
                  color: 'var(--secondary)',
                  border: '1px solid rgba(var(--rgb),0.1)',
                  padding: '2px 6px',
                }}
              >
                {project.category}
              </span>
              {project.inProgress && (
                <span
                  style={{
                    ...mono,
                    fontSize: 11,
                    color: 'var(--ink)',
                    border: '1px solid rgba(var(--rgb),0.3)',
                    padding: '2px 6px',
                  }}
                >
                  {t.inProgress}
                </span>
              )}
              {project.confidential && (
                <span
                  className="inline-flex items-center gap-1"
                  style={{
                    ...mono,
                    fontSize: 11,
                    color: 'var(--secondary)',
                    border: '1px solid rgba(var(--rgb),0.1)',
                    padding: '2px 6px',
                  }}
                >
                  <LockIcon size={8} />
                  NDA
                </span>
              )}
            </div>
            <h2 style={{ ...display, fontSize: 'clamp(1.4rem, 3vw, 2rem)' }} className="truncate">
              {project.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            autoFocus
            aria-label={fr ? 'Fermer' : 'Close'}
            className="flex h-9 w-9 shrink-0 items-center justify-center transition-colors"
            style={{
              color: 'var(--secondary)',
              border: '1px solid rgba(var(--rgb),0.14)',
              background: 'rgba(var(--rgb),0.03)',
            }}
          >
            <CloseIcon />
          </button>
        </header>

        {/* body */}
        <div className="stop-scroll flex min-h-0 flex-1 flex-col overflow-y-auto lg:flex-row lg:overflow-hidden">
          {/* screenshots */}
          <div className="order-1 flex min-h-0 flex-col justify-center p-4 lg:order-1 lg:min-h-[440px] lg:flex-1 lg:p-6">
            {hasImages ? (
              <div className="relative flex min-h-0 flex-1 items-center justify-center">
                <div
                  className="inline-block max-w-full overflow-hidden"
                  style={{
                    border: '1px solid rgba(var(--rgb),0.12)',
                    background: '#111111',
                    boxShadow: `0 24px 60px rgba(0,0,0,0.55), 0 0 40px ${project.color}0f`,
                    borderRadius: 4,
                  }}
                >
                  {/* browser bar */}
                  <div
                    className="flex items-center gap-2 px-3 py-2"
                    style={{ background: '#111111', borderBottom: '1px solid rgba(var(--rgb),0.06)' }}
                  >
                    <span className="flex gap-1.5">
                      <span
                        className="block h-2 w-2 rounded-full"
                        style={{ background: 'var(--ink)', opacity: 0.75 }}
                      />
                      <span
                        className="block h-2 w-2 rounded-full"
                        style={{ background: 'var(--ink)', opacity: 0.75 }}
                      />
                      <span
                        className="block h-2 w-2 rounded-full"
                        style={{ background: 'var(--ink)', opacity: 0.75 }}
                      />
                    </span>
                    <span
                      className="truncate"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 11,
                        letterSpacing: '0.06em',
                        color: 'var(--secondary)',
                        background: 'rgba(var(--rgb),0.04)',
                        padding: '2px 8px',
                        borderRadius: 2,
                      }}
                    >
                      {project.title}
                    </span>
                    <span
                      aria-live="polite"
                      style={{
                        ...mono,
                        fontSize: 11,
                        color: 'var(--secondary)',
                        marginLeft: 'auto',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {index + 1}/{total}
                    </span>
                  </div>

                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    key={project.images[index]}
                    src={project.images[index]}
                    alt={`${project.title} ${index + 1}`}
                    className="shot-in block max-h-[62vh] w-auto max-w-full object-contain"
                    style={{ background: '#111111' }}
                  />
                </div>

                {index > 0 && (
                  <button
                    onClick={() => setIndex((i) => Math.max(0, i - 1))}
                    aria-label="Previous image"
                    className="absolute left-0 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center transition-colors sm:-left-2"
                    style={{
                      color: 'var(--ink)',
                      background: 'rgba(7,7,7,0.72)',
                      border: '1px solid rgba(var(--rgb),0.15)',
                    }}
                  >
                    <ChevronLeftIcon size={16} />
                  </button>
                )}
                {index < total - 1 && (
                  <button
                    onClick={() => setIndex((i) => Math.min(total - 1, i + 1))}
                    aria-label="Next image"
                    className="absolute right-0 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center transition-colors sm:-right-2"
                    style={{
                      color: 'var(--ink)',
                      background: 'rgba(7,7,7,0.72)',
                      border: '1px solid rgba(var(--rgb),0.15)',
                    }}
                  >
                    <ChevronRightIcon size={16} />
                  </button>
                )}
              </div>
            ) : project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-1 flex-col items-center justify-center overflow-hidden py-16"
                style={{
                  border: `1px solid ${project.color}33`,
                  background: `radial-gradient(ellipse at 50% 0%, ${project.color}18, rgba(var(--rgb),0.015) 65%)`,
                }}
              >
                {project.cover && (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.cover}
                      alt=""
                      aria-hidden
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ opacity: 0.34 }}
                    />
                    <span
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(to top, rgba(7,7,7,0.98) 0%, rgba(7,7,7,0.93) 42%, rgba(7,7,7,0.66) 78%, ${project.color}1f 100%)`,
                      }}
                    />
                  </>
                )}
                <span className="relative flex flex-col items-center gap-3">
                  {project.logo ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={project.logo}
                      alt={`${project.title} logo`}
                      width={76}
                      height={76}
                      className="transition-transform duration-300 group-hover:scale-105"
                      style={{
                        borderRadius: 18,
                        border: `1px solid ${project.color}44`,
                        boxShadow: `0 18px 40px ${project.color}33`,
                      }}
                    />
                  ) : (
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-full"
                      style={{ border: `1px solid ${project.color}55`, color: project.color }}
                    >
                      <GlobeIcon size={22} />
                    </span>
                  )}
                  <span style={{ ...display, fontSize: '1.15rem' }}>{project.title}</span>
                  <span style={{ ...mono, fontSize: 11, color: project.color, letterSpacing: '0.16em' }}>
                    {fr ? 'Voir le site en ligne' : 'Visit the live site'}
                  </span>
                  <span style={{ ...mono, fontSize: 11, color: 'var(--secondary)' }}>
                    {project.live.replace(/^https?:\/\//, '')}
                  </span>
                </span>
              </a>
            ) : (
              <div
                className="flex flex-1 flex-col items-center justify-center gap-2 py-14"
                style={{ border: '1px dashed rgba(var(--rgb),0.12)', background: 'rgba(var(--rgb),0.015)' }}
              >
                <ImageIcon size={26} className="opacity-50" />
                <p
                  style={{
                    ...mono,
                    fontSize: 11,
                    color: 'var(--secondary)',
                    textAlign: 'center',
                    maxWidth: 240,
                    lineHeight: 1.7,
                  }}
                >
                  {t.noShots}
                </p>
              </div>
            )}

            {total > 1 && (
              <div className="no-bar mt-3 flex shrink-0 justify-center gap-2 overflow-x-auto pb-1">
                {project.images.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={fr ? `Capture ${i + 1}` : `Screenshot ${i + 1}`}
                    aria-current={i === index ? 'true' : undefined}
                    className="h-10 w-16 shrink-0 cursor-pointer overflow-hidden transition-all duration-200"
                    style={{
                      opacity: i === index ? 1 : 0.4,
                      border: i === index ? `2px solid ${project.color}` : '2px solid rgba(var(--rgb),0.1)',
                      padding: 0,
                      background: 'transparent',
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* details */}
          <aside
            className="order-2 shrink-0 px-5 pb-6 pt-4 lg:w-[380px] lg:overflow-y-auto lg:border-l lg:px-6 lg:py-6"
            style={{ borderColor: 'rgba(var(--rgb),0.07)' }}
          >
            <p style={{ ...mono, fontSize: 11, color: 'var(--secondary)', marginBottom: 8 }}>
              {fr ? 'À propos du projet' : 'About this project'}
            </p>
            {study ? (
              study.map((text, i) => (
                <div key={i} className="mb-3">
                  <h3 className="text-sm font-semibold text-white">
                    {(fr ? ['Besoin', 'Solution', 'Résultat'] : ['Challenge', 'Solution', 'Outcome'])[i]}
                  </h3>
                  <p style={body}>{text}</p>
                </div>
              ))
            ) : (
              <p style={body}>{project.description}</p>
            )}

            <div className="my-5 h-px w-full" style={{ background: 'rgba(var(--rgb),0.07)' }} />

            <p style={{ ...mono, fontSize: 11, color: 'var(--secondary)', marginBottom: 8 }}>{t.stack}</p>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  style={{ ...TAG_STYLE, fontSize: 11, padding: '3px 8px', color: 'var(--secondary)' }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {(project.github || project.gitlab || project.live) && (
              <>
                <div className="my-5 h-px w-full" style={{ background: 'rgba(var(--rgb),0.07)' }} />
                <p style={{ ...mono, fontSize: 11, color: 'var(--secondary)', marginBottom: 8 }}>{t.links}</p>
                <div className="flex flex-wrap gap-2">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2"
                      style={{
                        ...mono,
                        fontSize: 11,
                        color: 'var(--ink)',
                        border: '1px solid rgba(var(--rgb),0.35)',
                        padding: '7px 12px',
                      }}
                    >
                      <GlobeIcon size={12} />
                      {fr ? 'Site en ligne' : 'Live site'}
                      <ArrowUpRightIcon size={11} />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2"
                      style={{
                        ...mono,
                        fontSize: 11,
                        color: 'var(--ink)',
                        border: '1px solid rgba(var(--rgb),0.16)',
                        padding: '7px 12px',
                      }}
                    >
                      <GitHubIcon size={12} />
                      GitHub
                      <ArrowUpRightIcon size={11} />
                    </a>
                  )}
                  {project.gitlab && (
                    <a
                      href={project.gitlab}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2"
                      style={{
                        ...mono,
                        fontSize: 11,
                        color: 'var(--ink)',
                        border: '1px solid rgba(var(--rgb),0.35)',
                        padding: '7px 12px',
                      }}
                    >
                      <GitLabIcon size={12} />
                      GitLab
                      <ArrowUpRightIcon size={11} />
                    </a>
                  )}
                </div>
              </>
            )}

            {hasImages && (
              <>
                <div className="my-5 h-px w-full" style={{ background: 'rgba(var(--rgb),0.07)' }} />
                <p style={{ ...mono, fontSize: 11, color: 'var(--secondary)' }}>
                  {fr ? `${total} captures · flèches pour naviguer` : `${total} screenshots · use arrows`}
                </p>
              </>
            )}
          </aside>
        </div>
      </div>
    </div>
  )
}

export default function ProjectsPanel({
  lang,
  projectId,
  onProject,
}: {
  lang: Lang
  active: boolean
  projectId: string | null
  onProject: (id: string | null) => void
}) {
  const t = T[lang].projects
  const fr = lang === 'fr'
  const open = t.items.find((p) => p.id === projectId)

  const projects = t.items as readonly Project[]

  const labels = {
    see: t.see,
    inProgress: t.inProgress,
    stack: fr ? 'Stack complète' : 'Full stack',
    links: fr ? 'Liens' : 'Links',
    noShots: fr ? 'Captures indisponibles : projet sous NDA.' : 'No screenshots: project under NDA.',
    details: fr ? 'Détails' : 'Details',
    live: fr ? 'En ligne' : 'Live',
  }

  return (
    <>
      <h2 className="chapter-title">
        {fr ? 'Projets' : 'Work'}
        <sup>{projects.length}</sup>
      </h2>
      <ProjectRail projects={projects} fr={fr} onOpen={(project) => onProject(project.id)} />

      {open &&
        createPortal(
          <ProjectModal project={open} t={labels} fr={fr} onClose={() => onProject(null)} />,
          document.body,
        )}
    </>
  )
}
