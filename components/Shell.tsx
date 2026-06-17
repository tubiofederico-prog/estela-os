'use client'
import React, { useState } from 'react'
import { Sidebar } from './Sidebar'
import { Header } from './Header'

export function Shell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  return (
    <div className="flex min-h-screen">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex-1 min-w-0 flex flex-col">
        <Header onMenu={() => setMobileOpen(true)} />
        <main className="flex-1 p-4 lg:p-6 max-w-[1500px] w-full mx-auto animate-fade-in">{children}</main>
        <footer className="px-6 py-4 text-center text-xs text-night-400 border-t border-night-100">
          EstelaOS · Prototipo visual · Datos simulados — sin conexión a servicios reales
        </footer>
      </div>
    </div>
  )
}
