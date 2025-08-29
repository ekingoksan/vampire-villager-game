import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { db } from '@/lib/db'

export async function GET() {
  const store = await cookies()
  const cookie = store.get('vv_session')
  if (!cookie) {
    return NextResponse.json({ ok: false, error: 'no_session' }, { status: 401 })
  }

  const session = await db.session.findUnique({
    where: { token: cookie.value },
    include: { player: true }
  })

  if (!session || session.expiresAt < new Date()) {
    return NextResponse.json({ ok: false, error: 'invalid_session' }, { status: 401 })
  }

  return NextResponse.json({
    ok: true,
    user: {
      id: session.player?.id,
      username: session.player?.username
    }
  })
}