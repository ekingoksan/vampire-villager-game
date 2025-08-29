import UserBar from '@/components/player/UserBar'
import PlayClient from '@/components/player/PlayClient'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function PlayPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-slate-100 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 text-slate-900 dark:text-slate-100 flex flex-col items-center p-6">
      <header className="w-full max-w-4xl flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">Vampire Villager</h1>
        <div className="flex items-center gap-2">
          <a href="/admin" className="text-sm px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700">Admin</a>
          <UserBar />
        </div>
      </header>
      <PlayClient />
    </div>
  )
}