'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import SignInForm from '@/components/auth/sign-in-form'
import SignUpForm from '@/components/auth/sign-up-form'
import Portal from './portal'

export default function HomePage({ initialUser }: { initialUser: { id: string; email: string } | null }) {
  const [user, setUser] = useState(initialUser)
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const supabase = createClient()

  async function handleSignOut() {
    await supabase.auth.signOut()
    setUser(null)
  }

  if (user) {
    return <Portal initialUser={user} onSignOut={handleSignOut} />
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <div>
            <p className="font-mono text-xs tracking-[0.25em] text-primary">WORLD LIBERTY FINANCIAL</p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight">WLFI Portal</h1>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col items-center gap-12 px-6 py-12 md:flex-row md:py-16">
        {/* Left side: Hero copy */}
        <div className="flex-1">
          <div className="max-w-md">
            <h2 className="text-4xl font-bold tracking-tight">
              {'Secure financial '}
              <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                access
              </span>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Join thousands of investors managing their World Liberty Financial allocations with institutional-grade security.
            </p>

            <ul className="mt-8 space-y-3">
              {[
                'Real-time claim management',
                'Live portfolio monitoring',
                'Instant fund distribution',
                'Secure authentication',
              ].map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                  </span>
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-12 space-y-2 border-l-2 border-primary/30 pl-6">
              <p className="text-sm text-muted-foreground">Trusted by</p>
              <p className="text-sm font-semibold text-foreground">50,000+ investors worldwide</p>
            </div>
          </div>
        </div>

        {/* Right side: Auth forms */}
        <div className="flex-1">
          <div className="rounded-2xl border border-border bg-card p-8 shadow-2xl">
            <div className="mb-6 flex gap-2">
              <button
                onClick={() => setMode('signin')}
                className={`flex-1 rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
                  mode === 'signin'
                    ? 'bg-primary text-primary-foreground'
                    : 'border border-border bg-transparent text-foreground hover:bg-secondary/50'
                }`}
              >
                Sign in
              </button>
              <button
                onClick={() => setMode('signup')}
                className={`flex-1 rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
                  mode === 'signup'
                    ? 'bg-primary text-primary-foreground'
                    : 'border border-border bg-transparent text-foreground hover:bg-secondary/50'
                }`}
              >
                Register
              </button>
            </div>

            {mode === 'signin' ? (
              <SignInForm onSuccess={(userData) => setUser(userData)} />
            ) : (
              <SignUpForm onSuccess={(userData) => setUser(userData)} />
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
