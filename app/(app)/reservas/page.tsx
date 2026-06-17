'use client'
import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import { Icon } from '@/components/Icon'
import { StatCard, Badge, EmptyState, PageHeader } from '@/components/ui'
import { RESERVATIONS, ROOMS, money, type Reservation } from '@/lib/data'

const statusTone: Record<string, any> = {
  'Activa': 'success', 'Finalizada': 'neutral', 'Preconfirmada': 'violet',
  'Pendiente de pago': 'warning', 'Cancelada': 'danger',
}
const STATUSES = ['Preconfirmada', 'Activa', 'Finalizada', 'Cancelada', 'Pendiente de pago']
const METHODS = ['Efectivo', 'Yape', 'Plin', 'Tarjeta', 'Transferencia']
const RECEPTIONISTS = Array.from(new Set(RESERVATIONS.map(r => r.receptionist)))
const ROOM_NUMS = Array.from(new Set(RESERVATIONS.map(r => r.room))).sort()

export default function ReservasPage() {
  const [fDate, setFDate] = useState('')
  const [fStatus, setFStatus] = useState('')
  const [fRoom, setFRoom] = useState('')
  const [fMethod, setFMethod] = useState('')
  const [fRecep, setFRecep] = useState('')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => RESERVATIONS.filter(r => {
    if (fDate && r.date !== fDate) return false
    if (fStatus && r.status !== fStatus) return false
    if (fRoom && r.room !== fRoom) return false
    if (fMethod && r.method !== fMethod) return false
    if (fRecep && r.receptionist !== fRecep) return false
    if (query) {
      const q = query.toLowerCase()
      if (!r.guest.toLowerCase().includes(q) && !r.code.toLowerCase().includes(q) && !r.doc.includes(q)) return false
    }
    return true
  }), [fDate, fStatus, fRoom, fMethod, fRecep, query])

  const activas = RESERVATIONS.filter(r => r.status === 'Activa').length
  const pendientes = RESERVATIONS.filter(r => r.status === 'Pendiente de pago').length
  const ingresos = RESERVATIONS.filter(r => r.status !== 'Cancelada').reduce((s, r) => s + r.paid, 0)

  const clearFilters = () => { setFDate(''); setFStatus(''); setFRoom(''); setFMethod(''); setFRecep(''); setQuery('') }
  const hasFilters = fDate || fStatus || fRoom || fMethod || fRecep || query

  return (
    <div className="space-y-6">
      <PageHeader icon="calendar" title="Gestión de reservas" sub="Todas las estadías registradas en recepción">
        <Link href="/check-in" className="btn-outline"><Icon name="bolt" className="w-4 h-4" /> Check-in rápido</Link>
        <Link href="/reservas/nueva" className="btn-accent"><Icon name="plus" className="w-4 h-4" /> Nueva reserva</Link>
      </PageHeader>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total reservas" value={RESERVATIONS.length} icon="calendar" tone="night" sub="Históricas y vigentes" />
        <StatCard label="Activas" value={activas} icon="bed" tone="success" sub="En curso ahora" />
        <StatCard label="Pendientes de pago" value={pendientes} icon="wallet" tone="warning" sub="Sin cobrar" />
        <StatCard label="Ingresos cobrados" value={money(ingresos)} icon="money" tone="accent" trend={{ dir: 'up', value: '8%' }} />
      </div>

      {/* Filtros */}
      <div className="card p-4">
        <div className="flex items-center gap-2 mb-3">
          <Icon name="filter" className="w-4 h-4 text-night-400" />
          <span className="text-sm font-bold text-night-900">Filtros</span>
          {hasFilters && (
            <button onClick={clearFilters} className="ml-auto text-xs font-semibold text-accent-600 hover:underline flex items-center gap-1">
              <Icon name="x" className="w-3.5 h-3.5" /> Limpiar
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          <div className="lg:col-span-2">
            <div className="relative">
              <Icon name="search" className="w-4 h-4 text-night-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input className="input pl-9" placeholder="Buscar huésped, código o documento…" value={query} onChange={e => setQuery(e.target.value)} />
            </div>
          </div>
          <input type="date" className="input" value={fDate} onChange={e => setFDate(e.target.value)} />
          <select className="input" value={fStatus} onChange={e => setFStatus(e.target.value)}>
            <option value="">Todos los estados</option>
            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <select className="input" value={fRoom} onChange={e => setFRoom(e.target.value)}>
            <option value="">Toda habitación</option>
            {ROOM_NUMS.map(n => <option key={n} value={n}>Hab. {n}</option>)}
          </select>
          <select className="input" value={fMethod} onChange={e => setFMethod(e.target.value)}>
            <option value="">Todo método</option>
            {METHODS.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
          <select className="input lg:col-span-2" value={fRecep} onChange={e => setFRecep(e.target.value)}>
            <option value="">Todo recepcionista</option>
            {RECEPTIONISTS.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
      </div>

      {/* Tabla */}
      <div className="card p-0 overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-night-100">
          <span className="text-sm font-bold text-night-900">{filtered.length} reserva{filtered.length !== 1 ? 's' : ''}</span>
          <button className="btn-ghost text-xs"><Icon name="download" className="w-3.5 h-3.5" /> Exportar</button>
        </div>
        {filtered.length === 0 ? (
          <EmptyState icon="search" title="Sin resultados" sub="No hay reservas que coincidan con los filtros aplicados."
            action={<button onClick={clearFilters} className="btn-outline">Limpiar filtros</button>} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[920px]">
              <thead>
                <tr className="text-left text-xs text-night-400 uppercase tracking-wide bg-night-50/60">
                  <th className="font-semibold px-4 py-3">Código</th>
                  <th className="font-semibold px-4 py-3">Huésped</th>
                  <th className="font-semibold px-4 py-3">Habitación</th>
                  <th className="font-semibold px-4 py-3">Estadía</th>
                  <th className="font-semibold px-4 py-3">Entrada / Salida</th>
                  <th className="font-semibold px-4 py-3">Total</th>
                  <th className="font-semibold px-4 py-3">Método</th>
                  <th className="font-semibold px-4 py-3">Estado</th>
                  <th className="font-semibold px-4 py-3">Recepcionista</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r: Reservation) => (
                  <tr key={r.id} className="border-t border-night-50 hover:bg-night-50/60 transition group cursor-pointer relative">
                    <td className="px-4 py-3">
                      <Link href={`/reservas/${r.id}`} className="font-bold text-night-900 hover:text-accent-600 after:absolute after:inset-0">{r.code}</Link>
                      <div className="text-xs text-night-400">{r.date}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-night-800">{r.guest}</div>
                      <div className="text-xs text-night-400">DNI {r.doc}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="chip bg-night-100 text-night-700">{r.room}</span>
                      <div className="text-xs text-night-400 mt-0.5">{r.roomType}</div>
                    </td>
                    <td className="px-4 py-3 text-night-600">{r.stayType}</td>
                    <td className="px-4 py-3 text-night-600 whitespace-nowrap">{r.checkIn} <span className="text-night-300">→</span> {r.checkOut}</td>
                    <td className="px-4 py-3 font-bold text-night-900">{money(r.total)}</td>
                    <td className="px-4 py-3 text-night-600">{r.method}</td>
                    <td className="px-4 py-3"><Badge tone={statusTone[r.status]} dot>{r.status}</Badge></td>
                    <td className="px-4 py-3 text-night-500 whitespace-nowrap">{r.receptionist}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
