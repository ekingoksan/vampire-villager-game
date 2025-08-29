import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST() {
  const data = await db.$transaction(async (tx) => {
    const game = await tx.game.findFirst({ where: { status: 'active' }, orderBy: { createdAt: 'desc' } })
    if (!game) return null
    await tx.game.update({ where: { id: game.id }, data: { status: 'revealed', revealedAt: new Date() } })
    const assignments = await tx.assignment.findMany({
      where: { gameId: game.id },
      include: {
        player: { select: { id: true, username: true } },
        role: { select: { id: true, name: true, isEvil: true, isPolice: true } },
        room: { select: { id: true, name: true } },
        duration: { select: { id: true, seconds: true } }
      }
    })
    const evil = []
    const police = []
    const others = []
    for (const a of assignments) {
      const item = {
        playerId: a.player.id,
        playerUsername: a.player.username,
        roleId: a.role.id,
        roleName: a.role.name,
        roomId: a.room.id,
        roomName: a.room.name,
        durationId: a.duration.id,
        durationSeconds: a.duration.seconds
      }
      if (a.role.isEvil) evil.push(item)
      else if (a.role.isPolice) police.push(item)
      else others.push(item)
    }
    return { gameId: game.id, evil, police, others }
  })

  if (!data) return NextResponse.json({ ok: false, error: 'no_active_game' }, { status: 400 })
  return NextResponse.json({ ok: true, ...data })
}