import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}))
  const amount = Number(body.amount)
  if (!Number.isFinite(amount) || amount <= 0) return NextResponse.json({ error: 'Invalid amount' }, { status: 400 })
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { data, error } = await supabase.from('claims').insert({ user_id: user.id, amount, description: typeof body.description === 'string' ? body.description.slice(0, 1000) : null }).select().single()
  if (error) return NextResponse.json({ error: 'Unable to submit claim' }, { status: 400 })
  return NextResponse.json({ claim: data }, { status: 201 })
}
