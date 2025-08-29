'use client'

type Game = { id: string; status: 'active' | 'revealed' | 'archived'; createdAt: string; revealedAt: string | null } | null
type Assignment = { roleName: string; roomName: string; durationSeconds: number } | null

export default function StatusBar({ loading, game, assignment, error }: { loading: boolean; game: Game; assignment: Assignment; error: string }) {
  return (
    <div className="mt-2">
      <p className="text-sm opacity-70">
        {loading ? 'Loading...' : !game ? 'No game yet.' : game.status === 'active' ? (assignment ? 'Your assignment is locked.' : 'Press Spin once to get your assignment.') : 'Game finished. Your assignment is shown below.'}
      </p>
      {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
    </div>
  )
}