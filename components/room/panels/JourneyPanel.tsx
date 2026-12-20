'use client'

import { T } from '@/lib/translations'
import type { Lang } from '@/store/useLangStore'
import { PanelCard, StopLabel, body, display, mono, TAG_STYLE } from '../ui'
import { CodeIcon, ServerIcon, SparkIcon, WrenchIcon } from '../icons'

const OTHER_TOOLS = ['Flutter', 'Docker', 'Figma', 'Stripe', 'Vercel', 'Postman']

export default function JourneyPanel({ lang, active }: { lang: Lang; active: boolean }) {
  const exp = T[lang].experience

  const fr = lang === 'fr'
  return (
    <PanelCard visible={active}>
      <StopLabel index={4} text={fr ? 'Expérience' : 'Experience'} />
      <h2 className="section-title">{exp.h2}</h2>
      <a className="next-link mb-6" download href={fr ? '/CV/FR.pdf' : '/CV/ENG.pdf'}>
        {fr ? 'Télécharger mon CV' : 'Download my CV'} ↓
      </a>
      <div className="space-y-3">
        {exp.jobs.map((job) => (
          <div
            key={job.role + job.period}
            className="pl-4"
            style={{ borderLeft: `2px solid var(--line)` }}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <h3 style={{ ...display, fontSize: '1.05rem' }}>{job.role}</h3>
              <span style={{ ...mono, fontSize: 11, color: 'var(--secondary)' }}>{job.period}</span>
            </div>
            <p style={{ ...mono, fontSize: 11, color: 'var(--ink)', marginTop: 2 }}>
              {job.company} · {job.location}
            </p>
            <p style={{ ...body, fontSize: '0.91rem', marginTop: 6 }}>{job.description}</p>
            <div className="mt-2 flex flex-wrap gap-1">
              {job.tags.map((tag) => (
                <span key={tag} style={{ ...TAG_STYLE, fontSize: 11, padding: '2px 6px' }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </PanelCard>
  )
}

const tools = [
  ['React', 'Next.js', 'TypeScript', 'Vue.js', 'Tailwind CSS', 'Bootstrap'],
  ['Node.js', 'Express', 'Python', 'PHP', 'Laravel', 'Fastify', 'REST API', 'JWT'],
  ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase', 'Git', 'GitLab'],
  ['OpenAI API', 'Claude API', 'Prompt engineering', 'n8n', 'Make', 'Python', 'LangChain'],
]

export function SkillsPanel({ lang, active }: { lang: Lang; active: boolean }) {
  const sk = T[lang].skills
  return (
    <PanelCard visible={active}>
      <StopLabel index={5} text={lang === 'fr' ? 'Compétences' : 'Skills'} />
      <h2 className="section-title">{sk.h2}</h2>
      {sk.categories.map((cat, i) => {
        const Icon = [CodeIcon, ServerIcon, WrenchIcon, SparkIcon][i]
        return (
          <div key={cat.name} className="skill">
            <h3>
              <Icon size={18} />
              {cat.name}
            </h3>
            <p>{tools[i].join(' · ')}</p>
          </div>
        )
      })}
      <div className="skill">
        <h3>{sk.others}</h3>
        <p>{OTHER_TOOLS.join(' · ')}</p>
      </div>
      <a className="next-link" href="https://github.com/Toky-Andry">
        GitHub ↗
      </a>
    </PanelCard>
  )
}
