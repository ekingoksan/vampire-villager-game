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

  const game = await db.game.findFirst({
    where: { status: 'revealed' },
    orderBy: { createdAt: 'desc' }
  })
  if (!game) return NextResponse.json({ ok: true, game: null, evil: [], police: [], others: [] })

  const assignments = await db.assignment.findMany({
    where: { gameId: game.id },
    include: {
      player: { select: { id: true, username: true } },
      role: { select: { id: true, name: true, isEvil: true, isPolice: true } },
      room: { select: { id: true, name: true } },
      duration: { select: { id: true, seconds: true } }
    }
  })

  const evil: any[] = []
  const police: any[] = []
  const others: any[] = []

  for (const a of assignments) {
    const item = {
      playerId: a.player.id,
      playerUsername: a.player.username,
      roleId: a.role.id,
      roleName: a.role.name,
      roomName: a.room.name,
      durationSeconds: a.duration.seconds
    }
    if (a.role.isEvil) evil.push(item)
    else if (a.role.isPolice) police.push(item)
    else others.push(item)
  }

  return NextResponse.json({
    ok: true,
    game: { id: game.id, createdAt: game.createdAt, revealedAt: game.revealedAt },
    evil,
    police,
    others
  })
}