'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { Icon } from './Icon'
import { HOTELS, USER, ROLES } from '@/lib/data'

export function Header({ onMenu }: { onMenu: () => void }) {
  const [hotel, setHotel] = useState(HOTELS[0])
  const [hotelOpen, setHotelOpen] = useState(false)
  const [role, setRole] = useState<string>(USER.role)
  const [notifOpen, setNotifOpen] = useState(false)
  const [userOpen, setUserOpen] = useState(false)

  const notifs = [
    { icon: 'spray', tone: 'text-warning', text: 'Hab. 304 lista para limpieza', time: 'Hace 4 min' },
    { icon: 'clock', tone: 'text-info', text: 'Check-out Hab. 201 en 15 min', time: 'Hace 8 min' },
    { icon: 'alert', tone: 'text-danger', text: 'Diferencia de caja S/40 — turno tarde', time: 'Hace 22 min' },
    { icon: 'wallet', tone: 'text-success', text: 'Pago Yape S/130 confirmado', time: 'Hace 35 min' },
  ]

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/85 backdrop-blur-xl border-b border-night-100 flex items-center gap-3 px-4 lg:px-6">
      <button onClick={onMenu} className="lg:hidden w-9 h-9 grid place-items-center rounded-lg text-night-600 hover:bg-night-50">
        <Icon name="dashboard" className="w-5 h-5" />
      </button>

      {/* Search */}
      <div className="hidden sm:flex items-center gap-2 flex-1 max-w-md">
        <div className="relative w-full">
          <Icon name="search" className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-night-400" />
          <input className="input pl-9 py-2 bg-night-50/70 border-transparent focus:bg-white" placeholder="Buscar habitación, reserva o huésped…" />
          <kbd className="hidden md:block absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-semibold text-night-400 bg-white border border-night-200 rounded px-1.5 py-0.5">⌘K</kbd>
        </div>
      </div>

      <div className="flex-1 sm:hidden" />

      {/* Hotel selector */}
      <div className="relative">
        <button onClick={() => { setHotelOpen(o => !o); setNotifOpen(false); setUserOpen(false) }}
          className="flex items-center gap-2 px-3 py-2 rounded-xl border border-night-200 bg-white hover:bg-night-50 text-sm font-semibold text-night-700">
          <Icon name="pin" className="w-4 h-4 text-accent-500" />
          <span className="hidden md:inline max-w-[140px] truncate">{hotel.name}</span>
          <Icon name="chevronDown" className="w-4 h-4 text-night-400" />
        </button>
        {hotelOpen && (
          <div className="absolute right-0 mt-2 w-64 card shadow-premium p-1.5 animate-scale-in z-50">
            {HOTELS.map(h => (
              <button key={h.id} onClick={() => { setHotel(h); setHotelOpen(false) }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-sm hover:bg-night-50 ${h.id === hotel.id ? 'bg-night-50' : ''}`}>
                <div className="w-8 h-8 rounded-lg bg-night-900 text-white grid place-items-center text-xs font-bold">{h.name.split('—')[1]?.trim()[0] ?? 'H'}</div>
                <div className="flex-1">
                  <div className="font-semibold text-night-800">{h.name}</div>
                  <div className="text-xs text-night-400">{h.rooms} habitaciones</div>
                </div>
                {h.id === hotel.id && <Icon name="check" className="w-4 h-4 text-accent-500" />}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Notifications */}
      <div className="relative">
        <button onClick={() => { setNotifOpen(o => !o); setHotelOpen(false); setUserOpen(false) }}
          className="relative w-10 h-10 grid place-items-center rounded-xl border border-night-200 bg-white hover:bg-night-50 text-night-600">
          <Icon name="bell" className="w-5 h-5" />
          <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-danger ring-2 ring-white" />
        </button>
        {notifOpen && (
          <div className="absolute right-0 mt-2 w-80 card shadow-premium animate-scale-in z-50 overflow-hidden">
            <div className="px-4 py-3 border-b border-night-100 flex items-center justify-between">
              <span className="font-bold text-sm text-night-900">Notificaciones</span>
              <span className="chip bg-danger/10 text-danger">4 nuevas</span>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {notifs.map((n, i) => (
                <div key={i} className="flex items-start gap-3 px-4 py-3 hover:bg-night-50 border-b border-night-50 last:border-0 cursor-pointer">
                  <Icon name={n.icon} className={`w-5 h-5 mt-0.5 ${n.tone}`} />
                  <div className="flex-1">
                    <p className="text-sm text-night-700 leading-snug">{n.text}</p>
                    <p className="text-xs text-night-400 mt-0.5">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/antifraude" className="block px-4 py-2.5 text-center text-sm font-semibold text-accent-600 hover:bg-night-50">Ver todas</Link>
          </div>
        )}
      </div>

      {/* User */}
      <div className="relative">
        <button onClick={() => { setUserOpen(o => !o); setHotelOpen(false); setNotifOpen(false) }}
          className="flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-xl hover:bg-night-50">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-night-700 to-night-900 text-white grid place-items-center text-xs font-bold">{USER.initials}</div>
          <div className="hidden md:block text-left">
            <div className="text-sm font-bold text-night-900 leading-none">{USER.name}</div>
            <div className="text-[11px] text-night-400 mt-0.5">{role}</div>
          </div>
          <Icon name="chevronDown" className="w-4 h-4 text-night-400 hidden md:block" />
        </button>
        {userOpen && (
          <div className="absolute right-0 mt-2 w-60 card shadow-premium p-1.5 animate-scale-in z-50">
            <div className="px-3 py-2 mb-1">
              <div className="text-xs font-semibold text-night-400 uppercase tracking-wide">Cambiar rol (vista)</div>
            </div>
            {ROLES.map(r => (
              <button key={r} onClick={() => { setRole(r); setUserOpen(false) }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm hover:bg-night-50 ${r === role ? 'text-accent-600 font-semibold' : 'text-night-700'}`}>
                <Icon name={r === 'Dueño' ? 'crown' : r === 'Recepcionista' ? 'bolt' : r === 'Limpieza' ? 'spray' : 'shield'} className="w-4 h-4" />
                {r}
                {r === role && <Icon name="check" className="w-4 h-4 ml-auto" />}
              </button>
            ))}
            <div className="border-t border-night-100 mt-1 pt-1">
              <Link href="/configuracion" className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-night-700 hover:bg-night-50"><Icon name="settings" className="w-4 h-4" /> Configuración</Link>
              <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-danger hover:bg-danger/5"><Icon name="logout" className="w-4 h-4" /> Cerrar sesión</button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
