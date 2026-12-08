import { date, integer, numeric, pgEnum, pgTable, serial, text } from 'drizzle-orm/pg-core'

export const estado = pgEnum('estado', ['activo', 'inactivo', 'suspendido', 'fallecido'])
export const componente = pgEnum('componente', ['administracion', 'mutualista'])

export const agremiados = pgTable('agremiados', {
  id: serial().primaryKey(),
  colegiado: integer().notNull().unique(),
  nombre: text().notNull(),
  identidad: text().unique(),
  correo: text(),
  telefono: text(),
  estado: estado().notNull().default('activo'),
  ingreso: date().notNull(),
})

export const movimientos = pgTable('movimientos', {
  id: serial().primaryKey(),
  agremiadoId: integer().notNull().references(() => agremiados.id),
  fecha: date().notNull(),
  concepto: text().notNull(),
  componente: componente().notNull(),
  debe: numeric({ precision: 12, scale: 2 }).notNull().default('0'),
  haber: numeric({ precision: 12, scale: 2 }).notNull().default('0'),
})
