import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  const vvSession = req.cookies.get('vv_session')
  const vvAdmin = req.cookies.get('vv_admin')

  if (pathname.startsWith('/admin') && !pathname.startsWith('/admin/login')) {
    if (!vvAdmin) {
      const url = req.nextUrl.clone()
      url.pathname = '/admin/login'
      return NextResponse.redirect(url)
    }
  }

  if (pathname.startsWith('/api/admin')) {
    if (!vvAdmin) return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 })
  }
  if (pathname.startsWith('/api/auth/admin') && !pathname.endsWith('/login')) {
    if (!vvAdmin) return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 })
  }

  if (pathname.startsWith('/api/player')) {
    if (!vvSession && !pathname.endsWith('/login')) {
      return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 })
    }
  }
  if (pathname === '/play') {
    if (!vvSession) {
      const url = req.nextUrl.clone()
      url.pathname = '/login'
      return NextResponse.redirect(url)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/api/:path*',
    '/play'
  ]
}