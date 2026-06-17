'use client'
import React from 'react'
import Link from 'next/link'
import { Icon } from '@/components/Icon'
import { StatCard, SectionTitle, BarChart, AreaChart, Donut, Badge, Progress, PageHeader } from '@/components/ui'
import { useToast } from '@/components/Toast'
import { DASH, INCOME_WEEK, OCCUPANCY_DAY, PAYMENT_BREAKDOWN, RESERVATIONS, ROOMS, AUDIT, money, roomStatusMeta } from '@/lib/data'

export default function DuenoPage() {
  const { push } = useToast()

  const reservasReales = RESERVATIONS.length
  const ticketProm = Math.round(RESERVATIONS.reduce((s, r) => s + r.total, 0) / RESERVATIONS.length)

  // Ranking habitaciones más usadas (derivado mock de ROOMS)
  const topRooms = [...ROOMS]
    .map((r, i) => ({ number: r.number, type: r.type, usos: 38 - i * 2 - (i % 3) }))
    .sort((a, b) => b.usos - a.usos)
    .slice(0, 5)
  const maxUso = topRooms[0].usos

  const turnos = [
    { label: 'Mañana', sub: '06:00 – 14:00', monto: 14820, pct: 23, tone: 'warning' as const },
    { label: 'Tarde', sub: '14:00 – 22:00', monto: 26340, pct: 41, tone: 'accent' as const },
    { label: 'Noche', sub: '22:00 – 06:00', monto: 23040, pct: 36, tone: 'violet' as const },
  ]
  const maxTurno = Math.max(...turnos.map(t => t.monto))

  const riskMeta: Record<string, { tone: any; label: string }> = {
    critico: { tone: 'danger', label: 'Crítico' },
    sospechoso: { tone: 'warning', label: 'Sospechoso' },
  }
  const typeIcon: Record<string, string> = {
    reserva: 'calendar', pago: 'wallet', limpieza: 'spray', precio: 'money', liberacion: 'bed', cancelacion: 'x',
  }
  const alerts = AUDIT.filter(a => a.risk !== 'normal')

  return (
    <div className="space-y-6">
      <PageHeader icon="crown" title="Panel del dueño" sub="Control remoto y vista ejecutiva de tu hotel">
        <Badge tone="accent" dot>Vista remota · En vivo</Badge>
      </PageHeader>

      {/* Hero */}
      <div className="rounded-3xl bg-night-gradient text-white p-6 lg:p-7 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-accent-500/20 blur-3xl" />
        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <Badge tone="accent" dot className="bg-white/10 text-accent-300 mb-3">Hotel Aurora · Surco · Dirección</Badge>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight">Buen día, Sr. Quispe 👑</h1>
            <p className="text-white/60 mt-1.5 max-w-lg">Su hotel opera al <span className="text-white font-semibold">{DASH.ocupacion}% de ocupación</span>. Lleva <span className="text-white font-semibold">{money(DASH.ingresosDia)}</span> hoy y <span className="text-white font-semibold">{money(DASH.ingresosMes)}</span> este mes.</p>
          </div>
          <div className="flex flex-col items-stretch lg:items-end gap-2">
            <div className="glass border border-white/15 rounded-2xl px-5 py-3 text-center">
              <div className="text-3xl font-extrabold">{DASH.ocupacion}%</div>
              <div className="text-xs text-white/60 uppercase tracking-wide mt-0.5">Ocupación ahora</div>
            </div>
            <span className="text-xs text-white/40 flex items-center gap-1.5"><Icon name="lock" className="w-3.5 h-3.5" /> Solo lectura · datos protegidos</span>
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        <StatCard label="Ocupación actual" value={`${DASH.ocupacion}%`} icon="trend" tone="night" sub={`${DASH.ocupadas} de ${ROOMS.length} habitaciones`} />
        <StatCard label="Ingresos del día" value={money(DASH.ingresosDia)} icon="wallet" tone="accent" trend={{ dir: 'up', value: '8%' }} />
        <StatCard label="Ingresos del mes" value={money(DASH.ingresosMes)} icon="chart" tone="success" trend={{ dir: 'up', value: '14%' }} />
        <StatCard label="Reservas registradas" value={reservasReales} icon="calendar" tone="violet" sub="Total en sistema" />
        <StatCard label="Ticket promedio" value={money(ticketProm)} icon="receipt" tone="warning" sub="Por estadía" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="card p-5 lg:col-span-2">
          <SectionTitle title="Ingresos de la semana" sub="Efectivo + digital · últimos 7 días"
            action={<Badge tone="success" dot>+18% vs. semana previa</Badge>} />
          <BarChart data={INCOME_WEEK} />
        </div>
        <div className="card p-5">
          <SectionTitle title="Ocupación del día" sub="Por franja horaria" />
          <AreaChart data={OCCUPANCY_DAY} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Métodos de pago */}
        <div className="card p-5">
          <SectionTitle title="Métodos de pago" sub="Distribución del mes" />
          <Donut data={PAYMENT_BREAKDOWN} label="Cobros" />
        </div>

        {/* Habitaciones más usadas */}
        <div className="card p-5">
          <SectionTitle title="Habitaciones más usadas" sub="Top 5 · últimos 30 días" />
          <div className="space-y-3.5">
            {topRooms.map((r, i) => (
              <div key={r.number}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="font-semibold text-night-900 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-night-100 text-night-500 grid place-items-center text-xs font-bold">{i + 1}</span>
                    Hab. {r.number} <span className="text-night-400 font-normal">· {r.type}</span>
                  </span>
                  <span className="font-semibold text-night-500">{r.usos} usos</span>
                </div>
                <Progress value={(r.usos / maxUso) * 100} tone={i === 0 ? 'accent' : 'night'} />
              </div>
            ))}
          </div>
        </div>

        {/* Turnos con mayor venta */}
        <div className="card p-5">
          <SectionTitle title="Turnos con mayor venta" sub="Ingresos por turno · mes" />
          <div className="space-y-4">
            {turnos.map(t => (
              <div key={t.label}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <div>
                    <span className="font-semibold text-night-900">{t.label}</span>
                    <span className="text-xs text-night-400 ml-2">{t.sub}</span>
                  </div>
                  <span className="font-bold text-night-900">{money(t.monto)}</span>
                </div>
                <Progress value={(t.monto / maxTurno) * 100} tone={t.tone} />
                <div className="text-xs text-night-400 mt-1">{t.pct}% del total</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Panel antifraude */}
      <div className="card p-5 border border-danger/20 bg-gradient-to-br from-danger/5 to-transparent">
        <SectionTitle
          title="Alertas antifraude"
          sub="Situaciones que requieren su atención directa"
          action={
            <Link href="/antifraude" className="btn-danger text-sm">
              <Icon name="shield" className="w-4 h-4" /> Abrir control antifraude
            </Link>
          }
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {alerts.map(a => {
            const m = riskMeta[a.risk]
            return (
              <Link key={a.id} href="/antifraude" className="card card-hover p-4 flex items-start gap-3 group border border-danger/10">
                <div className="w-9 h-9 rounded-lg bg-danger/10 text-danger grid place-items-center shrink-0">
                  <Icon name={typeIcon[a.type] || 'alert'} className="w-4.5 h-4.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-night-900 leading-snug">{a.action}</p>
                    <Badge tone={m.tone} dot className="shrink-0">{m.label}</Badge>
                  </div>
                  <p className="text-xs text-night-500 mt-1 leading-snug">{a.detail}</p>
                  <p className="text-[11px] text-night-400 mt-1.5 flex items-center gap-1">
                    <Icon name="clock" className="w-3 h-3" /> {a.time} · {a.user}
                  </p>
                </div>
                <Icon name="chevron" className="w-4 h-4 text-night-300 group-hover:translate-x-0.5 transition mt-1" />
              </Link>
            )
          })}
        </div>
      </div>

      {/* Vista remota del hotel */}
      <div className="card p-5">
        <SectionTitle title="Vista remota del estado del hotel" sub="Solo lectura · monitoreo en vivo"
          action={<Badge tone="neutral" dot>{ROOMS.length} habitaciones</Badge>} />
        <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-12 gap-2">
          {ROOMS.map(r => {
            const m = roomStatusMeta[r.status]
            return (
              <div key={r.id} className={`aspect-square rounded-xl border ${m.ring} ${m.bg} grid place-items-center relative`}>
                <span className={`text-xs font-bold ${m.color}`}>{r.number}</span>
                <span className={`absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full ${m.dot}`} />
              </div>
            )
          })}
        </div>
        <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-night-100">
          {Object.values(roomStatusMeta).map((m, i) => (
            <div key={i} className="flex items-center gap-1.5 text-xs text-night-500"><span className={`w-2.5 h-2.5 rounded-full ${m.dot}`} />{m.label}</div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Link href="/reportes" className="btn-primary flex-1 justify-center">
          <Icon name="chart" className="w-4 h-4" /> Ver reporte completo
        </Link>
        <button
          className="btn-outline flex-1 justify-center"
          onClick={() => push({ title: 'Resumen exportado', desc: 'Se generó el resumen ejecutivo en PDF', tone: 'success' })}
        >
          <Icon name="download" className="w-4 h-4" /> Exportar resumen
        </button>
      </div>
    </div>
  )
}
