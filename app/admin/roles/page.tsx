'use client'

import { useEffect, useMemo, useState } from 'react'
import RoleForm from '@/components/admin/roles/RoleForm'
import RoleList from '@/components/admin/roles/RoleList'

export type Role = { id: string; name: string; isEvil: boolean; isPolice: boolean }

export default function RolesPage() {
  const [roles, setRoles] = useState<Role[]>([])
  const [loading, setLoading] = useState(true)
  const [creating, setCreating] = useState(false)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [q, setQ] = useState('')

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase()
    if (!t) return roles
    return roles.filter(r => r.name.toLowerCase().includes(t))
  }, [q, roles])

  const load = async () => {
    setLoading(true)
    const res = await fetch('/api/admin/roles', { cache: 'no-store' })
    const data = await res.json()
    setRoles(data.roles ?? [])
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  const create = async (payload: { name: string; isEvil: boolean; isPolice: boolean }) => {
    setCreating(true)
    const res = await fetch('/api/admin/roles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    if (res.ok) await load()
    setCreating(false)
  }

  const remove = async (id: string) => {
    setBusyId(id)
    const res = await fetch(`/api/admin/roles/${id}`, { method: 'DELETE' })
    if (res.ok) setRoles(prev => prev.filter(x => x.id !== id))
    setBusyId(null)
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-6 py-6 max-w-3xl mx-auto">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-semibold tracking-tight">Roles</h1>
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
          <RoleForm creating={creating} onCreate={create} />
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
          {loading ? (
            <p className="text-sm opacity-70">Loading...</p>
          ) : (
            <RoleList roles={filtered} busyId={busyId} onDelete={remove} />
          )}
        </div>
      </div>
    </div>
  )
}