import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export const authActivo = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL)

export async function supabase() {
  const jar = await cookies()
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: { getAll: () => jar.getAll(), setAll: (c) => c.forEach(({ name, value, options }) => jar.set(name, value, options)) },
  })
}

