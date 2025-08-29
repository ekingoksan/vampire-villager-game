'use client'

import { useEffect, useMemo, useState } from 'react'
import DurationForm from '@/components/admin/durations/DurationForm'
import DurationList from '@/components/admin/durations/DurationList'

export type Duration = { id: string; seconds: number }

export default function DurationsPage() {
  const [durations, setDurations] = useState<Duration[]>([])
  const [loading, setLoading] = useState(true)
  const [creating, setCreating] = useState(false)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [q, setQ] = useState('')

  const filtered = useMemo(() => {
    const t = q.trim()
    if (!t) return durations
    const num = Number(t)
    if (Number.isFinite(num)) return durations.filter(d => d.seconds === num)
    return durations
  }, [q, durations])

  const load = async () => {
    setLoading(true)
    const res = await fetch('/api/admin/durations', { cache: 'no-store' })
    const data = await res.json()
    setDurations(data.durations ?? [])
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  const create = async (payload: { seconds: number }) => {
    setCreating(true)
    const res = await fetch('/api/admin/durations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    if (res.ok) await load()
    setCreating(false)
  }

  const remove = async (id: string) => {
    setBusyId(id)
    const res = await fetch(`/api/admin/durations/${id}`, { method: 'DELETE' })
    if (res.ok) setDurations(prev => prev.filter(x => x.id !== id))
    setBusyId(null)
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-6 py-6 max-w-3xl mx-auto">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-semibold tracking-tight">Durations</h1>
          <a
            href="/admin"
            className="text-sm px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700"
          >
            ← Back
          </a>
        </div>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search roles..."
          className="h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
        />
      </div>

      <div className="grid gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
          <DurationForm creating={creating} onCreate={create} />
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
          {loading ? (
            <p className="text-sm opacity-70">Loading...</p>
          ) : (
            <DurationList durations={filtered} busyId={busyId} onDelete={remove} />
          )}
        </div>
      </div>
    </div>
  )
}