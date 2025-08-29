import { notFound } from 'next/navigation'
import { db } from '@/lib/db'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function GameDetail({ params }: { params: { id: string } }) {
    const game = await db.game.findUnique({
        where: { id: params.id },
        include: {
            assignments: {
                include: {
                    player: { select: { id: true, username: true } },
                    role: { select: { id: true, name: true, isEvil: true, isPolice: true } },
                    room: { select: { id: true, name: true } },
                    duration: { select: { id: true, seconds: true } }
                }
            }
        }
    })

    if (!game) notFound()

    const evil = []
    const police = []
    const others = []
    for (const a of game.assignments) {
        const item = {
            playerId: a.player.id,
            playerUsername: a.player.username,
            roleId: a.role.id,
            roleName: a.role.name,
            roomName: a.room.name,
            durationSeconds: a.duration.seconds
        }
        if (a.role.isEvil) evil.push(item)
        else if (a.role.isPolice) police.push(item)
        else others.push(item)
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-6 py-6">
            <div className="max-w-5xl mx-auto grid gap-6">
                <header className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <a href="/admin" className="text-sm px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700">← Back</a>
                        <h1 className="text-xl font-semibold">Game {game.id.slice(0, 8)}</h1>
                    </div>
                    <span className="text-xs px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800">{game.status}</span>
                </header>

                {!!evil.length && (
                    <section className="rounded-2xl border border-rose-300 dark:border-rose-800 bg-rose-600 text-white p-5">
                        <div className="text-sm uppercase tracking-widest opacity-80 mb-2">Evil</div>
                        <ul className="grid gap-2">
                            {evil.map(e => (
                                <li key={e.roleId + e.playerId} className="flex items-center justify-between">
                                    <span className="font-semibold">{e.roleName}</span>
                                    <span className="text-lg font-bold">{e.playerUsername}</span>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                {!!police.length && (
                    <section className="rounded-2xl border border-sky-300 dark:border-sky-800 bg-sky-600/10 p-5">
                        <div className="text-sm uppercase tracking-widest text-sky-700 dark:text-sky-300 mb-2">Police</div>
                        <ul className="grid gap-2">
                            {police.map(p => (
                                <li key={p.roleId + p.playerId} className="flex items-center justify-between">
                                    <span className="font-semibold">{p.roleName}</span>
                                    <span className="font-medium">{p.playerUsername}</span>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                {!!others.length && (
                    <section className="grid gap-2">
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
                    </section>
                )}
            </div>
        </div>
    )
}