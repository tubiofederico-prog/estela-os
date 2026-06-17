'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Icon } from './Icon'

const groups: { title: string; items: { href: string; label: string; icon: string; badge?: string }[] }[] = [
  {
    title: 'Operación',
    items: [
      { href: '/', label: 'Dashboard', icon: 'dashboard' },
      { href: '/habitaciones', label: 'Mapa de habitaciones', icon: 'grid' },
      { href: '/check-in', label: 'Check-in rápido', icon: 'bolt' },
      { href: '/reservas', label: 'Reservas', icon: 'calendar' },
      { href: '/limpieza', label: 'Limpieza', icon: 'spray', badge: '5' },
    ],
  },
  {
    title: 'Huéspedes & IA',
    items: [
      { href: '/huespedes', label: 'Registro de huéspedes', icon: 'users' },
      { href: '/captura', label: 'Captura de documento', icon: 'camera' },
      { href: '/asistente', label: 'Asistente por voz', icon: 'mic' },
    ],
  },
  {
    title: 'Finanzas',
    items: [
      { href: '/caja', label: 'Caja e ingresos', icon: 'wallet' },
      { href: '/gastos', label: 'Gastos', icon: 'receipt' },
      { href: '/reportes', label: 'Reportes', icon: 'chart' },
    ],
  },
  {
    title: 'Dirección & Control',
    items: [
      { href: '/dueno', label: 'Panel del dueño', icon: 'crown' },
      { href: '/antifraude', label: 'Control antifraude', icon: 'shield', badge: '3' },
      { href: '/sheets', label: 'Google Sheets', icon: 'sheet' },
      { href: '/configuracion', label: 'Configuración', icon: 'settings' },
    ],
  },
]

export function Sidebar({ mobileOpen, onClose }: { mobileOpen: boolean; onClose: () => void }) {
  const pathname = usePathname()
  const isActive = (href: string) => href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <>
      {mobileOpen && <div className="fixed inset-0 bg-night-950/40 z-40 lg:hidden" onClick={onClose} />}
      <aside className={`fixed lg:sticky top-0 z-50 h-screen w-[264px] shrink-0 bg-night-gradient text-white flex flex-col transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        {/* Brand */}
        <div className="px-5 h-16 flex items-center gap-3 border-b border-white/10">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-400 to-violet-500 grid place-items-center shadow-lg">
            <Icon name="bed" className="w-5 h-5 text-white" strokeWidth={2} />
          </div>
          <div>
            <div className="font-extrabold tracking-tight leading-none">Estela<span className="text-accent-400">OS</span></div>
            <div className="text-[10px] text-white/50 mt-0.5 tracking-wide">HOTELES DE PASO</div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-5">
          {groups.map(g => (
            <div key={g.title}>
              <div className="px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-white/35">{g.title}</div>
              <div className="space-y-0.5">
                {g.items.map(it => {
                  const active = isActive(it.href)
                  return (
                    <Link key={it.href} href={it.href} onClick={onClose}
                      className={`group flex items-center gap-3 px-2.5 py-2.5 rounded-xl text-sm font-medium transition-all ${active ? 'bg-white/15 text-white shadow-sm' : 'text-white/65 hover:bg-white/8 hover:text-white'}`}>
                      <Icon name={it.icon} className="w-[18px] h-[18px] shrink-0" strokeWidth={active ? 2.1 : 1.8} />
                      <span className="flex-1 truncate">{it.label}</span>
                      {it.badge && <span className="text-[10px] font-bold bg-accent-500 text-white rounded-full px-1.5 py-0.5 leading-none">{it.badge}</span>}
                      {active && <span className="w-1.5 h-1.5 rounded-full bg-accent-400" />}
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Demo CTA */}
        <div className="p-3">
          <Link href="/demo" onClick={onClose} className="block rounded-2xl glass border border-white/10 p-3.5 hover:bg-white/12 transition group">
            <div className="flex items-center gap-2 text-accent-300 text-xs font-bold mb-1">
              <Icon name="rocket" className="w-4 h-4" /> VISTA DEMO
            </div>
            <p className="text-xs text-white/60 leading-snug">Presentación comercial para dueños de hotel.</p>
          </Link>
        </div>
      </aside>
    </>
  )
}
