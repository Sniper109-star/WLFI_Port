import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import Portal from '../portal'

export default async function PortalPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/')

  return <Portal initialUser={{ id: user.id, email: user.email ?? '' }} />
}
