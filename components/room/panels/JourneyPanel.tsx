'use client'

import { useState } from 'react'
import { T } from '@/lib/translations'
import type { Lang } from '@/store/useLangStore'
import { PanelCard, StopLabel, body, display, mono, TAG_STYLE } from '../ui'
import { BriefcaseIcon, CodeIcon, LayersIcon, ServerIcon, SparkIcon, WrenchIcon } from '../icons'

const STACK = [
  {
    skills: [
      { name: 'React.js / Next.js', level: 92 },
      { name: 'TypeScript', level: 88 },
      { name: 'Vue.js', level: 80 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'Bootstrap', level: 90 },
    ],
  },
  {
    skills: [
      { name: 'Node.js / Express.js', level: 90 },
      { name: 'Python', level: 75 },
      { name: 'PHP / Laravel', level: 82 },
      { name: 'Fastify', level: 80 },
      { name: 'REST API / JWT', level: 88 },
    ],
  },
  {
    skills: [
      { name: 'PostgreSQL', level: 88 },
      { name: 'MySQL', level: 90 },
      { name: 'MongoDB', level: 85 },
      { name: 'Firebase', level: 82 },
      { name: 'Git / GitLab', level: 92 },
    ],
  },
  {
    skills: [
      { name: 'OpenAI / Claude API', level: 86 },
      { name: 'Prompt engineering', level: 88 },
      { name: 'n8n / Make', level: 80 },
      { name: 'Python automation', level: 78 },
      { name: 'LangChain', level: 70 },
    ],
  },
]

const OTHER_TOOLS = ['Flutter', 'Docker', 'Figma', 'Stripe', 'Vercel', 'Postman', 'n8n', 'Make', 'OpenAI API']

export default function JourneyPanel({ lang, active }: { lang: Lang; active: boolean }) {
  const exp = T[lang].experience
  const sk = T[lang].skills
  const fr = lang === 'fr'
  const [tab, setTab] = useState<'path' | 'stack'>('path')
  const [category, setCategory] = useState(0)

  const activeCat = { ...sk.categories[category], ...STACK[category] }

  const tabStyle = (on: boolean) => ({
    ...mono,
    fontSize: 11,
    padding: '6px 14px',
    color: on ? '#ffb454' : '#7f8aa8',
    border: `1px solid ${on ? 'rgba(255,180,84,0.4)' : 'rgba(255,255,255,0.08)'}`,
    background: on ? 'rgba(255,180,84,0.06)' : 'transparent',
  })

  return (
    <PanelCard visible={active}>
      <div className="stop-scroll panel-scroll">
        <StopLabel index={3} text={fr ? 'Parcours' : 'Journey'} />
        <h2 style={{ ...display, fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', marginBottom: '0.9rem' }}>
          {exp.h2}
        </h2>

        <div className="mb-4 flex gap-2">
          <button
            onClick={() => setTab('path')}
            style={{ ...tabStyle(tab === 'path'), display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <BriefcaseIcon size={12} />
            {fr ? 'Expérience' : 'Experience'}
          </button>
          <button
            onClick={() => setTab('stack')}
            style={{ ...tabStyle(tab === 'stack'), display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <LayersIcon size={12} />
            {sk.h2}
          </button>
        </div>

        {tab === 'path' ? (
          <div className="space-y-3">
            {exp.jobs.map(job => (
              <div
                key={job.role + job.period}
                className="pl-4"
                style={{ borderLeft: `2px solid ${job.color}66` }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h3 style={{ ...display, fontSize: '1.05rem' }}>{job.role}</h3>
                  <span style={{ ...mono, fontSize: 11, color: '#8a90ad' }}>{job.period}</span>
                </div>
                <p style={{ ...mono, fontSize: 11, color: job.color, marginTop: 2 }}>
                  {job.company} · {job.location}
                </p>
                <p style={{ ...body, fontSize: '0.75rem', marginTop: 6 }}>{job.description}</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {job.tags.map(tag => (
                    <span key={tag} style={{ ...TAG_STYLE, fontSize: 11, padding: '2px 6px' }}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div>
            <div className="mb-4 flex flex-wrap gap-2">
              {sk.categories.map((cat, i) => {
                const CatIcon = [CodeIcon, ServerIcon, WrenchIcon, SparkIcon][i] ?? CodeIcon
                return (
                  <button
                    key={cat.name}
                    onClick={() => setCategory(i)}
                    style={{
                      ...mono,
                      fontSize: 11,
                      padding: '4px 10px',
                      color: category === i ? cat.color : '#7f8aa8',
                      border: `1px solid ${category === i ? `${cat.color}66` : 'rgba(255,255,255,0.08)'}`,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <CatIcon size={12} />
                    {cat.name}
                  </button>
                )
              })}
            </div>

            <div className="space-y-3">
              {activeCat.skills.map(skill => (
                <div key={skill.name}>
                  <div className="mb-1 flex justify-between">
                    <span style={{ ...body, fontSize: '0.78rem', color: '#dcdff0' }}>{skill.name}</span>
                    <span style={{ ...mono, fontSize: 11, color: activeCat.color }}>{skill.level}%</span>
                  </div>
                  <div className="h-px w-full" style={{ background: 'rgba(255,255,255,0.07)' }}>
                    <div
                      className="h-full"
                      style={{
                        width: `${skill.level}%`,
                        background: `linear-gradient(90deg, ${activeCat.color}70, ${activeCat.color})`,
                        boxShadow: `0 0 8px ${activeCat.color}66`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p style={{ ...mono, fontSize: 11, color: '#7f8aa8', marginTop: '1.4rem', marginBottom: 8 }}>
              {sk.others}
            </p>
            <div className="flex flex-wrap gap-1">
              {OTHER_TOOLS.map(tool => (
                <span key={tool} style={{ ...TAG_STYLE, fontSize: 11, padding: '2px 8px' }}>{tool}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </PanelCard>
  )
}
