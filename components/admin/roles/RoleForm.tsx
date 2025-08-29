'use client'

import { useState } from 'react'

type Props = {
  creating: boolean
  onCreate: (payload: { name: string; isEvil: boolean; isPolice: boolean }) => Promise<void>
}

export default function RoleForm({ creating, onCreate }: Props) {
  const [name, setName] = useState('')
  const [isEvil, setIsEvil] = useState(false)
  const [isPolice, setIsPolice] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || name.trim().length < 2) return
    await onCreate({ name: name.trim(), isEvil, isPolice })
    setName('')
    setIsEvil(false)
    setIsPolice(false)
  }

  return (
    <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-5 gap-3">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Role name"
        className="sm:col-span-2 h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
      />
      <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
        <input type="checkbox" checked={isEvil} onChange={(e) => setIsEvil(e.target.checked)} />
        <span className="text-sm">Evil</span>
      </label>
      <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
        <input type="checkbox" checked={isPolice} onChange={(e) => setIsPolice(e.target.checked)} />
        <span className="text-sm">Police</span>
      </label>
      <button
        type="submit"
        disabled={creating}
        className="h-10 rounded-xl bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-60"
      >
        {creating ? 'Saving...' : 'Add Role'}
      </button>
    </form>
  )
}