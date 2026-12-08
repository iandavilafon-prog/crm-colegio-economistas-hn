import Link from 'next/link'
import { asc, ilike, or, sql } from 'drizzle-orm'
import { db, agremiados } from '@/db'
import { Estado } from '@/lib/formato'

export default async function Agremiados({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = (await searchParams).q?.trim() ?? ''
  const t = `%${q}%`
  const filas = await db
    .select()
    .from(agremiados)
    .where(q ? or(ilike(agremiados.nombre, t), ilike(agremiados.identidad, t), ilike(agremiados.correo, t), sql`${agremiados.colegiado}::text = ${q}`) : undefined)
    .orderBy(asc(agremiados.nombre))
    .limit(50)

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-6">
      <form className="flex gap-2">
        <input name="q" defaultValue={q} autoFocus placeholder="Nombre, colegiado, identidad o correo / Name, member no., ID or email" className="flex-1 rounded-lg border bg-white px-4 py-2.5 outline-none focus:ring-2 focus:ring-slate-300" />
        <button className="rounded-lg bg-slate-900 px-5 text-white hover:bg-slate-700">Buscar / Search</button>
      </form>
      <ul className="divide-y overflow-hidden rounded-xl border bg-white">
        {filas.map((a) => (
          <li key={a.id}>
            <Link href={`/agremiados/${a.id}`} className="flex items-center gap-4 px-4 py-3 hover:bg-slate-50">
              <span className="w-16 font-mono text-sm text-slate-500">{a.colegiado}</span>
              <span className="flex-1 font-medium">{a.nombre}</span>
              <span className="hidden text-sm text-slate-500 sm:block">{a.correo}</span>
              <Estado valor={a.estado} />
            </Link>
          </li>
        ))}
        {!filas.length && <li className="px-4 py-8 text-center text-slate-500">Sin resultados / No results</li>}
      </ul>
    </main>
  )
}
