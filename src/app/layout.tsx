import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = { title: 'CRM CHE', description: 'Colegio Hondureño de Economistas · Ean Davila' }

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <header className="border-b bg-white">
          <nav className="mx-auto flex max-w-5xl items-center gap-6 px-6 py-3 text-sm">
            <Link href="/" className="font-semibold">CRM CHE</Link>
            <Link href="/" className="text-slate-600 hover:text-slate-900">Agremiados / Members</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  )
}
