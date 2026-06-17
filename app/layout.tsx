import type { Metadata } from 'next'
import './globals.css'
import { ToastProvider } from '@/components/Toast'

export const metadata: Metadata = {
  title: 'EstelaOS — Gestión inteligente para hoteles de paso',
  description: 'Sistema SaaS B2B para hoteles de paso en Perú. Prototipo visual.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  )
}
