import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST() {
  const result = await db.$transaction(async (tx) => {
    await tx.game.updateMany({
      where: { status: { in: ['active', 'revealed'] } },
      data: { status: 'archived' }
    })
    const game = await tx.game.create({ data: { status: 'active' } })
    return game.id
  })

  return NextResponse.json({ ok: true, gameId: result })
}