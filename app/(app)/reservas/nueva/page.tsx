'use client'
import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Icon } from '@/components/Icon'
import { Badge, PageHeader } from '@/components/ui'
import { useToast } from '@/components/Toast'
import { ROOMS, money, type StayType } from '@/lib/data'

const STAYS: { key: StayType; label: string; sub: string; priceKey: 'price3h' | 'price6h' | 'priceNight' }[] = [
  { key: '3 horas', label: '3 horas', sub: 'Estadía corta', priceKey: 'price3h' },
  { key: '6 horas', label: '6 horas', sub: 'Media jornada', priceKey: 'price6h' },
  { key: 'Noche completa', label: 'Noche completa', sub: '12 horas', priceKey: 'priceNight' },
]
const METHODS = [
  { key: 'Efectivo', icon: 'money' },
  { key: 'Yape', icon: 'phone' },
  { key: 'Plin', icon: 'phone' },
  { key: 'Tarjeta', icon: 'wallet' },
  { key: 'Transferencia', icon: 'receipt' },
]
const QUICK_STAYS: StayType[] = ['3 horas', '6 horas', 'Noche completa']

export default function NuevaReservaPage() {
  const { push } = useToast()
  const router = useRouter()

  const available = useMemo(() => ROOMS.filter(r => r.status === 'disponible'), [])
  const [roomId, setRoomId] = useState(available[0]?.id ?? ROOMS[0].id)
  const [stay, setStay] = useState<StayType>('3 horas')
  const [duration, setDuration] = useState('3 horas')
  const [name, setName] = useState('')
  const [docType, setDocType] = useState('DNI')
  const [doc, setDoc] = useState('')
  const [method, setMethod] = useState('Efectivo')
  const [notes, setNotes] = useState('')

  const room = ROOMS.find(r => r.id === roomId) ?? ROOMS[0]
  const stayMeta = STAYS.find(s => s.key === stay)!
  const total = room[stayMeta.priceKey]

  const save = (andNew = false) => {
    if (andNew) {
      push({ title: 'Reserva guardada', desc: `Hab. ${room.number} · ${stay} · ${money(total)}`, tone: 'success' })
      setName(''); setDoc(''); setNotes('')
      return
    }
    push({ title: 'Reserva creada', desc: `RSV-1064 · Hab. ${room.number} · ${money(total)} registrada`, tone: 'success' })
    router.push('/reservas/res1')
  }

  return (
    <div className="space-y-6">
      <PageHeader icon="plus" title="Nueva reserva" sub="Registra una estadía y cobra en un paso">
        <Link href="/reservas" className="btn-outline"><Icon name="chevron" className="w-4 h-4 rotate-180" /> Volver</Link>
        <Link href="/captura" className="btn-ghost"><Icon name="camera" className="w-4 h-4" /> Capturar documento con IA</Link>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Formulario */}
        <div className="lg:col-span-2 space-y-5">
          {/* Habitación + estadía */}
          <div className="card p-5">
            <h3 className="text-base font-bold text-night-900 mb-4">Habitación y estadía</h3>

            {/* Estadía rápida chips */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-xs font-semibold text-night-400 self-center mr-1">Estadía rápida:</span>
              {QUICK_STAYS.map(s => (
                <button key={s} onClick={() => { setStay(s); setDuration(s) }}
                  className={`chip border transition ${stay === s ? 'bg-night-900 text-white border-night-900' : 'bg-white text-night-600 border-night-200 hover:bg-night-50'}`}>
                  <Icon name="clock" className="w-3 h-3" /> {s}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Habitación</label>
                <select className="input" value={roomId} onChange={e => setRoomId(e.target.value)}>
                  {available.map(r => <option key={r.id} value={r.id}>{r.number} · {r.type}</option>)}
                </select>
                <p className="text-xs text-night-400 mt-1.5">{available.length} habitaciones disponibles · Piso {room.floor}</p>
              </div>
              <div>
                <label className="label">Duración</label>
                <select className="input" value={duration} onChange={e => setDuration(e.target.value)}>
                  <option>3 horas</option><option>6 horas</option><option>Noche completa</option><option>Personalizada</option>
                </select>
              </div>
            </div>

            <label className="label mt-4">Tipo de estadía</label>
            <div className="grid grid-cols-3 gap-3">
              {STAYS.map(s => {
                const active = stay === s.key
                return (
                  <button key={s.key} onClick={() => { setStay(s.key); setDuration(s.key) }}
                    className={`rounded-2xl border p-3 text-left transition ${active ? 'border-accent-500 bg-accent-500/5 ring-2 ring-accent-500/15' : 'border-night-200 hover:bg-night-50'}`}>
                    <div className="font-bold text-night-900 text-sm">{s.label}</div>
                    <div className="text-xs text-night-400 mt-0.5">{s.sub}</div>
                    <div className="text-accent-600 font-extrabold mt-2">{money(room[s.priceKey])}</div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Datos del huésped */}
          <div className="card p-5">
            <h3 className="text-base font-bold text-night-900 mb-4">Datos del huésped</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="label">Nombre del huésped</label>
                <input className="input" placeholder="Nombre y apellido" value={name} onChange={e => setName(e.target.value)} />
              </div>
              <div>
                <label className="label">Tipo de documento</label>
                <select className="input" value={docType} onChange={e => setDocType(e.target.value)}>
                  <option>DNI</option><option>CE</option><option>Pasaporte</option>
                </select>
              </div>
              <div>
                <label className="label">Número de documento</label>
                <input className="input" placeholder="Ej. 46500123" value={doc} onChange={e => setDoc(e.target.value)} />
              </div>
            </div>
          </div>

          {/* Pago */}
          <div className="card p-5">
            <h3 className="text-base font-bold text-night-900 mb-4">Método de pago</h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {METHODS.map(m => {
                const active = method === m.key
                return (
                  <button key={m.key} onClick={() => setMethod(m.key)}
                    className={`rounded-2xl border p-3 flex flex-col items-center gap-2 transition ${active ? 'border-accent-500 bg-accent-500/5 ring-2 ring-accent-500/15' : 'border-night-200 hover:bg-night-50'}`}>
                    <div className={`w-9 h-9 rounded-xl grid place-items-center ${active ? 'bg-accent-500 text-white' : 'bg-night-100 text-night-500'}`}>
                      <Icon name={m.icon} className="w-4 h-4" />
                    </div>
                    <span className={`text-xs font-semibold ${active ? 'text-night-900' : 'text-night-500'}`}>{m.key}</span>
                  </button>
                )
              })}
            </div>
            <label className="label mt-5">Observaciones</label>
            <textarea className="input min-h-[90px] resize-none" placeholder="Notas internas: solicitudes del huésped, condiciones, etc." value={notes} onChange={e => setNotes(e.target.value)} />
          </div>
        </div>

        {/* Resumen ticket */}
        <div className="lg:col-span-1">
          <div className="card p-0 overflow-hidden sticky top-4">
            <div className="bg-night-gradient text-white p-5 relative overflow-hidden">
              <div className="absolute inset-0 bg-grid opacity-30" />
              <div className="relative">
                <Badge tone="accent" dot className="bg-white/10 text-accent-300 mb-2">Resumen de reserva</Badge>
                <div className="text-sm text-white/60">Hotel Aurora · Surco</div>
              </div>
            </div>
            <div className="p-5 space-y-3">
              <Row label="Habitación" value={`${room.number} · ${room.type}`} />
              <Row label="Piso" value={`Piso ${room.floor}`} />
              <Row label="Estadía" value={stay} />
              <Row label="Huésped" value={name || '—'} />
              <Row label="Documento" value={doc ? `${docType} ${doc}` : '—'} />
              <Row label="Método de pago" value={method} />
              <div className="border-t border-dashed border-night-200 pt-3 mt-3 flex items-end justify-between">
                <span className="text-sm font-semibold text-night-500">Total a cobrar</span>
                <span className="text-3xl font-extrabold text-night-900 tracking-tight">{money(total)}</span>
              </div>
            </div>
            <div className="p-4 border-t border-night-100 bg-night-50/50 space-y-2">
              <button onClick={() => save(false)} className="btn-accent w-full"><Icon name="check" className="w-4 h-4" /> Guardar reserva</button>
              <button onClick={() => save(true)} className="btn-outline w-full"><Icon name="plus" className="w-4 h-4" /> Guardar y nueva</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      <span className="text-night-400">{label}</span>
      <span className="font-semibold text-night-900 text-right">{value}</span>
    </div>
  )
}
