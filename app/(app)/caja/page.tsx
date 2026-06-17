'use client'
import React, { useState, useMemo } from 'react'
import { Icon } from '@/components/Icon'
import { StatCard, Badge, SectionTitle, PageHeader, Donut, BarChart } from '@/components/ui'
import { Modal } from '@/components/Modal'
import { useToast } from '@/components/Toast'
import { CASH, STAY_BREAKDOWN, PAYMENT_BREAKDOWN, money } from '@/lib/data'

const METHODS = ['Efectivo', 'Yape', 'Plin', 'Tarjeta', 'Transferencia']
const SHIFTS = ['Mañana', 'Tarde', 'Noche']
const EXPENSE_CATS = ['Limpieza', 'Mantenimiento', 'Servicios', 'Personal', 'Otros']

const SHIFT_INCOME = [
  { day: 'Mañana', value: 640 },
  { day: 'Tarde', value: 920 },
  { day: 'Noche', value: 1480 },
]

export default function CajaPage() {
  const { push } = useToast()
  const [incomeOpen, setIncomeOpen] = useState(false)
  const [expenseOpen, setExpenseOpen] = useState(false)
  const [closeOpen, setCloseOpen] = useState(false)
  const [counted, setCounted] = useState('1280')

  const totals = useMemo(() => {
    const ingresos = CASH.filter(m => m.type === 'Ingreso').reduce((s, m) => s + m.amount, 0)
    const gastos = CASH.filter(m => m.type === 'Gasto').reduce((s, m) => s + Math.abs(m.amount), 0)
    const efectivo = CASH.filter(m => m.type === 'Ingreso' && m.method === 'Efectivo').reduce((s, m) => s + m.amount, 0)
    const digital = CASH.filter(m => m.type === 'Ingreso' && m.method !== 'Efectivo').reduce((s, m) => s + m.amount, 0)
    return { ingresos, gastos, efectivo, digital, expectedCash: efectivo - gastos }
  }, [])

  const diff = Number(counted || 0) - totals.expectedCash

  const confirm = (title: string, desc: string, tone: any, close: () => void) => { push({ title, desc, tone }); close() }

  return (
    <div className="space-y-6">
      <PageHeader title="Caja e ingresos" sub="Control financiero del día · turno y método de pago" icon="wallet">
        <button className="btn-outline" onClick={() => setExpenseOpen(true)}><Icon name="arrowDown" className="w-4 h-4" /> Registrar gasto</button>
        <button className="btn-accent" onClick={() => setIncomeOpen(true)}><Icon name="plus" className="w-4 h-4" /> Registrar ingreso</button>
        <button className="btn-primary" onClick={() => setCloseOpen(true)}><Icon name="lock" className="w-4 h-4" /> Cierre de caja</button>
      </PageHeader>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard label="Ingresos del día" value={money(totals.ingresos)} icon="trend" tone="success" trend={{ dir: 'up', value: '8%' }} />
        <StatCard label="Pagos efectivo" value={money(totals.efectivo)} icon="money" tone="night" sub="En caja física" />
        <StatCard label="Pagos digitales" value={money(totals.digital)} icon="wifi" tone="accent" sub="Yape · Plin · Tarjeta" />
        <StatCard label="Gastos del día" value={money(totals.gastos)} icon="receipt" tone="warning" sub="Salidas de caja" />
        <StatCard label="Diferencia de caja" value={money(40)} icon="alert" tone="danger" sub="Turno tarde · revisar" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="card p-5">
          <SectionTitle title="Por tipo de estadía" sub="Distribución de ingresos" />
          <Donut data={STAY_BREAKDOWN} label="Estadías" />
        </div>
        <div className="card p-5">
          <SectionTitle title="Por método de pago" sub="Efectivo vs digital" />
          <Donut data={PAYMENT_BREAKDOWN} label="Métodos" />
        </div>
        <div className="card p-5">
          <SectionTitle title="Ingresos por turno" sub="Mañana · Tarde · Noche" action={<Badge tone="success" dot>Noche +62%</Badge>} />
          <BarChart data={SHIFT_INCOME} />
        </div>
      </div>

      {/* Movimientos */}
      <div className="card p-5">
        <SectionTitle title="Movimientos de caja" sub={`${CASH.length} registros del día`}
          action={<button className="text-sm font-semibold text-accent-600 hover:underline flex items-center gap-1" onClick={() => push({ title: 'Exportando', desc: 'Reporte de caja generado', tone: 'info' })}><Icon name="download" className="w-4 h-4" /> Exportar</button>} />
        <div className="overflow-x-auto -mx-2">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-night-400 uppercase tracking-wide">
                <th className="font-semibold px-2 pb-2">Hora</th>
                <th className="font-semibold px-2 pb-2">Concepto</th>
                <th className="font-semibold px-2 pb-2">Hab.</th>
                <th className="font-semibold px-2 pb-2">Tipo</th>
                <th className="font-semibold px-2 pb-2">Categoría</th>
                <th className="font-semibold px-2 pb-2">Método</th>
                <th className="font-semibold px-2 pb-2">Turno</th>
                <th className="font-semibold px-2 pb-2 text-right">Monto</th>
                <th className="font-semibold px-2 pb-2">Usuario</th>
              </tr>
            </thead>
            <tbody>
              {CASH.map(m => (
                <tr key={m.id} className="border-t border-night-50 hover:bg-night-50/60 transition">
                  <td className="px-2 py-3 text-night-500 tabular-nums">{m.time}</td>
                  <td className="px-2 py-3 font-medium text-night-800">{m.concept}</td>
                  <td className="px-2 py-3">{m.room ? <span className="chip bg-night-100 text-night-700">{m.room}</span> : <span className="text-night-300">—</span>}</td>
                  <td className="px-2 py-3"><Badge tone={m.type === 'Ingreso' ? 'success' : 'danger'} dot>{m.type}</Badge></td>
                  <td className="px-2 py-3 text-night-500">{m.category}</td>
                  <td className="px-2 py-3 text-night-600">{m.method}</td>
                  <td className="px-2 py-3 text-night-500">{m.shift}</td>
                  <td className={`px-2 py-3 text-right font-bold tabular-nums ${m.type === 'Ingreso' ? 'text-success' : 'text-danger'}`}>{m.type === 'Ingreso' ? '+' : '−'}{money(m.amount)}</td>
                  <td className="px-2 py-3 text-night-500">{m.user}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal ingreso */}
      <Modal open={incomeOpen} onClose={() => setIncomeOpen(false)} title="Registrar ingreso" sub="Cobro de estadía o servicio" icon="plus"
        footer={<>
          <button className="btn-outline" onClick={() => setIncomeOpen(false)}>Cancelar</button>
          <button className="btn-accent" onClick={() => confirm('Ingreso registrado', 'Movimiento agregado a caja', 'success', () => setIncomeOpen(false))}>Guardar ingreso</button>
        </>}>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2"><label className="label">Concepto</label><input className="input" placeholder="Ej. Estadía Hab. 205 · 3 horas" /></div>
          <div><label className="label">Habitación</label><input className="input" placeholder="Ej. 205" /></div>
          <div><label className="label">Monto (S/)</label><input className="input" type="number" placeholder="60" /></div>
          <div><label className="label">Método</label><select className="input">{METHODS.map(m => <option key={m}>{m}</option>)}</select></div>
          <div><label className="label">Turno</label><select className="input">{SHIFTS.map(s => <option key={s}>{s}</option>)}</select></div>
        </div>
      </Modal>

      {/* Modal gasto */}
      <Modal open={expenseOpen} onClose={() => setExpenseOpen(false)} title="Registrar gasto" sub="Salida de caja" icon="receipt"
        footer={<>
          <button className="btn-outline" onClick={() => setExpenseOpen(false)}>Cancelar</button>
          <button className="btn-danger" onClick={() => confirm('Gasto registrado', 'Salida de caja guardada', 'warning', () => setExpenseOpen(false))}>Guardar gasto</button>
        </>}>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2"><label className="label">Concepto</label><input className="input" placeholder="Ej. Compra de detergente" /></div>
          <div><label className="label">Categoría</label><select className="input">{EXPENSE_CATS.map(c => <option key={c}>{c}</option>)}</select></div>
          <div><label className="label">Monto (S/)</label><input className="input" type="number" placeholder="85" /></div>
          <div className="col-span-2"><label className="label">Método</label><select className="input">{METHODS.map(m => <option key={m}>{m}</option>)}</select></div>
        </div>
      </Modal>

      {/* Modal cierre */}
      <Modal open={closeOpen} onClose={() => setCloseOpen(false)} title="Cierre de caja" sub="Arqueo del turno actual" icon="lock" size="md"
        footer={<>
          <button className="btn-outline" onClick={() => setCloseOpen(false)}>Cancelar</button>
          <button className="btn-primary" onClick={() => confirm('Caja cerrada', diff === 0 ? 'Arqueo cuadrado correctamente' : `Cierre con diferencia de ${money(diff)}`, diff === 0 ? 'success' : 'danger', () => setCloseOpen(false))}>Confirmar cierre</button>
        </>}>
        <div className="space-y-4">
          <div className="rounded-2xl bg-night-50 p-4 space-y-2.5">
            <div className="flex items-center justify-between text-sm"><span className="text-night-500">Efectivo esperado</span><span className="font-bold text-night-900 tabular-nums">{money(totals.expectedCash)}</span></div>
            <div className="flex items-center justify-between text-sm"><span className="text-night-500">Efectivo contado</span><span className="font-bold text-night-900 tabular-nums">{money(Number(counted || 0))}</span></div>
            <div className="border-t border-night-200 pt-2.5 flex items-center justify-between text-sm">
              <span className="text-night-500 font-semibold">Diferencia</span>
              <span className={`font-extrabold tabular-nums ${diff === 0 ? 'text-success' : 'text-danger'}`}>{diff > 0 ? '+' : diff < 0 ? '−' : ''}{money(diff)}</span>
            </div>
          </div>
          <div><label className="label">Monto contado en caja (S/)</label><input className="input" type="number" value={counted} onChange={e => setCounted(e.target.value)} /></div>
          {diff !== 0 && (
            <div className="rounded-xl bg-danger/10 text-danger p-3 flex items-start gap-2.5 text-sm">
              <Icon name="alert" className="w-5 h-5 shrink-0" />
              <div><span className="font-bold">Diferencia detectada.</span> El monto contado no coincide con lo esperado. Verifica los movimientos antes de confirmar.</div>
            </div>
          )}
        </div>
      </Modal>
    </div>
  )
}
