'use client'

import { useState } from 'react'

const NICHES = ['Beauty', 'Fashion', 'Finance', 'Food', 'Fitness', 'Tech', 'Travel', 'Entertainment', 'Parenting', 'Gaming', 'Lifestyle', 'Automobile']

export function OnboardForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    instagram_handle: '',
    youtube_channel: '',
    niche: '',
  })
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.instagram_handle.trim()) return
    setState('loading')
    setErrorMsg('')

    try {
      const res = await fetch('/api/onboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) { setErrorMsg(data.error ?? 'Something went wrong'); setState('error'); return }
      setState('success')
    } catch {
      setErrorMsg('Could not submit. Please try again.')
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm text-center">
        <p className="text-2xl mb-2">🎉</p>
        <h2 className="text-base font-semibold mb-1">You&apos;re on the list!</h2>
        <p className="text-xs text-muted-foreground">
          We&apos;ll send you an OAuth link to connect your Instagram account. Keep an eye on {form.email}.
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <h2 className="mb-4 text-base font-semibold">Get early access</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-xs font-medium">Full name</label>
          <input
            required
            type="text"
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            placeholder="Riya Sharma"
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-brand-500/40"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium">Email address</label>
          <input
            required
            type="email"
            value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            placeholder="you@example.com"
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-brand-500/40"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium">Instagram handle</label>
            <input
              required
              type="text"
              value={form.instagram_handle}
              onChange={e => setForm(f => ({ ...f, instagram_handle: e.target.value }))}
              placeholder="@yourhandle"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-brand-500/40"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">YouTube channel (optional)</label>
            <input
              type="text"
              value={form.youtube_channel}
              onChange={e => setForm(f => ({ ...f, youtube_channel: e.target.value }))}
              placeholder="youtube.com/c/yourchannel"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-brand-500/40"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium">Primary niche</label>
          <select
            value={form.niche}
            onChange={e => setForm(f => ({ ...f, niche: e.target.value }))}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-brand-500/40"
          >
            <option value="">Select a category</option>
            {NICHES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div className="rounded-lg border border-brand-200/50 bg-brand-50/50 p-3 text-xs text-brand-700 dark:border-brand-800/30 dark:bg-brand-950/30 dark:text-brand-400">
          After submitting, we&apos;ll send you an OAuth link to connect your Instagram Business
          or Creator account. This lets us display verified metrics on your public profile.
          You can revoke access any time.
        </div>

        {state === 'error' && (
          <p className="text-xs text-red-600">{errorMsg}</p>
        )}

        <button
          type="submit"
          disabled={state === 'loading'}
          className="w-full rounded-lg bg-brand-600 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60 transition-colors"
        >
          {state === 'loading' ? 'Submitting…' : 'Request Early Access'}
        </button>
      </form>
    </div>
  )
}
