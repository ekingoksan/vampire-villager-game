import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  const rooms = await db.room.findMany({ orderBy: { name: 'asc' } })
  return NextResponse.json({ ok: true, rooms })
}

export async function POST(req: Request) {
  const body = await req.json()
  const name = typeof body?.name === 'string' ? body.name.trim() : ''

  if (!name || name.length < 2) {
    return NextResponse.json({ ok: false, error: 'invalid_name' }, { status: 400 })
  }

  const room = await db.room.create({ data: { name } })
  return NextResponse.json({ ok: true, room })
}