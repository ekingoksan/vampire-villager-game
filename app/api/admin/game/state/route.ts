import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  const game = await db.game.findFirst({
    where: { status: { in: ['active', 'revealed'] } },
    orderBy: { createdAt: 'desc' }
  })

  if (!game) {
    return NextResponse.json({ ok: true, game: null })
  }

  return NextResponse.json({
    ok: true,
    game: {
      id: game.id,
      status: game.status,
      createdAt: game.createdAt,
      revealedAt: game.revealedAt
    }
  })
}