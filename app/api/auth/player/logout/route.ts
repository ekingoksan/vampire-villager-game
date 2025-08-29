import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { db } from '@/lib/db'

export async function POST() {
  const store = await cookies()
  const cookie = store.get('vv_session')
  if (cookie) {
    await db.session.deleteMany({ where: { token: cookie.value } })
  }
  const res = NextResponse.json({ ok: true })
  res.cookies.set({
    name: 'vv_session',
    value: '',
    httpOnly: true,
    path: '/',
    maxAge: 0
  })
  return res
}