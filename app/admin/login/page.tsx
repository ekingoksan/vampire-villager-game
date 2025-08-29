'use client'

import { useState } from 'react'

export default function AdminLoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess(false)
    if (username.trim().length < 3 || password.length < 1) {
      setError('Enter a valid username and password.')
      return
    }
    setLoading(true)
    const res = await fetch('/api/auth/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: username.trim(), password })
    })
    if (res.ok) {
      setSuccess(true)
      setTimeout(() => { window.location.href = '/admin' }, 600)
    } else {
      const data = await res.json().catch(() => ({}))
      setError(data?.error ?? 'Login failed')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-100 via-slate-50 to-slate-100 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <form
          onSubmit={submit}
          className={`bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl shadow-2xl rounded-2xl p-8 border border-white/40 dark:border-slate-800 transition-all ${error ? 'animate-[shake_0.2s_ease-in-out_0s_2]' : ''}`}
        >
          <h1 className="text-2xl font-semibold text-slate-800 dark:text-slate-100 text-center mb-6 tracking-tight">Admin Login</h1>
          <div className="space-y-2 mb-3">
            <label htmlFor="username" className="text-sm text-slate-600 dark:text-slate-300">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter admin username"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-900/70 px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition"
              autoFocus
            />
          </div>
          <div className="space-y-2 mb-4">
            <label htmlFor="password" className="text-sm text-slate-600 dark:text-slate-300">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-900/70 px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition"
            />
          </div>
          {error && <p className="text-sm text-red-600 dark:text-red-400 mb-3">{error}</p>}
          {success && <p className="text-sm text-green-600 dark:text-green-400 mb-3">Logged in.</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600/70 text-white py-3 font-medium shadow-lg shadow-blue-600/20 transition"
          >
            {loading && (
              <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            )}
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>
      </div>
      <style jsx global>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0) }
          25% { transform: translateX(-4px) }
          75% { transform: translateX(4px) }
        }
      `}</style>
    </div>
  )
}