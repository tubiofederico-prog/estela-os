'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { Icon } from '@/components/Icon'
import { StatCard, SectionTitle, BarChart, AreaChart, Badge, Progress } from '@/components/ui'
import { Modal } from '@/components/Modal'
import { useToast } from '@/components/Toast'
import { DASH, INCOME_WEEK, OCCUPANCY_DAY, RESERVATIONS, ROOMS, money, roomStatusMeta } from '@/lib/data'

export default function Dashboard() {
  const { push } = useToast()
  const [quickRes, setQuickRes] = useState(false)

  const recent = RESERVATIONS.slice(0, 6)
  const statusTone: Record<string, any> = {
    'Activa': 'success', 'Finalizada': 'neutral', 'Preconfirmada': 'violet',
    'Pendiente de pago': 'warning', 'Cancelada': 'danger',
  }

  const alerts = [
    { icon: 'spray', tone: 'warning', title: '5 habitaciones por limpiar', sub: 'Pisos 1 y 3 con prioridad alta', href: '/limpieza' },
    { icon: 'clock', tone: 'info', title: '3 check-outs próximos', sub: 'Hab. 201, 105 y 302 en menos de 30 min', href: '/habitaciones' },
    { icon: 'wallet', tone: 'danger', title: '2 pagos pendientes', sub: 'RSV-1054 y RSV-1058 sin registrar', href: '/caja' },
    { icon: 'alert', tone: 'danger', title: 'Diferencia de caja S/40', sub: 'Turno tarde — requiere revisión', href: '/antifraude' },
  ]

  const quick = [
    { icon: 'plus', label: 'Nueva reserva', desc: 'Registrar estadía', href: '/reservas/nueva', tone: 'bg-night-900' },
    { icon: 'bolt', label: 'Check-in rápido', desc: 'Recepción express', href: '/check-in', tone: 'bg-accent-500' },
    { icon: 'grid', label: 'Disponibilidad', desc: 'Ver mapa', href: '/habitaciones', tone: 'bg-violet-500' },
    { icon: 'spray', label: 'Registrar limpieza', desc: 'Personal', href: '/limpieza', tone: 'bg-success' },
  ]

  return (
    <div className="space-y-6">
      {/* Hero */}
      <div className="rounded-3xl bg-night-gradient text-white p-6 lg:p-7 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-accent-500/20 blur-3xl" />
        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <Badge tone="accent" dot className="bg-white/10 text-accent-300 mb-3">Hotel Aurora · Surco · En vivo</Badge>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight">Buen día, Carla 👋</h1>
            <p className="text-white/60 mt-1.5 max-w-md">Tu hotel está al <span className="text-white font-semibold">{DASH.ocupacion}% de ocupación</span>. Llevas {money(DASH.ingresosDia)} hoy con {DASH.reservasHoy} reservas.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/asistente" className="btn glass border border-white/15 text-white hover:bg-white/15">
              <Icon name="mic" className="w-4 h-4" /> Asistente IA
            </Link>
            <button onClick={() => setQuickRes(true)} className="btn bg-white text-night-900 hover:bg-white/90 font-bold">
              <Icon name="plus" className="w-4 h-4" /> Nueva reserva
            </button>
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard label="Disponibles" value={DASH.disponibles} icon="bed" tone="success" sub="Listas para vender" />
        <StatCard label="Ocupadas" value={DASH.ocupadas} icon="lock" tone="danger" sub="En uso ahora" />
        <StatCard label="En limpieza" value={DASH.limpieza} icon="spray" tone="warning" sub="Pendientes" />
        <StatCard label="Reservas hoy" value={DASH.reservasHoy} icon="calendar" tone="violet" trend={{ dir: 'up', value: '12%' }} />
        <StatCard label="Ingresos día" value={money(DASH.ingresosDia)} icon="wallet" tone="accent" trend={{ dir: 'up', value: '8%' }} />
        <StatCard label="Ocupación" value={`${DASH.ocupacion}%`} icon="trend" tone="night" sub="Media semanal 71%" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="card p-5 lg:col-span-2">
          <SectionTitle title="Ingresos por día" sub="Últimos 7 días · efectivo + digital"
            action={<Badge tone="success" dot>+18% vs. semana previa</Badge>} />
          <BarChart data={INCOME_WEEK} />
        </div>
        <div className="card p-5">
          <SectionTitle title="Ocupación del día" sub="Por franja horaria" />
          <AreaChart data={OCCUPANCY_DAY} />
          <div className="mt-3 flex items-center justify-between text-sm pt-3 border-t border-night-100">
            <span className="text-night-500">Pico nocturno</span>
            <span className="font-bold text-night-900">92% · 21:00h</span>
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {quick.map(q => (
          <Link key={q.label} href={q.href} className="card card-hover p-4 flex items-center gap-3.5 group">
            <div className={`w-11 h-11 rounded-xl ${q.tone} text-white grid place-items-center shadow-card group-hover:scale-105 transition`}>
              <Icon name={q.icon} className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-night-900 text-sm">{q.label}</div>
              <div className="text-xs text-night-400">{q.desc}</div>
            </div>
            <Icon name="chevron" className="w-4 h-4 text-night-300 ml-auto group-hover:translate-x-0.5 transition" />
          </Link>
        ))}
      </div>

      {/* Recent + alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="card p-5 lg:col-span-2">
          <SectionTitle title="Últimas reservas" sub="Movimiento reciente de recepción"
            action={<Link href="/reservas" className="text-sm font-semibold text-accent-600 hover:underline">Ver todas</Link>} />
          <div className="overflow-x-auto -mx-2">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-night-400 uppercase tracking-wide">
                  <th className="font-semibold px-2 pb-2">Código</th>
                  <th className="font-semibold px-2 pb-2">Huésped</th>
                  <th className="font-semibold px-2 pb-2">Hab.</th>
                  <th className="font-semibold px-2 pb-2">Estadía</th>
                  <th className="font-semibold px-2 pb-2">Total</th>
                  <th className="font-semibold px-2 pb-2">Estado</th>
                </tr>
              </thead>
              <tbody>
                {recent.map(r => (
                  <tr key={r.id} className="border-t border-night-50 hover:bg-night-50/60 transition">
                    <td className="px-2 py-3 font-semibold text-night-900">{r.code}</td>
                    <td className="px-2 py-3 text-night-700">{r.guest}</td>
                    <td className="px-2 py-3"><span className="chip bg-night-100 text-night-700">{r.room}</span></td>
                    <td className="px-2 py-3 text-night-500">{r.stayType}</td>
                    <td className="px-2 py-3 font-semibold text-night-900">{money(r.total)}</td>
                    <td className="px-2 py-3"><Badge tone={statusTone[r.status]} dot>{r.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <SectionTitle title="Alertas operativas" sub="Requieren tu atención" />
          {alerts.map((a, i) => {
            const tones: Record<string, string> = { warning: 'bg-warning/10 text-warning', info: 'bg-info/10 text-info', danger: 'bg-danger/10 text-danger' }
            return (
              <Link key={i} href={a.href} className="card card-hover p-4 flex items-start gap-3 group">
                <div className={`w-9 h-9 rounded-lg grid place-items-center shrink-0 ${tones[a.tone]}`}>
                  <Icon name={a.icon} className="w-4.5 h-4.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-night-900 leading-snug">{a.title}</p>
                  <p className="text-xs text-night-400 mt-0.5">{a.sub}</p>
                </div>
                <Icon name="chevron" className="w-4 h-4 text-night-300 group-hover:translate-x-0.5 transition mt-1" />
              </Link>
            )
          })}
        </div>
      </div>

      {/* Room status mini-map */}
      <div className="card p-5">
        <SectionTitle title="Estado del hotel" sub="Vista rápida · 24 habitaciones"
          action={<Link href="/habitaciones" className="text-sm font-semibold text-accent-600 hover:underline">Abrir mapa completo</Link>} />
        <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-12 gap-2">
          {ROOMS.map(r => {
            const m = roomStatusMeta[r.status]
            return (
              <Link key={r.id} href={`/habitaciones/${r.id}`} className={`aspect-square rounded-xl border ${m.ring} ${m.bg} grid place-items-center hover:scale-105 transition relative group`}>
                <span className={`text-xs font-bold ${m.color}`}>{r.number}</span>
                <span className={`absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full ${m.dot}`} />
              </Link>
            )
          })}
        </div>
        <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-night-100">
          {Object.values(roomStatusMeta).map((m, i) => (
            <div key={i} className="flex items-center gap-1.5 text-xs text-night-500"><span className={`w-2.5 h-2.5 rounded-full ${m.dot}`} />{m.label}</div>
          ))}
        </div>
      </div>

      {/* Quick reservation modal */}
      <Modal open={quickRes} onClose={() => setQuickRes(false)} title="Nueva reserva rápida" sub="Completa los datos esenciales" icon="plus"
        footer={<>
          <button className="btn-outline" onClick={() => setQuickRes(false)}>Cancelar</button>
          <button className="btn-accent" onClick={() => { setQuickRes(false); push({ title: 'Reserva creada', desc: 'RSV-1064 registrada correctamente', tone: 'success' }) }}>Guardar reserva</button>
        </>}>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="label">Habitación</label><select className="input"><option>205 · Suite</option><option>108 · Doble</option><option>301 · Jacuzzi</option></select></div>
          <div><label className="label">Estadía</label><select className="input"><option>3 horas</option><option>6 horas</option><option>Noche completa</option></select></div>
          <div><label className="label">Huésped</label><input className="input" placeholder="Nombre y apellido" /></div>
          <div><label className="label">Documento</label><input className="input" placeholder="DNI / CE" /></div>
          <div><label className="label">Método de pago</label><select className="input"><option>Efectivo</option><option>Yape</option><option>Plin</option><option>Tarjeta</option></select></div>
          <div><label className="label">Total</label><input className="input" defaultValue="S/ 60" /></div>
        </div>
      </Modal>
    </div>
  )
}
