'use client'

import { useEffect, useRef, useState } from 'react'
import WheelCard from '@/components/player/WheelCard'
import StatusBar from '@/components/player/StatusBar'
import RevealResults from '@/components/player/RevealResults'

type Game = { id: string; status: 'active' | 'revealed' | 'archived'; createdAt: string; revealedAt: string | null } | null
type Assignment = { roleName: string; roomName: string; durationSeconds: number } | null

export default function PlayClient() {
  const [game, setGame] = useState<Game>(null)
  const [assignment, setAssignment] = useState<Assignment>(null)
  const [loading, setLoading] = useState(true)
  const [spinning, setSpinning] = useState(false)
  const [wheel, setWheel] = useState({ role: false, room: false, duration: false })
  const [error, setError] = useState('')
  const lastGameIdRef = useRef<string | null>(null)

  const load = async () => {
    const res = await fetch('/api/player/my-assignment', { cache: 'no-store' })
    const data = await res.json()
    const nextGame: Game = data.game ?? null
    const nextAssignment: Assignment = data.assignment ?? null

    if (nextGame?.id && lastGameIdRef.current && lastGameIdRef.current !== nextGame.id) {
      setAssignment(null)
      setWheel({ role: false, room: false, duration: false })
      setSpinning(false)
      setError('')
    }
    lastGameIdRef.current = nextGame?.id ?? null

    setGame(nextGame)
    setAssignment(nextAssignment)
    setLoading(false)
  }

  useEffect(() => {
    load()
    const id = setInterval(load, 2000)
    return () => clearInterval(id)
  }, [])

  const isRevealed = game?.status === 'revealed'
  const canSpin = !!game && game.status === 'active' && !assignment && !spinning

  const spin = async () => {
    if (!canSpin) return
    setError('')
    setSpinning(true)
    setWheel({ role: true, room: true, duration: true })
    const res = await fetch('/api/player/spin', { method: 'POST' })
    const data = await res.json().catch(() => ({} as any))
    if (!res.ok) {
      setError(data?.error || 'spin_failed')
      setSpinning(false)
      setWheel({ role: false, room: false, duration: false })
      return
    }
    const a: Assignment = {
      roleName: data.assignment.roleName,
      roomName: data.assignment.roomName,
      durationSeconds: data.assignment.durationSeconds
    }
    setTimeout(() => setWheel((w) => ({ ...w, role: false })), 800)
    setTimeout(() => setWheel((w) => ({ ...w, room: false })), 1400)
    setTimeout(() => {
      setWheel((w) => ({ ...w, duration: false }))
      setAssignment(a)
      setSpinning(false)
    }, 2000)
  }

  return (
    <div className="w-full max-w-4xl grid gap-6">
      {!isRevealed && (
        <>
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-lg font-semibold">Game</span>
                <span className="text-xs px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-800">{game ? game.status : 'none'}</span>
              </div>
              <button
                onClick={spin}
                disabled={!canSpin}
                className="inline-flex items-center justify-center gap-2 px-5 h-11 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-60"
              >
                {spinning && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />}
                Spin
              </button>
            </div>
            <StatusBar loading={loading} game={game} assignment={assignment} error={error} />
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <WheelCard title="Role" spinning={wheel.role && !assignment} value={assignment?.roleName ?? ''} accent="from-rose-500 to-pink-500" />
            <WheelCard title="Room" spinning={wheel.room && !assignment} value={assignment?.roomName ?? ''} accent="from-sky-500 to-cyan-500" />
            <WheelCard title="Duration" spinning={wheel.duration && !assignment} value={assignment ? `${assignment.durationSeconds} sec` : ''} accent="from-amber-500 to-yellow-500" />
          </section>
        </>
      )}

      {isRevealed && (
        <RevealResults />
      )}

      <style jsx global>{`
        .wheel {
          position: relative;
          width: 180px;
          height: 180px;
          border-radius: 9999px;
          display: grid;
          place-items: center;
          overflow: hidden;
        }
        .wheel::before {
          content: '';
          position: absolute;
          inset: -40%;
          background: conic-gradient(#0000 10%, #fff 10% 20%, #0000 20% 30%, #fff 30% 40%, #0000 40% 50%, #fff 50% 60%, #0000 60% 70%, #fff 70% 80%, #0000 80% 90%, #fff 90% 100%);
          animation: spin 0.7s linear infinite;
          opacity: .25;
        }
        .wheel.stopped::before { animation-play-state: paused }
        @keyframes spin { to { transform: rotate(360deg) } }
      `}</style>
    </div>
  )
}