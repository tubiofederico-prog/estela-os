'use client'
import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import { Icon } from '@/components/Icon'
import { Badge, Spinner, PageHeader } from '@/components/ui'
import { useToast } from '@/components/Toast'
import { ROOMS, money, type StayType } from '@/lib/data'

const STEPS = [
  { n: 1, label: 'Habitación', icon: 'bed' },
  { n: 2, label: 'Tarifa', icon: 'money' },
  { n: 3, label: 'Huésped', icon: 'user' },
  { n: 4, label: 'Confirmar', icon: 'check' },
]
const STAYS: { key: StayType; sub: string; priceKey: 'price3h' | 'price6h' | 'priceNight'; icon: string }[] = [
  { key: '3 horas', sub: 'Estadía corta', priceKey: 'price3h', icon: 'clock' },
  { key: '6 horas', sub: 'Media jornada', priceKey: 'price6h', icon: 'clock' },
  { key: 'Noche completa', sub: '12 horas', priceKey: 'priceNight', icon: 'bed' },
]

export default function CheckInPage() {
  const { push } = useToast()
  const available = useMemo(() => ROOMS.filter(r => r.status === 'disponible'), [])

  const [step, setStep] = useState(1)
  const [roomId, setRoomId] = useState('')
  const [stay, setStay] = useState<StayType | ''>('')
  const [scanning, setScanning] = useState(false)
  const [guest, setGuest] = useState<{ name: string; doc: string; birth: string; nat: string } | null>(null)
  const [done, setDone] = useState(false)

  const room = ROOMS.find(r => r.id === roomId)
  const stayMeta = STAYS.find(s => s.key === stay)
  const total = room && stayMeta ? room[stayMeta.priceKey] : 0

  const canNext = (step === 1 && roomId) || (step === 2 && stay) || (step === 3 && guest) || step === 4

  const scan = () => {
    setScanning(true)
    setTimeout(() => {
      setGuest({ name: 'María Fernanda Torres Vega', doc: '46500871', birth: '1992-04-18', nat: 'Peruana' })
      setScanning(false)
    }, 1500)
  }

  const reset = () => { setStep(1); setRoomId(''); setStay(''); setGuest(null); setDone(false); setScanning(false) }

  const confirm = () => { setDone(true); push({ title: 'Check-in confirmado', desc: `Habitación ${room?.number} marcada como ocupada`, tone: 'success' }) }

  if (done) {
    return (
      <div className="space-y-6">
        <PageHeader icon="bolt" title="Check-in rápido" sub="Flujo express de recepción" />
        <div className="card p-10 flex flex-col items-center text-center max-w-lg mx-auto">
          <div className="w-20 h-20 rounded-full bg-success text-white grid place-items-center shadow-elevated animate-scale-in">
            <Icon name="check" className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-extrabold text-night-900 mt-5">¡Ingreso registrado!</h2>
          <p className="text-night-500 mt-1.5">La habitación <span className="font-bold text-night-900">{room?.number}</span> quedó marcada como ocupada.</p>
          <div className="mt-6 w-full rounded-2xl bg-night-50 p-4 text-sm space-y-2 text-left">
            <div className="flex justify-between"><span className="text-night-400">Huésped</span><span className="font-semibold text-night-900">{guest?.name}</span></div>
            <div className="flex justify-between"><span className="text-night-400">Habitación</span><span className="font-semibold text-night-900">{room?.number} · {room?.type}</span></div>
            <div className="flex justify-between"><span className="text-night-400">Estadía</span><span className="font-semibold text-night-900">{stay}</span></div>
            <div className="flex justify-between"><span className="text-night-400">Total</span><span className="font-bold text-accent-600">{money(total)}</span></div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 mt-6 w-full">
            <Link href="/habitaciones" className="btn-primary flex-1"><Icon name="grid" className="w-4 h-4" /> Ir al mapa</Link>
            <button onClick={reset} className="btn-outline flex-1"><Icon name="refresh" className="w-4 h-4" /> Nuevo check-in</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader icon="bolt" title="Check-in rápido" sub="Flujo express de recepción en 4 pasos" />

      {/* Stepper */}
      <div className="card p-5">
        <div className="flex items-center">
          {STEPS.map((s, i) => {
            const active = step === s.n
            const complete = step > s.n
            return (
              <React.Fragment key={s.n}>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full grid place-items-center shrink-0 transition ${
                    complete ? 'bg-success text-white' : active ? 'bg-night-900 text-white ring-4 ring-night-900/10' : 'bg-night-100 text-night-400'}`}>
                    <Icon name={complete ? 'check' : s.icon} className="w-4.5 h-4.5" />
                  </div>
                  <div className="hidden sm:block">
                    <div className="text-xs text-night-400 font-semibold uppercase">Paso {s.n}</div>
                    <div className={`text-sm font-bold ${active || complete ? 'text-night-900' : 'text-night-400'}`}>{s.label}</div>
                  </div>
                </div>
                {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-3 rounded ${step > s.n ? 'bg-success' : 'bg-night-100'}`} />}
              </React.Fragment>
            )
          })}
        </div>
      </div>

      {/* Paso 1: habitación */}
      {step === 1 && (
        <div className="card p-5">
          <h3 className="text-base font-bold text-night-900 mb-1">Selecciona una habitación disponible</h3>
          <p className="text-sm text-night-400 mb-4">{available.length} habitaciones libres ahora mismo.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {available.map(r => {
              const active = roomId === r.id
              return (
                <button key={r.id} onClick={() => setRoomId(r.id)}
                  className={`rounded-2xl border p-4 text-left transition ${active ? 'border-accent-500 bg-accent-500/5 ring-2 ring-accent-500/15' : 'border-night-200 hover:bg-night-50'}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-extrabold text-night-900">{r.number}</span>
                    {active && <Icon name="check" className="w-4 h-4 text-accent-600" />}
                  </div>
                  <div className="text-sm text-night-500">{r.type}</div>
                  <div className="text-xs text-night-400 mt-1">Piso {r.floor} · desde {money(r.price3h)}</div>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Paso 2: tarifa */}
      {step === 2 && room && (
        <div className="card p-5">
          <h3 className="text-base font-bold text-night-900 mb-1">Elige la tarifa</h3>
          <p className="text-sm text-night-400 mb-4">Hab. {room.number} · {room.type}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {STAYS.map(s => {
              const active = stay === s.key
              return (
                <button key={s.key} onClick={() => setStay(s.key)}
                  className={`rounded-2xl border p-5 text-left transition ${active ? 'border-accent-500 bg-accent-500/5 ring-2 ring-accent-500/15' : 'border-night-200 hover:bg-night-50'}`}>
                  <div className={`w-10 h-10 rounded-xl grid place-items-center mb-3 ${active ? 'bg-accent-500 text-white' : 'bg-night-100 text-night-500'}`}>
                    <Icon name={s.icon} className="w-5 h-5" />
                  </div>
                  <div className="font-bold text-night-900">{s.key}</div>
                  <div className="text-xs text-night-400">{s.sub}</div>
                  <div className="text-2xl font-extrabold text-accent-600 mt-3">{money(room[s.priceKey])}</div>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Paso 3: huésped */}
      {step === 3 && (
        <div className="card p-5">
          <h3 className="text-base font-bold text-night-900 mb-1">Datos del huésped</h3>
          <p className="text-sm text-night-400 mb-4">Captura el documento y la IA completa los datos automáticamente.</p>

          {!guest && !scanning && (
            <button onClick={scan} className="w-full rounded-2xl border-2 border-dashed border-night-200 p-10 flex flex-col items-center gap-3 hover:bg-night-50 transition">
              <div className="w-14 h-14 rounded-2xl bg-night-900 text-white grid place-items-center"><Icon name="camera" className="w-7 h-7" /></div>
              <div className="font-bold text-night-900">Tomar foto del documento</div>
              <div className="text-sm text-night-400">DNI o Carné de extranjería</div>
            </button>
          )}

          {scanning && (
            <div className="rounded-2xl border border-night-200 p-10 flex flex-col items-center gap-3">
              <Spinner className="w-8 h-8 text-accent-500" />
              <div className="font-bold text-night-900">Analizando documento…</div>
              <div className="text-sm text-night-400">Extrayendo datos con IA</div>
            </div>
          )}

          {guest && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-accent-500/30 bg-accent-500/5 p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-bold text-night-900">Datos extraídos</span>
                  <Badge tone="accent" dot><Icon name="sparkle" className="w-3 h-3" /> Extraído por IA</Badge>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div><label className="label">Nombre</label><input className="input" value={guest.name} onChange={e => setGuest({ ...guest, name: e.target.value })} /></div>
                  <div><label className="label">Documento</label><input className="input" value={guest.doc} onChange={e => setGuest({ ...guest, doc: e.target.value })} /></div>
                  <div><label className="label">Fecha de nacimiento</label><input className="input" value={guest.birth} onChange={e => setGuest({ ...guest, birth: e.target.value })} /></div>
                  <div><label className="label">Nacionalidad</label><input className="input" value={guest.nat} onChange={e => setGuest({ ...guest, nat: e.target.value })} /></div>
                </div>
              </div>
              <button onClick={scan} className="btn-ghost"><Icon name="refresh" className="w-4 h-4" /> Volver a escanear</button>
            </div>
          )}
        </div>
      )}

      {/* Paso 4: confirmar */}
      {step === 4 && room && (
        <div className="card p-5">
          <h3 className="text-base font-bold text-night-900 mb-4">Confirma el ingreso</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SummaryRow label="Habitación" value={`${room.number} · ${room.type}`} icon="bed" />
            <SummaryRow label="Estadía" value={stay as string} icon="clock" />
            <SummaryRow label="Huésped" value={guest?.name ?? '—'} icon="user" />
            <SummaryRow label="Documento" value={guest?.doc ?? '—'} icon="doc" />
            <SummaryRow label="Nacionalidad" value={guest?.nat ?? '—'} icon="pin" />
            <SummaryRow label="Total a cobrar" value={money(total)} icon="money" />
          </div>
        </div>
      )}

      {/* Navegación */}
      <div className="flex items-center justify-between">
        <button onClick={() => setStep(s => Math.max(1, s - 1))} disabled={step === 1}
          className="btn-outline disabled:opacity-40 disabled:pointer-events-none"><Icon name="chevron" className="w-4 h-4 rotate-180" /> Anterior</button>
        {step < 4 ? (
          <button onClick={() => canNext && setStep(s => s + 1)} disabled={!canNext}
            className="btn-accent disabled:opacity-40 disabled:pointer-events-none">Siguiente <Icon name="chevron" className="w-4 h-4" /></button>
        ) : (
          <button onClick={confirm} className="btn-primary"><Icon name="check" className="w-4 h-4" /> Confirmar ingreso</button>
        )}
      </div>
    </div>
  )
}

function SummaryRow({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-night-50 p-3">
      <span className="w-9 h-9 rounded-lg bg-white grid place-items-center text-night-500 shadow-card"><Icon name={icon} className="w-4 h-4" /></span>
      <div className="min-w-0">
        <div className="text-xs text-night-400 font-semibold uppercase">{label}</div>
        <div className="font-bold text-night-900 truncate">{value}</div>
      </div>
    </div>
  )
}
