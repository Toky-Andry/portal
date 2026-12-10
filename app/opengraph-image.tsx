import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Tokiniaina Andriamanantsoa — Fullstack Developer · AI Automation'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '70px 76px',
          background: 'linear-gradient(135deg, #0b1018 0%, #07070d 55%, #0a1c1c 100%)',
          color: '#eef0fa',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 22, letterSpacing: 6, color: '#8f95b2' }}>
          <span>CLICKMAN</span>
          <span>PORTFOLIO 2026</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 22 }}>
            <div style={{ width: 44, height: 3, background: '#00ffcc', marginRight: 16 }} />
            <span style={{ fontSize: 22, letterSpacing: 6, color: '#00ffcc' }}>DEVELOPER&apos;S ROOM</span>
          </div>
          <div style={{ fontSize: 112, lineHeight: 1.05, letterSpacing: -2 }}>Tokiniaina</div>
          <div style={{ fontSize: 30, letterSpacing: 10, color: '#b9bdd4', marginTop: 18 }}>
            ANDRIAMANANTSOA
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontSize: 24, color: '#b9bdd4' }}>
          <span>Fullstack Developer · AI Automation</span>
          <span style={{ color: '#00ffcc' }}>itclickmantoky@gmail.com</span>
        </div>
      </div>
    ),
    size
  )
}
