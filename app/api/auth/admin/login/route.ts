import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import bcrypt from 'bcryptjs'

export async function POST(req: Request) {
  const body = await req.json()
  const username = typeof body?.username === 'string' ? body.username.trim() : ''
  const password = typeof body?.password === 'string' ? body.password : ''
  if (username.length < 3 || password.length < 1) {
    return NextResponse.json({ ok: false, error: 'invalid_payload' }, { status: 400 })
  }

  const admin = await db.admin.findUnique({ where: { username } })
  if (!admin) {
    return NextResponse.json({ ok: false, error: 'invalid_credentials' }, { status: 401 })
  }

  const ok = await bcrypt.compare(password, admin.passwordHash)
  if (!ok) {
    return NextResponse.json({ ok: false, error: 'invalid_credentials' }, { status: 401 })
  }

  const token = crypto.randomUUID()
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7)

  await db.session.create({
    data: {
      token,
      userType: 'admin',
      adminId: admin.id,
      expiresAt
    }
  })

  const res = NextResponse.json({ ok: true })
  res.cookies.set({
    name: 'vv_admin',
    value: token,
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7
  })
  return res
}