import { T } from '@/lib/translations'
import type { Lang } from '@/store/useLangStore'
import { ArrowUpRightIcon, CodeIcon, ServerIcon, SparkIcon, WrenchIcon } from '../icons'

export default function JourneyPanel({ lang }: { lang: Lang }) {
  const fr = lang === 'fr'
  const { jobs } = T[lang].experience

  return (
    <>
      <div className="resume-heading">
        <h2 className="chapter-title">{fr ? 'Parcours' : 'Experience'}</h2>
        <a className="resume-link" download href={fr ? '/CV/FR.pdf' : '/CV/ENG.pdf'}>
          {fr ? 'Télécharger mon CV' : 'Download my CV'} <span aria-hidden>↓</span>
        </a>
      </div>
      <ol className="career-timeline">
        {jobs.map((job) => (
          <li key={job.role + job.period}>
            <p className="career-period">{job.period}</p>
            <div className="career-entry">
              <p className="career-company">
                <strong>{job.company}</strong>
                <span>{fr && job.location === 'Remote' ? 'À distance' : job.location}</span>
              </p>
              <h3>{job.role}</h3>
              <p className="career-description">{job.description}</p>
              <ul className="career-tools" aria-label={fr ? 'Technologies utilisées' : 'Technologies used'}>
                {job.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </>
  )
}

const skillGroups = [
  {
    Icon: CodeIcon,
    tools: ['React', 'Next.js', 'TypeScript', 'Vue.js', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    Icon: ServerIcon,
    tools: ['Node.js', 'Express', 'Python', 'PHP', 'Laravel', 'Fastify', 'REST API', 'JWT'],
  },
  {
    Icon: WrenchIcon,
    tools: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase', 'Git', 'GitLab'],
  },
  {
    Icon: SparkIcon,
    tools: ['OpenAI API', 'Claude API', 'Prompt engineering', 'n8n', 'Make', 'Python', 'LangChain'],
  },
] as const

const otherTools = ['Flutter', 'Docker', 'Figma', 'Stripe', 'Vercel', 'Postman']

function ToolList({ tools }: { tools: readonly string[] }) {
  return (
    <ul className="tool-list">
      {tools.map((tool) => <li key={tool}>{tool}</li>)}
    </ul>
  )
}

export function SkillsPanel({ lang }: { lang: Lang }) {
  const fr = lang === 'fr'
  const { categories, others } = T[lang].skills

  return (
    <>
      <div className="resume-heading">
        <h2 className="chapter-title">{fr ? 'Compétences' : 'Skills'}</h2>
        <a className="resume-link" href="https://github.com/Toky-Andry">
          GitHub <ArrowUpRightIcon size={16} />
        </a>
      </div>
      <div className="skill-directory">
        {skillGroups.map(({ Icon, tools }, index) => (
          <div className="skill-group" key={categories[index].name}>
            <h3><Icon size={20} />{fr && index === 2 ? 'Données et outils' : categories[index].name}</h3>
            <ToolList tools={tools} />
          </div>
        ))}
        <div className="skill-group">
          <h3><WrenchIcon size={20} />{others}</h3>
          <ToolList tools={otherTools} />
        </div>
      </div>
    </>
  )
}
