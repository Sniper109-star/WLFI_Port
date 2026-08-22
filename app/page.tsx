import { createClient } from '@/lib/supabase/server'
import Portal from './portal'

export default async function PageNext() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  return <Portal initialUser={user ? { id: user.id, email: user.email ?? '' } : null} />
}
