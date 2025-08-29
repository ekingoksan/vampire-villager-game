'use client'

import type { Duration } from '@/app/admin/durations/page'

type Props = {
  duration: Duration
  busy: boolean
  onDelete: () => void
}

export default function DurationItem({ duration, busy, onDelete }: Props) {
  return (
    <li className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 px-4 h-14">
      <span className="font-medium">{duration.seconds} sec</span>
      <button
        onClick={onDelete}
        disabled={busy}
        className="h-9 px-3 rounded-lg bg-rose-600 hover:bg-rose-700 text-white disabled:opacity-60"
      >
        {busy ? 'Deleting...' : 'Delete'}
      </button>
    </li>
  )
}