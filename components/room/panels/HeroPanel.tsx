import { useState } from 'react'
import Image from 'next/image'
import { T } from '@/lib/translations'
import type { Lang } from '@/store/useLangStore'
import {
  ArrowUpRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  GitHubIcon,
  WhatsAppIcon,
  MailIcon,
} from '../icons'

export default function HeroPanel({ lang, onProject }: { lang: Lang; onProject: (id: string) => void }) {
  const fr = lang === 'fr'
  const projects = T[lang].projects.items.filter((p) => 'cover' in p && p.cover && 'live' in p && p.live)
  const [slide, setSlide] = useState(0)
  const project = projects[slide]
  const move = (step: number) => setSlide((i) => (i + step + projects.length) % projects.length)

  return (
    <>
      <h1 className="signature">
        Tokiniaina<span className="sr-only"> Andriamanantsoa</span>
      </h1>
      <div className="identity">
        <h2>
          {fr ? 'Développeur' : 'Fullstack'}
          <br />
          {fr ? 'Fullstack' : 'Developer'}
        </h2>
        <p>{fr ? 'Applications web, API et automatisation IA.' : 'Web apps, APIs and AI automation.'}</p>
        <a className="resume" href={fr ? '/CV/FR.pdf' : '/CV/ENG.pdf'} download>
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />
          </svg>
          {fr ? 'Télécharger le CV' : 'Download CV'}
        </a>
      </div>
      {project && 'cover' in project && (
        <div className="feature">
          <div className="feature-controls">
            <a href="#projects">
              {fr ? 'Sélection' : 'Selected work'} <ArrowUpRightIcon size={16} />
            </a>
            <button
              aria-label={fr ? 'Projet précédent' : 'Previous featured project'}
              onClick={() => move(-1)}
            >
              <ChevronLeftIcon size={17} />
            </button>
            <button aria-label={fr ? 'Projet suivant' : 'Next featured project'} onClick={() => move(1)}>
              <ChevronRightIcon size={17} />
            </button>
          </div>
          <button className="featured-project" aria-haspopup="dialog" onClick={() => onProject(project.id)}>
            <span className="preview">
              <Image
                key={project.id}
                src={project.cover}
                alt=""
                fill
                sizes="(max-width:760px) 44vw, 21vw"
                unoptimized
              />
            </span>
            <span aria-live="polite">
              {project.title.split(' — ')[0]} <small>{project.category}</small>
            </span>
          </button>
        </div>
      )}
      <div className="base">
        <div className="networks">
          <a href="https://github.com/Toky-Andry" aria-label="GitHub">
            <GitHubIcon size={21} />
          </a>
          <a href="https://wa.me/261329320985" aria-label="WhatsApp">
            <WhatsAppIcon size={22} />
          </a>
          <a href="mailto:itclickmantoky@gmail.com" aria-label="Email">
            <MailIcon size={22} />
          </a>
        </div>
        <a className="scroll" href="#services">
          <svg
            width="16"
            height="22"
            viewBox="0 0 16 22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden
          >
            <path d="M8 1v19m-6-6 6 6 6-6" />
          </svg>
          {fr ? 'Explorer' : 'Explore'}
        </a>
        <a className="email" href="mailto:itclickmantoky@gmail.com">
          itclickmantoky@gmail.com <ArrowUpRightIcon size={16} />
        </a>
      </div>
    </>
  )
}
