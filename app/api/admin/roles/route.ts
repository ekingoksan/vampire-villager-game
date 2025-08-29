import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  const roles = await db.role.findMany({ orderBy: { name: 'asc' } })
  return NextResponse.json({ ok: true, roles })
}

export async function POST(req: Request) {
  const body = await req.json()
  const name = typeof body?.name === 'string' ? body.name.trim() : ''
  const isEvil = body?.isEvil === true
  const isPolice = body?.isPolice === true

  if (!name || name.length < 2) {
    return NextResponse.json({ ok: false, error: 'invalid_name' }, { status: 400 })
  }

  const role = await db.role.create({
    data: { name, isEvil, isPolice }
  })

  return NextResponse.json({ ok: true, role })
}