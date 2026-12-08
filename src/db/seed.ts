// Datos ficticios para desarrollo; nunca cargar datos reales aquí. / Fictitious data only.
import { db, agremiados, movimientos } from '.'

const nombres = ['Ana', 'Luis', 'María', 'Carlos', 'Sofía', 'Jorge', 'Elena', 'Pedro', 'Lucía', 'Andrés']
const apellidos = ['Prueba', 'Ejemplo', 'Demo', 'Ficticio', 'Muestra']
const estados = ['activo', 'activo', 'activo', 'inactivo', 'suspendido', 'fallecido'] as const

const filas = Array.from({ length: 50 }, (_, i) => ({
  colegiado: 1001 + i,
  nombre: `${nombres[i % 10]} ${apellidos[i % 5]} ${apellidos[Math.floor(i / 10)]}`,
  identidad: `0000-1900-${String(i + 1).padStart(5, '0')}`,
  correo: `agremiado${i + 1}@example.com`,
  telefono: `0000-${String(1000 + i)}`,
  estado: estados[i % estados.length],
  ingreso: `${2000 + (i % 25)}-0${(i % 9) + 1}-15`,
}))

await db.delete(movimientos)
await db.delete(agremiados)
const creados = await db.insert(agremiados).values(filas).returning({ id: agremiados.id })
await db.insert(movimientos).values(
  creados.flatMap(({ id }, i) =>
    Array.from({ length: 12 }, (_, m) => {
      const fecha = `2026-${String(m + 1).padStart(2, '0')}-01`
      const pago = i % 4 !== 0 && m % 3 === 2
      return [
        { agremiadoId: id, fecha, concepto: 'Cuota ordinaria', componente: 'administracion' as const, debe: '150' },
        { agremiadoId: id, fecha, concepto: 'Cuota ordinaria', componente: 'mutualista' as const, debe: '100' },
        ...(pago ? [{ agremiadoId: id, fecha, concepto: 'Pago', componente: 'administracion' as const, haber: '450' }, { agremiadoId: id, fecha, concepto: 'Pago', componente: 'mutualista' as const, haber: '300' }] : []),
      ]
    }).flat(),
  ),
)
console.log(`${creados.length} agremiados ficticios / fictitious members`)
process.exit(0)
