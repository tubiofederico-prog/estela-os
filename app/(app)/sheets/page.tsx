'use client'
import React, { useState } from 'react'
import { Icon } from '@/components/Icon'
import { StatCard, SectionTitle, Badge, Spinner, Progress, PageHeader } from '@/components/ui'
import { useToast } from '@/components/Toast'
import { SHEETS_ROWS, money } from '@/lib/data'

const statusMeta: Record<string, { tone: any; label: string }> = {
  Sincronizado: { tone: 'success', label: 'Sincronizado' },
  Pendiente: { tone: 'warning', label: 'Pendiente' },
  Error: { tone: 'danger', label: 'Error' },
}

const cols = ['A', 'B', 'C', 'D', 'E', 'F', 'G']
const headers = ['Código', 'Habitación', 'Huésped', 'Estadía', 'Total', 'Método', 'Estado']

export default function SheetsPage() {
  const { push } = useToast()
  const [rows, setRows] = useState(SHEETS_ROWS)
  const [syncing, setSyncing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [autoSync, setAutoSync] = useState(true)
  const [lastSync, setLastSync] = useState('hace 3 min')

  const counts = {
    sincronizados: rows.filter(r => r.status === 'Sincronizado').length,
    pendientes: rows.filter(r => r.status === 'Pendiente').length,
    errores: rows.filter(r => r.status === 'Error').length,
    total: rows.length,
  }

  const handleSync = () => {
    if (syncing) return
    setSyncing(true)
    setProgress(0)
    const start = Date.now()
    const iv = setInterval(() => {
      const p = Math.min(100, ((Date.now() - start) / 2000) * 100)
      setProgress(p)
      if (p >= 100) clearInterval(iv)
    }, 60)
    setTimeout(() => {
      setSyncing(false)
      setProgress(0)
      setRows(prev => prev.map(r => ({ ...r, status: 'Sincronizado' as const })))
      setLastSync('hace unos segundos')
      push({ title: 'Sincronización completada', desc: `${rows.length} registros enviados a Google Sheets`, tone: 'success' })
    }, 2100)
  }

  const recientes = [...rows].slice(0, 5).map((r, i) => ({
    ...r,
    ts: ['hace 1 min', 'hace 4 min', 'hace 12 min', 'hace 28 min', 'hace 45 min'][i],
  }))

  return (
    <div className="space-y-6">
      <PageHeader icon="sheet" title="Integración Google Sheets" sub="Sincroniza tus reservas con una hoja de cálculo en la nube">
        <button className="btn-accent" onClick={handleSync} disabled={syncing}>
          {syncing ? <Spinner className="w-4 h-4" /> : <Icon name="refresh" className="w-4 h-4" />}
          {syncing ? 'Sincronizando…' : 'Sincronizar ahora'}
        </button>
      </PageHeader>

      {/* Estado de conexión */}
      <div className="card p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-success/10 text-success grid place-items-center shrink-0">
              <Icon name="sheet" className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-night-900">Conectado a Google Sheets</h3>
                <Badge tone="success" dot>Activo</Badge>
              </div>
              <p className="text-sm text-night-400 mt-0.5">Cuenta: <span className="font-medium text-night-600">hotel.aurora@gmail.com</span> · Última sincronización {lastSync}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-night-600">Sincronización automática</span>
            <button
              onClick={() => setAutoSync(v => !v)}
              className={`w-12 h-7 rounded-full p-1 transition ${autoSync ? 'bg-success' : 'bg-night-200'}`}
            >
              <span className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${autoSync ? 'translate-x-5' : ''}`} />
            </button>
          </div>
        </div>

        {syncing && (
          <div className="mt-5 pt-4 border-t border-night-100">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-night-600 font-medium flex items-center gap-2"><Spinner className="w-4 h-4 text-accent-500" /> Sincronizando {rows.length} registros…</span>
              <span className="font-semibold text-night-900">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} tone="accent" />
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Registros sincronizados" value={counts.sincronizados} icon="check" tone="success" />
        <StatCard label="Pendientes" value={counts.pendientes} icon="clock" tone="warning" />
        <StatCard label="Errores" value={counts.errores} icon="alert" tone="danger" />
        <StatCard label="Total de filas" value={counts.total} icon="doc" tone="night" />
      </div>

      {/* Tabla estilo spreadsheet */}
      <div className="card p-0 overflow-hidden">
        <div className="p-5 pb-3">
          <SectionTitle title="Hoja: Reservas 2026" sub="Vista de la hoja de cálculo sincronizada" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th className="w-10 bg-night-100 border border-night-200 text-night-400 text-xs font-semibold py-1.5"></th>
                {cols.map((c, i) => (
                  <th key={c} className="bg-night-100 border border-night-200 text-night-500 text-xs font-bold py-1.5 px-3 text-left">
                    {c} <span className="text-night-400 font-normal ml-1">{headers[i]}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, idx) => {
                const m = statusMeta[r.status]
                return (
                  <tr key={r.code} className="hover:bg-accent-500/[0.04] transition">
                    <td className="bg-night-50 border border-night-200 text-night-400 text-xs font-semibold text-center py-2">{idx + 1}</td>
                    <td className="border border-night-200 px-3 py-2 font-semibold text-night-900">{r.code}</td>
                    <td className="border border-night-200 px-3 py-2 text-night-700">{r.room}</td>
                    <td className="border border-night-200 px-3 py-2 text-night-700">{r.guest}</td>
                    <td className="border border-night-200 px-3 py-2 text-night-500">{r.stay}</td>
                    <td className="border border-night-200 px-3 py-2 font-semibold text-night-900">{money(r.total)}</td>
                    <td className="border border-night-200 px-3 py-2 text-night-500">{r.method}</td>
                    <td className="border border-night-200 px-3 py-2">
                      <div className="flex items-center gap-2">
                        <Badge tone={m.tone} dot>{m.label}</Badge>
                        {r.status === 'Error' && (
                          <button
                            className="chip bg-danger/10 text-danger hover:bg-danger/20 transition"
                            onClick={() => push({ title: 'Reintentando envío', desc: `${r.code} se reenviará a Google Sheets`, tone: 'info' })}
                          >
                            <Icon name="refresh" className="w-3 h-3" /> Reintentar
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Últimos registros enviados */}
      <div className="card p-5">
        <SectionTitle title="Últimos registros enviados" sub="Historial reciente de sincronización" />
        <div className="space-y-1">
          {recientes.map(r => {
            const m = statusMeta[r.status]
            return (
              <div key={r.code} className="flex items-center gap-3 p-3 rounded-xl hover:bg-night-50/70 transition">
                <div className={`w-9 h-9 rounded-lg grid place-items-center shrink-0 ${r.status === 'Error' ? 'bg-danger/10 text-danger' : r.status === 'Pendiente' ? 'bg-warning/10 text-[#B45309]' : 'bg-success/10 text-success'}`}>
                  <Icon name={r.status === 'Error' ? 'alert' : r.status === 'Pendiente' ? 'clock' : 'check'} className="w-4.5 h-4.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-night-900">{r.code} · Hab. {r.room}</p>
                  <p className="text-xs text-night-400">{r.guest} · {money(r.total)}</p>
                </div>
                <div className="text-right shrink-0">
                  <Badge tone={m.tone} dot>{m.label}</Badge>
                  <p className="text-[11px] text-night-400 mt-1">{r.ts}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
