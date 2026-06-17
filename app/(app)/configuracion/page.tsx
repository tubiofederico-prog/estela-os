'use client'
import React, { useState } from 'react'
import { Icon } from '@/components/Icon'
import { SectionTitle, Badge, PageHeader } from '@/components/ui'
import { Modal } from '@/components/Modal'
import { useToast } from '@/components/Toast'
import { HOTEL, ROLES, roomStatusMeta, RoomStatus } from '@/lib/data'

const TABS = [
  { id: 'hotel', label: 'Hotel', icon: 'grid' },
  { id: 'tarifas', label: 'Tarifas', icon: 'money' },
  { id: 'usuarios', label: 'Usuarios', icon: 'users' },
  { id: 'estados', label: 'Estados', icon: 'bed' },
  { id: 'reglas', label: 'Reglas de reserva', icon: 'lock' },
]

const PAY_METHODS = ['Efectivo', 'Yape', 'Plin', 'Tarjeta', 'Transferencia']

const TARIFAS_INIT = [
  { type: 'Simple', p3: 35, p6: 55, pn: 90 },
  { type: 'Doble', p3: 45, p6: 70, pn: 120 },
  { type: 'Suite', p3: 60, p6: 95, pn: 160 },
  { type: 'Jacuzzi', p3: 80, p6: 130, pn: 220 },
  { type: 'VIP', p3: 110, p6: 180, pn: 300 },
]

const USERS_INIT = [
  { name: 'Roberto Quispe', role: 'Dueño', initials: 'RQ', active: true },
  { name: 'Carla Quispe', role: 'Administrador', initials: 'CQ', active: true },
  { name: 'Lucía Paredes', role: 'Recepcionista', initials: 'LP', active: true },
  { name: 'Marco Díaz', role: 'Recepcionista', initials: 'MD', active: true },
  { name: 'Jorge Ríos', role: 'Recepcionista', initials: 'JR', active: false },
  { name: 'Rosa Maticorena', role: 'Limpieza', initials: 'RM', active: true },
  { name: 'Juana Ccahua', role: 'Limpieza', initials: 'JC', active: true },
]

const REGLAS_INIT = [
  { id: 'r1', t: 'Requiere pago anticipado', d: 'El huésped debe pagar antes de hacer el check-in.', on: true },
  { id: 'r2', t: 'Permitir reservas sin documento', d: 'Se puede registrar una estadía sin DNI ni carné de extranjería.', on: false },
  { id: 'r3', t: 'Tiempo de gracia check-out 15 min', d: 'Tolerancia antes de cobrar tiempo adicional al huésped.', on: true },
  { id: 'r4', t: 'Auto-enviar a limpieza tras check-out', d: 'La habitación pasa automáticamente a estado "En limpieza".', on: true },
  { id: 'r5', t: 'Bloquear tarifas por debajo del mínimo', d: 'Evita que recepción cobre menos de la tarifa configurada.', on: true },
]

function Toggle({ on, onClick, tone = 'success' }: { on: boolean; onClick: () => void; tone?: string }) {
  const bg = on ? (tone === 'success' ? 'bg-success' : tone === 'accent' ? 'bg-accent-500' : 'bg-night-900') : 'bg-night-200'
  return (
    <button onClick={onClick} className={`w-12 h-7 rounded-full p-1 transition shrink-0 ${bg}`}>
      <span className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${on ? 'translate-x-5' : ''}`} />
    </button>
  )
}

export default function ConfiguracionPage() {
  const { push } = useToast()
  const [tab, setTab] = useState('hotel')

  const [pays, setPays] = useState<string[]>(['Efectivo', 'Yape', 'Plin', 'Tarjeta'])
  const [tarifas, setTarifas] = useState(TARIFAS_INIT)
  const [users, setUsers] = useState(USERS_INIT)
  const [estados, setEstados] = useState<Record<RoomStatus, boolean>>({
    disponible: true, ocupada: true, reservada: true, limpieza: true, fuera_servicio: true,
  })
  const [reglas, setReglas] = useState(REGLAS_INIT)
  const [addUser, setAddUser] = useState(false)

  const saved = (what: string) => push({ title: 'Cambios guardados', desc: `${what} actualizado correctamente`, tone: 'success' })

  const roleTone: Record<string, any> = {
    'Dueño': 'accent', 'Administrador': 'violet', 'Recepcionista': 'info', 'Limpieza': 'warning',
  }

  const setTarifa = (i: number, key: 'p3' | 'p6' | 'pn', v: number) =>
    setTarifas(prev => prev.map((t, idx) => idx === i ? { ...t, [key]: v } : t))

  return (
    <div className="space-y-6">
      <PageHeader icon="settings" title="Configuración" sub="Administra tu hotel, tarifas, usuarios y reglas operativas" />

      {/* Tabs */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {TABS.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`btn shrink-0 ${tab === t.id ? 'bg-night-900 text-white' : 'btn-ghost text-night-600'}`}
          >
            <Icon name={t.icon} className="w-4 h-4" /> {t.label}
          </button>
        ))}
      </div>

      {/* TAB Hotel */}
      {tab === 'hotel' && (
        <div className="card p-6 space-y-5">
          <SectionTitle title="Datos del hotel" sub="Información general de la sede" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label className="label">Nombre del hotel</label><input className="input" defaultValue={HOTEL.name} /></div>
            <div><label className="label">RUC</label><input className="input" defaultValue={HOTEL.ruc} /></div>
            <div className="md:col-span-2"><label className="label">Dirección</label><input className="input" defaultValue={HOTEL.address} /></div>
            <div><label className="label">Cantidad de habitaciones</label><input className="input" type="number" defaultValue={HOTEL.rooms} /></div>
            <div><label className="label">Número de pisos</label><input className="input" type="number" defaultValue={HOTEL.floors} /></div>
          </div>
          <div>
            <label className="label">Métodos de pago aceptados</label>
            <div className="flex flex-wrap gap-2">
              {PAY_METHODS.map(m => {
                const on = pays.includes(m)
                return (
                  <button
                    key={m}
                    onClick={() => setPays(p => on ? p.filter(x => x !== m) : [...p, m])}
                    className={`chip transition ${on ? 'bg-accent-500 text-white' : 'bg-night-100 text-night-600 hover:bg-night-200'}`}
                  >
                    {on && <Icon name="check" className="w-3 h-3" />} {m}
                  </button>
                )
              })}
            </div>
          </div>
          <div className="flex justify-end pt-2 border-t border-night-100">
            <button className="btn-accent" onClick={() => saved('Datos del hotel')}><Icon name="check" className="w-4 h-4" /> Guardar cambios</button>
          </div>
        </div>
      )}

      {/* TAB Tarifas */}
      {tab === 'tarifas' && (
        <div className="card p-6 space-y-5">
          <SectionTitle title="Tarifas por tipo de habitación" sub="Precios en soles (S/) según duración de la estadía" />
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-night-400 uppercase tracking-wide">
                  <th className="font-semibold px-2 pb-3">Tipo</th>
                  <th className="font-semibold px-2 pb-3">3 horas</th>
                  <th className="font-semibold px-2 pb-3">6 horas</th>
                  <th className="font-semibold px-2 pb-3">Noche completa</th>
                </tr>
              </thead>
              <tbody>
                {tarifas.map((t, i) => (
                  <tr key={t.type} className="border-t border-night-50">
                    <td className="px-2 py-3 font-semibold text-night-900">{t.type}</td>
                    {(['p3', 'p6', 'pn'] as const).map(k => (
                      <td key={k} className="px-2 py-3">
                        <div className="flex items-center gap-1.5">
                          <span className="text-night-400 text-sm">S/</span>
                          <input
                            type="number"
                            className="input w-24 py-1.5"
                            value={t[k]}
                            onChange={e => setTarifa(i, k, Number(e.target.value))}
                          />
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex justify-end pt-2 border-t border-night-100">
            <button className="btn-accent" onClick={() => saved('Tarifas')}><Icon name="check" className="w-4 h-4" /> Guardar tarifas</button>
          </div>
        </div>
      )}

      {/* TAB Usuarios */}
      {tab === 'usuarios' && (
        <div className="card p-6 space-y-4">
          <SectionTitle title="Usuarios y roles" sub="Gestiona el acceso del personal al sistema"
            action={<button className="btn-accent text-sm" onClick={() => setAddUser(true)}><Icon name="plus" className="w-4 h-4" /> Agregar usuario</button>} />
          <div className="space-y-2">
            {users.map((u, i) => (
              <div key={i} className="flex items-center gap-3.5 p-3.5 rounded-2xl border border-night-100 hover:bg-night-50/60 transition">
                <div className="w-10 h-10 rounded-full bg-night-900 text-white grid place-items-center font-bold text-sm shrink-0">{u.initials}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-night-900">{u.name}</div>
                  <Badge tone={roleTone[u.role]} dot>{u.role}</Badge>
                </div>
                <Badge tone={u.active ? 'success' : 'neutral'} dot>{u.active ? 'Activo' : 'Inactivo'}</Badge>
                <Toggle on={u.active} onClick={() => setUsers(prev => prev.map((x, idx) => idx === i ? { ...x, active: !x.active } : x))} />
                <button
                  className="btn-ghost px-2.5"
                  onClick={() => push({ title: 'Editar usuario', desc: `Abriendo ficha de ${u.name}`, tone: 'info' })}
                >
                  <Icon name="settings" className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB Estados */}
      {tab === 'estados' && (
        <div className="card p-6 space-y-4">
          <SectionTitle title="Estados de habitación" sub="Activa o desactiva los estados disponibles y revisa su color" />
          <div className="space-y-2">
            {(Object.keys(roomStatusMeta) as RoomStatus[]).map(s => {
              const m = roomStatusMeta[s]
              return (
                <div key={s} className="flex items-center gap-3.5 p-3.5 rounded-2xl border border-night-100">
                  <span className={`w-10 h-10 rounded-xl ${m.bg} border ${m.ring} grid place-items-center shrink-0`}>
                    <span className={`w-3 h-3 rounded-full ${m.dot}`} />
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className={`font-semibold ${m.color}`}>{m.label}</div>
                    <div className="text-xs text-night-400">Color de tablero: <span className="font-mono">{m.dot.replace('bg-', '')}</span></div>
                  </div>
                  <Badge tone={estados[s] ? 'success' : 'neutral'} dot>{estados[s] ? 'Visible' : 'Oculto'}</Badge>
                  <Toggle on={estados[s]} onClick={() => setEstados(prev => ({ ...prev, [s]: !prev[s] }))} />
                </div>
              )
            })}
          </div>
          <div className="flex justify-end pt-2 border-t border-night-100">
            <button className="btn-accent" onClick={() => saved('Estados de habitación')}><Icon name="check" className="w-4 h-4" /> Guardar</button>
          </div>
        </div>
      )}

      {/* TAB Reglas */}
      {tab === 'reglas' && (
        <div className="card p-6 space-y-4">
          <SectionTitle title="Reglas de reserva" sub="Define el comportamiento del sistema en recepción" />
          <div className="space-y-2">
            {reglas.map(r => (
              <div key={r.id} className="flex items-start gap-4 p-4 rounded-2xl border border-night-100">
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-night-900">{r.t}</div>
                  <div className="text-sm text-night-400 mt-0.5 leading-snug">{r.d}</div>
                </div>
                <Toggle on={r.on} tone="accent" onClick={() => setReglas(prev => prev.map(x => x.id === r.id ? { ...x, on: !x.on } : x))} />
              </div>
            ))}
          </div>
          <div className="flex justify-end pt-2 border-t border-night-100">
            <button className="btn-accent" onClick={() => saved('Reglas de reserva')}><Icon name="check" className="w-4 h-4" /> Guardar reglas</button>
          </div>
        </div>
      )}

      {/* Modal agregar usuario */}
      <Modal
        open={addUser}
        onClose={() => setAddUser(false)}
        title="Agregar usuario"
        sub="Crea un acceso para tu personal"
        icon="user"
        footer={<>
          <button className="btn-outline" onClick={() => setAddUser(false)}>Cancelar</button>
          <button
            className="btn-accent"
            onClick={() => { setAddUser(false); push({ title: 'Usuario creado', desc: 'Se envió la invitación de acceso', tone: 'success' }) }}
          >
            <Icon name="check" className="w-4 h-4" /> Crear usuario
          </button>
        </>}
      >
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2"><label className="label">Nombre completo</label><input className="input" placeholder="Nombre y apellido" /></div>
          <div><label className="label">Documento (DNI)</label><input className="input" placeholder="46500000" /></div>
          <div><label className="label">Teléfono</label><input className="input" placeholder="9XX XXX XXX" /></div>
          <div className="col-span-2">
            <label className="label">Rol</label>
            <select className="input">{ROLES.map(r => <option key={r}>{r}</option>)}</select>
          </div>
        </div>
      </Modal>
    </div>
  )
}
