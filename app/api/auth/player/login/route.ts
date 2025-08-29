import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { db } from '@/lib/db'
import { randomBytes } from 'crypto'

export async function POST(req: Request) {
  const body = await req.json()
  const username = typeof body?.username === 'string' ? body.username.trim() : ''
  if (!username || username.length < 2) {
    return NextResponse.json({ ok: false, error: 'invalid_username' }, { status: 400 })
  }

  let player = await db.player.findUnique({ where: { username } })
  if (!player) {
    player = await db.player.create({ data: { username } })
  }

  const token = randomBytes(24).toString('hex')
  const session = await db.session.create({
    data: {
      token,
      userType: 'player',
      playerId: player.id,
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7)
    }
  })

  const store = await cookies()
  store.set('vv_session', session.token, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7
  })

  return NextResponse.json({ ok: true })
}