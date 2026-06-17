'use client'
import React, { useState, useMemo } from 'react'
import { Icon } from '@/components/Icon'
import { StatCard, SectionTitle, Badge, PageHeader } from '@/components/ui'
import { Modal } from '@/components/Modal'
import { useToast } from '@/components/Toast'
import { AUDIT, AuditEvent } from '@/lib/data'

const typeIcon: Record<string, string> = {
  reserva: 'calendar', pago: 'wallet', limpieza: 'spray', precio: 'money', liberacion: 'bed', cancelacion: 'x',
}
const typeLabel: Record<string, string> = {
  reserva: 'Reserva', pago: 'Pago', limpieza: 'Limpieza', precio: 'Precio', liberacion: 'Liberación', cancelacion: 'Cancelación',
}
const riskMeta: Record<string, { tone: any; label: string }> = {
  critico: { tone: 'danger', label: 'Crítico' },
  sospechoso: { tone: 'warning', label: 'Sospechoso' },
  normal: { tone: 'neutral', label: 'Normal' },
}

export default function AntifraudePage() {
  const { push } = useToast()
  const [selected, setSelected] = useState<AuditEvent | null>(null)
  const [fType, setFType] = useState<string>('todos')
  const [fRisk, setFRisk] = useState<string>('todos')

  const counts = {
    total: AUDIT.length,
    sospechoso: AUDIT.filter(a => a.risk === 'sospechoso').length,
    critico: AUDIT.filter(a => a.risk === 'critico').length,
    normal: AUDIT.filter(a => a.risk === 'normal').length,
  }

  const sospechosas = AUDIT.filter(a => a.risk !== 'normal')

  const filtered = useMemo(() => AUDIT.filter(a =>
    (fType === 'todos' || a.type === fType) && (fRisk === 'todos' || a.risk === fRisk)
  ), [fType, fRisk])

  const types = ['todos', 'reserva', 'pago', 'limpieza', 'precio', 'liberacion', 'cancelacion']
  const risks = ['todos', 'critico', 'sospechoso', 'normal']

  return (
    <div className="space-y-6">
      <PageHeader icon="shield" title="Control antifraude" sub="Auditoría y detección de irregularidades operativas">
        <Badge tone="danger" dot>{counts.critico + counts.sospechoso} alertas activas</Badge>
      </PageHeader>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Eventos hoy" value={counts.total} icon="doc" tone="night" sub="Acciones registradas" />
        <StatCard label="Sospechosos" value={counts.sospechoso} icon="alert" tone="warning" sub="Requieren revisión" />
        <StatCard label="Críticos" value={counts.critico} icon="shield" tone="danger" sub="Atención inmediata" />
        <StatCard label="Normales" value={counts.normal} icon="check" tone="success" sub="Sin novedad" />
      </div>

      {/* Situaciones sospechosas destacadas */}
      <div>
        <SectionTitle title="Situaciones sospechosas detectadas" sub="El sistema marcó estas acciones para tu revisión" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sospechosas.map(a => {
            const m = riskMeta[a.risk]
            const danger = a.risk === 'critico'
            return (
              <div key={a.id} className={`card p-5 border ${danger ? 'border-danger/25 bg-danger/[0.03]' : 'border-warning/25 bg-warning/[0.03]'}`}>
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl grid place-items-center shrink-0 ${danger ? 'bg-danger/10 text-danger' : 'bg-warning/10 text-[#B45309]'}`}>
                    <Icon name={typeIcon[a.type]} className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-bold text-night-900 leading-snug">{a.action}</h4>
                      <Badge tone={m.tone} dot className="shrink-0">{m.label}</Badge>
                    </div>
                    <p className="text-sm text-night-500 mt-1.5 leading-snug">{a.detail}</p>
                    <div className="flex items-center gap-3 mt-3 text-xs text-night-400">
                      <span className="flex items-center gap-1"><Icon name="user" className="w-3.5 h-3.5" /> {a.user}</span>
                      <span className="flex items-center gap-1"><Icon name="clock" className="w-3.5 h-3.5" /> {a.time}</span>
                    </div>
                  </div>
                </div>
                <button
                  className="btn-outline w-full justify-center mt-4 text-sm"
                  onClick={() => setSelected(a)}
                >
                  <Icon name="search" className="w-4 h-4" /> Revisar
                </button>
              </div>
            )
          })}
        </div>
      </div>

      {/* Registro de acciones */}
      <div className="card p-5">
        <SectionTitle title="Registro de acciones" sub="Bitácora completa de movimientos del sistema" />

        {/* Filtros */}
        <div className="space-y-3 mb-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-night-400 uppercase tracking-wide mr-1 flex items-center gap-1"><Icon name="filter" className="w-3.5 h-3.5" /> Tipo</span>
            {types.map(t => (
              <button
                key={t}
                onClick={() => setFType(t)}
                className={`chip transition ${fType === t ? 'bg-night-900 text-white' : 'bg-night-100 text-night-600 hover:bg-night-200'}`}
              >
                {t === 'todos' ? 'Todos' : typeLabel[t]}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-night-400 uppercase tracking-wide mr-1 flex items-center gap-1"><Icon name="shield" className="w-3.5 h-3.5" /> Riesgo</span>
            {risks.map(r => (
              <button
                key={r}
                onClick={() => setFRisk(r)}
                className={`chip transition ${fRisk === r ? 'bg-night-900 text-white' : 'bg-night-100 text-night-600 hover:bg-night-200'}`}
              >
                {r === 'todos' ? 'Todos' : riskMeta[r].label}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="space-y-1">
          {filtered.map(a => {
            const m = riskMeta[a.risk]
            return (
              <div key={a.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-night-50/70 transition">
                <div className="text-xs font-semibold text-night-400 w-12 shrink-0 pt-1.5">{a.time}</div>
                <div className={`w-8 h-8 rounded-lg grid place-items-center shrink-0 ${a.risk === 'normal' ? 'bg-night-100 text-night-500' : a.risk === 'critico' ? 'bg-danger/10 text-danger' : 'bg-warning/10 text-[#B45309]'}`}>
                  <Icon name={typeIcon[a.type]} className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-night-900">{a.action}</span>
                    <Badge tone="neutral">{typeLabel[a.type]}</Badge>
                    {a.risk !== 'normal' && <Badge tone={m.tone} dot>{m.label}</Badge>}
                  </div>
                  <p className="text-xs text-night-500 mt-0.5 leading-snug">{a.detail}</p>
                  <p className="text-[11px] text-night-400 mt-1 flex items-center gap-1"><Icon name="user" className="w-3 h-3" /> {a.user}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Card explicativa */}
      <div className="card p-6 bg-night-gradient text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-1">
            <Icon name="sparkle" className="w-5 h-5 text-accent-300" />
            <h3 className="font-bold text-lg">¿Cómo detecta fraude EstelaOS?</h3>
          </div>
          <p className="text-white/60 text-sm max-w-2xl">El sistema cruza la ocupación de habitaciones con los pagos en caja y registra cada acción del personal de forma inalterable. Cualquier inconsistencia se marca automáticamente.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
            {[
              { icon: 'wallet', t: 'Cruce caja vs. ocupación', d: 'Detecta habitaciones ocupadas sin pago asociado.' },
              { icon: 'x', t: 'Cancelaciones y borrados', d: 'Alerta cuando se elimina un pago o check-in registrado.' },
              { icon: 'money', t: 'Cambios de tarifa', d: 'Registra ajustes de precio fuera de lo habitual.' },
            ].map(c => (
              <div key={c.t} className="glass border border-white/10 rounded-2xl p-4">
                <div className="w-9 h-9 rounded-lg bg-white/10 grid place-items-center text-accent-300 mb-2">
                  <Icon name={c.icon} className="w-4.5 h-4.5" />
                </div>
                <div className="font-semibold text-sm">{c.t}</div>
                <div className="text-xs text-white/50 mt-1 leading-snug">{c.d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal detalle */}
      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.action || ''}
        sub="Detalle del evento auditado"
        icon={selected ? typeIcon[selected.type] : 'shield'}
        footer={<>
          <button className="btn-outline" onClick={() => setSelected(null)}>Cerrar</button>
          <button
            className="btn-accent"
            onClick={() => {
              setSelected(null)
              push({ title: 'Evento revisado', desc: 'Marcado como revisado por el administrador', tone: 'success' })
            }}
          >
            <Icon name="check" className="w-4 h-4" /> Marcar como revisado
          </button>
        </>}
      >
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Badge tone={riskMeta[selected.risk].tone} dot>{riskMeta[selected.risk].label}</Badge>
              <Badge tone="neutral">{typeLabel[selected.type]}</Badge>
            </div>
            <div className="card p-4 bg-night-50/60 border-none">
              <p className="text-sm text-night-700 leading-relaxed">{selected.detail}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <div className="stat-label">Usuario responsable</div>
                <div className="font-semibold text-night-900 mt-0.5">{selected.user}</div>
              </div>
              <div>
                <div className="stat-label">Hora del evento</div>
                <div className="font-semibold text-night-900 mt-0.5">{selected.time}</div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
