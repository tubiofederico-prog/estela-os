'use client'
import React, { useState, useMemo } from 'react'
import { Icon } from '@/components/Icon'
import { StatCard, Badge, SectionTitle, PageHeader, BarChart, AreaChart, Donut } from '@/components/ui'
import { useToast } from '@/components/Toast'
import { INCOME_WEEK, OCCUPANCY_DAY, STAY_BREAKDOWN, ROOMS, RESERVATIONS, money } from '@/lib/data'

type Period = 'Día' | 'Semana' | 'Mes'
type Dim = 'Habitación' | 'Recepcionista' | 'Tarifa'

const PERIODS: Period[] = ['Día', 'Semana', 'Mes']
const DIMS: Dim[] = ['Habitación', 'Recepcionista', 'Tarifa']

// KPIs por período
const periodKpis: Record<Period, { ocupacion: string; ingreso: number; ticket: number; topRoom: string }> = {
  'Día': { ocupacion: '63%', ingreso: 2480, ticket: 88, topRoom: 'Hab. 205' },
  'Semana': { ocupacion: '71%', ingreso: 18860, ticket: 92, topRoom: 'Hab. 301' },
  'Mes': { ocupacion: '68%', ingreso: 64200, ticket: 90, topRoom: 'Hab. 205' },
}

const periodIncome: Record<Period, { day: string; value: number }[]> = {
  'Día': [
    { day: 'Mañana', value: 640 }, { day: 'Tarde', value: 920 }, { day: 'Noche', value: 1480 },
  ],
  'Semana': INCOME_WEEK,
  'Mes': [
    { day: 'Sem 1', value: 14200 }, { day: 'Sem 2', value: 16800 }, { day: 'Sem 3', value: 15400 }, { day: 'Sem 4', value: 17800 },
  ],
}

export default function ReportesPage() {
  const { push } = useToast()
  const [period, setPeriod] = useState<Period>('Semana')
  const [dim, setDim] = useState<Dim>('Habitación')

  const kpi = periodKpis[period]

  // Datos por dimensión, coherentes con ROOMS/RESERVATIONS
  const roomRows = useMemo(() =>
    ROOMS.slice(0, 8).map((r, i) => {
      const ocup = 4 + (i % 6)
      const ingresos = ocup * (r.type === 'VIP' ? 180 : r.type === 'Jacuzzi' ? 130 : r.type === 'Suite' ? 95 : r.type === 'Doble' ? 70 : 55)
      return { k: `Hab. ${r.number}`, sub: r.type, a: ocup, b: ingresos, c: 45 + (i * 7) % 50 }
    }), [])

  const recepRows = useMemo(() => {
    const names = Array.from(new Set(RESERVATIONS.map(r => r.receptionist)))
    return names.map((n, i) => {
      const reservas = RESERVATIONS.filter(r => r.receptionist === n).length
      const ingresos = RESERVATIONS.filter(r => r.receptionist === n).reduce((s, r) => s + r.paid, 0)
      return { k: n, sub: 'Recepción', a: reservas, b: ingresos, c: Math.round(ingresos / Math.max(1, reservas)) }
    })
  }, [])

  const tarifaRows = useMemo(() => {
    const total = STAY_BREAKDOWN.reduce((s, t) => s + t.value, 0)
    return STAY_BREAKDOWN.map(t => {
      const cantidad = Math.round(t.value * 1.4)
      const ingresos = cantidad * (t.label === '3 horas' ? 50 : t.label === '6 horas' ? 90 : 140)
      return { k: t.label, sub: 'Estadía', a: cantidad, b: ingresos, c: Math.round((t.value / total) * 100) }
    })
  }, [])

  const dimConfig: Record<Dim, { rows: { k: string; sub: string; a: number; b: number; c: number }[]; cols: [string, string, string]; cFmt: (n: number) => string }> = {
    'Habitación': { rows: roomRows, cols: ['Ocupaciones', 'Ingresos', 'Ocupación %'], cFmt: n => `${n}%` },
    'Recepcionista': { rows: recepRows, cols: ['Reservas', 'Ingresos', 'Ticket prom.'], cFmt: n => money(n) },
    'Tarifa': { rows: tarifaRows, cols: ['Cantidad', 'Ingresos', '%'], cFmt: n => `${n}%` },
  }
  const cfg = dimConfig[dim]

  return (
    <div className="space-y-6">
      <PageHeader title="Reportes" sub="Análisis operativo y de ingresos" icon="chart">
        <div className="flex items-center bg-night-100 rounded-xl p-0.5">
          {PERIODS.map(p => (
            <button key={p} onClick={() => setPeriod(p)} className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition ${period === p ? 'bg-white text-night-900 shadow-card' : 'text-night-500'}`}>{p}</button>
          ))}
        </div>
        <button className="btn-outline" onClick={() => push({ title: 'Exportando PDF', desc: `Reporte ${period.toLowerCase()} generado`, tone: 'info' })}><Icon name="doc" className="w-4 h-4" /> PDF</button>
        <button className="btn-outline" onClick={() => push({ title: 'Exportando Excel', desc: `Reporte ${period.toLowerCase()} generado`, tone: 'info' })}><Icon name="sheet" className="w-4 h-4" /> Excel</button>
      </PageHeader>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Ocupación media" value={kpi.ocupacion} icon="trend" tone="accent" trend={{ dir: 'up', value: '4%' }} />
        <StatCard label="Ingreso total" value={money(kpi.ingreso)} icon="wallet" tone="success" sub={`Período: ${period.toLowerCase()}`} />
        <StatCard label="Ticket promedio" value={money(kpi.ticket)} icon="money" tone="violet" sub="Por estadía" />
        <StatCard label="Habitación más usada" value={kpi.topRoom} icon="bed" tone="night" sub="Mayor rotación" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="card p-5 lg:col-span-2">
          <SectionTitle title={`Ingresos por ${period === 'Día' ? 'turno' : period === 'Semana' ? 'día' : 'semana'}`} sub={`Período seleccionado: ${period.toLowerCase()}`}
            action={<Badge tone="success" dot>{money(kpi.ingreso)} total</Badge>} />
          <BarChart data={periodIncome[period]} />
        </div>
        <div className="card p-5">
          <SectionTitle title="Ocupación del día" sub="Por franja horaria" />
          <AreaChart data={OCCUPANCY_DAY} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="card p-5">
          <SectionTitle title="Tipos de tarifa" sub="Mix de estadías" />
          <Donut data={STAY_BREAKDOWN} label="Estadías" />
        </div>

        {/* Tabla exportable */}
        <div className="card p-5 lg:col-span-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-base font-bold text-night-900">Reporte por {dim.toLowerCase()}</h3>
              <p className="text-sm text-night-400 mt-0.5">Tabla exportable · período {period.toLowerCase()}</p>
            </div>
            <div className="flex items-center bg-night-100 rounded-xl p-0.5">
              {DIMS.map(d => (
                <button key={d} onClick={() => setDim(d)} className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${dim === d ? 'bg-white text-night-900 shadow-card' : 'text-night-500'}`}>{d}</button>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto -mx-2">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-night-400 uppercase tracking-wide">
                  <th className="font-semibold px-2 pb-2">{dim}</th>
                  <th className="font-semibold px-2 pb-2 text-right">{cfg.cols[0]}</th>
                  <th className="font-semibold px-2 pb-2 text-right">{cfg.cols[1]}</th>
                  <th className="font-semibold px-2 pb-2 text-right">{cfg.cols[2]}</th>
                </tr>
              </thead>
              <tbody>
                {cfg.rows.map((r, i) => (
                  <tr key={i} className="border-t border-night-50 hover:bg-night-50/60 transition">
                    <td className="px-2 py-3"><span className="font-semibold text-night-900">{r.k}</span> <span className="text-xs text-night-400">{r.sub}</span></td>
                    <td className="px-2 py-3 text-right text-night-700 tabular-nums">{r.a}</td>
                    <td className="px-2 py-3 text-right font-bold text-night-900 tabular-nums">{money(r.b)}</td>
                    <td className="px-2 py-3 text-right text-night-600 tabular-nums">{cfg.cFmt(r.c)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex justify-end mt-4 pt-4 border-t border-night-100">
            <button className="btn-accent" onClick={() => push({ title: 'Tabla exportada', desc: `Reporte por ${dim.toLowerCase()} (${period.toLowerCase()})`, tone: 'success' })}>
              <Icon name="download" className="w-4 h-4" /> Exportar tabla
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
