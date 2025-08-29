import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  await db.duration.delete({ where: { id: params.id } })
  return NextResponse.json({ ok: true })
}