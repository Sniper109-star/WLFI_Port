'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

type Claim = { id: string; amount: number; status: string; description: string | null; submitted_at: string }
type Profile = { id: string; email: string; full_name: string | null; role: string }

export default function Portal({ initialUser, onSignOut }: { initialUser: { id: string; email: string } | null; onSignOut?: () => void }) {
  const [user, setUser] = useState(initialUser)
  const [claims, setClaims] = useState<Claim[]>([])
  const [profile, setProfile] = useState<Profile | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const supabase = createClient()

  useEffect(() => {
    if (!user) return
    const load = async () => { const [{ data: claimData }, { data: profileData }] = await Promise.all([supabase.from('claims').select('*').order('submitted_at', { ascending: false }), supabase.from('profiles').select('*').eq('id', user.id).maybeSingle()]); setClaims(claimData ?? []); setProfile(profileData) }
    load()
    const channel = supabase.channel('claims-live').on('postgres_changes', { event: '*', schema: 'public', table: 'claims' }, load).subscribe()
    return () => { supabase.removeChannel(channel) }
  }, [user])

  async function signIn(event: React.FormEvent) { event.preventDefault(); setMessage('')
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) { setMessage('Invalid email or password.'); return }
    setUser(data.user ? { id: data.user.id, email: data.user.email ?? email } : null)
  }
  async function signUp() {
    const normalizedEmail = email.trim()
    if (!normalizedEmail || !password) {
      setMessage('Enter an email and password to create an account.')
      return
    }
    if (password.length < 6) {
      setMessage('Use a password with at least 6 characters.')
      return
    }
    const { error } = await supabase.auth.signUp({
      email: normalizedEmail,
      password,
      options: {
        emailRedirectTo:
          process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ||
          `${window.location.origin}/auth/callback`,
      },
    })
    setMessage(
      error
        ? 'Unable to create account. Check the email and try again.'
        : 'Check your email to confirm your account.',
    )
  }
  async function signOut() { await supabase.auth.signOut(); setUser(null); setClaims([]); onSignOut?.() }
  async function logSupportEvent() { if (!user) return; await supabase.from('support_events').insert({ user_id: user.id, event_type: 'portal_support_opened', payload: { source: 'portal' } }); await fetch('/api/tawk/events', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ eventType: 'portal_support_opened', userId: user.id }) }); setMessage('Support request logged. Our team will be with you shortly.') }

  if (!user) return <main className="flex min-h-screen items-center justify-center p-6"><section className="w-full max-w-md rounded-xl border border-border bg-card p-8 shadow-2xl"><p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">WLFI / SECURE ACCESS</p><h1 className="mt-4 text-3xl font-semibold tracking-tight">Investor portal</h1><p className="mt-2 leading-6 text-muted-foreground">Sign in to manage claims and monitor live account activity.</p><form onSubmit={signIn} className="mt-8 flex flex-col gap-4"><input className="rounded-lg border border-input bg-background px-4 py-3 outline-none ring-primary focus:ring-2" type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required /><input className="rounded-lg border border-input bg-background px-4 py-3 outline-none ring-primary focus:ring-2" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required /><button className="rounded-lg bg-primary px-4 py-3 font-semibold text-primary-foreground" type="submit">Sign in</button><button className="rounded-lg border border-border px-4 py-3" type="button" onClick={signUp}>Create account</button></form>{message && <p className="mt-4 text-sm text-muted-foreground">{message}</p>}</section></main>

  return <main className="min-h-screen"><header className="border-b border-border"><div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5"><div><p className="font-mono text-xs tracking-[0.25em] text-primary">WLFI / OPERATIONS</p><h1 className="mt-1 text-xl font-semibold">Live investor portal</h1><p className="mt-1 text-xs text-muted-foreground">{profile?.role === 'admin' ? 'Administrator access' : 'Investor access'}</p></div><div className="flex items-center gap-3"><button className="rounded-lg border border-border px-4 py-2 text-sm" onClick={logSupportEvent}>Contact support</button><button className="rounded-lg border border-border px-4 py-2 text-sm" onClick={signOut}>Sign out</button></div></div></header><div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8"><section className="grid gap-4 sm:grid-cols-3"><article className="rounded-xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">Account</p><p className="mt-3 truncate font-mono text-sm">{user.email}</p></article><article className="rounded-xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">Claims</p><p className="mt-2 text-3xl font-semibold">{claims.length}</p></article><article className="rounded-xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">Realtime</p><p className="mt-2 text-primary">Connected</p></article></section><section className="rounded-xl border border-border bg-card"><div className="flex items-center justify-between border-b border-border px-5 py-4"><h2 className="font-semibold">Claim activity</h2><span className="font-mono text-xs text-muted-foreground">SUPABASE REALTIME</span></div>{claims.length === 0 ? <p className="p-8 text-muted-foreground">No claims yet. New activity will appear here instantly.</p> : <div className="divide-y divide-border">{claims.map(claim => <div className="flex items-center justify-between gap-4 px-5 py-4" key={claim.id}><div><p className="font-mono text-sm">{claim.id.slice(0, 8)}</p><p className="text-sm text-muted-foreground">{claim.description || 'Claim submitted'}</p></div><div className="text-right"><p className="font-semibold">${Number(claim.amount).toLocaleString()}</p><p className="text-sm text-primary">{claim.status}</p></div></div>)}</div>}</section></div></main>
}
