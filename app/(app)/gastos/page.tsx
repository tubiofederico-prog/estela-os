'use client'
import React, { useState, useMemo } from 'react'
import { Icon } from '@/components/Icon'
import { StatCard, Badge, SectionTitle, PageHeader, Donut, Progress } from '@/components/ui'
import { Modal } from '@/components/Modal'
import { useToast } from '@/components/Toast'
import { EXPENSES, DASH, money, Expense } from '@/lib/data'

const METHODS = ['Efectivo', 'Yape', 'Plin', 'Tarjeta', 'Transferencia']
const CATS: Expense['category'][] = ['Limpieza', 'Mantenimiento', 'Servicios', 'Personal', 'Otros']

const catColor: Record<string, string> = {
  Limpieza: '#06B6D4', Mantenimiento: '#F59E0B', Servicios: '#3B82F6', Personal: '#8B5CF6', Otros: '#94A3B8',
}
const catTone: Record<string, any> = {
  Limpieza: 'accent', Mantenimiento: 'warning', Servicios: 'info', Personal: 'violet', Otros: 'neutral',
}

export default function GastosPage() {
  const { push } = useToast()
  const [open, setOpen] = useState(false)
  const [catFilter, setCatFilter] = useState<string>('all')

  const byCat = useMemo(() => {
    const agg: Record<string, number> = {}
    EXPENSES.forEach(e => { agg[e.category] = (agg[e.category] || 0) + e.amount })
    return CATS.map(c => ({ label: c, value: agg[c] || 0, color: catColor[c] }))
  }, [])

  const totalGastos = useMemo(() => EXPENSES.reduce((s, e) => s + e.amount, 0), [])
  const topCat = useMemo(() => byCat.reduce((a, b) => (b.value > a.value ? b : a)), [byCat])
  const ingresos = DASH.ingresosDia
  const margen = ingresos - totalGastos
  const rentabilidad = Math.round((margen / ingresos) * 100)
  const maxCat = Math.max(...byCat.map(c => c.value))

  // Donut needs percentages
  const donutData = byCat.map(c => ({ ...c, value: Math.round((c.value / totalGastos) * 100) }))

  const filtered = catFilter === 'all' ? EXPENSES : EXPENSES.filter(e => e.category === catFilter)

  return (
    <div className="space-y-6">
      <PageHeader title="Gastos" sub="Control de egresos y rentabilidad operativa" icon="receipt">
        <button className="btn-accent" onClick={() => setOpen(true)}><Icon name="plus" className="w-4 h-4" /> Registrar gasto</button>
      </PageHeader>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Gasto total" value={money(totalGastos)} icon="receipt" tone="warning" sub="Acumulado del período" />
        <StatCard label="Mayor categoría" value={topCat.label} icon="chart" tone="violet" sub={money(topCat.value)} />
        <StatCard label="Ingresos del día" value={money(ingresos)} icon="trend" tone="success" trend={{ dir: 'up', value: '8%' }} />
        <StatCard label="Rentabilidad" value={`${rentabilidad}%`} icon="money" tone={rentabilidad > 0 ? 'accent' : 'danger'} sub={`Margen ${money(margen)}`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Donut por categoría */}
        <div className="card p-5">
          <SectionTitle title="Gastos por categoría" sub="Distribución del período" />
          <Donut data={donutData} label="Categorías" />
        </div>

        {/* Barras por categoría */}
        <div className="card p-5">
          <SectionTitle title="Detalle por categoría" sub="Monto absoluto" />
          <div className="space-y-3.5 mt-1">
            {byCat.map(c => (
              <div key={c.label}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="font-medium text-night-700 flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-sm" style={{ background: c.color }} />{c.label}</span>
                  <span className="font-bold text-night-900 tabular-nums">{money(c.value)}</span>
                </div>
                <div className="h-2 rounded-full bg-night-100 overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${(c.value / maxCat) * 100}%`, background: c.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ingresos vs gastos */}
        <div className="card p-5">
          <SectionTitle title="Ingresos vs gastos" sub="Rentabilidad diaria" />
          <div className="space-y-4 mt-2">
            <div>
              <div className="flex items-center justify-between text-sm mb-1.5"><span className="font-medium text-night-700">Ingresos</span><span className="font-bold text-success tabular-nums">{money(ingresos)}</span></div>
              <Progress value={100} tone="success" />
            </div>
            <div>
              <div className="flex items-center justify-between text-sm mb-1.5"><span className="font-medium text-night-700">Gastos</span><span className="font-bold text-danger tabular-nums">{money(totalGastos)}</span></div>
              <Progress value={(totalGastos / ingresos) * 100} tone="danger" />
            </div>
            <div className="rounded-2xl bg-night-900 text-white p-4 mt-2">
              <div className="text-xs text-white/50 uppercase tracking-wide font-semibold">Margen del día</div>
              <div className="text-2xl font-extrabold mt-1 tabular-nums">{money(margen)}</div>
              <div className="text-xs text-accent-300 mt-1 flex items-center gap-1"><Icon name="trend" className="w-3.5 h-3.5" /> Rentabilidad {rentabilidad}%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filtro + Tabla */}
      <div className="card p-5">
        <SectionTitle title="Registro de gastos" sub={`${filtered.length} movimientos`} />
        <div className="flex flex-wrap items-center gap-1.5 mb-4">
          <button onClick={() => setCatFilter('all')} className={`chip ${catFilter === 'all' ? 'bg-night-900 text-white' : 'bg-night-100 text-night-600'}`}>Todas</button>
          {CATS.map(c => (
            <button key={c} onClick={() => setCatFilter(c)} className={`chip ${catFilter === c ? 'bg-night-900 text-white' : 'bg-night-100 text-night-600'}`}>{c}</button>
          ))}
        </div>
        <div className="overflow-x-auto -mx-2">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-night-400 uppercase tracking-wide">
                <th className="font-semibold px-2 pb-2">Fecha</th>
                <th className="font-semibold px-2 pb-2">Concepto</th>
                <th className="font-semibold px-2 pb-2">Categoría</th>
                <th className="font-semibold px-2 pb-2">Método</th>
                <th className="font-semibold px-2 pb-2">Usuario</th>
                <th className="font-semibold px-2 pb-2 text-right">Monto</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(e => (
                <tr key={e.id} className="border-t border-night-50 hover:bg-night-50/60 transition">
                  <td className="px-2 py-3 text-night-500 tabular-nums">{e.date}</td>
                  <td className="px-2 py-3 font-medium text-night-800">{e.concept}</td>
                  <td className="px-2 py-3"><Badge tone={catTone[e.category]} dot>{e.category}</Badge></td>
                  <td className="px-2 py-3 text-night-600">{e.method}</td>
                  <td className="px-2 py-3 text-night-500">{e.user}</td>
                  <td className="px-2 py-3 text-right font-bold text-danger tabular-nums">−{money(e.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <Modal open={open} onClose={() => setOpen(false)} title="Registrar gasto" sub="Nueva salida de caja" icon="receipt"
        footer={<>
          <button className="btn-outline" onClick={() => setOpen(false)}>Cancelar</button>
          <button className="btn-accent" onClick={() => { setOpen(false); push({ title: 'Gasto registrado', desc: 'Egreso agregado al control', tone: 'success' }) }}>Guardar gasto</button>
        </>}>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2"><label className="label">Concepto</label><input className="input" placeholder="Ej. Recibo de luz" /></div>
          <div><label className="label">Categoría</label><select className="input">{CATS.map(c => <option key={c}>{c}</option>)}</select></div>
          <div><label className="label">Monto (S/)</label><input className="input" type="number" placeholder="120" /></div>
          <div className="col-span-2"><label className="label">Método de pago</label><select className="input">{METHODS.map(m => <option key={m}>{m}</option>)}</select></div>
        </div>
      </Modal>
    </div>
  )
}
