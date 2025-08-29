import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { db } from '@/lib/db'

export async function GET() {
  const store = await cookies()
  const cookie = store.get('vv_admin')
  if (!cookie) {
    return NextResponse.json({ ok: false, error: 'no_session' }, { status: 401 })
  }

  const session = await db.session.findUnique({
    where: { token: cookie.value },
    include: { admin: true }
  })

  if (!session || session.expiresAt < new Date() || !session.admin) {
    return NextResponse.json({ ok: false, error: 'invalid_session' }, { status: 401 })
  }

  return NextResponse.json({
    ok: true,
    admin: {
      id: session.admin.id,
      username: session.admin.username
    }
  })
}