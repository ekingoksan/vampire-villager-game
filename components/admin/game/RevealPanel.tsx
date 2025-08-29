'use client'

import { useEffect, useState } from 'react'

type Item = { playerId: string; playerUsername: string; roleId: string; roleName: string; roomName: string; durationSeconds: number }

export default function RevealPanel() {
  const [status, setStatus] = useState<'idle'|'loading'|'ready'>('idle')
  const [evil, setEvil] = useState<Item[]>([])
  const [police, setPolice] = useState<Item[]>([])
  const [others, setOthers] = useState<Item[]>([])

  const load = async () => {
    setStatus('loading')
    const res = await fetch('/api/admin/game/assignments', { cache: 'no-store' })
    const data = await res.json()
    if (data?.game) {
      setEvil(data.evil || [])
      setPolice(data.police || [])
      setOthers(data.others || [])
      setStatus('ready')
    } else {
      setEvil([])
      setPolice([])
      setOthers([])
      setStatus('idle')
    }
  }

  useEffect(() => {
    load()
    const id = setInterval(load, 2000)
    return () => clearInterval(id)
  }, [])

  if (status === 'idle') return null

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
      <h3 className="text-base font-semibold mb-4">Revealed Assignments</h3>

      {status === 'loading' && <p className="text-sm opacity-70">Loading...</p>}

      {status === 'ready' && (
        <div className="grid gap-6">
          {!!evil.length && (
            <div className="rounded-2xl border border-rose-300 dark:border-rose-800 bg-rose-600 text-white p-5">
              <div className="text-sm uppercase tracking-widest opacity-80 mb-2">Evil</div>
              <ul className="grid gap-2">
                {evil.map((e) => (
                  <li key={e.roleId + e.playerId} className="flex items-center justify-between">
                    <span className="font-semibold">{e.roleName}</span>
                    <span className="text-lg font-bold">{e.playerUsername}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {!!police.length && (
            <div className="rounded-2xl border border-sky-300 dark:border-sky-800 bg-sky-600/10 p-5">
              <div className="text-sm uppercase tracking-widest text-sky-700 dark:text-sky-300 mb-2">Police</div>
              <ul className="grid gap-2">
                {police.map((p) => (
                  <li key={p.roleId + p.playerId} className="flex items-center justify-between">
                    <span className="font-semibold">{p.roleName}</span>
                    <span className="font-medium">{p.playerUsername}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {!!others.length && (
            <div className="grid gap-2">
              <div className="text-sm uppercase tracking-widest opacity-70">Others</div>
              <ul className="grid gap-2">
                {others.map((o) => (
                  <li
                    key={o.roleId + o.playerId}
                    className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-semibold">{o.roleName}</span>
                      <span className="text-xs px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-800">{o.roomName}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-medium">{o.playerUsername}</span>
                      <span className="text-xs opacity-70">{o.durationSeconds}s</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  )
}