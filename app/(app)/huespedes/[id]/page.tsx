'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { Icon } from '@/components/Icon'
import { Badge, SectionTitle } from '@/components/ui'
import { Modal } from '@/components/Modal'
import { useToast } from '@/components/Toast'
import { GUESTS, money } from '@/lib/data'

const docTone: Record<string, any> = { DNI: 'accent', CE: 'violet', Pasaporte: 'warning' }
const stayTone: Record<string, any> = { '3 horas': 'accent', '6 horas': 'violet', 'Noche completa': 'success' }

export default function GuestDetailPage({ params }: { params: { id: string } }) {
  const { push } = useToast()
  const [docOpen, setDocOpen] = useState(false)
  const guest = GUESTS.find(g => g.id === params.id) ?? GUESTS[0]

  const initials = guest.name.split(' ').slice(0, 2).map(p => p[0]).join('')
  const frequent = guest.visits > 4

  // Historial mock derivado del huésped
  const stays = ['3 horas', '6 horas', 'Noche completa', '3 horas', '6 horas', 'Noche completa']
  const amounts = [45, 70, 120, 60, 95, 160]
  const methods = ['Yape', 'Efectivo', 'Tarjeta', 'Plin', 'Efectivo', 'Transferencia']
  const recepts = ['Lucía Paredes', 'Marco Díaz', 'Elena Soto', 'Jorge Ríos', 'Lucía Paredes', 'Marco Díaz']
  const rooms = ['205', '108', '301', guest.lastRoom, '402', '106']
  const dates = ['2026-06-15', '2026-05-28', '2026-05-10', '2026-04-22', '2026-03-30', '2026-02-14']
  const history = Array.from({ length: Math.min(6, Math.max(3, guest.visits)) }, (_, i) => ({
    date: dates[i], room: rooms[i % rooms.length], stay: stays[i % stays.length],
    amount: amounts[i % amounts.length], method: methods[i % methods.length], receptionist: recepts[i % recepts.length],
  }))
  const totalSpent = history.reduce((s, h) => s + h.amount, 0) + guest.visits * 30
  const favStay = stays[guest.visits % 3]
  const favMethod = guest.lastMethod

  return (
    <div className="space-y-6">
      <Link href="/huespedes" className="inline-flex items-center gap-1.5 text-sm font-semibold text-night-500 hover:text-night-900 transition">
        <Icon name="chevron" className="w-4 h-4 rotate-180" /> Volver a huéspedes
      </Link>

      {/* Header */}
      <div className="rounded-3xl bg-night-gradient text-white p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="relative flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="w-20 h-20 rounded-2xl bg-white/10 border border-white/15 grid place-items-center text-2xl font-extrabold shrink-0">{initials}</div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <Badge tone="accent" className="bg-white/10 text-accent-300">{guest.nationality}</Badge>
              <Badge tone={docTone[guest.docType]} className="bg-white/10">{guest.docType} · {guest.doc}</Badge>
              {frequent && <Badge tone="warning" className="bg-warning/15 text-warning"><Icon name="crown" className="w-3 h-3" /> Frecuente</Badge>}
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight">{guest.name}</h1>
            <p className="text-white/60 mt-1">{guest.visits} visitas · cliente desde {guest.firstVisit}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/reservas/nueva" className="btn bg-white text-night-900 hover:bg-white/90 font-bold"><Icon name="plus" className="w-4 h-4" /> Nueva reserva</Link>
            <button onClick={() => setDocOpen(true)} className="btn glass border border-white/15 text-white hover:bg-white/15"><Icon name="doc" className="w-4 h-4" /> Ver documento</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Datos personales */}
          <div className="card p-5">
            <SectionTitle title="Datos personales" sub="Información registrada del huésped"
              action={<button onClick={() => push({ title: 'Ficha exportada', desc: `ficha-${guest.doc}.pdf descargada`, tone: 'success' })} className="btn-outline text-sm"><Icon name="download" className="w-4 h-4" /> Exportar ficha</button>} />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <Detail label="Documento" value={`${guest.docType} ${guest.doc}`} icon="doc" />
              <Detail label="Fecha de nacimiento" value={guest.birth} icon="calendar" />
              <Detail label="Nacionalidad" value={guest.nationality} icon="pin" />
              <Detail label="Primera visita" value={guest.firstVisit} icon="clock" />
              <Detail label="N° de visitas" value={`${guest.visits}`} icon="refresh" />
              <Detail label="Método habitual" value={guest.lastMethod} icon="wallet" />
            </div>
          </div>

          {/* Historial de visitas */}
          <div className="card p-5">
            <SectionTitle title="Historial de visitas" sub={`${history.length} estadías recientes`} />
            <div className="space-y-0">
              {history.map((h, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="flex flex-col items-center">
                    <span className="w-3 h-3 rounded-full bg-accent-500 ring-4 ring-accent-500/15 mt-1.5" />
                    {i < history.length - 1 && <span className="w-px flex-1 bg-night-100 my-1" />}
                  </div>
                  <div className="flex-1 pb-5">
                    <div className="rounded-xl border border-night-100 p-3.5 group-hover:border-accent-500/30 group-hover:shadow-card transition">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="font-bold text-night-900">{h.date}</span>
                          <span className="chip bg-night-100 text-night-700">Hab. {h.room}</span>
                          <Badge tone={stayTone[h.stay]} dot>{h.stay}</Badge>
                        </div>
                        <span className="font-bold text-night-900">{money(h.amount)}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs text-night-500">
                        <span className="inline-flex items-center gap-1"><Icon name="wallet" className="w-3.5 h-3.5" /> {h.method}</span>
                        <span className="inline-flex items-center gap-1"><Icon name="user" className="w-3.5 h-3.5" /> {h.receptionist}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Panel lateral */}
        <div className="space-y-6">
          <div className="card p-5">
            <SectionTitle title="Resumen" />
            <div className="space-y-3">
              <div className="rounded-xl bg-night-gradient text-white p-4">
                <p className="text-xs text-white/60 uppercase tracking-wider">Total gastado (histórico)</p>
                <p className="text-2xl font-extrabold mt-1">{money(totalSpent)}</p>
                <p className="text-xs text-white/50 mt-0.5">En {guest.visits} estadías</p>
              </div>
              <Summary label="Estadía favorita" value={favStay} icon="bed" />
              <Summary label="Método preferido" value={favMethod} icon="wallet" />
              <Summary label="Habitación habitual" value={`Hab. ${guest.lastRoom}`} icon="grid" />
            </div>
            {frequent && (
              <div className="mt-4 rounded-xl bg-warning/10 border border-warning/20 p-3.5 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-warning/15 text-warning grid place-items-center"><Icon name="crown" className="w-5 h-5" /></div>
                <div>
                  <p className="text-sm font-bold text-[#B45309]">Huésped frecuente</p>
                  <p className="text-xs text-night-500">Considera una tarifa preferencial.</p>
                </div>
              </div>
            )}
          </div>

          <div className="card p-5">
            <SectionTitle title="Acciones rápidas" />
            <div className="space-y-2">
              <Link href="/reservas/nueva" className="card card-hover p-3 flex items-center gap-3 group">
                <div className="w-9 h-9 rounded-lg bg-night-900 text-white grid place-items-center"><Icon name="plus" className="w-4.5 h-4.5" /></div>
                <span className="text-sm font-semibold text-night-900">Nueva reserva</span>
                <Icon name="chevron" className="w-4 h-4 text-night-300 ml-auto group-hover:translate-x-0.5 transition" />
              </Link>
              <button onClick={() => setDocOpen(true)} className="card card-hover p-3 flex items-center gap-3 group w-full text-left">
                <div className="w-9 h-9 rounded-lg bg-accent-500 text-white grid place-items-center"><Icon name="doc" className="w-4.5 h-4.5" /></div>
                <span className="text-sm font-semibold text-night-900">Ver documento</span>
                <Icon name="chevron" className="w-4 h-4 text-night-300 ml-auto group-hover:translate-x-0.5 transition" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal documento */}
      <Modal open={docOpen} onClose={() => setDocOpen(false)} title="Documento de identidad" sub={`${guest.docType} · ${guest.doc}`} icon="doc"
        footer={<button className="btn-accent" onClick={() => { setDocOpen(false); push({ title: 'Imagen descargada', desc: 'Documento del huésped guardado', tone: 'success' }) }}><Icon name="download" className="w-4 h-4" /> Descargar</button>}>
        <div className="rounded-2xl bg-gradient-to-br from-[#FAFCFF] to-[#E8EEF7] p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded bg-gradient-to-br from-red-600 to-red-500" />
              <div className="leading-tight">
                <p className="text-[10px] font-bold tracking-wide text-night-900">REPÚBLICA DEL PERÚ</p>
                <p className="text-[9px] text-night-500">REGISTRO NACIONAL · RENIEC</p>
              </div>
            </div>
            <span className="text-xs font-bold text-night-400">{guest.docType}</span>
          </div>
          <div className="flex gap-4">
            <div className="w-24 h-28 rounded-lg bg-night-200 grid place-items-center shrink-0 text-xl font-extrabold text-night-500">{initials}</div>
            <div className="flex-1 space-y-2">
              <DniField label="Apellidos y nombres" value={guest.name} />
              <div className="grid grid-cols-2 gap-2">
                <DniField label="N° documento" value={guest.doc} />
                <DniField label="Nacionalidad" value={guest.nationality} />
              </div>
              <DniField label="Fecha de nacimiento" value={guest.birth} />
            </div>
          </div>
          <div className="mt-4 h-5 rounded bg-night-800 flex gap-px overflow-hidden opacity-80 px-1 items-stretch">
            {Array.from({ length: 40 }).map((_, i) => (<span key={i} className="flex-1" style={{ background: i % 2 ? '#fff' : 'transparent', maxWidth: i % 3 ? 2 : 4 }} />))}
          </div>
        </div>
        <p className="text-xs text-night-400 mt-3 text-center">Representación visual · datos del libro de huéspedes</p>
      </Modal>
    </div>
  )
}

function Detail({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-night-400 mb-1"><Icon name={icon} className="w-3.5 h-3.5" /><span className="stat-label">{label}</span></div>
      <p className="font-bold text-night-900 text-sm">{value}</p>
    </div>
  )
}

function Summary({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-night-100 p-3">
      <div className="w-9 h-9 rounded-lg bg-night-50 text-night-500 grid place-items-center"><Icon name={icon} className="w-4.5 h-4.5" /></div>
      <div>
        <p className="stat-label">{label}</p>
        <p className="font-bold text-night-900 text-sm">{value}</p>
      </div>
    </div>
  )
}

function DniField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[9px] font-semibold text-night-400 uppercase tracking-wide">{label}</p>
      <p className="text-sm font-bold text-night-900">{value}</p>
    </div>
  )
}
