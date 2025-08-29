export const dynamic = 'force-dynamic'
export const revalidate = 0

import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { db } from '@/lib/db'

export async function GET() {
  const store = await cookies()
  const cookie = store.get('vv_session')
  if (!cookie) return NextResponse.json({ ok: false, error: 'no_session' }, { status: 401 })

  const session = await db.session.findUnique({
    where: { token: cookie.value },
    include: { player: true }
  })
  if (!session?.player) return NextResponse.json({ ok: false, error: 'invalid_session' }, { status: 401 })

  const revealed = await db.game.findFirst({
    where: { status: 'revealed' },
    orderBy: { createdAt: 'desc' }
  })
  const active = !revealed
    ? await db.game.findFirst({ where: { status: 'active' }, orderBy: { createdAt: 'desc' } })
    : null

  const game = revealed ?? active
  if (!game) return NextResponse.json({ ok: true, game: null, assignment: null })

  const a = await db.assignment.findUnique({
    where: { gameId_playerId: { gameId: game.id, playerId: session.player.id } },
    include: {
      role: { select: { name: true } },
      room: { select: { name: true } },
      duration: { select: { seconds: true } }
    }
  })

  return NextResponse.json({
    ok: true,
    game: { id: game.id, status: game.status, createdAt: game.createdAt, revealedAt: game.revealedAt },
    assignment: a
      ? { roleName: a.role.name, roomName: a.room.name, durationSeconds: a.duration.seconds }
      : null
  })
}