'use client'

import { useRef, useState } from 'react'
import { T } from '@/lib/translations'
import type { Lang } from '@/store/useLangStore'
import { PanelCard, StopLabel, body, display, mono } from '../ui'
import { ArrowRightIcon, CheckIcon, GitHubIcon, MailIcon, WhatsAppIcon } from '../icons'

const MAX_MESSAGE = 1200

export default function ContactPanel({ lang, active }: { lang: Lang; active: boolean }) {
  const t = T[lang].contact
  const fr = lang === 'fr'
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  // Time the visitor spends on the form. Bots send it in under a second.
  const startedAt = useRef(Date.now())

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (sending) return
    setSending(true)
    setError(false)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          website: honeypot,
          elapsed: Date.now() - startedAt.current,
        }),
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
      label: 'Email',
      value: 'itclickmantoky',
      icon: <MailIcon size={16} />,
      external: false,
      tone: 'var(--ink)',
    },
    {
      href: 'https://wa.me/261329320985',
      label: 'WhatsApp',
      value: '+261 32 93 209 85',
      icon: <WhatsAppIcon size={16} />,
      external: true,
      tone: 'var(--ink)',
    },
    {
      href: 'https://github.com/Toky-Andry',
      label: 'GitHub',
      value: '@Toky-Andry',
      icon: <GitHubIcon size={16} />,
      external: true,
      tone: 'var(--ink)',
    },
  ]

  return (
    <PanelCard visible={active}>
      <div className="stop-scroll panel-scroll cf-scroll">
        <StopLabel index={7} text="Contact" />

        <div className="mb-1 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
          <h2 style={{ ...display, fontSize: 'clamp(1.45rem, 3.1vw, 1.95rem)' }}>{t.h2}</h2>
          <span
            className="cf-badge inline-flex items-center gap-1.5"
            style={{ ...mono, fontSize: 11, padding: '4px 10px', letterSpacing: '0.12em' }}
          >
            <span
              className="flex h-3.5 w-3.5 items-center justify-center rounded-full"
              style={{ background: 'var(--ink)', color: 'var(--paper)', boxShadow: '0 0 10px rgba(var(--rgb),0.45)' }}
            >
              <CheckIcon size={8} />
            </span>
            {t.badge}
          </span>
        </div>

        <p style={{ ...body, fontSize: '0.92rem', color: 'var(--secondary)', marginBottom: '0.85rem', lineHeight: 1.6 }}>{t.sub}</p>

        {/* direct channels */}
        <div className="mb-3 grid grid-cols-3 gap-1.5">
          {channels.map(c => (
            <a
              key={c.label}
              href={c.href}
              {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={`cf-link flex items-center gap-2 px-2.5 py-2 ${
                c.label === 'WhatsApp' ? 'cf-link--wa' : ''
              }`}
              style={{
                border: '1px solid rgba(var(--rgb),0.08)',
                background: 'rgba(var(--rgb),0.02)',
                minWidth: 0,
                borderRadius: 12,
              }}
            >
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                style={{ background: 'rgba(var(--rgb),0.05)', color: c.tone }}
              >
                {c.icon}
              </span>
              <span className="min-w-0">
                <span style={{ ...mono, fontSize: 11, color: 'var(--secondary)', display: 'block', letterSpacing: '0.12em' }}>
                  {c.label}
                </span>
                <span
                  className="cf-channel-value block truncate"
                  style={{ fontFamily: 'var(--font-body)', fontSize: '0.69rem', color: 'var(--ink)' }}
                >
                  {c.value}
                </span>
              </span>
            </a>
          ))}
        </div>

        {sent ? (
          <div
            role="status"
            className="flex flex-col items-center justify-center px-5 py-7 text-center"
            style={{
              borderRadius: 20,
              border: '1px solid rgba(var(--rgb),0.22)',
              background:
                'radial-gradient(ellipse at 50% 0%, rgba(var(--rgb),0.1), rgba(var(--rgb),0.02) 60%, transparent 100%)',
            }}
          >
            <svg width="46" height="46" viewBox="0 0 52 52" fill="none" aria-hidden>
              <circle cx="26" cy="26" r="24" stroke="rgba(var(--rgb),0.35)" strokeWidth="1" />
              <circle cx="26" cy="26" r="19" fill="rgba(var(--rgb),0.08)" />
              <path
                d="M17 26.5l6 6 12-13"
                stroke="var(--ink)"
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
                fontSize: 11,
                padding: '9px 16px',
                color: 'var(--ink)',
                border: '1px solid rgba(var(--rgb),0.14)',
                background: 'transparent',
                cursor: 'pointer',
              }}
            >
              {t.again}
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate={false} className="space-y-3">
            {/* Trap field: people never see it, bots fill it in. */}
            <div aria-hidden="true" style={{ position: 'absolute', left: -9999, top: 'auto', width: 1, height: 1, overflow: 'hidden' }}>
              <label htmlFor="cf-website">Website</label>
              <input
                id="cf-website"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={e => setHoneypot(e.target.value)}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-2">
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
                className="mt-0.5 block text-right"
                style={{ ...mono, fontSize: 11, color: 'var(--secondary)', letterSpacing: '0.1em' }}
              >
                {form.message.length} / {MAX_MESSAGE}
              </span>
            </label>

            {error && (
              <p
                role="alert"
                style={{
                  ...mono,
                  fontSize: 11,
                  color: 'var(--ink)',
                  letterSpacing: '0.06em',
                  borderLeft: '2px solid rgba(var(--rgb),0.6)',
                  paddingLeft: 8,
                }}
              >
                {t.error_msg}
              </p>
            )}

            <button
              type="submit"
              disabled={sending}
              className="cf-send ml-auto flex w-auto items-center justify-center gap-2"
              style={{
                padding: '10px 22px',
                borderRadius: 999,
                background: sending
                  ? 'rgba(var(--rgb),0.16)'
                  : 'var(--ink)',
                border: 'none',
                color: sending ? 'var(--ink)' : 'var(--paper)',
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.18em',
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
          style={{ borderTop: '1px solid rgba(var(--rgb),0.06)' }}
        >
          <span style={{ ...mono, fontSize: 11, color: 'var(--secondary)', letterSpacing: '0.1em' }}>
            © 2026 Tokiniaina Andriamanantsoa
          </span>
          <span style={{ ...mono, fontSize: 11, color: 'var(--secondary)', letterSpacing: '0.1em' }}>
            Next.js · WebGL
          </span>
        </div>
      </div>
    </PanelCard>
  )
}
