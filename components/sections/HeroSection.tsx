'use client'

import { useEffect, useRef, useState } from 'react'
import { useLangStore } from '@/store/useLangStore'
import { T } from '@/lib/translations'

const SKILLS = [
  { id: 'react',    label: 'React',          icon: '⚛',  color: '#00ffcc' },
  { id: 'nextjs',   label: 'Next.js',        icon: '▲',  color: '#e8e8f0' },
  { id: 'ts',       label: 'TypeScript',     icon: 'TS', color: '#3b82f6' },
  { id: 'node',     label: 'Node.js',        icon: '⬡',  color: '#84cc16' },
  { id: 'express',  label: 'Express',        icon: '⬡',  color: '#9ca3af' },
  { id: 'pg',       label: 'PostgreSQL',     icon: '◈',  color: '#60a5fa' },
  { id: 'mongo',    label: 'MongoDB',        icon: '◉',  color: '#4ade80' },
  { id: 'docker',   label: 'Docker',         icon: '◈',  color: '#38bdf8' },
  { id: 'git',      label: 'Git / GitLab',   icon: '⊕',  color: '#fb923c' },
  { id: 'tailwind', label: 'Tailwind',       icon: '◎',  color: '#22d3ee' },
  { id: 'flutter',  label: 'Flutter',        icon: '✦',  color: '#67e8f9' },
  { id: 'figma',    label: 'Figma',          icon: '✦',  color: '#f472b6' },
  { id: 'prompt',   label: 'Prompt Eng.',    icon: '🤖', color: '#a78bfa' },
  { id: 'api',      label: 'REST API / JWT', icon: '⚡', color: '#fbbf24' },
  { id: 'cicd',     label: 'CI/CD',          icon: '⟳',  color: '#34d399' },
  { id: 'vercel',   label: 'Vercel',         icon: '▲',  color: '#e8e8f0' },
  { id: 'stripe',   label: 'Stripe',         icon: '◈',  color: '#818cf8' },
  { id: 'vue',      label: 'Vue.js',         icon: '◉',  color: '#4ade80' },
  { id: 'python',   label: 'Python',         icon: '🐍', color: '#facc15' },
]

// Ligne 1 : skills pairs — défile vers la gauche
const ROW1 = SKILLS.filter((_, i) => i % 2 === 0)
// Ligne 2 : skills impairs — défile vers la droite
const ROW2 = SKILLS.filter((_, i) => i % 2 !== 0)

const ORBIT_DEFS = [
  { rxFactor: 0.40, ryFactor: 0.26, speed:  0.00016, tilt: -10, skillIdxs: [0, 3, 6, 9,  12, 15, 18] },
  { rxFactor: 0.30, ryFactor: 0.19, speed: -0.00024, tilt:  14, skillIdxs: [1, 4, 7, 10, 13, 16]     },
  { rxFactor: 0.20, ryFactor: 0.13, speed:  0.00038, tilt:   6, skillIdxs: [2, 5, 8, 11, 14]         },
  { rxFactor: 0.11, ryFactor: 0.07, speed: -0.00055, tilt:  -4, skillIdxs: [17]                       },
]

interface BadgePos { x: number; y: number }

// ── Composant badge ticker ──
function TickerBadge({ skill }: { skill: typeof SKILLS[0] }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      background: 'rgba(4,4,12,0.85)',
      border: `1px solid ${skill.color}25`,
      padding: '5px 12px',
      backdropFilter: 'blur(12px)',
      whiteSpace: 'nowrap',
      flexShrink: 0,
      marginRight: 10,
    }}>
      <span style={{ color: skill.color, fontFamily: 'Space Mono,monospace', fontSize: '9px', fontWeight: 700 }}>
        {skill.icon}
      </span>
      <span style={{ color: '#5a5a7a', fontFamily: 'Space Mono,monospace', fontSize: '7px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
        {skill.label}
      </span>
    </div>
  )
}

// ── Ligne de ticker ──
function TickerRow({ skills, direction }: { skills: typeof SKILLS; direction: 'left' | 'right' }) {
  // On duplique 3x pour un scroll infini fluide
  const repeated = [...skills, ...skills, ...skills]
  const animName = direction === 'left' ? 'ticker-left' : 'ticker-right'
  const duration = direction === 'left' ? '22s' : '28s'

  return (
    <div style={{
      overflow: 'hidden',
      width: '100%',
      maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
      WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
    }}>
      <div style={{
        display: 'inline-flex',
        animation: `${animName} ${duration} linear infinite`,
        willChange: 'transform',
      }}>
        {repeated.map((skill, i) => (
          <TickerBadge key={`${skill.id}-${i}`} skill={skill} />
        ))}
      </div>
    </div>
  )
}

export default function HeroSection() {
  const { lang }   = useLangStore()
  const t          = T[lang].hero
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef  = useRef<HTMLCanvasElement>(null)
  const animRef    = useRef<number>(0)
  const mouse      = useRef({ x: -9999, y: -9999 })
  const angles     = useRef(ORBIT_DEFS.map((_, i) => (i / ORBIT_DEFS.length) * Math.PI * 2))
  const [mounted, setMounted]     = useState(false)
  const [isMobile, setIsMobile]   = useState(false)
  const [positions, setPositions] = useState<BadgePos[]>(SKILLS.map(() => ({ x: 0, y: 0 })))

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    setMounted(true)
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  // ── Animation orbites DESKTOP ──
  useEffect(() => {
    if (!mounted || isMobile) return
    const canvas  = canvasRef.current
    const section = sectionRef.current
    if (!canvas || !section) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width  = section.offsetWidth
      canvas.height = section.offsetHeight
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(section)

    const onMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect()
      mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }
    const onMouseLeave = () => { mouse.current = { x: -9999, y: -9999 } }
    section.addEventListener('mousemove',  onMouseMove)
    section.addEventListener('mouseleave', onMouseLeave)

    const draw = () => {
      animRef.current = requestAnimationFrame(draw)
      const W = canvas.width, H = canvas.height
      const cx = W / 2, cy = H / 2
      ctx.clearRect(0, 0, W, H)

      const mdx   = mouse.current.x - cx
      const mdy   = mouse.current.y - cy
      const mdist = Math.sqrt(mdx*mdx + mdy*mdy)
      const boost = mdist < 200 ? (1 - mdist/200) * 0.00010 : 0

      const newPos: BadgePos[] = SKILLS.map(() => ({ x: 0, y: 0 }))

      ORBIT_DEFS.forEach((orbit, oi) => {
        const rx = W * orbit.rxFactor, ry = H * orbit.ryFactor
        const tiltRad = (orbit.tilt * Math.PI) / 180
        angles.current[oi] += orbit.speed + boost * Math.sign(orbit.speed)

        ctx.save()
        ctx.translate(cx, cy)
        ctx.rotate(tiltRad)
        ctx.beginPath()
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2)
        ctx.strokeStyle = 'rgba(0,255,204,0.05)'
        ctx.lineWidth = 0.7
        ctx.setLineDash([2, 10])
        ctx.stroke()
        ctx.setLineDash([])
        ctx.restore()

        orbit.skillIdxs.forEach((skillIdx, si) => {
          const angle = angles.current[oi] + (si / orbit.skillIdxs.length) * Math.PI * 2
          const ex = Math.cos(angle) * rx, ey = Math.sin(angle) * ry
          newPos[skillIdx] = {
            x: cx + ex * Math.cos(tiltRad) - ey * Math.sin(tiltRad),
            y: cy + ex * Math.sin(tiltRad) + ey * Math.cos(tiltRad),
          }
        })
      })

      ORBIT_DEFS.forEach((orbit) => {
        const n = orbit.skillIdxs.length
        for (let i = 0; i < n; i++) {
          const a = newPos[orbit.skillIdxs[i]]
          const b = newPos[orbit.skillIdxs[(i+1) % n]]
          if (!a.x || !b.x) continue
          const dx = a.x-b.x, dy = a.y-b.y
          if (Math.sqrt(dx*dx+dy*dy) < 350) {
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = 'rgba(0,255,204,0.04)'; ctx.lineWidth = 0.5; ctx.stroke()
          }
        }
      })

      setPositions([...newPos])
    }
    draw()

    return () => {
      cancelAnimationFrame(animRef.current)
      ro.disconnect()
      section.removeEventListener('mousemove',  onMouseMove)
      section.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [mounted, isMobile])

  // ══════════════════════════════════
  // MOBILE — ticker
  // ══════════════════════════════════
  if (mounted && isMobile) {
    return (
      <section
        id="hero"
        ref={sectionRef}
        className="relative min-h-screen flex flex-col overflow-hidden"
        style={{ background: '#0a0a0a', paddingTop: '72px' }}
      >
        {/* Inject keyframes */}
        <style>{`
          @keyframes ticker-left  { from { transform: translateX(0) } to { transform: translateX(-33.333%) } }
          @keyframes ticker-right { from { transform: translateX(-33.333%) } to { transform: translateX(0) } }
        `}</style>

        {/* Halo */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{
            width: '90vw', height: '90vw',
            background: 'radial-gradient(ellipse, rgba(0,255,204,0.04) 0%, transparent 70%)',
            borderRadius: '50%', animation: 'breathe 6s ease-in-out infinite',
          }} />
        </div>

        {/* Contenu centré verticalement */}
        <div className="relative z-10 flex flex-col items-center justify-center flex-1 w-full" style={{ gap: 32, padding: '20px 0' }}>

          {/* ── Ticker ligne 1 (→ gauche) ── */}
          <TickerRow skills={ROW1} direction="left" />

          {/* ── Texte central ── */}
          <div className="flex flex-col items-center text-center px-6" style={{ gap: 0 }}>
            <p style={{
              color: '#00ffcc', fontFamily: 'Space Mono,monospace',
              fontSize: '8px', letterSpacing: '0.45em', textTransform: 'uppercase',
              marginBottom: '0.9rem', opacity: 0.7,
            }}>{t.sub}</p>

            <h1 style={{
              fontFamily: 'Cormorant Garamond,serif', color: '#e8e8f0',
              fontSize: 'clamp(2.4rem, 12vw, 3.2rem)',
              letterSpacing: '0.1em', lineHeight: 1, fontWeight: 300,
              textShadow: '0 0 40px rgba(0,255,204,0.08)',
            }}>Tokiniaina</h1>

            <h2 style={{
              fontFamily: 'Cormorant Garamond,serif', color: '#2e2e4a',
              fontSize: 'clamp(0.58rem, 3.2vw, 0.8rem)',
              letterSpacing: '0.22em', fontWeight: 300, marginTop: 6,
            }}>ANDRIAMANANTSOA</h2>

            {/* Séparateur */}
            <div style={{
              width: 55, height: 1, margin: '14px auto',
              background: 'linear-gradient(to right, transparent, rgba(0,255,204,0.3), transparent)',
            }} />

            <p style={{
              color: '#1a1a32', fontFamily: 'DM Sans,sans-serif',
              fontSize: '7px', letterSpacing: '0.3em', textTransform: 'uppercase',
              marginBottom: 14,
            }}>{t.tag}</p>

            {/* Badge remote */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 7,
              border: '1px solid rgba(0,255,204,0.14)',
              background: 'rgba(0,0,0,0.65)', padding: '6px 16px',
            }}>
              <span style={{
                display: 'block', width: 5, height: 5, borderRadius: '50%',
                background: '#00ffcc', boxShadow: '0 0 6px #00ffcc',
                animation: 'pulse 2s ease-in-out infinite',
              }} />
              <span style={{
                fontFamily: 'Space Mono,monospace', color: '#3a5a4a',
                fontSize: '6px', letterSpacing: '0.15em', textTransform: 'uppercase',
              }}>
                {lang === 'fr' ? 'Disponible · Remote' : 'Available · Remote'}
              </span>
            </div>
          </div>

          {/* ── Ticker ligne 2 (→ droite) ── */}
          <TickerRow skills={ROW2} direction="right" />

          {/* Scroll */}
          <div className="flex flex-col items-center gap-2">
            <p style={{ color: '#1a1a32', fontFamily: 'Space Mono,monospace', fontSize: '6px', letterSpacing: '0.4em', textTransform: 'uppercase' }}>
              {t.explore}
            </p>
            <div className="w-px h-6 relative overflow-hidden" style={{ background: 'rgba(0,255,204,0.05)' }}>
              <div className="absolute top-0 w-full" style={{
                background: 'linear-gradient(to bottom, transparent, rgba(0,255,204,0.55), transparent)',
                height: '50%', animation: 'vein-flow 2s linear infinite',
              }} />
            </div>
          </div>
        </div>
      </section>
    )
  }

  // ══════════════════════════════════
  // DESKTOP — orbites
  // ══════════════════════════════════
  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden"
      style={{ background: '#0a0a0a', paddingTop: '72px' }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ zIndex: 1 }} />

      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{
          width: 'min(520px,65vw)', height: 'min(520px,65vw)',
          background: 'radial-gradient(ellipse, rgba(0,255,204,0.03) 0%, rgba(155,93,229,0.015) 45%, transparent 70%)',
          borderRadius: '50%', animation: 'breathe 6s ease-in-out infinite',
        }} />
      </div>

      {/* Badges orbitaux */}
      {mounted && positions.map((pos, i) => {
        if (!pos.x && !pos.y) return null
        const skill = SKILLS[i]
        return (
          <div key={skill.id} style={{
            position: 'absolute', left: pos.x, top: pos.y,
            transform: 'translate(-50%, -50%)',
            zIndex: 5, pointerEvents: 'none',
            opacity: mounted ? 1 : 0, transition: 'opacity 1s ease',
            willChange: 'left, top',
          }}>
            <div style={{
              background: 'rgba(4,4,12,0.82)', border: `1px solid ${skill.color}25`,
              padding: '4px 11px', backdropFilter: 'blur(12px)',
              display: 'flex', alignItems: 'center', gap: 5, whiteSpace: 'nowrap',
              boxShadow: `0 0 10px ${skill.color}08`,
            }}>
              <span style={{ color: skill.color, fontFamily: 'Space Mono,monospace', fontSize: '8px', fontWeight: 700, lineHeight: 1 }}>{skill.icon}</span>
              <span style={{ color: '#5a5a7a', fontFamily: 'Space Mono,monospace', fontSize: '7px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{skill.label}</span>
            </div>
          </div>
        )
      })}

      {/* Texte central */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none" style={{ zIndex: 10 }}>
        <div className={`flex flex-col items-center text-center transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} style={{ padding: '0 20px' }}>

          <p style={{
            color: '#00ffcc', fontFamily: 'Space Mono,monospace', fontSize: '10px',
            letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '1rem', opacity: 0.7,
            background: 'rgba(0,0,0,0.6)', padding: '3px 12px',
          }}>{t.sub}</p>

          <div style={{ position: 'relative', marginBottom: '0.3rem' }}>
            <div style={{ position: 'absolute', inset: '-28px -50px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.95) 35%, transparent 72%)', pointerEvents: 'none' }} />
            <h1 style={{
              position: 'relative', fontFamily: 'Cormorant Garamond,serif', color: '#e8e8f0',
              fontSize: 'clamp(2.5rem,5.5vw,5rem)', letterSpacing: '0.12em', lineHeight: 1, fontWeight: 300,
              textShadow: '0 0 80px rgba(0,255,204,0.07)',
            }}>Tokiniaina</h1>
          </div>

          <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
            <div style={{ position: 'absolute', inset: '-18px -35px', background: 'radial-gradient(ellipse, rgba(0,0,0,0.90) 38%, transparent 72%)', pointerEvents: 'none' }} />
            <h2 style={{
              position: 'relative', fontFamily: 'Cormorant Garamond,serif', color: '#2e2e4a',
              fontSize: 'clamp(0.85rem,2.2vw,1.9rem)', letterSpacing: '0.28em', fontWeight: 300,
            }}>ANDRIAMANANTSOA</h2>
          </div>

          <div style={{ width: 'clamp(60px,10vw,120px)', height: 1, background: 'linear-gradient(to right, transparent, rgba(0,255,204,0.28), transparent)', marginBottom: '0.9rem' }} />

          <p style={{
            background: 'rgba(0,0,0,0.72)', color: '#1e1e3a', fontFamily: 'DM Sans,sans-serif',
            fontSize: '8px', letterSpacing: '0.3em', textTransform: 'uppercase', padding: '3px 14px',
          }}>{t.tag}</p>

          <div style={{
            marginTop: '1.4rem', display: 'flex', alignItems: 'center', gap: 7,
            background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(0,255,204,0.12)', padding: '5px 14px',
          }}>
            <span style={{ display: 'block', width: 5, height: 5, borderRadius: '50%', background: '#00ffcc', boxShadow: '0 0 6px #00ffcc', animation: 'pulse 2s ease-in-out infinite' }} />
            <span style={{ fontFamily: 'Space Mono,monospace', color: '#3a5a4a', fontSize: '7px', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
              {lang === 'fr' ? 'Disponible · Remote' : 'Available · Remote'}
            </span>
          </div>
        </div>

        <div className={`absolute bottom-8 flex flex-col items-center gap-2 transition-all duration-1000 delay-700 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
          <p style={{ background: 'rgba(0,0,0,0.6)', color: '#1a1a32', fontFamily: 'Space Mono,monospace', fontSize: '7px', letterSpacing: '0.4em', textTransform: 'uppercase', padding: '2px 8px' }}>{t.explore}</p>
          <div className="w-px h-8 relative overflow-hidden" style={{ background: 'rgba(0,255,204,0.05)' }}>
            <div className="absolute top-0 w-full" style={{ background: 'linear-gradient(to bottom, transparent, rgba(0,255,204,0.55), transparent)', height: '50%', animation: 'vein-flow 2s linear infinite' }} />
          </div>
        </div>
      </div>
    </section>
  )
}