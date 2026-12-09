'use client'

import { useState } from 'react'
import { T } from '@/lib/translations'
import type { Lang } from '@/store/useLangStore'
import { PanelCard, StopLabel, body, display, mono } from '../ui'
import { GitHubIcon, MailIcon, WhatsAppIcon } from '../icons'

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'rgba(255,255,255,0.02)',
  border: '1px solid rgba(255,255,255,0.1)',
  color: '#eef0fa',
  fontFamily: 'DM Sans, sans-serif',
  fontSize: '0.8rem',
  padding: '9px 11px',
  outline: 'none',
}

export default function ContactPanel({ lang, active }: { lang: Lang; active: boolean }) {
  const t = T[lang].contact
  const fr = lang === 'fr'
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    setError(false)
    try {
      const res = await fetch('https://formspree.io/f/xpqjlgvb', {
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

  return (
    <PanelCard visible={active}>
      <div className="stop-scroll max-h-[60svh] overflow-y-auto lg:max-h-[74svh]">
        <StopLabel index={5} text={fr ? 'Sortie' : 'Exit'} />
        <h2 style={{ ...display, fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', marginBottom: '0.5rem' }}>
          {t.h2}
        </h2>
        <p style={{ ...body, fontSize: '0.78rem', color: '#9aa0bd', marginBottom: '1.2rem' }}>{t.sub}</p>

        <div className="mb-5 flex flex-wrap gap-2">
          <a
            href="mailto:itclickmantoky@gmail.com"
            className="inline-flex items-center gap-2 transition-colors"
            style={{ ...mono, fontSize: 9, padding: '7px 12px', color: '#eef0fa', border: '1px solid rgba(255,255,255,0.12)' }}
          >
            <MailIcon size={13} />
            Email
          </a>
          <a
            href="https://wa.me/261329320985"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2"
            style={{ ...mono, fontSize: 9, padding: '7px 12px', color: '#25d366', border: '1px solid rgba(37,211,102,0.3)' }}
          >
            <WhatsAppIcon size={13} />
            WhatsApp
          </a>
          <a
            href="https://github.com/Toky-Andry"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2"
            style={{ ...mono, fontSize: 9, padding: '7px 12px', color: '#d4d7e6', border: '1px solid rgba(255,255,255,0.12)' }}
          >
            <GitHubIcon size={13} />
            GitHub
          </a>
        </div>

        {sent ? (
          <div className="py-8 text-center" style={{ border: '1px solid rgba(0,255,204,0.2)', background: 'rgba(0,255,204,0.03)' }}>
            <p style={{ ...display, fontSize: '2rem', color: '#00ffcc' }}>✦</p>
            <h3 style={{ ...display, fontSize: '1.3rem', marginTop: 6 }}>{t.sent_title}</h3>
            <p style={{ ...body, fontSize: '0.78rem', marginTop: 4 }}>{t.sent_sub}</p>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block">
                <span style={{ ...mono, fontSize: 8, color: '#8a90ad', display: 'block', marginBottom: 5 }}>{t.name}</span>
                <input
                  type="text"
                  required
                  placeholder={t.placeholder_name}
                  value={form.name}
                  onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  style={inputStyle}
                />
              </label>
              <label className="block">
                <span style={{ ...mono, fontSize: 8, color: '#8a90ad', display: 'block', marginBottom: 5 }}>{t.email}</span>
                <input
                  type="email"
                  required
                  placeholder={t.placeholder_email}
                  value={form.email}
                  onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                  style={inputStyle}
                />
              </label>
            </div>
            <label className="block">
              <span style={{ ...mono, fontSize: 8, color: '#8a90ad', display: 'block', marginBottom: 5 }}>{t.message}</span>
              <textarea
                required
                rows={4}
                placeholder={t.placeholder_msg}
                value={form.message}
                onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                style={{ ...inputStyle, resize: 'none' }}
              />
            </label>

            {error && (
              <p style={{ ...mono, fontSize: 8, color: '#ff8080', letterSpacing: '0.06em' }}>{t.error_msg}</p>
            )}

            <button
              type="submit"
              disabled={sending}
              style={{
                width: '100%',
                padding: '11px',
                background: sending ? 'transparent' : 'rgba(0,255,204,0.08)',
                border: '1px solid rgba(0,255,204,0.35)',
                color: '#00ffcc',
                fontFamily: 'Space Mono, monospace',
                fontSize: 9,
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                cursor: sending ? 'not-allowed' : 'pointer',
              }}
            >
              {sending ? t.sending : t.send}
            </button>
          </form>
        )}

        <p style={{ ...mono, fontSize: 7, color: '#5d6382', marginTop: '1.2rem', letterSpacing: '0.12em' }}>
          © 2026 Tokiniaina Andriamanantsoa — Next.js · R3F
        </p>
      </div>
    </PanelCard>
  )
}
