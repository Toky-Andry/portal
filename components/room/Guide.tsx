import { useEffect, useRef, useState } from 'react'
import type { Lang } from '@/store/useLangStore'
import { ArrowRightIcon, CloseIcon } from './icons'
import { scrollP } from './config'

export default function Guide({ lang }: { lang: Lang }) {
  const fr = lang === 'fr'
  const dialog = useRef<HTMLDialogElement>(null)
  const [step, setStep] = useState(-1)
  useEffect(() => {
    if (dialog.current?.open)
      dialog.current.querySelector<HTMLElement>('.choice')?.focus({ preventScroll: true })
  }, [step])
  const choices = [
    [
      fr ? 'Je recrute à distance' : 'I’m hiring remotely',
      fr ? 'Parcours et CV' : 'Experience & CV',
      '#experience',
    ],
    [
      fr ? 'J’ai un projet en tête' : 'I have a project in mind',
      fr ? 'Explorer les services' : 'Explore services',
      '#services',
    ],
    [
      fr ? 'Je veux évaluer le niveau technique' : 'I want to review technical skills',
      fr ? 'Voir les compétences' : 'See technical skills',
      '#skills',
    ],
  ]
  const answers = fr
    ? [
        'Tokiniaina travaille à distance depuis Madagascar (UTC+3). Consultez son expérience ou téléchargez son CV.',
        'Un site, une application ou une automatisation ? Découvrez les services ou envoyez votre objectif et votre délai.',
        'Retrouvez ses outils par spécialité ou explorez les démos et le code des projets publics.',
      ]
    : [
        'Tokiniaina works remotely from Madagascar (UTC+3). Review his experience or download his CV.',
        'Building a website, an app or an automation? Explore the services or send your goals and timeline.',
        'Browse tools by specialty or explore live demos and source code for public projects.',
      ]
  const close = () => dialog.current?.close()
  return (
    <>
      <button
        className="meet"
        id="clicky"
        aria-label={fr ? 'Parle à Clicky' : 'Ask Clicky'}
        aria-haspopup="dialog"
        onClick={() => {
          scrollP.greeting++
          setStep(-1)
          dialog.current?.showModal()
        }}
      >
        <span>
          {fr ? 'Parle à Clicky' : 'Ask Clicky'}
          <svg viewBox="0 0 87 46" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M82 3Q68 47 6 29m11-9L4 28l9 13"/>
          </svg>
        </span>
      </button>
      <dialog
        ref={dialog}
        className="guide"
        aria-labelledby="guide-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) close()
        }}
      >
        <div>
          <button className="close-guide" onClick={close} aria-label={fr ? 'Fermer' : 'Close'}>
            <CloseIcon size={20} />
          </button>
          <h2 id="guide-title">{fr ? 'Salut, moi c’est Clicky !' : 'Hi, I’m Clicky!'}</h2>
          <p aria-live="polite">
            {step < 0
              ? fr
                ? 'Je vous guide dans le portfolio. Que cherchez-vous ?'
                : 'I’m your portfolio guide. What brings you here?'
              : answers[step]}
          </p>
          {step < 0 ? (
            choices.map(([title], i) => (
              <button className="choice" key={title} onClick={() => setStep(i)}>
                {title}
                <ArrowRightIcon />
              </button>
            ))
          ) : (
            <>
              <a className="choice" href={choices[step][2]} onClick={close}>
                {choices[step][1]} <ArrowRightIcon />
              </a>
              {step === 0 && (
                <a className="choice" download href={fr ? '/CV/FR.pdf' : '/CV/ENG.pdf'}>
                  {fr ? 'Télécharger le CV' : 'Download CV'}
                </a>
              )}
              {step === 2 && (
                <a className="choice" href="#projects" onClick={close}>
                  {fr ? 'Voir les projets' : 'View projects'}
                </a>
              )}
              <a className="choice" href="#contact" onClick={close}>
                {fr ? 'Contacter Tokiniaina' : 'Contact Tokiniaina'} <ArrowRightIcon />
              </a>
              <button className="next-link" onClick={() => setStep(-1)}>
                {fr ? 'Retour' : 'Back'}
              </button>
            </>
          )}
        </div>
      </dialog>
    </>
  )
}
