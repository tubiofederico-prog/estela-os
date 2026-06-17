'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { Icon } from '@/components/Icon'
import { Badge, PageHeader } from '@/components/ui'
import { Modal } from '@/components/Modal'
import { useToast } from '@/components/Toast'
import { RESERVATIONS, ROOMS, money } from '@/lib/data'

const statusTone: Record<string, any> = {
  'Activa': 'success', 'Finalizada': 'neutral', 'Preconfirmada': 'violet',
  'Pendiente de pago': 'warning', 'Cancelada': 'danger',
}

const STEPS = [
  { key: 'Preconfirmada', label: 'Preconfirmada', icon: 'calendar', time: '13:42' },
  { key: 'Check-in', label: 'Check-in', icon: 'bolt', time: '14:00' },
  { key: 'En curso', label: 'En curso', icon: 'clock', time: '14:05' },
  { key: 'Check-out', label: 'Check-out', icon: 'logout', time: '17:00' },
  { key: 'Finalizada', label: 'Finalizada', icon: 'check', time: '17:08' },
]

function currentStep(status: string) {
  switch (status) {
    case 'Preconfirmada': return 0
    case 'Pendiente de pago': return 1
    case 'Activa': return 2
    case 'Finalizada': return 4
    case 'Cancelada': return 2
    default: return 2
  }
}

export default function ReservaDetallePage({ params }: { params: { id: string } }) {
  const { push } = useToast()
  const res = RESERVATIONS.find(r => r.id === params.id) ?? RESERVATIONS[0]
  const room = ROOMS.find(r => r.number === res.room) ?? ROOMS[0]
  const step = currentStep(res.status)

  const [payOpen, setPayOpen] = useState(false)
  const [cancelOpen, setCancelOpen] = useState(false)

  const paymentDone = res.paid >= res.total && res.status !== 'Cancelada'

  return (
    <div className="space-y-6">
      <PageHeader icon="receipt" title={`Reserva ${res.code}`} sub={`Registrada el ${res.date} por ${res.receptionist}`}>
        <Link href="/reservas" className="btn-outline"><Icon name="chevron" className="w-4 h-4 rotate-180" /> Volver</Link>
        <button onClick={() => push({ title: 'Imprimiendo comprobante', desc: `${res.code} enviado a impresora`, tone: 'info' })} className="btn-ghost">
          <Icon name="doc" className="w-4 h-4" /> Imprimir
        </button>
      </PageHeader>

      <div className="flex items-center gap-3 flex-wrap">
        <Badge tone={statusTone[res.status]} dot>{res.status}</Badge>
        <span className="text-sm text-night-400">·</span>
        <span className="text-sm text-night-600">Hab. {res.room} · {res.roomType}</span>
        <span className="text-sm text-night-400">·</span>
        <span className="text-sm text-night-600">{res.stayType}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Datos */}
          <div className="card p-5">
            <h3 className="text-base font-bold text-night-900 mb-4">Detalle de la estadía</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              <Field label="Huésped" value={res.guest} icon="user" />
              <Field label="Documento" value={`DNI ${res.doc}`} icon="doc" />
              <div>
                <div className="label">Habitación</div>
                <Link href={`/habitaciones/${room.id}`} className="flex items-center gap-2 font-semibold text-night-900 hover:text-accent-600">
                  <span className="w-8 h-8 rounded-lg bg-night-100 grid place-items-center text-night-500"><Icon name="bed" className="w-4 h-4" /></span>
                  {res.room} · {res.roomType}
                  <Icon name="chevron" className="w-4 h-4 text-night-300" />
                </Link>
              </div>
              <Field label="Recepcionista" value={res.receptionist} icon="user" />
              <Field label="Entrada" value={res.checkIn} icon="clock" />
              <Field label="Salida estimada" value={res.checkOut} icon="clock" />
            </div>
            {res.notes && (
              <div className="mt-4 p-3 rounded-xl bg-warning/5 border border-warning/20 flex items-start gap-2">
                <Icon name="alert" className="w-4 h-4 text-warning shrink-0 mt-0.5" />
                <p className="text-sm text-night-700">{res.notes}</p>
              </div>
            )}
          </div>

          {/* Timeline */}
          <div className="card p-5">
            <h3 className="text-base font-bold text-night-900 mb-5">Línea de tiempo de la reserva</h3>
            <div className="relative pl-2">
              {STEPS.map((s, i) => {
                const done = i < step
                const active = i === step
                const isCancel = res.status === 'Cancelada' && i >= step
                return (
                  <div key={s.key} className="flex gap-4 pb-6 last:pb-0 relative">
                    {i < STEPS.length - 1 && (
                      <span className={`absolute left-[15px] top-8 bottom-0 w-0.5 ${done ? 'bg-success' : 'bg-night-100'}`} />
                    )}
                    <div className={`relative z-10 w-8 h-8 rounded-full grid place-items-center shrink-0 ${
                      isCancel ? 'bg-night-100 text-night-300'
                      : done ? 'bg-success text-white'
                      : active ? 'bg-accent-500 text-white ring-4 ring-accent-500/15'
                      : 'bg-night-100 text-night-400'}`}>
                      <Icon name={done ? 'check' : s.icon} className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0 pt-0.5">
                      <div className="flex items-center gap-2">
                        <span className={`font-semibold text-sm ${active ? 'text-accent-600' : done ? 'text-night-900' : 'text-night-400'}`}>{s.label}</span>
                        {active && <Badge tone="accent" dot>Paso actual</Badge>}
                      </div>
                      <span className="text-xs text-night-400">{isCancel ? '—' : `Hoy ${s.time}`}</span>
                    </div>
                  </div>
                )
              })}
              {res.status === 'Cancelada' && (
                <div className="mt-1 p-3 rounded-xl bg-danger/5 border border-danger/20 text-sm text-danger font-medium flex items-center gap-2">
                  <Icon name="x" className="w-4 h-4" /> Reserva cancelada antes de finalizar.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Panel de cobro */}
        <div className="lg:col-span-1 space-y-4">
          <div className="card p-5 sticky top-4">
            <h3 className="text-base font-bold text-night-900 mb-4">Cobro</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-night-400">Total</span><span className="font-bold text-night-900">{money(res.total)}</span></div>
              <div className="flex justify-between"><span className="text-night-400">Pagado</span><span className="font-bold text-night-900">{money(res.paid)}</span></div>
              <div className="flex justify-between"><span className="text-night-400">Método</span><span className="font-semibold text-night-700">{res.method}</span></div>
              <div className="flex justify-between items-center"><span className="text-night-400">Estado de pago</span>
                <Badge tone={paymentDone ? 'success' : 'warning'} dot>{paymentDone ? 'Pagado' : 'Pendiente'}</Badge>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-night-100 space-y-2">
              <button onClick={() => setPayOpen(true)} className="btn-accent w-full"><Icon name="wallet" className="w-4 h-4" /> Registrar pago</button>
              <button onClick={() => push({ title: 'Check-out realizado', desc: `Hab. ${res.room} liberada y enviada a limpieza`, tone: 'success' })} className="btn-primary w-full">
                <Icon name="logout" className="w-4 h-4" /> Finalizar / Check-out
              </button>
              <button onClick={() => push({ title: 'Comprobante impreso', desc: `${res.code} listo`, tone: 'info' })} className="btn-outline w-full">
                <Icon name="doc" className="w-4 h-4" /> Imprimir comprobante
              </button>
              <button onClick={() => setCancelOpen(true)} className="btn-ghost w-full text-danger hover:bg-danger/10">
                <Icon name="x" className="w-4 h-4" /> Cancelar reserva
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal pago */}
      <Modal open={payOpen} onClose={() => setPayOpen(false)} title="Registrar pago" sub={`${res.code} · Hab. ${res.room}`} icon="wallet"
        footer={<>
          <button className="btn-outline" onClick={() => setPayOpen(false)}>Cancelar</button>
          <button className="btn-accent" onClick={() => { setPayOpen(false); push({ title: 'Pago registrado', desc: `${money(res.total)} · ${res.method}`, tone: 'success' }) }}>Confirmar pago</button>
        </>}>
        <div className="space-y-4">
          <div><label className="label">Monto</label><input className="input" defaultValue={money(res.total)} /></div>
          <div><label className="label">Método</label>
            <select className="input" defaultValue={res.method}>
              <option>Efectivo</option><option>Yape</option><option>Plin</option><option>Tarjeta</option><option>Transferencia</option>
            </select>
          </div>
        </div>
      </Modal>

      {/* Modal cancelar */}
      <Modal open={cancelOpen} onClose={() => setCancelOpen(false)} title="Cancelar reserva" sub="Esta acción quedará registrada en auditoría" icon="alert"
        footer={<>
          <button className="btn-outline" onClick={() => setCancelOpen(false)}>Volver</button>
          <button className="btn-danger" onClick={() => { setCancelOpen(false); push({ title: 'Reserva cancelada', desc: `${res.code} marcada como cancelada`, tone: 'danger' }) }}>Sí, cancelar</button>
        </>}>
        <p className="text-sm text-night-600">¿Seguro que deseas cancelar la reserva <span className="font-bold text-night-900">{res.code}</span> de {res.guest}? Si hubo un pago registrado, deberás gestionar la devolución.</p>
      </Modal>
    </div>
  )
}

function Field({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <div>
      <div className="label">{label}</div>
      <div className="flex items-center gap-2 font-semibold text-night-900">
        <span className="w-8 h-8 rounded-lg bg-night-100 grid place-items-center text-night-500"><Icon name={icon} className="w-4 h-4" /></span>
        {value}
      </div>
    </div>
  )
}
