import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  // Configured to use environment variables that will be provided
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
