'use client'

import { useRef, useState, type FormEvent } from 'react'
import { T } from '@/lib/translations'
import type { Lang } from '@/store/useLangStore'
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon, GitHubIcon, MailIcon, WhatsAppIcon } from '../icons'

const MAX_MESSAGE = 1200

const channels = [
  { href: 'mailto:itclickmantoky@gmail.com', label: 'Email', value: 'itclickmantoky@gmail.com', Icon: MailIcon },
  { href: 'https://wa.me/261329320985', label: 'WhatsApp', value: '+261 32 93 209 85', Icon: WhatsAppIcon },
  { href: 'https://github.com/Toky-Andry', label: 'GitHub', value: '@Toky-Andry', Icon: GitHubIcon },
]

export default function ContactPanel({ lang }: { lang: Lang }) {
  const t = T[lang].contact
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const startedAt = useRef(Date.now())

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return
    setSending(true)
    setError(false)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, website: honeypot, elapsed: Date.now() - startedAt.current }),
      })
      if (response.ok) {
        setSent(true)
        setForm({ name: '', email: '', message: '' })
      } else {
        setError(true)
      }
    } catch {
      setError(true)
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <h2 className="chapter-title closing-title">Contact</h2>
      <p className="contact-intro">{t.sub}</p>
      <div className="contact-layout">
        <div className="contact-message">
          {sent ? (
            <div className="contact-success" role="status">
              <CheckIcon size={24} />
              <h3>{t.sent_title}</h3>
              <p>{t.sent_sub}</p>
              <button
                className="resume-link"
                type="button"
                onClick={() => {
                  startedAt.current = Date.now()
                  setSent(false)
                }}
              >
                {t.again}
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="contact-form">
              <div className="contact-trap" aria-hidden="true">
                <label htmlFor="cf-website">Website</label>
                <input
                  id="cf-website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>
              <div className="contact-identity">
                <label>
                  {t.name}
                  <input
                    name="name"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm((previous) => ({ ...previous, name: e.target.value }))}
                  />
                </label>
                <label>
                  {t.email}
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm((previous) => ({ ...previous, email: e.target.value }))}
                  />
                </label>
              </div>
              <label htmlFor="contact-message">{t.message}</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                maxLength={MAX_MESSAGE}
                aria-describedby="contact-count"
                placeholder={t.placeholder_msg}
                value={form.message}
                onChange={(e) => setForm((previous) => ({ ...previous, message: e.target.value }))}
              />
              <p className="contact-count" id="contact-count">{form.message.length} / {MAX_MESSAGE}</p>
              {error && <p role="alert">{t.error_msg}</p>}
              <button className="closing-action" type="submit" disabled={sending}>
                {sending ? t.sending : t.send} <ArrowRightIcon size={16} />
              </button>
            </form>
          )}
        </div>
        <div className="contact-direct">
          <h3>{t.direct}</h3>
          <ul>
            {channels.map(({ href, label, value, Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  className="contact-channel"
                  target={href.startsWith('https:') ? '_blank' : undefined}
                  rel={href.startsWith('https:') ? 'noopener noreferrer' : undefined}
                >
                  <Icon size={17} />
                  <span><strong>{label}</strong><small>{value}</small></span>
                  <ArrowUpRightIcon size={14} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <footer className="closing-footer">
        <span>© 2026 Tokiniaina Andriamanantsoa</span>
        <a className="resume-link" href="#hero">
          {lang === 'fr' ? 'Haut de page' : 'Back to top'} <span aria-hidden>↑</span>
        </a>
      </footer>
    </>
  )
}
