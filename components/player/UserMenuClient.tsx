'use client'

import { useState } from 'react'

export default function UserMenuClient({ username }: { username: string }) {
  const [open, setOpen] = useState(false)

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
        {username ? `@${username}` : 'Guest'}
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