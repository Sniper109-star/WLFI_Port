'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function SignInForm({
  onSuccess,
}: {
  onSuccess: (user: { id: string; email: string }) => void
}) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })

      if (authError) {
        setError('Invalid email or password.')
        return
      }

      if (data.user) {
        onSuccess({ id: data.user.id, email: data.user.email ?? email })
      }
    } catch (err) {
      setError('An unexpected error occurred.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-foreground">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
          className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none ring-primary focus:ring-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          required
          className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none ring-primary focus:ring-2"
        />
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-primary px-4 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {loading ? 'Signing in...' : 'Sign in'}
      </button>

      <p className="text-center text-xs text-muted-foreground">
        Check your email to confirm if needed after sign up.
      </p>
    </form>
  )
}
