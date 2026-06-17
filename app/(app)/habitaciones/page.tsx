'use client'
import React, { useState, useMemo } from 'react'
import Link from 'next/link'
import { Icon } from '@/components/Icon'
import { StatCard, Badge, Progress, PageHeader } from '@/components/ui'
import { Modal } from '@/components/Modal'
import { useToast } from '@/components/Toast'
import { ROOMS, roomStatusMeta, money, Room, RoomStatus, RoomType } from '@/lib/data'

const STATUSES: RoomStatus[] = ['disponible', 'ocupada', 'reservada', 'limpieza', 'fuera_servicio']
const TYPES: RoomType[] = ['Simple', 'Doble', 'Suite', 'Jacuzzi', 'VIP']
const FLOORS = [1, 2, 3, 4]

function fmtMin(min?: number) {
  if (min === undefined) return '—'
  const h = Math.floor(min / 60)
  const m = min % 60
  return h > 0 ? `${h}h ${m.toString().padStart(2, '0')}m` : `${m}m`
}

export default function HabitacionesPage() {
  const { push } = useToast()
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [fStatus, setFStatus] = useState<RoomStatus | null>(null)
  const [fFloor, setFFloor] = useState<number | null>(null)
  const [fType, setFType] = useState<RoomType | null>(null)
  const [actionRoom, setActionRoom] = useState<Room | null>(null)

  const counts = useMemo(() => {
    const c: Record<RoomStatus, number> = { disponible: 0, ocupada: 0, reservada: 0, limpieza: 0, fuera_servicio: 0 }
    ROOMS.forEach(r => { c[r.status]++ })
    return c
  }, [])

  const filtered = useMemo(() => ROOMS.filter(r =>
    (!fStatus || r.status === fStatus) &&
    (!fFloor || r.floor === fFloor) &&
    (!fType || r.type === fType)
  ), [fStatus, fFloor, fType])

  const anyFilter = fStatus || fFloor || fType
  const clearFilters = () => { setFStatus(null); setFFloor(null); setFType(null) }

  const actions = [
    { icon: 'lock', label: 'Marcar ocupada', desc: 'Iniciar estadía', tone: 'success', msg: 'Habitación marcada como ocupada' },
    { icon: 'spray', label: 'Enviar a limpieza', desc: 'Notificar al personal', tone: 'info', msg: 'Habitación enviada a limpieza' },
    { icon: 'plus', label: 'Crear reserva', desc: 'Reservar para luego', tone: 'violet', msg: 'Reserva creada para esta habitación' },
    { icon: 'logout', label: 'Registrar salida', desc: 'Check-out del huésped', tone: 'warning', msg: 'Check-out registrado y enviado a limpieza' },
    { icon: 'money', label: 'Cambiar precio', desc: 'Ajustar tarifas', tone: 'accent', msg: 'Tarifas actualizadas' },
    { icon: 'alert', label: 'Bloquear habitación', desc: 'Marcar fuera de servicio', tone: 'danger', msg: 'Habitación bloqueada (fuera de servicio)' },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="Mapa de habitaciones" sub="24 habitaciones · 4 pisos · Hotel Aurora Surco" icon="grid">
        <div className="flex items-center rounded-xl border border-night-200 p-0.5 bg-white">
          <button onClick={() => setView('grid')} className={`px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1.5 transition ${view === 'grid' ? 'bg-night-900 text-white' : 'text-night-500 hover:text-night-800'}`}>
            <Icon name="grid" className="w-4 h-4" /> Mapa
          </button>
          <button onClick={() => setView('list')} className={`px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1.5 transition ${view === 'list' ? 'bg-night-900 text-white' : 'text-night-500 hover:text-night-800'}`}>
            <Icon name="sheet" className="w-4 h-4" /> Lista
          </button>
        </div>
        <Link href="/reservas/nueva" className="btn-accent"><Icon name="plus" className="w-4 h-4" /> Nueva reserva</Link>
      </PageHeader>

      {/* Resumen por estado */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard label="Disponibles" value={counts.disponible} icon="bed" tone="success" sub="Listas para vender" />
        <StatCard label="Ocupadas" value={counts.ocupada} icon="lock" tone="danger" sub="En uso ahora" />
        <StatCard label="Reservadas" value={counts.reservada} icon="calendar" tone="violet" sub="Con reserva" />
        <StatCard label="En limpieza" value={counts.limpieza} icon="spray" tone="warning" sub="Pendientes" />
        <StatCard label="Fuera servicio" value={counts.fuera_servicio} icon="alert" tone="night" sub="Bloqueadas" />
      </div>

      {/* Filtros */}
      <div className="card p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-night-400 uppercase tracking-wide w-14">Estado</span>
          {STATUSES.map(s => {
            const m = roomStatusMeta[s]
            const active = fStatus === s
            return (
              <button key={s} onClick={() => setFStatus(active ? null : s)}
                className={`chip transition ${active ? `${m.bg} ${m.color} ring-1 ring-inset ${m.ring}` : 'bg-night-50 text-night-500 hover:bg-night-100'}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${m.dot}`} /> {m.label} <span className="opacity-60">({counts[s]})</span>
              </button>
            )
          })}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-night-400 uppercase tracking-wide w-14">Piso</span>
          {FLOORS.map(f => {
            const active = fFloor === f
            return (
              <button key={f} onClick={() => setFFloor(active ? null : f)}
                className={`chip transition ${active ? 'bg-night-900 text-white' : 'bg-night-50 text-night-500 hover:bg-night-100'}`}>
                Piso {f}
              </button>
            )
          })}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-night-400 uppercase tracking-wide w-14">Tipo</span>
          {TYPES.map(t => {
            const active = fType === t
            return (
              <button key={t} onClick={() => setFType(active ? null : t)}
                className={`chip transition ${active ? 'bg-accent-500 text-white' : 'bg-night-50 text-night-500 hover:bg-night-100'}`}>
                {t}
              </button>
            )
          })}
          {anyFilter && (
            <button onClick={clearFilters} className="chip bg-danger/10 text-danger hover:bg-danger/20 transition ml-auto">
              <Icon name="x" className="w-3 h-3" /> Limpiar filtros
            </button>
          )}
          <span className={`text-xs text-night-400 ${anyFilter ? '' : 'ml-auto'}`}>{filtered.length} de {ROOMS.length} habitaciones</span>
        </div>
      </div>

      {/* GRILLA */}
      {view === 'grid' ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map(r => {
            const m = roomStatusMeta[r.status]
            const occ = r.status === 'ocupada'
            const pct = occ && r.remainingMin !== undefined ? Math.max(2, 100 - (r.remainingMin / 180) * 100) : 0
            return (
              <div key={r.id} className={`card card-hover p-0 overflow-hidden border-t-4 ${m.ring.replace('border-', 'border-t-')} relative group`}>
                <Link href={`/habitaciones/${r.id}`} className="block p-4 pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-3xl font-extrabold text-night-900 tracking-tight leading-none">{r.number}</div>
                      <div className="text-xs text-night-400 mt-1">Piso {r.floor} · {r.type}</div>
                    </div>
                    <Badge tone={r.status === 'disponible' ? 'success' : r.status === 'ocupada' ? 'danger' : r.status === 'reservada' ? 'violet' : r.status === 'limpieza' ? 'warning' : 'neutral'} dot>{m.label}</Badge>
                  </div>

                  <div className="mt-3 flex items-center gap-2 text-[11px] text-night-500">
                    <span className="chip bg-night-50">3h {money(r.price3h)}</span>
                    <span className="chip bg-night-50">6h {money(r.price6h)}</span>
                    <span className="chip bg-night-50">Noche {money(r.priceNight)}</span>
                  </div>

                  {occ ? (
                    <div className="mt-3 rounded-xl bg-danger/5 p-2.5 border border-danger/10">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-night-800 flex items-center gap-1"><Icon name="user" className="w-3.5 h-3.5 text-danger" />{r.guest}</span>
                        <span className="font-bold text-danger">{fmtMin(r.remainingMin)}</span>
                      </div>
                      <Progress value={pct} tone="danger" className="mt-2 h-1.5" />
                      <div className="flex justify-between text-[10px] text-night-400 mt-1">
                        <span>Ingreso {r.occupiedSince}</span>
                        <span>Salida {r.endsAt}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-3 flex items-center gap-1.5 text-[11px] text-night-400">
                      <Icon name="spray" className="w-3.5 h-3.5" /> Última limpieza: <span className="font-medium text-night-500">{r.lastCleaning}</span>
                    </div>
                  )}
                </Link>
                <button onClick={() => setActionRoom(r)}
                  className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition w-8 h-8 rounded-lg bg-white shadow-card grid place-items-center text-night-500 hover:text-night-900 hover:bg-night-50 z-10"
                  aria-label="Acciones rápidas">
                  <Icon name="bolt" className="w-4 h-4" />
                </button>
              </div>
            )
          })}
        </div>
      ) : (
        /* VISTA LISTA */
        <div className="card p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-night-400 uppercase tracking-wide bg-night-50">
                  <th className="font-semibold px-4 py-3">Hab.</th>
                  <th className="font-semibold px-4 py-3">Piso</th>
                  <th className="font-semibold px-4 py-3">Tipo</th>
                  <th className="font-semibold px-4 py-3">Estado</th>
                  <th className="font-semibold px-4 py-3">Huésped</th>
                  <th className="font-semibold px-4 py-3">Restante</th>
                  <th className="font-semibold px-4 py-3">3h / 6h / Noche</th>
                  <th className="font-semibold px-4 py-3 text-right">Acción</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(r => {
                  const m = roomStatusMeta[r.status]
                  return (
                    <tr key={r.id} className="border-t border-night-50 hover:bg-night-50/60 transition">
                      <td className="px-4 py-3"><Link href={`/habitaciones/${r.id}`} className="font-bold text-night-900 hover:text-accent-600">{r.number}</Link></td>
                      <td className="px-4 py-3 text-night-500">Piso {r.floor}</td>
                      <td className="px-4 py-3 text-night-700">{r.type}</td>
                      <td className="px-4 py-3"><span className={`chip ${m.bg} ${m.color}`}><span className={`w-1.5 h-1.5 rounded-full ${m.dot}`} />{m.label}</span></td>
                      <td className="px-4 py-3 text-night-700">{r.guest ?? '—'}</td>
                      <td className="px-4 py-3 font-semibold text-night-900">{r.status === 'ocupada' ? fmtMin(r.remainingMin) : '—'}</td>
                      <td className="px-4 py-3 text-night-500 text-xs">{money(r.price3h)} / {money(r.price6h)} / {money(r.priceNight)}</td>
                      <td className="px-4 py-3 text-right">
                        <button onClick={() => setActionRoom(r)} className="btn-ghost text-xs"><Icon name="bolt" className="w-3.5 h-3.5" /> Acciones</button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {filtered.length === 0 && (
        <div className="card p-10 text-center">
          <p className="text-night-500 font-medium">No hay habitaciones que coincidan con los filtros.</p>
          <button onClick={clearFilters} className="btn-outline mt-3 mx-auto">Limpiar filtros</button>
        </div>
      )}

      {/* Leyenda */}
      <div className="card p-4 flex flex-wrap items-center gap-x-6 gap-y-2">
        <span className="text-xs font-semibold text-night-400 uppercase tracking-wide">Leyenda</span>
        {STATUSES.map(s => {
          const m = roomStatusMeta[s]
          return (
            <div key={s} className="flex items-center gap-1.5 text-xs text-night-600">
              <span className={`w-2.5 h-2.5 rounded-full ${m.dot}`} /> {m.label}
            </div>
          )
        })}
      </div>

      {/* Modal acciones rápidas */}
      <Modal open={!!actionRoom} onClose={() => setActionRoom(null)}
        title={actionRoom ? `Habitación ${actionRoom.number}` : ''}
        sub={actionRoom ? `Piso ${actionRoom.floor} · ${actionRoom.type} · ${roomStatusMeta[actionRoom.status].label}` : ''}
        icon="bolt" size="md"
        footer={<button className="btn-outline" onClick={() => setActionRoom(null)}>Cerrar</button>}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {actions.map(a => {
            const tones: Record<string, string> = {
              success: 'bg-success/10 text-success', info: 'bg-info/10 text-info', violet: 'bg-violet-500/10 text-violet-600',
              warning: 'bg-warning/10 text-[#B45309]', accent: 'bg-accent-500/10 text-accent-600', danger: 'bg-danger/10 text-danger',
            }
            return (
              <button key={a.label}
                onClick={() => {
                  push({ title: a.label, desc: `Hab. ${actionRoom?.number}: ${a.msg}`, tone: a.tone === 'danger' ? 'danger' : a.tone === 'warning' ? 'warning' : a.tone === 'info' ? 'info' : 'success' })
                  setActionRoom(null)
                }}
                className="card card-hover p-3 flex items-center gap-3 text-left">
                <div className={`w-10 h-10 rounded-xl grid place-items-center shrink-0 ${tones[a.tone]}`}>
                  <Icon name={a.icon} className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-night-900 text-sm">{a.label}</div>
                  <div className="text-xs text-night-400">{a.desc}</div>
                </div>
              </button>
            )
          })}
        </div>
        <Link href={`/habitaciones/${actionRoom?.id}`} onClick={() => setActionRoom(null)}
          className="btn-ghost w-full justify-center mt-3 border border-night-100">
          <Icon name="grid" className="w-4 h-4" /> Ver detalle completo de la habitación
        </Link>
      </Modal>
    </div>
  )
}
