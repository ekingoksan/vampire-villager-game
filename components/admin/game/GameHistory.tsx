'use client'

import { useEffect, useState } from 'react'

type Item = { id: string; createdAt: string; revealedAt: string | null; assignments: number }

export default function GameHistory() {
    const [items, setItems] = useState<Item[]>([])
    const [loading, setLoading] = useState(true)

    const load = async () => {
        setLoading(true)
        const res = await fetch('/api/admin/game/history?limit=20', { cache: 'no-store' })
        const data = await res.json()
        setItems(data.items ?? [])
        setLoading(false)
    }

    useEffect(() => {
        load()
    }, [])

    return (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-semibold">Recent Games</h3>
                <button
                    onClick={load}
                    className="text-xs px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                    Refresh
                </button>
            </div>

            {loading && <p className="text-sm opacity-70">Loading...</p>}

            {!loading && !items.length && <p className="text-sm opacity-70">No archived games yet.</p>}

            {!loading && !!items.length && (
                <ul className="divide-y divide-slate-200 dark:divide-slate-800">
                    {items.map((g) => (
                        <li key={g.id} className="py-3">
                            <a href={`/admin/games/${g.id}`} className="flex items-center justify-between text-sm hover:bg-slate-100/50 dark:hover:bg-slate-800/50 rounded-lg px-3 py-2 -mx-3">
                                <div className="flex flex-col">
                                    <span className="font-medium">Game {g.id.slice(0, 8)}</span>
                                    <span className="opacity-60">
                                        {new Date(g.createdAt).toLocaleString()} → {g.revealedAt ? new Date(g.revealedAt).toLocaleString() : 'not revealed'}
                                    </span>
                                </div>
                                <span className="text-xs px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800">{g.assignments} players</span>
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}