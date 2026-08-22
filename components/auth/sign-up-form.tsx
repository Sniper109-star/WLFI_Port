'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function SignUpForm({
  onSuccess,
}: {
  onSuccess: (user: { id: string; email: string }) => void
}) {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    address: '',
    password: '',
    confirmPassword: '',
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSuccess('')

    // Validation
    if (!formData.full_name.trim()) {
      setError('Full name is required.')
      return
    }
    if (!formData.email.trim()) {
      setError('Email is required.')
      return
    }
    if (!formData.phone.trim()) {
      setError('Phone number is required.')
      return
    }
    if (!formData.address.trim()) {
      setError('Address is required.')
      return
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)

    try {
      // Sign up with email and password
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: formData.email.trim(),
        password: formData.password,
        options: {
          data: {
            full_name: formData.full_name.trim(),
            phone: formData.phone.trim(),
            address: formData.address.trim(),
          },
          emailRedirectTo:
            process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ||
            `${window.location.origin}/auth/callback`,
        },
      })

      if (signUpError) {
        const message = signUpError.message.toLowerCase()
        if (message.includes('password')) setError('Use a stronger password and try again.')
        else if (message.includes('rate')) setError('Too many attempts. Please try again later.')
        else setError('Unable to create this account. Check your details and try again.')
        return
      }

      if (data.user) {
        setSuccess('Account created. Check your email to confirm your account before signing in.')
      }
    } catch (err) {
      setError('An unexpected error occurred.')
      console.log('[v0] Signup error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-foreground">Full Name</label>
        <input
          type="text"
          name="full_name"
          value={formData.full_name}
          onChange={handleChange}
          placeholder="John Doe"
          required
          className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none ring-primary focus:ring-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="you@example.com"
          required
          className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none ring-primary focus:ring-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground">Phone Number</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+1 (555) 000-0000"
          required
          className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none ring-primary focus:ring-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground">Address</label>
        <input
          type="text"
          name="address"
          value={formData.address}
          onChange={handleChange}
          placeholder="123 Main St, City, State 12345"
          required
          className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none ring-primary focus:ring-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground">Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="••••••••"
          required
          className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none ring-primary focus:ring-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground">Confirm Password</label>
        <input
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="••••••••"
          required
          className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none ring-primary focus:ring-2"
        />
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}
      {success && <p className="text-sm text-green-500">{success}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-primary px-4 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {loading ? 'Creating account...' : 'Register'}
      </button>

      <p className="text-center text-xs text-muted-foreground">
        We&apos;ll send a confirmation email to verify your account.
      </p>
    </form>
  )
}
