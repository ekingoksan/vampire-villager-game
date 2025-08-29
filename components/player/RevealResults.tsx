'use client'

import { useEffect, useState } from 'react'

type Item = {
  playerId: string
  playerUsername: string
  roleId: string
  roleName: string
  roomName: string
  durationSeconds: number
}

export default function RevealResults() {
  const [gameId, setGameId] = useState<string | null>(null)
  const [evil, setEvil] = useState<Item[]>([])
  const [police, setPolice] = useState<Item[]>([])
  const [others, setOthers] = useState<Item[]>([])

  const load = async () => {
    try {
      const res = await fetch('/api/player/assignments', { cache: 'no-store', credentials: 'include' })
      if (!res.ok) { setGameId(null); setEvil([]); setPolice([]); setOthers([]); return }
      const data = await res.json()
      if (data?.game?.id) {
        setGameId(data.game.id)
        setEvil(data.evil ?? [])
        setPolice(data.police ?? [])
        setOthers(data.others ?? [])
      } else {
        setGameId(null); setEvil([]); setPolice([]); setOthers([])
      }
    } catch {
      setGameId(null); setEvil([]); setPolice([]); setOthers([])
    }
  }

  useEffect(() => {
    load()
    const id = setInterval(load, 2000)
    return () => clearInterval(id)
  }, [])

  if (!gameId) return null

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold">Revealed Results</h3>
        <div className="text-xs opacity-70">Game {gameId.slice(0,8)}</div>
      </div>

      <div className="grid gap-6">
        {!!evil.length && (
          <section className="relative rounded-2xl overflow-hidden border border-rose-900/60 evil-bg">
            <div className="absolute inset-0 bg-black/35 pointer-events-none" />
            <div className="relative z-10 p-5 text-white">
              <div className="text-sm uppercase tracking-widest opacity-90 mb-2 flex items-center gap-2">🧛 Evil</div>
              <ul className="grid gap-2">
                {evil.map(e => (
                  <li key={e.roleId + e.playerId} className="flex items-center justify-between">
                    <span className="font-semibold">{e.roleName}</span>
                   <div className='flex flex-col items-end justify-end'>
                     <div className='flex gap-3 items-center'>
                      <span className="font-medium">{e.playerUsername}</span>
                      <span className="text-xs">{e.durationSeconds} sec</span>
                    </div>
                    <span className='text-sm'>({e.roomName})</span>
                   </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {!!police.length && (
          <section className="relative rounded-2xl overflow-hidden border border-slate-600 police-bg">
            <div className="absolute inset-0 bg-black/30 pointer-events-none" />
            <div className="relative z-10 p-5 text-white">
              <div className="text-sm uppercase tracking-widest mb-2 flex items-center gap-2">🚓 Police</div>
              <ul className="grid gap-2">
                {police.map(p => (
                  <li key={p.roleId + p.playerId} className="flex items-center justify-between">
                    <span className="font-semibold">{p.roleName}</span>
                    <div className='flex flex-col items-end justify-end'>
                     <div className='flex gap-3 items-center'>
                      <span className="font-medium">{p.playerUsername}</span>
                      <span className="text-xs">{p.durationSeconds} sec</span>
                    </div>
                    <span className='text-sm'>({p.roomName})</span>
                   </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {!!others.length && (
          <section className="relative rounded-2xl overflow-hidden border border-emerald-700 villager-bg">
            <div className="absolute inset-0 bg-emerald-950/60 pointer-events-none" />
            <div className="relative z-10 p-5 text-emerald-50">
              <div className="text-sm uppercase tracking-widest mb-2 flex items-center gap-2 text-emerald-200">🌾 Villagers</div>
              <ul className="grid gap-3">
                {others.map(o => (
                  <li key={o.roleId + o.playerId} className="flex items-center justify-between rounded-xl px-4 py-3 bg-black/35 border border-emerald-700">
                    <div className="flex items-center gap-3">
                      <span className="font-semibold">{o.roleName}</span>
                      <span className="text-xs px-2 py-1 rounded-full bg-emerald-500/90 text-emerald-50">{o.roomName}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-medium">{o.playerUsername}</span>
                      <span className="text-xs opacity-90">{o.durationSeconds}s</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </div>

      <style jsx global>{`
        .evil-bg {
          background: #300606;
          background-image: url('/assets/blood.png');
          background-size: contain;
          background-position: center;
        }
        .police-bg {
          background: #0f1c4d;
          background-image: url('/assets/police.jpg');
          background-size: cover;
          background-position: center;
        }
        .villager-bg {
          background: #0f3e2f;
        }
      `}</style>
    </div>
  )
}