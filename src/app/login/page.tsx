import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { authActivo, supabase } from '@/lib/supabase'

async function entrar() {
  'use server'
  const origen = (await headers()).get('origin')
  const { data } = await (await supabase()).auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: `${origen}/auth/callback`, queryParams: { hd: process.env.ALLOWED_DOMAIN! } },
  })
  if (data.url) redirect(data.url)
}

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (!authActivo) redirect('/')
  const { error } = await searchParams
  return (
    <main className="grid min-h-screen place-items-center p-6">
      <form action={entrar} className="w-full max-w-sm space-y-6 rounded-2xl bg-white p-8 shadow-sm">
        <div>
          <h1 className="text-xl font-semibold">Colegio Hondureño de Economistas</h1>
          <p className="text-sm text-slate-500">Ingrese con su cuenta institucional / Sign in with your institutional account</p>
        </div>
        {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">Cuenta fuera del dominio del Colegio / Account outside the College domain</p>}
        <button className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-white hover:bg-slate-700">Entrar con Google / Sign in with Google</button>
      </form>
    </main>
  )
}
