'use client'
import { useState, useEffect } from 'react'
import { STOPS } from '../room/config'
import { useLangStore } from '@/store/useLangStore'
import { ArrowUpRightIcon } from '../room/icons'

export default function Navbar({ active }: { active: number }) {
  const { lang, toggle } = useLangStore()
  const fr = lang === 'fr'
  const [dark, setDark] = useState(false)
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === 'dark')
  }, [])
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#080808' : '#ffffff')
  }, [dark])
  function changeTheme() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    setDark(!dark)
    try {
      localStorage.setItem('clickman-theme', theme)
    } catch {
      /* The current page still switches. */
    }
  }
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const dismiss = () => setOpen(false)
    window.addEventListener('scroll', dismiss, { passive: true })
    return () => window.removeEventListener('scroll', dismiss)
  }, [open])
  return (
    <header className="mast" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="brand">
        <button
          className="mini-guide"
          aria-label={fr ? 'Ouvrir le guide Clicky' : 'Open Clicky guide'}
          aria-haspopup="dialog"
          onClick={() => {
            setOpen(false)
            document.getElementById('clicky')?.click()
          }}
        >
          <svg width="37" height="34" viewBox="0 0 37 34" fill="none" aria-hidden>
            <path d="M18 9V5" stroke="currentColor" strokeWidth="2" />
            <circle cx="18" cy="4" r="3" fill="currentColor" />
            <rect x="1" y="14" width="35" height="11" rx="4" fill="currentColor" />
            <rect x="4" y="8" width="29" height="23" rx="10" fill="currentColor" />
            <rect x="7" y="12" width="23" height="15" rx="7" fill="var(--paper)" />
            <path d="M14 18v3m9-3v3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </button>
        <a href="#hero" onClick={() => setOpen(false)}>
          Clickman
        </a>
      </div>
      <nav id="links" className={open ? 'expanded' : ''}>
        {STOPS.slice(0, -1).map(({ id, label }, i) => (
          <a
            key={id}
            href={'#' + id}
            aria-current={active === i ? 'location' : undefined}
            onClick={() => setOpen(false)}
          >
            {label[fr ? 0 : 1]}
          </a>
        ))}
      </nav>
      <div className="tools">
        <button
          className="theme"
          onClick={changeTheme}
          aria-pressed={dark}
          aria-label={fr ? 'Mode sombre' : 'Dark mode'}
        >
          <svg
            width="21"
            height="21"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            fill="none"
            aria-hidden
          >
            <path className="crescent" d="M21 13a9 9 0 1 1-10-10 7.8 7.8 0 0 0 10 10Z" />
            <g className="sun">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5M4.2 19.8l1.5-1.5M18.3 5.7l1.5-1.5" />
            </g>
          </svg>
        </button>
        <button onClick={toggle} aria-label={fr ? 'Switch to English' : 'Passer en français'}>
          <span className={fr ? '' : 'selected'}>EN</span> / <span className={fr ? 'selected' : ''}>FR</span>
        </button>
        <a
          aria-current={active === STOPS.length - 1 ? 'location' : undefined}
          href="#contact"
          onClick={() => setOpen(false)}
        >
          Contact <ArrowUpRightIcon size={17} />
        </a>
        <button
          className="burger"
          aria-controls="links"
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          {open ? '×' : '☰'}
        </button>
      </div>
    </header>
  )
}
