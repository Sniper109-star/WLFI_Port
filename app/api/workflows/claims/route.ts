import { NextResponse } from 'next/server'
import { start } from 'workflow/api'
import { claimReviewWorkflow } from '@/workflows/claims'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { claimId } = await request.json().catch(() => ({}))
  if (typeof claimId !== 'string') return NextResponse.json({ error: 'claimId is required' }, { status: 400 })
  const run = await start(claimReviewWorkflow, [claimId])
  return NextResponse.json({ runId: run.runId }, { status: 202 })
}
