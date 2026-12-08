import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

const dominioPermitido = (correo?: string) => !!correo && correo.toLowerCase().endsWith(`@${process.env.ALLOWED_DOMAIN}`)

export async function proxy(req: NextRequest) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    // Sin Supabase solo se permite desarrollo local. / Without Supabase only local dev is allowed.
    return process.env.NODE_ENV === 'production' ? new NextResponse('Auth no configurada / Auth not configured', { status: 503 }) : NextResponse.next()
  }
  let res = NextResponse.next({ request: req })
  const sb = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (c) => {
        c.forEach(({ name, value }) => req.cookies.set(name, value))
        res = NextResponse.next({ request: req })
        c.forEach(({ name, value, options }) => res.cookies.set(name, value, options))
      },
    },
  })
  const { data } = await sb.auth.getUser()
  if (dominioPermitido(data.user?.email)) return res
  const url = new URL('/login', req.url)
  if (data.user) {
    await sb.auth.signOut()
    url.searchParams.set('error', 'dominio')
  }
  return NextResponse.redirect(url)
}

export const config = { matcher: ['/((?!login|auth|_next|favicon.ico).*)'] }
