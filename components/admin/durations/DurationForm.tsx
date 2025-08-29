'use client'

import { useState } from 'react'

type Props = {
  creating: boolean
  onCreate: (payload: { seconds: number }) => Promise<void>
}

export default function DurationForm({ creating, onCreate }: Props) {
  const [seconds, setSeconds] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const val = Number(seconds)
    if (!Number.isInteger(val) || val <= 0) return
    await onCreate({ seconds: val })
    setSeconds('')
  }

  return (
    <form onSubmit={submit} className="flex items-center gap-3">
      <input
        value={seconds}
        inputMode="numeric"
        onChange={(e) => setSeconds(e.target.value)}
        placeholder="Seconds"
        className="flex-1 h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
      />
      <button
        type="submit"
        disabled={creating}
        className="h-10 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-60"
      >
        {creating ? 'Saving...' : 'Add Duration'}
      </button>
    </form>
  )
}