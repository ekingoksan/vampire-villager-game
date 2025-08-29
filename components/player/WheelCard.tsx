'use client'

export default function WheelCard({ title, spinning, value, accent }: { title: string; spinning: boolean; value: string; accent: string }) {
  const showValue = !!value && !spinning
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col items-center gap-4">
      <div className={`wheel ${spinning ? '' : 'stopped'} bg-gradient-to-br ${accent}`}>
        {!showValue && (
          <div className="h-24 w-24 rounded-full bg-white/70 dark:bg-slate-900/70 backdrop-blur flex items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-900 dark:border-white border-t-transparent" />
          </div>
        )}
        {showValue && <span className="z-10 text-center font-semibold text-slate-900 dark:text-slate-100 bg-white/80 dark:bg-slate-900/70 px-3 py-1.5 rounded-lg">{value}</span>}
      </div>
      <div className="text-sm opacity-70">{title}</div>
    </div>
  )
}