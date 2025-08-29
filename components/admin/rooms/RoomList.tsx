'use client'

import RoomItem from './RoomItem'
import type { Room } from '@/app/admin/rooms/page'

type Props = {
  rooms: Room[]
  busyId: string | null
  onDelete: (id: string) => Promise<void>
}

export default function RoomList({ rooms, busyId, onDelete }: Props) {
  if (!rooms.length) return <p className="text-sm opacity-70">No rooms found.</p>
  return (
    <ul className="grid gap-2">
      {rooms.map((r) => (
        <RoomItem key={r.id} room={r} busy={busyId === r.id} onDelete={() => onDelete(r.id)} />
      ))}
    </ul>
  )
}