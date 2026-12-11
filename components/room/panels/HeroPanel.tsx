'use client'

import { T } from '@/lib/translations'
import type { Lang } from '@/store/useLangStore'
import { GlobeIcon } from '../icons'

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

      <div className="mx-auto flex justify-center" style={{ marginBottom: 'clamp(8px, 2vh, 20px)' }}>
        <img
          src="/profile-avatar.jpg"
          alt={fr ? 'Photo de Tokiniaina ANDRIAMANANTSOA' : 'Photo of Tokiniaina ANDRIAMANANTSOA'}
          width={128}
          height={128}
          loading="eager"
          decoding="async"
          className="rounded-full object-cover"
          style={{
            width: 'clamp(64px, min(18vw, 13vh), 128px)',
            height: 'clamp(64px, min(18vw, 13vh), 128px)',
            border: '1px solid rgba(0,255,204,0.35)',
            boxShadow: '0 0 0 4px rgba(3,5,9,0.55), 0 0 40px rgba(0,255,204,0.18), 0 8px 30px rgba(0,0,0,0.6)',
          }}
        />
      </div>

      <p
        style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: 10,
          letterSpacing: '0.42em',
          textTransform: 'uppercase',
          color: '#00ffcc',
          marginBottom: 'clamp(6px, 1.6vh, 18px)',
        }}
      >
        {fr ? 'Chambre de développeur' : "Developer's room"}
      </p>

      <h1
        style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontWeight: 300,
          color: '#f7f7ff',
          fontSize: 'clamp(2rem, min(9vw, 8.5vh), 6rem)',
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
          fontSize: 'clamp(0.9rem, min(2.8vw, 3vh), 1.8rem)',
          letterSpacing: '0.18em',
          color: '#b9bdd4',
          marginTop: 6,
          textShadow: '0 2px 24px rgba(0,0,0,0.9)',
        }}
      >
        ANDRIAMANANTSOA
      </p>

      <div
        className="mx-auto h-px w-24"
        style={{
          marginTop: 'clamp(8px, 2vh, 20px)',
          marginBottom: 'clamp(8px, 2vh, 20px)',
          background: 'linear-gradient(90deg, transparent, #00ffcc, transparent)',
        }}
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

      {/* Trois offres claires */}
      <div className="flex flex-wrap justify-center gap-2" style={{ marginTop: 'clamp(6px, 2vh, 20px)' }}>
        {(fr
          ? ['Sites web', 'Applications métier', 'Automatisation IA']
          : ['Websites', 'Business apps', 'AI automation']
        ).map(o => (
          <span
            key={o}
            className="inline-flex items-center"
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 8,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              padding: '6px 12px',
              borderRadius: 999,
              border: '1px solid rgba(0,255,204,0.28)',
              background: 'rgba(0,255,204,0.05)',
              color: '#8ff5e4',
            }}
          >
            {o}
          </span>
        ))}
      </div>

      {/* CV visible dès l'arrivée */}
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center" style={{ marginTop: 'clamp(8px, 2.5vh, 24px)' }}>
        <a
          href={fr ? '/CV/FR.pdf' : '/CV/ENG.pdf'}
          download
          className="inline-flex items-center gap-2"
          style={{
            fontFamily: 'Space Mono, monospace',
            fontSize: 9,
            fontWeight: 700,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            padding: '10px 20px',
            borderRadius: 999,
            background: 'linear-gradient(120deg, #00ffcc 0%, #46e6cf 55%, #9b5de5 140%)',
            color: '#04120e',
            border: 'none',
          }}
        >
          {fr ? 'Télécharger mon CV' : 'Download my CV'}
        </a>
        <div
          className="inline-flex items-center gap-2 px-4 py-2"
          style={{ background: 'transparent' }}
        >
          <GlobeIcon size={12} className="shrink-0" />
          <span style={{ fontFamily: 'Space Mono, monospace', fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8fd8c7' }}>
            {fr ? 'Disponible · Remote' : 'Available · Remote'}
          </span>
        </div>
      </div>

      <div className="hero-scroll-hint flex flex-col items-center gap-2" style={{ marginTop: 'clamp(10px, 3vh, 36px)' }}>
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
