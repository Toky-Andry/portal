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
          background: 'linear-gradient(135deg, #111111 0%, #090909 55%, #535353 100%)',
          color: '#f2f2f2',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 22, letterSpacing: 6, color: '#9c9c9c' }}>
          <span>CLICKMAN</span>
          <span>PORTFOLIO 2026</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 22 }}>
            <div style={{ width: 44, height: 3, background: '#c4c4c4', marginRight: 16 }} />
            <span style={{ fontSize: 22, letterSpacing: 6, color: '#c4c4c4' }}>REMOTE · MADAGASCAR</span>
          </div>
          <div style={{ fontSize: 112, lineHeight: 1.05, letterSpacing: -2 }}>Tokiniaina</div>
          <div style={{ fontSize: 30, letterSpacing: 10, color: '#c1c1c1', marginTop: 18 }}>
            ANDRIAMANANTSOA
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontSize: 24, color: '#c1c1c1' }}>
          <span>Fullstack Developer · AI Automation</span>
          <span style={{ color: '#c4c4c4' }}>itclickmantoky@gmail.com</span>
        </div>
      </div>
    ),
    size
  )
}
