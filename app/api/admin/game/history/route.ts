import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(req: Request) {
  const url = new URL(req.url)
  const take = Math.min(Math.max(Number(url.searchParams.get('limit') ?? 20), 1), 100)

  const games = await db.game.findMany({
    where: { status: 'archived' },
    orderBy: { createdAt: 'desc' },
    take,
    select: {
      id: true,
      createdAt: true,
      revealedAt: true,
      _count: { select: { assignments: true } }
    }
  })

  return NextResponse.json({
    ok: true,
    items: games.map(g => ({
      id: g.id,
      createdAt: g.createdAt,
      revealedAt: g.revealedAt,
      assignments: g._count.assignments
    }))
  })
}