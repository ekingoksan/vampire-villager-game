'use client'

import { useState } from 'react'

type Props = {
  creating: boolean
  onCreate: (payload: { name: string }) => Promise<void>
}

export default function RoomForm({ creating, onCreate }: Props) {
  const [name, setName] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || name.trim().length < 2) return
    await onCreate({ name: name.trim() })
    setName('')
  }

  return (
    <form onSubmit={submit} className="flex items-center gap-3">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Room name"
        className="flex-1 h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
      />
      <button
        type="submit"
        disabled={creating}
        className="h-10 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-60"
      >
        {creating ? 'Saving...' : 'Add Room'}
      </button>
    </form>
  )
}