import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { db } from '@/lib/db'

function pick<T>(arr: T[]) {
  return arr[Math.floor(Math.random() * arr.length)]
}

export async function POST() {
  const store = await cookies()
  const cookie = store.get('vv_session')
  if (!cookie) return NextResponse.json({ ok: false, error: 'no_session' }, { status: 401 })

  const session = await db.session.findUnique({
    where: { token: cookie.value },
    include: { player: true }
  })
  if (!session?.player) return NextResponse.json({ ok: false, error: 'invalid_session' }, { status: 401 })

  const maxAttempts = 5
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      const result = await db.$transaction(async (tx) => {
        const game = await tx.game.findFirst({
          where: { status: 'active' },
          orderBy: { createdAt: 'desc' }
        })
        if (!game) throw new Error('no_active_game')

        const existing = await tx.assignment.findUnique({
          where: { gameId_playerId: { gameId: game.id, playerId: session.player!.id } },
          include: {
            role: true,
            room: true,
            duration: true
          }
        })
        if (existing) {
          return {
            reused: true,
            gameId: game.id,
            assignment: {
              roleName: existing.role.name,
              roomName: existing.room.name,
              durationSeconds: existing.duration.seconds
            }
          }
        }

        const used = await tx.assignment.findMany({
          where: { gameId: game.id },
          select: { roleId: true, roomId: true, durationId: true }
        })
        const usedRoleIds = new Set(used.map(u => u.roleId))
        const usedRoomIds = new Set(used.map(u => u.roomId))
        const usedDurationIds = new Set(used.map(u => u.durationId))

        const roles = await tx.role.findMany()
        const rooms = await tx.room.findMany()
        const durations = await tx.duration.findMany()

        const freeRoles = roles.filter(r => !usedRoleIds.has(r.id))
        const freeRooms = rooms.filter(r => !usedRoomIds.has(r.id))
        const freeDurations = durations.filter(d => !usedDurationIds.has(d.id))

        if (!freeRoles.length || !freeRooms.length || !freeDurations.length) throw new Error('pool_empty')

        const role = pick(freeRoles)
        const room = pick(freeRooms)
        const duration = pick(freeDurations)

        const created = await tx.assignment.create({
          data: {
            gameId: game.id,
            playerId: session.player!.id,
            roleId: role.id,
            roomId: room.id,
            durationId: duration.id
          }
        })

        return {
          reused: false,
          gameId: game.id,
          assignment: {
            roleName: role.name,
            roomName: room.name,
            durationSeconds: duration.seconds
          }
        }
      })

      return NextResponse.json({ ok: true, gameId: result.gameId, assignment: result.assignment, reused: result.reused })
    } catch (e: any) {
      const msg = String(e?.message || '')
      if (msg.includes('no_active_game')) {
        return NextResponse.json({ ok: false, error: 'no_active_game' }, { status: 400 })
      }
      if (msg.includes('pool_empty')) {
        return NextResponse.json({ ok: false, error: 'no_available_items' }, { status: 409 })
      }
      const code = e?.code || ''
      if (code === 'P2002') continue
      if (attempt < maxAttempts - 1) continue
      return NextResponse.json({ ok: false, error: 'spin_failed' }, { status: 500 })
    }
  }

  return NextResponse.json({ ok: false, error: 'spin_conflict' }, { status: 409 })
}