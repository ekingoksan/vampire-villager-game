'use client'

import { useEffect, useState } from 'react'

type GameState = { id: string; status: 'active' | 'revealed' | 'archived'; createdAt: string; revealedAt: string | null } | null

export default function GameControls() {
  const [state, setState] = useState<GameState>(null)
  const [busy, setBusy] = useState<'new'|'finish'|''>('')

  const load = async () => {
    const res = await fetch('/api/admin/game/state', { cache: 'no-store' })
    const data = await res.json()
    setState(data.game ?? null)
  }

  useEffect(() => {
    load()
  }, [])

  const newGame = async () => {
    setBusy('new')
    await fetch('/api/admin/game/new', { method: 'POST' })
    await load()
    setBusy('')
  }

  const finishGame = async () => {
    setBusy('finish')
    await fetch('/api/admin/game/finish', { method: 'POST' })
    await load()
    setBusy('')
  }

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold tracking-tight">Game Controls</h2>
          <span className="text-xs px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-800">
            {state ? state.status : 'none'}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={newGame}
            disabled={busy !== '' }
            className="inline-flex items-center justify-center gap-2 px-4 h-10 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-60"
          >
            {busy === 'new' && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />}
            New Game
          </button>
          <button
            onClick={finishGame}
            disabled={busy !== '' || !state || state.status !== 'active'}
            className="inline-flex items-center justify-center gap-2 px-4 h-10 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {busy === 'finish' && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />}
            Reveal / Finish
          </button>
        </div>
      </div>
      <p className="text-sm mt-3 opacity-70">Status shows the latest game. Finish reveals assignments; New starts a fresh game.</p>
    </div>
  )
}