import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  const durations = await db.duration.findMany({ orderBy: { seconds: 'asc' } })
  return NextResponse.json({ ok: true, durations })
}

export async function POST(req: Request) {
  const body = await req.json()
  const seconds = Number(body?.seconds)
  if (!Number.isInteger(seconds) || seconds <= 0) {
    return NextResponse.json({ ok: false, error: 'invalid_seconds' }, { status: 400 })
  }
  const duration = await db.duration.create({ data: { seconds } })
  return NextResponse.json({ ok: true, duration })
}