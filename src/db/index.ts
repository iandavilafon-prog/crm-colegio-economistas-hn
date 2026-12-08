import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import * as schema from './schema'

export const db = drizzle(postgres(process.env.DATABASE_URL!, { prepare: false }), { schema, casing: 'snake_case' })
export * from './schema'
