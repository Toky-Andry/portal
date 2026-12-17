import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export const runtime = 'nodejs'

// Small in-memory guard: 5 messages per IP every 10 minutes.
const hits = new Map<string, number[]>()

function isLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter(t => now - t < 10 * 60_000)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > 5
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export async function POST(req: Request) {
  const user = process.env.GMAIL_USER
  const pass = process.env.GMAIL_APP_PASSWORD
  if (!user || !pass) {
    return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 })
  }

  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'local'
  if (isLimited(ip)) {
    return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429 })
  }

  // Refuse very large bodies before reading them.
  const length = Number(req.headers.get('content-length') ?? 0)
  if (!Number.isFinite(length) || length > 20_000) {
    return NextResponse.json({ ok: false, error: 'too_large' }, { status: 413 })
  }

  const body = await req.json().catch(() => null)

  // Spam guards: a filled trap field, or a form sent too fast, is a bot.
  // Answer as if it worked so the bot gets no hint.
  const trap = String(body?.website ?? '').trim()
  const elapsed = Number(body?.elapsed ?? 0)
  if (trap || !Number.isFinite(elapsed) || elapsed < 2500) {
    console.warn('contact: spam blocked')
    return NextResponse.json({ ok: true })
  }

  const name = String(body?.name ?? '').trim().slice(0, 80)
  const email = String(body?.email ?? '').trim().slice(0, 120)
  const message = String(body?.message ?? '').trim().slice(0, 4000)

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 })
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
  })

  try {
    await transporter.sendMail({
      from: `"Portfolio" <${user}>`,
      to: process.env.CONTACT_TO || user,
      replyTo: `"${name}" <${email}>`,
      subject: `Portfolio — message de ${name}`,
      text: `${message}\n\n---\nDe : ${name} <${email}>`,
      html: `
        <div style="font-family:Arial,sans-serif;font-size:15px;color:#111">
          <p style="white-space:pre-wrap;margin:0 0 20px">${escapeHtml(message)}</p>
          <hr style="border:none;border-top:1px solid #ddd;margin:20px 0">
          <p style="margin:0;color:#555">
            De : <strong>${escapeHtml(name)}</strong><br>
            Email : <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>
          </p>
        </div>
      `,
    })
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('contact: send failed', error)
    return NextResponse.json({ ok: false, error: 'send_failed' }, { status: 502 })
  }
}
