'use client'

import { useEffect, useRef, useState } from 'react'
import { useLangStore } from '@/store/useLangStore'
import { T } from '@/lib/translations'

// ── 19 compétences ──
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
  { id: 'cicd',     label: 'CI/CD Pipeline', icon: '⟳',  color: '#34d399' },
  { id: 'vercel',   label: 'Vercel',         icon: '▲',  color: '#e8e8f0' },
  { id: 'stripe',   label: 'Stripe',         icon: '◈',  color: '#818cf8' },
  { id: 'vue',      label: 'Vue.js',         icon: '◉',  color: '#4ade80' },
  { id: 'python',   label: 'Python',         icon: '🐍', color: '#facc15' },
]

// ── 4 orbites pour 19 badges ──
// skills = index dans SKILLS[]
const ORBIT_DEFS = [
  { rxFactor: 0.40, ryFactor: 0.26, speed:  0.00016, tilt: -10, skillIdxs: [0, 3, 6, 9,  12, 15, 18] }, // 7
  { rxFactor: 0.30, ryFactor: 0.19, speed: -0.00024, tilt:  14, skillIdxs: [1, 4, 7, 10, 13, 16]     }, // 6
  { rxFactor: 0.20, ryFactor: 0.13, speed:  0.00038, tilt:   6, skillIdxs: [2, 5, 8, 11, 14]         }, // 5
  { rxFactor: 0.11, ryFactor: 0.07, speed: -0.00055, tilt:  -4, skillIdxs: [17]                       }, // 1 — Stripe seul au centre
]

interface BadgePos { x: number; y: number }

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
  const [isTablet, setIsTablet]   = useState(false)
  const [positions, setPositions] = useState<BadgePos[]>(SKILLS.map(() => ({ x: 0, y: 0 })))

  useEffect(() => {
    const check = () => {
      const w = window.innerWidth
      setIsMobile(w < 640)
      setIsTablet(w >= 640 && w < 1024)
    }
    check()
    setMounted(true)
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  // ── Animation canvas + orbites ──
  useEffect(() => {
    if (!mounted) return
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
    section.addEventListener('mousemove', onMouseMove)
    section.addEventListener('mouseleave', onMouseLeave)

    // Mobile: touch
    const onTouchMove = (e: TouchEvent) => {
      if (!e.touches[0]) return
      const rect = section.getBoundingClientRect()
      mouse.current = { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top }
    }
    section.addEventListener('touchmove', onTouchMove, { passive: true })

    const draw = () => {
      animRef.current = requestAnimationFrame(draw)
      const W  = canvas.width
      const H  = canvas.height
      const cx = W / 2
      const cy = H / 2

      // Facteur d'échelle responsive
      const scale = Math.min(W / 1280, H / 800, 1)

      ctx.clearRect(0, 0, W, H)

      // Distance souris au centre
      const mdx   = mouse.current.x - cx
      const mdy   = mouse.current.y - cy
      const mdist = Math.sqrt(mdx * mdx + mdy * mdy)
      const boost = mdist < 200 ? (1 - mdist / 200) * 0.00010 : 0

      const newPos: BadgePos[] = SKILLS.map(() => ({ x: 0, y: 0 }))

      ORBIT_DEFS.forEach((orbit, oi) => {
        const rx      = W * orbit.rxFactor * (isMobile ? 0.88 : isTablet ? 0.94 : 1)
        const ry      = H * orbit.ryFactor * (isMobile ? 0.80 : isTablet ? 0.90 : 1)
        const tiltRad = (orbit.tilt * Math.PI) / 180

        // Avancer l'angle
        angles.current[oi] += orbit.speed + boost * Math.sign(orbit.speed)

        // Dessiner l'ellipse d'orbite (pointillée)
        ctx.save()
        ctx.translate(cx, cy)
        ctx.rotate(tiltRad)
        ctx.beginPath()
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2)
        ctx.strokeStyle = 'rgba(0,255,204,0.05)'
        ctx.lineWidth   = 0.7
        ctx.setLineDash([2, 10])
        ctx.stroke()
        ctx.setLineDash([])
        ctx.restore()

        // Positions des badges sur cette orbite
        orbit.skillIdxs.forEach((skillIdx, si) => {
          const angle = angles.current[oi] + (si / orbit.skillIdxs.length) * Math.PI * 2
          const ex = Math.cos(angle) * rx
          const ey = Math.sin(angle) * ry
          const x  = cx + ex * Math.cos(tiltRad) - ey * Math.sin(tiltRad)
          const y  = cy + ex * Math.sin(tiltRad) + ey * Math.cos(tiltRad)
          newPos[skillIdx] = { x, y }
        })
      })

      // Lignes entre badges adjacents de la même orbite
      ORBIT_DEFS.forEach((orbit) => {
        const n = orbit.skillIdxs.length
        for (let i = 0; i < n; i++) {
          const a = newPos[orbit.skillIdxs[i]]
          const b = newPos[orbit.skillIdxs[(i + 1) % n]]
          if (!a.x || !b.x) continue
          const dx   = a.x - b.x
          const dy   = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 350) {
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = 'rgba(0,255,204,0.04)'
            ctx.lineWidth   = 0.5
            ctx.stroke()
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
      section.removeEventListener('touchmove',  onTouchMove)
    }
  }, [mounted, isMobile, isTablet])

  // ── Taille des badges selon mobile/tablet/desktop ──
  const badgePad  = isMobile ? '3px 7px'  : '4px 11px'
  const badgeIcon = isMobile ? '7px'       : '8px'
  const badgeTxt  = isMobile ? '6px'       : '7px'

  // Sur mobile : afficher seulement les 10 premiers badges (orbites les plus lisibles)
  const visibleSkills = isMobile
    ? SKILLS.filter((_, i) => ORBIT_DEFS[2].skillIdxs.includes(i) || ORBIT_DEFS[1].skillIdxs.includes(i))
    : SKILLS

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden"
      style={{ background: '#0a0a0a', paddingTop: '72px' }}
    >
      {/* Canvas orbites */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 1 }}
      />

      {/* Halo central */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            width:  isMobile ? '85vw' : 'min(520px,65vw)',
            height: isMobile ? '85vw' : 'min(520px,65vw)',
            background: 'radial-gradient(ellipse, rgba(0,255,204,0.03) 0%, rgba(155,93,229,0.015) 45%, transparent 70%)',
            borderRadius: '50%',
            animation: 'breathe 6s ease-in-out infinite',
          }}
        />
      </div>

      {/* ── Badges orbitaux (absolute dans la section) ── */}
      {mounted && SKILLS.map((skill, i) => {
        const pos = positions[i]
        if (!pos.x && !pos.y) return null
        // Sur mobile : masquer l'orbite externe (trop grande)
        if (isMobile && ORBIT_DEFS[0].skillIdxs.includes(i)) return null

        return (
          <div
            key={skill.id}
            style={{
              position:   'absolute',   // ← absolute, pas fixed → cursor custom OK
              left:        pos.x,
              top:         pos.y,
              transform:  'translate(-50%, -50%)',
              zIndex:      5,
              pointerEvents: 'none',
              opacity:     mounted ? 1 : 0,
              transition: 'opacity 1s ease',
              willChange: 'left, top',
            }}
          >
            <div style={{
              background:    'rgba(4,4,12,0.82)',
              border:        `1px solid ${skill.color}25`,
              padding:        badgePad,
              backdropFilter: 'blur(12px)',
              display:       'flex',
              alignItems:    'center',
              gap:            5,
              whiteSpace:    'nowrap',
              boxShadow:     `0 0 10px ${skill.color}08`,
            }}>
              <span style={{ color: skill.color, fontFamily: 'Space Mono,monospace', fontSize: badgeIcon, fontWeight: 700, lineHeight: 1 }}>
                {skill.icon}
              </span>
              <span style={{ color: '#5a5a7a', fontFamily: 'Space Mono,monospace', fontSize: badgeTxt, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                {skill.label}
              </span>
            </div>
          </div>
        )
      })}

      {/* ── Texte central ── */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
        style={{ zIndex: 10 }}
      >
        <div className={`flex flex-col items-center text-center transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
          style={{ padding: '0 20px' }}>

          {/* Sub-label */}
          <p style={{
            color:          '#00ffcc',
            fontFamily:     'Space Mono,monospace',
            fontSize:        isMobile ? '8px' : '10px',
            letterSpacing:  '0.5em',
            textTransform:  'uppercase',
            marginBottom:   '1rem',
            opacity:         0.7,
            background:     'rgba(0,0,0,0.6)',
            padding:        '3px 12px',
          }}>{t.sub}</p>

          {/* Prénom */}
          <div style={{ position: 'relative', marginBottom: '0.3rem' }}>
            <div style={{
              position:   'absolute', inset: '-28px -50px',
              background: 'radial-gradient(ellipse, rgba(0,0,0,0.95) 35%, transparent 72%)',
              pointerEvents: 'none',
            }} />
            <h1 style={{
              position:    'relative',
              fontFamily:  'Cormorant Garamond,serif',
              color:       '#e8e8f0',
              fontSize:     isMobile ? 'clamp(2rem,10vw,2.8rem)' : 'clamp(2.5rem,5.5vw,5rem)',
              letterSpacing:'0.12em',
              lineHeight:   1,
              fontWeight:   300,
              textShadow:  '0 0 80px rgba(0,255,204,0.07)',
            }}>
              Tokiniaina
            </h1>
          </div>

          {/* Nom de famille */}
          <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
            <div style={{
              position:   'absolute', inset: '-18px -35px',
              background: 'radial-gradient(ellipse, rgba(0,0,0,0.90) 38%, transparent 72%)',
              pointerEvents: 'none',
            }} />
            <h2 style={{
              position:    'relative',
              fontFamily:  'Cormorant Garamond,serif',
              color:       '#2e2e4a',
              fontSize:     isMobile ? 'clamp(0.65rem,3.5vw,1rem)' : 'clamp(0.85rem,2.2vw,1.9rem)',
              letterSpacing:'0.28em',
              fontWeight:   300,
            }}>
              ANDRIAMANANTSOA
            </h2>
          </div>

          {/* Ligne */}
          <div style={{
            width:      isMobile ? 60 : 'clamp(60px,10vw,120px)',
            height:      1,
            background: 'linear-gradient(to right, transparent, rgba(0,255,204,0.28), transparent)',
            marginBottom:'0.9rem',
          }} />

          {/* Tag */}
          <p style={{
            background:   'rgba(0,0,0,0.72)',
            color:        '#1e1e3a',
            fontFamily:   'DM Sans,sans-serif',
            fontSize:      isMobile ? '7px' : '8px',
            letterSpacing:'0.3em',
            textTransform:'uppercase',
            padding:      '3px 14px',
          }}>{t.tag}</p>

          {/* Badge disponibilité — remote */}
          <div style={{
            marginTop:  '1.4rem',
            display:    'flex', alignItems: 'center', gap: 7,
            background: 'rgba(0,0,0,0.7)',
            border:     '1px solid rgba(0,255,204,0.12)',
            padding:    '5px 14px',
          }}>
            <span style={{
              display: 'block', width: 5, height: 5, borderRadius: '50%',
              background: '#00ffcc',
              boxShadow:  '0 0 6px #00ffcc',
              animation:  'pulse 2s ease-in-out infinite',
            }} />
            <span style={{
              fontFamily:   'Space Mono,monospace',
              color:        '#3a5a4a',
              fontSize:     isMobile ? '6px' : '7px',
              letterSpacing:'0.15em',
              textTransform:'uppercase',
            }}>
              {lang === 'fr' ? 'Disponible · Remote' : 'Available · Remote'}
            </span>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className={`absolute bottom-8 flex flex-col items-center gap-2 transition-all duration-1000 delay-700 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
          <p style={{
            background:   'rgba(0,0,0,0.6)',
            color:        '#1a1a32',
            fontFamily:   'Space Mono,monospace',
            fontSize:     '7px', letterSpacing:'0.4em', textTransform:'uppercase',
            padding:      '2px 8px',
          }}>{t.explore}</p>
          <div className="w-px h-8 relative overflow-hidden" style={{ background: 'rgba(0,255,204,0.05)' }}>
            <div className="absolute top-0 w-full" style={{
              background: 'linear-gradient(to bottom, transparent, rgba(0,255,204,0.55), transparent)',
              height:     '50%',
              animation:  'vein-flow 2s linear infinite',
            }} />
          </div>
        </div>
      </div>
    </section>
  )
}