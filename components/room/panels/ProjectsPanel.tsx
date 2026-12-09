'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { T } from '@/lib/translations'
import type { Lang } from '@/store/useLangStore'
import { PanelCard, StopLabel, body, display, mono, TAG_STYLE } from '../ui'
import {
  ArrowUpRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  GitHubIcon,
  GitLabIcon,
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
  inProgress: boolean
  confidential: boolean
}

const VISIBLE = 4

/* ---------- project window ---------- */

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
  const total = project.images.length
  const hasImages = total > 0

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') setIndex(i => Math.max(0, i - 1))
      if (e.key === 'ArrowRight') setIndex(i => Math.min(total - 1, i + 1))
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [total, onClose])

  return (
    <div
      className="fixed inset-0 z-[80] flex items-stretch justify-center sm:items-center sm:p-6"
      style={{ background: 'rgba(3,4,8,0.86)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className="modal-in relative flex h-full w-full flex-col overflow-hidden sm:h-auto sm:max-h-[92vh] sm:max-w-[1240px]"
        style={{
          background: 'linear-gradient(165deg, #0b0f18 0%, #070a11 100%)',
          border: '1px solid rgba(255,255,255,0.09)',
          boxShadow: `0 50px 120px rgba(0,0,0,0.7), 0 0 0 1px ${project.color}14`,
        }}
        onClick={e => e.stopPropagation()}
      >
        <span
          className="absolute left-0 top-0 z-10 h-[2px] w-full opacity-70"
          style={{ background: `linear-gradient(90deg, ${project.color}, transparent 60%)` }}
        />
        {/* header */}
        <header
          className="flex shrink-0 items-start justify-between gap-4 px-5 py-4"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}
        >
          <div className="min-w-0">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <span style={{ ...mono, fontSize: 9, color: project.color }}>{project.id}</span>
              <span style={{ ...mono, fontSize: 8, color: '#8a90ad', border: '1px solid rgba(255,255,255,0.1)', padding: '2px 6px' }}>
                {project.category}
              </span>
              {project.inProgress && (
                <span style={{ ...mono, fontSize: 8, color: '#ff8080', border: '1px solid rgba(255,128,128,0.3)', padding: '2px 6px' }}>
                  {t.inProgress}
                </span>
              )}
              {project.confidential && (
                <span
                  className="inline-flex items-center gap-1"
                  style={{ ...mono, fontSize: 8, color: '#8a90ad', border: '1px solid rgba(255,255,255,0.1)', padding: '2px 6px' }}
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
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center transition-colors"
            style={{ color: '#c9cee0', border: '1px solid rgba(255,255,255,0.14)', background: 'rgba(255,255,255,0.03)' }}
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
                    border: '1px solid rgba(255,255,255,0.12)',
                    background: '#0a0e16',
                    boxShadow: `0 24px 60px rgba(0,0,0,0.55), 0 0 40px ${project.color}0f`,
                    borderRadius: 4,
                  }}
                >
                  {/* browser bar */}
                  <div
                    className="flex items-center gap-2 px-3 py-2"
                    style={{ background: '#0f141f', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
                  >
                    <span className="flex gap-1.5">
                      <span className="block h-2 w-2 rounded-full" style={{ background: '#ff5f57', opacity: 0.75 }} />
                      <span className="block h-2 w-2 rounded-full" style={{ background: '#febc2e', opacity: 0.75 }} />
                      <span className="block h-2 w-2 rounded-full" style={{ background: '#28c840', opacity: 0.75 }} />
                    </span>
                    <span
                      className="truncate"
                      style={{
                        fontFamily: 'Space Mono, monospace',
                        fontSize: 8,
                        letterSpacing: '0.06em',
                        color: '#7f8aa8',
                        background: 'rgba(255,255,255,0.04)',
                        padding: '2px 8px',
                        borderRadius: 2,
                      }}
                    >
                      {project.title}
                    </span>
                    <span style={{ ...mono, fontSize: 8, color: '#5d6382', marginLeft: 'auto', whiteSpace: 'nowrap' }}>
                      {index + 1}/{total}
                    </span>
                  </div>

                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    key={project.images[index]}
                    src={project.images[index]}
                    alt={`${project.title} ${index + 1}`}
                    className="shot-in block max-h-[62vh] w-auto max-w-full object-contain"
                    style={{ background: '#05070c' }}
                  />
                </div>

                {index > 0 && (
                  <button
                    onClick={() => setIndex(i => Math.max(0, i - 1))}
                    aria-label="Previous image"
                    className="absolute left-0 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center transition-colors sm:-left-2"
                    style={{ color: '#e8eaf5', background: 'rgba(5,6,10,0.72)', border: '1px solid rgba(255,255,255,0.15)' }}
                  >
                    <ChevronLeftIcon size={16} />
                  </button>
                )}
                {index < total - 1 && (
                  <button
                    onClick={() => setIndex(i => Math.min(total - 1, i + 1))}
                    aria-label="Next image"
                    className="absolute right-0 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center transition-colors sm:-right-2"
                    style={{ color: '#e8eaf5', background: 'rgba(5,6,10,0.72)', border: '1px solid rgba(255,255,255,0.15)' }}
                  >
                    <ChevronRightIcon size={16} />
                  </button>
                )}
              </div>
            ) : (
              <div
                className="flex flex-1 flex-col items-center justify-center gap-2 py-14"
                style={{ border: '1px dashed rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.015)' }}
              >
                <ImageIcon size={26} className="opacity-50" />
                <p style={{ ...mono, fontSize: 9, color: '#7f8aa8', textAlign: 'center', maxWidth: 240, lineHeight: 1.7 }}>
                  {t.noShots}
                </p>
              </div>
            )}

            {total > 1 && (
              <div className="no-bar mt-3 flex shrink-0 justify-center gap-2 overflow-x-auto pb-1">
                {project.images.map((img, i) => (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    key={img}
                    src={img}
                    alt=""
                    onClick={() => setIndex(i)}
                    className="h-10 w-16 shrink-0 cursor-pointer object-cover transition-all duration-200"
                    style={{
                      opacity: i === index ? 1 : 0.4,
                      border: i === index ? `2px solid ${project.color}` : '2px solid rgba(255,255,255,0.1)',
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* details */}
          <aside
            className="order-2 shrink-0 px-5 pb-6 pt-4 lg:w-[320px] lg:overflow-y-auto lg:border-l lg:px-6 lg:py-6"
            style={{ borderColor: 'rgba(255,255,255,0.07)' }}
          >
            <p style={{ ...mono, fontSize: 8, color: '#7f8aa8', marginBottom: 8 }}>
              {fr ? 'À propos du projet' : 'About this project'}
            </p>
            <p style={{ ...body, fontSize: '0.82rem' }}>{project.description}</p>

            <div className="my-5 h-px w-full" style={{ background: 'rgba(255,255,255,0.07)' }} />

            <p style={{ ...mono, fontSize: 8, color: '#7f8aa8', marginBottom: 8 }}>{t.stack}</p>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map(tag => (
                <span key={tag} style={{ ...TAG_STYLE, fontSize: 8, padding: '3px 8px', color: '#c6cbe0' }}>
                  {tag}
                </span>
              ))}
            </div>

            {(project.github || project.gitlab) && (
              <>
                <div className="my-5 h-px w-full" style={{ background: 'rgba(255,255,255,0.07)' }} />
                <p style={{ ...mono, fontSize: 8, color: '#7f8aa8', marginBottom: 8 }}>{t.links}</p>
                <div className="flex flex-wrap gap-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2"
                      style={{ ...mono, fontSize: 9, color: '#e8eaf5', border: '1px solid rgba(255,255,255,0.16)', padding: '7px 12px' }}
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
                      style={{ ...mono, fontSize: 9, color: '#fc8a4e', border: '1px solid rgba(252,109,38,0.35)', padding: '7px 12px' }}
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
                <div className="my-5 h-px w-full" style={{ background: 'rgba(255,255,255,0.07)' }} />
                <p style={{ ...mono, fontSize: 8, color: '#7f8aa8' }}>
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

/* ---------- grid ---------- */

function ProjectCard({
  project,
  t,
  onOpen,
}: {
  project: Project
  t: { see: string; inProgress: string; details: string }
  onOpen: () => void
}) {
  const extra = project.tags.length - 3

  return (
    <article
      onClick={onOpen}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen()
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`${project.title} — ${t.details}`}
      className="group flex cursor-pointer flex-col transition-all duration-300"
      style={{
        border: '1px solid rgba(255,255,255,0.07)',
        background: 'rgba(255,255,255,0.02)',
        padding: '0.85rem',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = `${project.color}55`
        e.currentTarget.style.background = `linear-gradient(160deg, ${project.color}0f, rgba(255,255,255,0.02))`
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
        e.currentTarget.style.background = 'rgba(255,255,255,0.02)'
      }}
    >
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span style={{ ...display, fontSize: '1.35rem', color: project.color, opacity: 0.85 }}>
          {project.id}
        </span>
        <span
          style={{
            ...mono,
            fontSize: 7,
            color: project.color,
            border: `1px solid ${project.color}44`,
            padding: '2px 6px',
          }}
        >
          {project.category}
        </span>
      </div>

      <h3 style={{ ...display, fontSize: '1rem', marginBottom: 4 }}>{project.title}</h3>
      <p style={{ ...body, fontSize: '0.72rem', lineHeight: 1.5, flex: 1 }}>{project.description}</p>

      <div className="mt-2.5 flex flex-wrap gap-1">
        {project.tags.slice(0, 3).map(tag => (
          <span key={tag} style={{ ...TAG_STYLE, fontSize: 7, padding: '2px 5px' }}>{tag}</span>
        ))}
        {extra > 0 && (
          <span style={{ ...TAG_STYLE, fontSize: 7, padding: '2px 5px', color: project.color, borderColor: `${project.color}33` }}>
            +{extra}
          </span>
        )}
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
        {project.inProgress && (
          <span style={{ ...mono, fontSize: 7, color: '#ff8080', border: '1px solid rgba(255,128,128,0.3)', padding: '2px 5px' }}>
            {t.inProgress}
          </span>
        )}
        {project.confidential && (
          <span
            className="inline-flex items-center gap-1"
            style={{ ...mono, fontSize: 7, color: '#8f95b2', border: '1px solid rgba(255,255,255,0.1)', padding: '2px 5px' }}
          >
            <LockIcon size={8} />
            NDA
          </span>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            className="inline-flex items-center gap-1"
            style={{ ...mono, fontSize: 7, color: '#d4d7e6', border: '1px solid rgba(255,255,255,0.14)', padding: '3px 6px' }}
          >
            <GitHubIcon size={9} />
            GitHub
          </a>
        )}
        {project.gitlab && (
          <a
            href={project.gitlab}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            className="inline-flex items-center gap-1"
            style={{ ...mono, fontSize: 7, color: '#fc8a4e', border: '1px solid rgba(252,109,38,0.35)', padding: '3px 6px' }}
          >
            <GitLabIcon size={9} />
            GitLab
          </a>
        )}

        <span
          className="ml-auto inline-flex items-center gap-1 transition-transform duration-300 group-hover:translate-x-0.5"
          style={{ ...mono, fontSize: 7, color: project.color, whiteSpace: 'nowrap' }}
        >
          {t.details}
          <ArrowUpRightIcon size={9} />
        </span>
      </div>
    </article>
  )
}

export default function ProjectsPanel({ lang, active }: { lang: Lang; active: boolean }) {
  const t = T[lang].projects
  const fr = lang === 'fr'
  const [open, setOpen] = useState<Project | null>(null)
  const [showAll, setShowAll] = useState(false)

  const projects = t.items as readonly Project[]
  const displayed = showAll ? projects : projects.slice(0, VISIBLE)
  const hidden = projects.length - VISIBLE

  const labels = {
    see: t.see,
    inProgress: t.inProgress,
    stack: fr ? 'Stack complète' : 'Full stack',
    links: fr ? 'Liens' : 'Links',
    noShots: fr ? 'Captures indisponibles : projet sous NDA.' : 'No screenshots: project under NDA.',
    details: fr ? 'Détails' : 'Details',
  }

  return (
    <>
      <PanelCard visible={active}>
        <div className="stop-scroll max-h-[60svh] overflow-y-auto lg:max-h-[70svh]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <StopLabel index={2} text={t.label.replace(/^\d+\s*—\s*/, '')} />
              <h2 style={{ ...display, fontSize: 'clamp(1.8rem, 4vw, 2.6rem)' }}>{t.h2}</h2>
            </div>
            <span
              style={{
                ...mono,
                fontSize: 8,
                color: '#00ffcc',
                border: '1px solid rgba(0,255,204,0.25)',
                padding: '4px 8px',
                whiteSpace: 'nowrap',
                marginTop: 2,
              }}
            >
              {projects.length} {fr ? 'projets' : 'projects'}
            </span>
          </div>

          <p style={{ ...body, fontSize: '0.75rem', color: '#8f95b2', marginTop: 6, marginBottom: 12 }}>
            {fr ? 'Clique un projet pour voir la stack et les captures.' : 'Click a project to see the stack and screenshots.'}
          </p>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {displayed.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                t={{ see: labels.see, inProgress: labels.inProgress, details: labels.details }}
                onOpen={() => setOpen(project)}
              />
            ))}
          </div>

          {hidden > 0 && (
            <button
              onClick={() => setShowAll(v => !v)}
              className="mt-3 w-full"
              style={{
                ...mono,
                fontSize: 9,
                color: '#00ffcc',
                border: '1px solid rgba(0,255,204,0.28)',
                background: 'rgba(0,255,204,0.04)',
                padding: '9px 12px',
                cursor: 'pointer',
              }}
            >
              {showAll
                ? fr ? 'Voir moins' : 'See less'
                : fr ? `Voir plus de projets (+${hidden})` : `See more projects (+${hidden})`}
            </button>
          )}
        </div>
      </PanelCard>

      {open && createPortal(
        <ProjectModal project={open} t={labels} fr={fr} onClose={() => setOpen(null)} />,
        document.body
      )}
    </>
  )
}
