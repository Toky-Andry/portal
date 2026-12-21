import Image from 'next/image'
import { T } from '@/lib/translations'
import type { Lang } from '@/store/useLangStore'
import { Rich } from '../ui'
import { ArrowRightIcon } from '../icons'

const interests = {
  fr: 'Veille tech, design 3D, musique, café noir et open source',
  en: 'Tech watch, 3D design, music, black coffee and open source',
}

export default function PersonalPanel({ lang }: { lang: Lang }) {
  const about = T[lang].about
  const fr = lang === 'fr'

  return (
    <>
      <h2 className="chapter-title closing-title">{fr ? 'À propos' : 'About'}</h2>
      <div className="about-profile">
        <figure className="about-portrait">
          <div className="about-photo">
            <Image
              src="/profile.webp"
              alt={`${about.h2a} ${about.h2b}`}
              fill
              sizes="(max-width: 480px) 120px, 190px"
              unoptimized
            />
          </div>
          <figcaption>Madagascar · UTC+3</figcaption>
        </figure>
        <div className="about-bio">
          <h3>{about.h2a} {about.h2b}</h3>
          <p>
            {fr
              ? 'Je développe des applications web, de l’interface à la base de données, et j’automatise les tâches répétitives avec l’IA.'
              : 'I build web applications, from the interface to the database, and use AI to automate repetitive tasks.'}
          </p>
          <p><Rich text={about.p3} /></p>
          <div className="about-interests">
            <h4>{fr ? 'Centres d’intérêt' : 'Interests'}</h4>
            <p>{interests[lang]}</p>
          </div>
        </div>
      </div>
      <div className="about-actions">
        <a className="closing-action" href="#contact">
          {fr ? 'Me contacter' : 'Get in touch'} <ArrowRightIcon size={16} />
        </a>
        <a className="resume-link" href={fr ? '/CV/FR.pdf' : '/CV/ENG.pdf'} download>
          {fr ? 'Télécharger le CV' : 'Download my CV'} <span aria-hidden>↓</span>
        </a>
      </div>
    </>
  )
}
