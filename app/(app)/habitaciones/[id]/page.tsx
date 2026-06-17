'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { Icon } from '@/components/Icon'
import { Badge, Progress, PageHeader, SectionTitle } from '@/components/ui'
import { Modal } from '@/components/Modal'
import { useToast } from '@/components/Toast'
import { ROOMS, roomStatusMeta, money } from '@/lib/data'

function fmtMin(min?: number) {
  if (min === undefined) return '—'
  const h = Math.floor(min / 60)
  const m = min % 60
  return h > 0 ? `${h}h ${m.toString().padStart(2, '0')}m` : `${m}m`
}

const amenityIcon: Record<string, string> = {
  'Wi-Fi': 'wifi', 'TV LED': 'play', 'Smart TV': 'play', 'Smart TV 55"': 'play',
  'Agua caliente': 'spray', 'Frigobar': 'bolt', 'Aire acondicionado': 'bolt',
  'Jacuzzi': 'sparkle', 'Luces LED': 'bolt', 'Sonido': 'bolt', 'Minibar premium': 'crown',
}

export default function HabitacionDetalle({ params }: { params: { id: string } }) {
  const { push } = useToast()
  const room = ROOMS.find(r => r.id === params.id) ?? ROOMS[0]
  const m = roomStatusMeta[room.status]
  const occ = room.status === 'ocupada'
  const pct = occ && room.remainingMin !== undefined ? Math.max(2, 100 - (room.remainingMin / 180) * 100) : 0

  const [tab, setTab] = useState<'ocupacion' | 'limpieza'>('ocupacion')
  const [checkout, setCheckout] = useState(false)
  const [priceModal, setPriceModal] = useState(false)
  const [blockModal, setBlockModal] = useState(false)

  const statTone = room.status === 'disponible' ? 'success' : room.status === 'ocupada' ? 'danger' : room.status === 'reservada' ? 'violet' : room.status === 'limpieza' ? 'warning' : 'neutral'

  // Historial de ocupación mock
  const history = [
    { date: 'Hoy', guest: room.guest ?? 'María Torres', stay: '3 horas', amount: room.price3h, rec: 'Lucía Paredes' },
    { date: 'Ayer 22:10', guest: 'Renzo Vega', stay: 'Noche completa', amount: room.priceNight, rec: 'Jorge Ríos' },
    { date: 'Ayer 16:40', guest: 'Paola Castro', stay: '6 horas', amount: room.price6h, rec: 'Elena Soto' },
    { date: '15 Jun 21:05', guest: 'Diego Núñez', stay: '3 horas', amount: room.price3h, rec: 'Marco Díaz' },
    { date: '15 Jun 13:20', guest: 'Ana Salas', stay: '6 horas', amount: room.price6h, rec: 'Lucía Paredes' },
    { date: '14 Jun 23:50', guest: 'Carlos Mendoza', stay: 'Noche completa', amount: room.priceNight, rec: 'Jorge Ríos' },
  ]

  // Historial de limpieza mock
  const cleaning = [
    { date: 'Hoy 08:30', resp: 'Rosa Maticorena', status: 'Limpia · inspeccionada', tone: 'success' },
    { date: 'Ayer 23:15', resp: 'Juana Ccahua', status: 'Limpieza de salida', tone: 'info' },
    { date: 'Ayer 17:00', resp: 'Teresa Yupanqui', status: 'Limpia · inspeccionada', tone: 'success' },
    { date: '15 Jun 21:40', resp: 'Bertha Loayza', status: 'Inspección requerida', tone: 'warning' },
    { date: '15 Jun 13:50', resp: 'Rosa Maticorena', status: 'Limpia · inspeccionada', tone: 'success' },
  ]

  const cleanTone: Record<string, string> = {
    success: 'bg-success', info: 'bg-info', warning: 'bg-warning', danger: 'bg-danger',
  }

  const checkoutTotal = occ ? room.price3h : room.priceNight

  return (
    <div className="space-y-6">
      <Link href="/habitaciones" className="inline-flex items-center gap-1.5 text-sm font-semibold text-night-500 hover:text-night-900 transition">
        <Icon name="chevron" className="w-4 h-4 rotate-180" /> Volver al mapa
      </Link>

      <PageHeader title={`Habitación ${room.number}`} sub={`Piso ${room.floor} · ${room.type} · Hotel Aurora Surco`} icon="bed">
        <Badge tone={statTone} dot>{m.label}</Badge>
        <Link href="/reservas/nueva" className="btn-accent"><Icon name="plus" className="w-4 h-4" /> Nueva reserva</Link>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* IZQUIERDA — info principal */}
        <div className="lg:col-span-2 space-y-6">
          {/* Precios */}
          <div className="card p-5">
            <SectionTitle title="Tarifas vigentes" sub="Precios por tipo de estadía" action={<button onClick={() => setPriceModal(true)} className="btn-ghost text-sm"><Icon name="money" className="w-4 h-4" /> Editar</button>} />
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: '3 horas', value: room.price3h, icon: 'clock', tone: 'bg-accent-500' },
                { label: '6 horas', value: room.price6h, icon: 'clock', tone: 'bg-violet-500' },
                { label: 'Noche completa', value: room.priceNight, icon: 'crown', tone: 'bg-night-900' },
              ].map(p => (
                <div key={p.label} className="rounded-2xl border border-night-100 p-4 text-center">
                  <div className={`w-9 h-9 rounded-xl ${p.tone} text-white grid place-items-center mx-auto mb-2`}><Icon name={p.icon} className="w-4.5 h-4.5" /></div>
                  <div className="text-xl font-extrabold text-night-900">{money(p.value)}</div>
                  <div className="text-xs text-night-400 mt-0.5">{p.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div className="card p-5">
            <SectionTitle title="Comodidades" sub="Equipamiento de la habitación" />
            <div className="flex flex-wrap gap-2">
              {room.amenities.map(a => (
                <span key={a} className="chip bg-night-50 text-night-600">
                  <Icon name={amenityIcon[a] ?? 'star'} className="w-3.5 h-3.5 text-accent-600" /> {a}
                </span>
              ))}
            </div>
          </div>

          {/* Tabs historial */}
          <div className="card p-5">
            <div className="flex items-center gap-1 mb-4 border-b border-night-100">
              <button onClick={() => setTab('ocupacion')} className={`px-3 py-2 text-sm font-semibold border-b-2 -mb-px transition ${tab === 'ocupacion' ? 'border-night-900 text-night-900' : 'border-transparent text-night-400 hover:text-night-700'}`}>
                Historial de ocupación
              </button>
              <button onClick={() => setTab('limpieza')} className={`px-3 py-2 text-sm font-semibold border-b-2 -mb-px transition ${tab === 'limpieza' ? 'border-night-900 text-night-900' : 'border-transparent text-night-400 hover:text-night-700'}`}>
                Historial de limpieza
              </button>
            </div>

            {tab === 'ocupacion' ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs text-night-400 uppercase tracking-wide">
                      <th className="font-semibold pb-2">Fecha</th>
                      <th className="font-semibold pb-2">Huésped</th>
                      <th className="font-semibold pb-2">Estadía</th>
                      <th className="font-semibold pb-2">Monto</th>
                      <th className="font-semibold pb-2">Recepcionista</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((h, i) => (
                      <tr key={i} className="border-t border-night-50">
                        <td className="py-2.5 text-night-500">{h.date}</td>
                        <td className="py-2.5 font-medium text-night-800">{h.guest}</td>
                        <td className="py-2.5"><span className="chip bg-night-100 text-night-600">{h.stay}</span></td>
                        <td className="py-2.5 font-semibold text-night-900">{money(h.amount)}</td>
                        <td className="py-2.5 text-night-500">{h.rec}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="space-y-0">
                {cleaning.map((c, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <span className={`w-2.5 h-2.5 rounded-full ${cleanTone[c.tone]} mt-1.5`} />
                      {i < cleaning.length - 1 && <span className="w-px flex-1 bg-night-100 my-1" />}
                    </div>
                    <div className="pb-4 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-night-800">{c.status}</span>
                        <span className="text-xs text-night-400">{c.date}</span>
                      </div>
                      <span className="text-xs text-night-500 flex items-center gap-1 mt-0.5"><Icon name="user" className="w-3.5 h-3.5" /> {c.resp}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* DERECHA — panel acciones/estado */}
        <div className="space-y-6">
          {/* Estado actual */}
          <div className={`card p-5 ${m.bg} border ${m.ring}`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-night-500 uppercase tracking-wide">Estado actual</span>
              <span className={`w-2.5 h-2.5 rounded-full ${m.dot}`} />
            </div>
            <div className={`text-2xl font-extrabold mt-1 ${m.color}`}>{m.label}</div>
            {!occ && room.lastCleaning && (
              <div className="text-xs text-night-500 mt-2 flex items-center gap-1"><Icon name="spray" className="w-3.5 h-3.5" /> Última limpieza: {room.lastCleaning}</div>
            )}
          </div>

          {/* Huésped actual */}
          {occ && (
            <div className="card p-5">
              <SectionTitle title="Huésped actual" />
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-night-900 text-white grid place-items-center font-bold">
                  <Icon name="user" className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-night-900">{room.guest}</div>
                  <div className="text-xs text-night-400">DNI {room.guestDoc}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="rounded-xl bg-night-50 p-3">
                  <div className="text-xs text-night-400">Ingreso</div>
                  <div className="font-bold text-night-900">{room.occupiedSince}</div>
                </div>
                <div className="rounded-xl bg-night-50 p-3">
                  <div className="text-xs text-night-400">Salida</div>
                  <div className="font-bold text-night-900">{room.endsAt}</div>
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="text-night-500">Tiempo restante</span>
                  <span className="font-bold text-danger">{fmtMin(room.remainingMin)}</span>
                </div>
                <Progress value={pct} tone="danger" />
              </div>
            </div>
          )}

          {/* Acciones */}
          <div className="card p-5 space-y-2.5">
            <SectionTitle title="Acciones" />
            <Link href="/check-in" className="btn-primary w-full justify-center"><Icon name="bolt" className="w-4 h-4" /> Iniciar check-in</Link>
            {occ && (
              <button onClick={() => setCheckout(true)} className="btn-accent w-full justify-center"><Icon name="logout" className="w-4 h-4" /> Registrar check-out</button>
            )}
            <button onClick={() => push({ title: 'Enviada a limpieza', desc: `Hab. ${room.number} notificada al personal de limpieza`, tone: 'info' })} className="btn-outline w-full justify-center"><Icon name="spray" className="w-4 h-4" /> Enviar a limpieza</button>
            <button onClick={() => push({ title: 'Disponible', desc: `Hab. ${room.number} marcada como disponible`, tone: 'success' })} className="btn-outline w-full justify-center"><Icon name="check" className="w-4 h-4" /> Marcar disponible</button>
            <button onClick={() => setPriceModal(true)} className="btn-ghost w-full justify-center border border-night-100"><Icon name="money" className="w-4 h-4" /> Cambiar precio</button>
            <button onClick={() => setBlockModal(true)} className="btn-danger w-full justify-center"><Icon name="lock" className="w-4 h-4" /> Bloquear habitación</button>
          </div>
        </div>
      </div>

      {/* Modal check-out */}
      <Modal open={checkout} onClose={() => setCheckout(false)} title="Registrar check-out" sub={`Habitación ${room.number} · ${room.type}`} icon="logout" size="md"
        footer={<>
          <button className="btn-outline" onClick={() => setCheckout(false)}>Cancelar</button>
          <button className="btn-accent" onClick={() => { setCheckout(false); push({ title: 'Check-out registrado', desc: `Hab. ${room.number}: cobro de ${money(checkoutTotal)} confirmado y enviada a limpieza`, tone: 'success' }) }}>Confirmar y cobrar</button>
        </>}>
        <div className="space-y-3">
          <div className="rounded-xl bg-night-50 p-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-night-500">Huésped</span><span className="font-semibold text-night-900">{room.guest ?? 'Huésped'}</span></div>
            <div className="flex justify-between"><span className="text-night-500">Ingreso</span><span className="font-semibold text-night-900">{room.occupiedSince ?? '—'}</span></div>
            <div className="flex justify-between"><span className="text-night-500">Tiempo de estadía</span><span className="font-semibold text-night-900">{fmtMin(room.remainingMin ? 180 - room.remainingMin : 180)}</span></div>
            <div className="flex justify-between border-t border-night-200 pt-2"><span className="text-night-500">Total a cobrar</span><span className="font-extrabold text-night-900 text-lg">{money(checkoutTotal)}</span></div>
          </div>
          <div>
            <label className="label">Método de pago</label>
            <select className="input"><option>Efectivo</option><option>Yape</option><option>Plin</option><option>Tarjeta</option><option>Transferencia</option></select>
          </div>
        </div>
      </Modal>

      {/* Modal cambiar precio */}
      <Modal open={priceModal} onClose={() => setPriceModal(false)} title="Cambiar precios" sub={`Habitación ${room.number} · ${room.type}`} icon="money" size="md"
        footer={<>
          <button className="btn-outline" onClick={() => setPriceModal(false)}>Cancelar</button>
          <button className="btn-accent" onClick={() => { setPriceModal(false); push({ title: 'Tarifas actualizadas', desc: `Precios de Hab. ${room.number} guardados`, tone: 'success' }) }}>Guardar tarifas</button>
        </>}>
        <div className="grid grid-cols-3 gap-3">
          <div><label className="label">3 horas</label><input className="input" defaultValue={room.price3h} /></div>
          <div><label className="label">6 horas</label><input className="input" defaultValue={room.price6h} /></div>
          <div><label className="label">Noche</label><input className="input" defaultValue={room.priceNight} /></div>
        </div>
        <p className="text-xs text-night-400 mt-3">Los cambios aplican a nuevas reservas. Las estadías en curso mantienen su tarifa.</p>
      </Modal>

      {/* Modal bloquear */}
      <Modal open={blockModal} onClose={() => setBlockModal(false)} title="Bloquear habitación" sub={`Habitación ${room.number}`} icon="lock" size="sm"
        footer={<>
          <button className="btn-outline" onClick={() => setBlockModal(false)}>Cancelar</button>
          <button className="btn-danger" onClick={() => { setBlockModal(false); push({ title: 'Habitación bloqueada', desc: `Hab. ${room.number} marcada como fuera de servicio`, tone: 'warning' }) }}>Bloquear</button>
        </>}>
        <p className="text-sm text-night-600">La habitación quedará <span className="font-semibold">fuera de servicio</span> y no aparecerá disponible para reservas hasta que la reactives.</p>
        <div className="mt-3">
          <label className="label">Motivo</label>
          <select className="input"><option>Mantenimiento</option><option>Reparación</option><option>Fumigación</option><option>Otro</option></select>
        </div>
      </Modal>
    </div>
  )
}
