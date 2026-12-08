import { notFound } from 'next/navigation'
import { desc, eq, sql } from 'drizzle-orm'
import { db, agremiados, movimientos } from '@/db'
import { Estado, lempiras } from '@/lib/formato'

export default async function Ficha({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id)
  const a = Number.isInteger(id) && (await db.query.agremiados.findFirst({ where: eq(agremiados.id, id) }))
  if (!a) notFound()

  const saldos = await db
    .select({ componente: movimientos.componente, saldo: sql<string>`sum(${movimientos.debe} - ${movimientos.haber})` })
    .from(movimientos)
    .where(eq(movimientos.agremiadoId, id))
    .groupBy(movimientos.componente)
  const recientes = await db.select().from(movimientos).where(eq(movimientos.agremiadoId, id)).orderBy(desc(movimientos.fecha), desc(movimientos.id)).limit(10)
  const saldo = (c: string) => Number(saldos.find((s) => s.componente === c)?.saldo ?? 0)
  const total = saldo('administracion') + saldo('mutualista')

  const datos = [
    ['Colegiado / Member no.', a.colegiado],
    ['Identidad / ID', a.identidad],
    ['Correo / Email', a.correo],
    ['Teléfono / Phone', a.telefono],
    ['Ingreso / Joined', a.ingreso],
  ]

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-6">
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-semibold">{a.nombre}</h1>
        <Estado valor={a.estado} />
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        <dl className="space-y-3 rounded-xl border bg-white p-5 md:col-span-2">
          {datos.map(([k, v]) => (
            <div key={k} className="grid grid-cols-2 text-sm">
              <dt className="text-slate-500">{k}</dt>
              <dd>{v ?? '—'}</dd>
            </div>
          ))}
        </dl>
        <section className="space-y-2 rounded-xl border bg-white p-5 text-sm">
          <h2 className="text-slate-500">Saldo / Balance</h2>
          <p className={`text-2xl font-semibold ${total > 0 ? 'text-red-600' : 'text-emerald-600'}`}>{lempiras(total)}</p>
          <p className="text-slate-500">Administración / Administration: {lempiras(saldo('administracion'))}</p>
          <p className="text-slate-500">Fondo mutualista / Mutual fund: {lempiras(saldo('mutualista'))}</p>
        </section>
      </div>
      <section className="overflow-hidden rounded-xl border bg-white">
        <h2 className="border-b px-5 py-3 text-sm text-slate-500">Últimos movimientos / Recent transactions</h2>
        <table className="w-full text-sm">
          <tbody className="divide-y">
            {recientes.map((m) => (
              <tr key={m.id}>
                <td className="px-5 py-2 text-slate-500">{m.fecha}</td>
                <td className="px-5 py-2">{m.concepto}</td>
                <td className="px-5 py-2 text-slate-500">{m.componente === 'administracion' ? 'Administración' : 'Mutualista'}</td>
                <td className="px-5 py-2 text-right font-mono">{Number(m.debe) ? lempiras(Number(m.debe)) : `−${lempiras(Number(m.haber))}`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  )
}
