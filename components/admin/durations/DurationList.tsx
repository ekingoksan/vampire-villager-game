'use client'

import DurationItem from './DurationItem'
import type { Duration } from '@/app/admin/durations/page'

type Props = {
  durations: Duration[]
  busyId: string | null
  onDelete: (id: string) => Promise<void>
}

export default function DurationList({ durations, busyId, onDelete }: Props) {
  if (!durations.length) return <p className="text-sm opacity-70">No durations found.</p>
  return (
    <ul className="grid gap-2">
      {durations.map((d) => (
        <DurationItem key={d.id} duration={d} busy={busyId === d.id} onDelete={() => onDelete(d.id)} />
      ))}
    </ul>
  )
}