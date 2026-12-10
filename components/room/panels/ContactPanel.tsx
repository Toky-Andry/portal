'use client'

import { useState } from 'react'
import { T } from '@/lib/translations'
import type { Lang } from '@/store/useLangStore'
import { PanelCard, StopLabel, body, display, mono } from '../ui'
import { ArrowRightIcon, GitHubIcon, MailIcon, WhatsAppIcon } from '../icons'

const MAX_MESSAGE = 1200

const fieldCss = `
  .cf-field {
    width: 100%;
    background: rgba(255,255,255,0.035);
    border: 1px solid rgba(255,255,255,0.09);
    color: #eef0fa;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.84rem;
    line-height: 1.5;
    padding: 11px 13px;
    outline: none;
    transition: border-color .25s, background .25s, box-shadow .25s;
  }
  .cf-field::placeholder { color: #5d6382; }
  .cf-field:hover { border-color: rgba(255,255,255,0.16); }
  .cf-field:focus {
    border-color: rgba(0,255,204,0.5);
    background: rgba(0,255,204,0.04);
    box-shadow: 0 0 0 3px rgba(0,255,204,0.08);
  }
  .cf-field:focus-visible { outline: none; }
  .cf-label {
    display: block;
    font-family: 'Space Mono', monospace;
    font-size: 8.5px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #8a90ad;
    margin-bottom: 6px;
  }
  .cf-send { transition: background .25s, color .25s, box-shadow .25s; }
  .cf-send:not(:disabled):hover {
    background: #00ffcc;
    color: #04110e;
    box-shadow: 0 14px 34px rgba(0,255,204,0.22);
  }
  .cf-send svg { transition: transform .25s; }
  .cf-send:not(:disabled):hover svg { transform: translateX(4px); }
  .cf-link {
    transition: border-color .25s, background .25s, transform .25s;
  }
  .cf-link:hover {
    border-color: rgba(0,255,204,0.4);
    background: rgba(0,255,204,0.05);
    transform: translateY(-2px);
  }
  .cf-link--wa:hover {
    border-color: rgba(37,211,102,0.45);
    background: rgba(37,211,102,0.06);
  }
  .panel-scroll.cf-scroll { max-height: 74svh; }
  .cf-channel-value { display: none; }
  @media (min-width: 420px) {
    .cf-channel-value { display: block; }
  }
  .cf-dot {
    animation: cfPulse 2.4s ease-in-out infinite;
  }
  @keyframes cfPulse {
    0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(0,255,204,0.5); }
    50% { opacity: .55; box-shadow: 0 0 0 5px rgba(0,255,204,0); }
  }
  @media (prefers-reduced-motion: reduce) {
    .cf-send, .cf-link, .cf-field { transition: none; }
    .cf-dot { animation: none; }
  }
`

export default function ContactPanel({ lang, active }: { lang: Lang; active: boolean }) {
  const t = T[lang].contact
  const fr = lang === 'fr'
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (sending) return
    setSending(true)
    setError(false)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setSent(true)
        setForm({ name: '', email: '', message: '' })
      } else setError(true)
    } catch {
      setError(true)
    } finally {
      setSending(false)
    }
  }

  const channels = [
    {
      href: 'mailto:itclickmantoky@gmail.com',
      label: fr ? 'Email' : 'Email',
      value: 'itclickmantoky',
      icon: <MailIcon size={16} />,
      external: false,
      tone: '#00ffcc',
    },
    {
      href: 'https://wa.me/261329320985',
      label: 'WhatsApp',
      value: '+261 32 93 209 85',
      icon: <WhatsAppIcon size={16} />,
      external: true,
      tone: '#25d366',
    },
    {
      href: 'https://github.com/Toky-Andry',
      label: 'GitHub',
      value: '@Toky-Andry',
      icon: <GitHubIcon size={16} />,
      external: true,
      tone: '#d4d7e6',
    },
  ]

  return (
    <PanelCard visible={active}>
      <style>{fieldCss}</style>
      <div className="stop-scroll panel-scroll cf-scroll">
        <StopLabel index={5} text={fr ? 'Sortie' : 'Exit'} />

        <div className="mb-1 flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <h2 style={{ ...display, fontSize: 'clamp(1.6rem, 3.6vw, 2.3rem)' }}>{t.h2}</h2>
          <span
            className="inline-flex items-center gap-2"
            style={{
              ...mono,
              fontSize: 8,
              padding: '5px 9px',
              border: '1px solid rgba(0,255,204,0.25)',
              background: 'rgba(0,255,204,0.05)',
              color: '#00ffcc',
              letterSpacing: '0.14em',
            }}
          >
            <span className="cf-dot block h-1.5 w-1.5 rounded-full" style={{ background: '#00ffcc' }} />
            {t.badge}
          </span>
        </div>

        <p style={{ ...body, fontSize: '0.78rem', color: '#9aa0bd', marginBottom: '1rem' }}>{t.sub}</p>

        {/* direct channels */}
        <div className="mb-4 grid grid-cols-3 gap-2">
          {channels.map(c => (
            <a
              key={c.label}
              href={c.href}
              {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={`cf-link flex flex-col gap-1.5 px-3 py-2.5 ${
                c.label === 'WhatsApp' ? 'cf-link--wa' : ''
              }`}
              style={{
                border: '1px solid rgba(255,255,255,0.09)',
                background: 'rgba(255,255,255,0.02)',
                minWidth: 0,
              }}
            >
              <span style={{ color: c.tone }}>{c.icon}</span>
              <span style={{ ...mono, fontSize: 7.5, color: '#8a90ad', display: 'block', letterSpacing: '0.14em' }}>
                {c.label}
              </span>
              <span
                className="cf-channel-value block truncate"
                style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.72rem', color: '#eef0fa' }}
              >
                {c.value}
              </span>
            </a>
          ))}
        </div>

        {sent ? (
          <div
            className="flex flex-col items-center justify-center px-5 py-7 text-center"
            style={{
              border: '1px solid rgba(0,255,204,0.22)',
              background:
                'radial-gradient(ellipse at 50% 0%, rgba(0,255,204,0.1), rgba(0,255,204,0.02) 60%, transparent 100%)',
            }}
          >
            <svg width="46" height="46" viewBox="0 0 52 52" fill="none" aria-hidden>
              <circle cx="26" cy="26" r="24" stroke="rgba(0,255,204,0.35)" strokeWidth="1" />
              <circle cx="26" cy="26" r="19" fill="rgba(0,255,204,0.08)" />
              <path
                d="M17 26.5l6 6 12-13"
                stroke="#00ffcc"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <h3 style={{ ...display, fontSize: '1.45rem', marginTop: 10 }}>{t.sent_title}</h3>
            <p style={{ ...body, fontSize: '0.82rem', marginTop: 6, maxWidth: 320 }}>{t.sent_sub}</p>
            <button
              type="button"
              onClick={() => {
                setSent(false)
                setError(false)
              }}
              className="cf-link mt-6 inline-flex items-center gap-2"
              style={{
                ...mono,
                fontSize: 8.5,
                padding: '9px 16px',
                color: '#eef0fa',
                border: '1px solid rgba(255,255,255,0.14)',
                background: 'transparent',
                cursor: 'pointer',
              }}
            >
              {t.again}
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate={false} className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="cf-label">{t.name}</span>
                <input
                  type="text"
                  required
                  autoComplete="name"
                  placeholder={t.placeholder_name}
                  value={form.name}
                  onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  className="cf-field"
                />
              </label>
              <label className="block">
                <span className="cf-label">{t.email}</span>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={t.placeholder_email}
                  value={form.email}
                  onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                  className="cf-field"
                />
              </label>
            </div>

            <label className="block">
              <span className="cf-label">{t.message}</span>
              <textarea
                required
                rows={3}
                maxLength={MAX_MESSAGE}
                placeholder={t.placeholder_msg}
                value={form.message}
                onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                className="cf-field"
                style={{ resize: 'none' }}
              />
              <span
                className="mt-1 block text-right"
                style={{ ...mono, fontSize: 7.5, color: '#5d6382', letterSpacing: '0.1em' }}
              >
                {form.message.length} / {MAX_MESSAGE}
              </span>
            </label>

            {error && (
              <p
                style={{
                  ...mono,
                  fontSize: 8,
                  color: '#ff8080',
                  letterSpacing: '0.06em',
                  borderLeft: '2px solid rgba(255,128,128,0.6)',
                  paddingLeft: 8,
                }}
              >
                {t.error_msg}
              </p>
            )}

            <button
              type="submit"
              disabled={sending}
              className="cf-send inline-flex w-full items-center justify-center gap-2"
              style={{
                padding: '13px',
                background: sending ? 'rgba(0,255,204,0.06)' : 'rgba(0,255,204,0.12)',
                border: '1px solid rgba(0,255,204,0.4)',
                color: '#00ffcc',
                fontFamily: 'Space Mono, monospace',
                fontSize: 9,
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                cursor: sending ? 'wait' : 'pointer',
              }}
            >
              {sending ? t.sending : t.send}
              {!sending && <ArrowRightIcon size={14} />}
            </button>
          </form>
        )}

        <div
          className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <span style={{ ...mono, fontSize: 7.5, color: '#5d6382', letterSpacing: '0.1em' }}>
            © 2026 Tokiniaina Andriamanantsoa
          </span>
          <span style={{ ...mono, fontSize: 7.5, color: '#5d6382', letterSpacing: '0.1em' }}>
            Next.js · R3F
          </span>
        </div>
      </div>
    </PanelCard>
  )
}
