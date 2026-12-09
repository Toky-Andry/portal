'use client'

import type { CSSProperties, ReactNode } from 'react'

export const mono: CSSProperties = {
  fontFamily: 'Space Mono, monospace',
  fontSize: 10,
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
  color: '#7f8aa8',
}

export const display: CSSProperties = {
  fontFamily: 'Cormorant Garamond, serif',
  fontWeight: 300,
  color: '#f2f2fa',
  lineHeight: 1.1,
}

export const body: CSSProperties = {
  fontFamily: 'DM Sans, sans-serif',
  fontSize: '0.86rem',
  lineHeight: 1.7,
  color: '#b9bdd4',
}

export function StopLabel({ index, text }: { index: number; text: string }) {
  return (
    <div className="mb-3 flex items-center gap-3">
      <span
        className="inline-block h-px w-7"
        style={{ background: 'linear-gradient(90deg, #00ffcc, rgba(0,255,204,0))' }}
      />
      <span style={{ ...mono, color: '#00ffcc' }}>
        {String(index).padStart(2, '0')} — {text}
      </span>
    </div>
  )
}

export function PanelCard({
  visible,
  children,
  className = '',
  padded = true,
}: {
  visible: boolean
  children: ReactNode
  className?: string
  padded?: boolean
}) {
  return (
    <div
      className={`relative w-full transition-all duration-700 ease-out ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-8 opacity-0'
      } ${className}`}
    >
      <div
        className="relative overflow-hidden"
        style={{
          background: 'linear-gradient(160deg, rgba(12,15,24,0.88), rgba(6,8,13,0.84))',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 40px 100px rgba(0,0,0,0.55)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
        }}
      >
        <span
          className="absolute left-0 top-0 h-[2px] w-24"
          style={{ background: 'linear-gradient(90deg, #00ffcc, rgba(0,255,204,0))' }}
        />
        {padded ? <div className="p-6 sm:p-8">{children}</div> : children}
      </div>
    </div>
  )
}

/** Renders <b>…</b> and <teal>…</teal> without innerHTML. */
export function Rich({ text }: { text: string }) {
  const out: ReactNode[] = []
  let mode: 'normal' | 'bold' | 'teal' = 'normal'

  text.split(/(<b>|<\/b>|<teal>|<\/teal>)/g).forEach((token, i) => {
    if (token === '<b>') mode = 'bold'
    else if (token === '</b>') mode = 'normal'
    else if (token === '<teal>') mode = 'teal'
    else if (token === '</teal>') mode = 'normal'
    else if (token) {
      out.push(
        <span
          key={i}
          style={{
            color: mode === 'teal' ? '#00ffcc' : mode === 'bold' ? '#ffffff' : undefined,
            fontWeight: mode === 'normal' ? 400 : 500,
          }}
        >
          {token}
        </span>
      )
    }
  })

  return <>{out}</>
}

export const TAG_STYLE: CSSProperties = {
  fontFamily: 'Space Mono, monospace',
  fontSize: 9,
  letterSpacing: '0.08em',
  padding: '3px 9px',
  color: '#9aa1bd',
  border: '1px solid rgba(255,255,255,0.09)',
  background: 'rgba(255,255,255,0.02)',
  whiteSpace: 'nowrap',
}
