'use client'

import { useEffect, useState } from 'react'
import GameControls from '@/components/admin/game/GameControls'
import RevealPanel from '@/components/admin/game/RevealPanel';
import GameHistory from '@/components/admin/game/GameHistory';

export default function AdminHome() {
  const [admin, setAdmin] = useState<{ id: string; username: string } | null>(null)

  useEffect(() => {
    const run = async () => {
      const res = await fetch('/api/auth/admin/me', { cache: 'no-store' })
      if (!res.ok) return
      const data = await res.json()
      setAdmin(data.admin)
    }
    run()
  }, [])

  const logout = async () => {
    await fetch('/api/auth/admin/logout', { method: 'POST' })
    window.location.href = '/admin/login'
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <header className="flex items-center justify-between px-6 h-16 border-b border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 backdrop-blur">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl bg-blue-600" />
          <span className="font-semibold tracking-tight">Vampire Villager · Admin</span>
        </div>
        <div className="flex items-center gap-4">
          {admin && <span className="text-sm opacity-80">@{admin.username}</span>}
          <button onClick={logout} className="px-3 py-2 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:opacity-90">
            Logout
          </button>
        </div>
      </header>

      <main className="px-6 py-6 max-w-5xl mx-auto grid gap-6">
        <GameControls />
        <GameHistory />


        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
          <h3 className="text-base font-semibold mb-4">Manage</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <a href="/admin/roles" className="h-24 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 flex items-center justify-center flex-col">
              <span className="text-sm font-medium">Roles</span>
              <span className="text-xs opacity-60">Evil / Police flags</span>
            </a>
            <a href="/admin/rooms" className="h-24 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 flex items-center justify-center flex-col">
              <span className="text-sm font-medium">Rooms</span>
              <span className="text-xs opacity-60">Create, edit, delete</span>
            </a>
            <a href="/admin/durations" className="h-24 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 flex items-center justify-center flex-col">
              <span className="text-sm font-medium">Durations</span>
              <span className="text-xs opacity-60">Seconds pool</span>
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}