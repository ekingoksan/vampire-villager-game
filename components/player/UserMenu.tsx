'use client'

import { useEffect, useState } from 'react'

export default function UserMenu() {
  const [username, setUsername] = useState<string>('')
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    ;(async () => {
      try {
        const res = await fetch('/api/auth/player/me', {
          method: 'GET',
          credentials: 'include',
          cache: 'no-store'
        })
        if (!res.ok) throw new Error('unauthorized')
        const data = await res.json()
        if (alive) setUsername(data?.player?.username || '')
      } catch {
        if (alive) setUsername('')
      } finally {
        if (alive) setLoading(false)
      }
    })()
    return () => { alive = false }
  }, [])

  const logout = async () => {
    await fetch('/api/auth/player/logout', { method: 'POST', credentials: 'include' })
    window.location.href = '/login'
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(v => !v)}
        className="text-sm px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-800"
      >
        {loading ? '…' : username ? `@${username}` : 'Guest'}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg">
          <button
            onClick={logout}
            className="w-full text-left text-sm px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  )
}