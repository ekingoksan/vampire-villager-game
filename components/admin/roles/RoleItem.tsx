'use client'

import type { Role } from '@/app/admin/roles/page'

type Props = {
  role: Role
  busy: boolean
  onDelete: () => void
}

export default function RoleItem({ role, busy, onDelete }: Props) {
  return (
    <li className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 px-4 h-14">
      <div className="flex items-center gap-3">
        <span className="font-medium">{role.name}</span>
        {role.isEvil && <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300">Evil</span>}
        {role.isPolice && <span className="text-xs px-2 py-1 rounded-full bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300">Police</span>}
      </div>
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