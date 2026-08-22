import { createClient } from '@/lib/supabase/server'
import HomePage from './homepage'

export default async function PageNext() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  return <HomePage initialUser={user ? { id: user.id, email: user.email ?? '' } : null} />
}
