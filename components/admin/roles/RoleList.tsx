'use client'

import RoleItem from './RoleItem'
import type { Role } from '@/app/admin/roles/page'

type Props = {
  roles: Role[]
  busyId: string | null
  onDelete: (id: string) => Promise<void>
}

export default function RoleList({ roles, busyId, onDelete }: Props) {
  if (!roles.length) return <p className="text-sm opacity-70">No roles found.</p>
  return (
    <ul className="grid gap-2">
      {roles.map((r) => (
        <RoleItem key={r.id} role={r} busy={busyId === r.id} onDelete={() => onDelete(r.id)} />
      ))}
    </ul>
  )
}