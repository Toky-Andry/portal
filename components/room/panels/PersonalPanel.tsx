'use client'

import Image from 'next/image'
import { T } from '@/lib/translations'
import type { Lang } from '@/store/useLangStore'
import { PanelCard, Rich, StopLabel, TAG_STYLE, body, display, mono } from '../ui'
import { ArrowRightIcon, FileTextIcon } from '../icons'

const HOBBIES = {
  fr: ['Veille tech', 'Design 3D', 'Musique', 'Café noir', 'Open source'],
  en: ['Tech watch', '3D design', 'Music', 'Black coffee', 'Open source'],
}

export default function PersonalPanel({ lang, active }: { lang: Lang; active: boolean }) {
  const a = T[lang].about
  const fr = lang === 'fr'

  return (
    <PanelCard visible={active}>
      <div className="stop-scroll max-h-[60svh] overflow-y-auto lg:max-h-[72svh]">
        <div className="mb-5 flex items-center gap-4">
          <div
            className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full"
            style={{ border: '1px solid rgba(0,255,204,0.3)' }}
          >
            <Image src="/profile.png" alt="Tokiniaina Andriamanantsoa" fill sizes="64px" style={{ objectFit: 'cover' }} />
          </div>
          <div>
            <StopLabel index={4} text={fr ? 'À propos' : 'About'} />
            <p style={{ ...mono, fontSize: 9, color: '#8f95b2' }}>
              {fr ? 'Derrière le bureau' : 'Behind the desk'}
            </p>
          </div>
        </div>

        <h2 style={{ ...display, fontSize: 'clamp(1.5rem, 3.4vw, 2.1rem)', marginBottom: '0.8rem' }}>
          {a.h2a} <em style={{ color: '#9b5de5', fontStyle: 'normal' }}>{a.h2b}</em>
        </h2>

        <div className="space-y-3" style={{ ...body, fontSize: '0.8rem' }}>
          <p><Rich text={a.p1} /></p>
          <p><Rich text={a.p2} /></p>
          <p><Rich text={a.p3} /></p>
        </div>

        <div
          className="mt-5 grid grid-cols-3 gap-3 pt-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
        >
          {a.stats.map(stat => (
            <div key={stat.label}>
              <p style={{ ...display, fontSize: 'clamp(1.4rem, 3vw, 1.9rem)', color: '#00ffcc' }}>{stat.number}</p>
              <p style={{ ...mono, fontSize: 8, color: '#8a90ad', marginTop: 2 }}>{stat.label}</p>
            </div>
          ))}
        </div>

        <p style={{ ...mono, fontSize: 8, color: '#7f8aa8', marginTop: '1.3rem', marginBottom: 8 }}>
          {fr ? 'Sur le bureau' : 'On the desk'}
        </p>
        <div className="flex flex-wrap gap-1">
          {HOBBIES[lang].map(hobby => (
            <span key={hobby} style={{ ...TAG_STYLE, fontSize: 8, padding: '2px 8px' }}>{hobby}</span>
          ))}
        </div>

        <a
          href={fr ? '/CV/FR.pdf' : '/CV/ENG.pdf'}
          download
          className="mt-5 inline-flex items-center gap-2"
          style={{
            ...mono,
            fontSize: 9,
            color: '#00ffcc',
            border: '1px solid rgba(0,255,204,0.3)',
            padding: '8px 16px',
          }}
        >
          <FileTextIcon size={13} />
          {fr ? 'Télécharger le CV' : 'Download resume'}
          <ArrowRightIcon size={13} />
        </a>
      </div>
    </PanelCard>
  )
}
