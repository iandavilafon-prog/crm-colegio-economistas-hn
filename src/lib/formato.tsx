export const lempiras = (n: number) => `L ${n.toLocaleString('es-HN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

export const estados = {
  activo: ['Activo / Active', 'bg-emerald-50 text-emerald-700'],
  inactivo: ['Inactivo / Inactive', 'bg-slate-100 text-slate-600'],
  suspendido: ['Suspendido / Suspended', 'bg-amber-50 text-amber-700'],
  fallecido: ['Fallecido / Deceased', 'bg-slate-200 text-slate-500'],
} as const

export function Estado({ valor }: { valor: keyof typeof estados }) {
  const [texto, color] = estados[valor]
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${color}`}>{texto}</span>
}
