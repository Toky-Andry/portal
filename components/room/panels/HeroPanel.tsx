'use client'

import { T } from '@/lib/translations'
import type { Lang } from '@/store/useLangStore'

export default function HeroPanel({ lang, active }: { lang: Lang; active: boolean }) {
  const t = T[lang].hero
  const fr = lang === 'fr'

  return (
    <div
      className={`relative mx-auto w-full max-w-[760px] text-center transition-all duration-1000 ${
        active ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(3,5,9,0.9) 20%, rgba(3,5,9,0) 72%)',
          filter: 'blur(2px)',
        }}
      />

      <p
        style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: 10,
          letterSpacing: '0.42em',
          textTransform: 'uppercase',
          color: '#00ffcc',
          marginBottom: '1.1rem',
        }}
      >
        {fr ? 'Chambre de développeur' : "Developer's room"}
      </p>

      <h1
        style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontWeight: 300,
          color: '#f7f7ff',
          fontSize: 'clamp(2.9rem, 9vw, 6rem)',
          letterSpacing: '0.06em',
          lineHeight: 0.98,
          textShadow: '0 0 90px rgba(0,255,204,0.18), 0 2px 40px rgba(0,0,0,0.7)',
        }}
      >
        Tokiniaina
      </h1>
      <p
        style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 'clamp(0.8rem, 2.4vw, 1.5rem)',
          letterSpacing: '0.32em',
          color: '#8f93b8',
          marginTop: 8,
          textShadow: '0 2px 24px rgba(0,0,0,0.9)',
        }}
      >
        ANDRIAMANANTSOA
      </p>

      <div
        className="mx-auto my-5 h-px w-24"
        style={{ background: 'linear-gradient(90deg, transparent, #00ffcc, transparent)' }}
      />

      <p
        style={{
          fontFamily: 'DM Sans, sans-serif',
          fontSize: '0.92rem',
          color: '#d3d5e6',
          textShadow: '0 2px 20px rgba(0,0,0,0.9)',
        }}
      >
        {t.sub} · {t.tag}
      </p>

      <div
        className="mt-6 inline-flex items-center gap-2 px-4 py-2"
        style={{
          border: '1px solid rgba(0,255,204,0.22)',
          background: 'rgba(3,6,10,0.7)',
          backdropFilter: 'blur(8px)',
        }}
      >
        <span
          className="block h-1.5 w-1.5 rounded-full"
          style={{ background: '#00ffcc', boxShadow: '0 0 8px #00ffcc', animation: 'pulse 2s ease-in-out infinite' }}
        />
        <span style={{ fontFamily: 'Space Mono, monospace', fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8fd8c7' }}>
          {fr ? 'Disponible · Remote' : 'Available · Remote'}
        </span>
      </div>

      <div className="mt-9 flex flex-col items-center gap-2">
        <span style={{ fontFamily: 'Space Mono, monospace', fontSize: 8, letterSpacing: '0.4em', textTransform: 'uppercase', color: '#8a90ad' }}>
          {fr ? 'Défile pour entrer' : 'Scroll to enter'}
        </span>
        <div className="relative h-9 w-px overflow-hidden" style={{ background: 'rgba(0,255,204,0.12)' }}>
          <div
            className="absolute left-0 top-0 h-1/2 w-full"
            style={{
              background: 'linear-gradient(to bottom, transparent, #00ffcc, transparent)',
              animation: 'vein-flow 2s linear infinite',
            }}
          />
        </div>
      </div>
    </div>
  )
}
