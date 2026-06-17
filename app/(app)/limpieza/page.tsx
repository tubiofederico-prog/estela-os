'use client'
import React, { useState, useMemo } from 'react'
import { Icon } from '@/components/Icon'
import { StatCard, Badge, SectionTitle, PageHeader, EmptyState } from '@/components/ui'
import { Modal } from '@/components/Modal'
import { useToast } from '@/components/Toast'
import { CLEANING, cleaningStatusMeta, CleaningTask } from '@/lib/data'

const CLEANERS = ['Rosa Maticorena', 'Juana Ccahua', 'Teresa Yupanqui', 'Bertha Loayza']
const STATUSES: CleaningTask['status'][] = ['Pendiente', 'En proceso', 'Limpia', 'Inspección requerida']

const priorityTone: Record<string, any> = { Alta: 'danger', Media: 'warning', Baja: 'neutral' }
const typeTone: Record<string, any> = { Salida: 'violet', Rutina: 'info', Mantenimiento: 'warning' }

const columnMeta: Record<CleaningTask['status'], { icon: string; dot: string }> = {
  'Pendiente': { icon: 'clock', dot: 'bg-warning' },
  'En proceso': { icon: 'spray', dot: 'bg-info' },
  'Limpia': { icon: 'check', dot: 'bg-success' },
  'Inspección requerida': { icon: 'alert', dot: 'bg-danger' },
}

const HISTORY = [
  { room: '103', assignee: 'Rosa Maticorena', when: 'Hoy 13:20', status: 'Limpia' },
  { room: '208', assignee: 'Juana Ccahua', when: 'Hoy 12:05', status: 'Limpia' },
  { room: '401', assignee: 'Teresa Yupanqui', when: 'Hoy 11:40', status: 'Inspección requerida' },
  { room: '105', assignee: 'Bertha Loayza', when: 'Hoy 10:50', status: 'Limpia' },
  { room: '302', assignee: 'Rosa Maticorena', when: 'Hoy 09:30', status: 'Limpia' },
  { room: '206', assignee: 'Juana Ccahua', when: 'Ayer 22:40', status: 'Limpia' },
  { room: '404', assignee: 'Teresa Yupanqui', when: 'Ayer 21:15', status: 'Inspección requerida' },
]

export default function LimpiezaPage() {
  const { push } = useToast()
  const [tasks, setTasks] = useState<CleaningTask[]>(() => CLEANING.map(t => ({ ...t })))
  const [floorFilter, setFloorFilter] = useState<number | 'all'>('all')
  const [prioFilter, setPrioFilter] = useState<string>('all')
  const [assignTask, setAssignTask] = useState<CleaningTask | null>(null)

  const floors = useMemo(() => Array.from(new Set(CLEANING.map(t => t.floor))).sort(), [])

  const filtered = tasks.filter(t =>
    (floorFilter === 'all' || t.floor === floorFilter) &&
    (prioFilter === 'all' || t.priority === prioFilter)
  )

  const count = (s: CleaningTask['status']) => tasks.filter(t => t.status === s).length

  const changeStatus = (id: string, status: CleaningTask['status'], roomNumber: string) => {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, status } : t)))
    if (status === 'Limpia') push({ title: `Hab. ${roomNumber} disponible`, desc: 'Marcada como limpia y lista para vender', tone: 'success' })
    else if (status === 'En proceso') push({ title: `Limpieza iniciada`, desc: `Hab. ${roomNumber} en proceso`, tone: 'info' })
    else if (status === 'Inspección requerida') push({ title: `Enviada a inspección`, desc: `Hab. ${roomNumber} requiere revisión`, tone: 'warning' })
  }

  const assignTo = (cleaner: string) => {
    if (!assignTask) return
    setTasks(prev => prev.map(t => (t.id === assignTask.id ? { ...t, assignee: cleaner } : t)))
    push({ title: 'Responsable asignado', desc: `${cleaner} → Hab. ${assignTask.room}`, tone: 'success' })
    setAssignTask(null)
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Limpieza" sub="Gestión y seguimiento del personal de limpieza" icon="spray">
        <button className="btn-outline" onClick={() => push({ title: 'Tablero actualizado', desc: 'Estados sincronizados', tone: 'info' })}>
          <Icon name="refresh" className="w-4 h-4" /> Actualizar
        </button>
      </PageHeader>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Pendientes" value={count('Pendiente')} icon="clock" tone="warning" sub="Por iniciar" />
        <StatCard label="En proceso" value={count('En proceso')} icon="spray" tone="accent" sub="Limpiando ahora" />
        <StatCard label="Limpias hoy" value={count('Limpia') + 5} icon="check" tone="success" trend={{ dir: 'up', value: '6' }} />
        <StatCard label="Inspección requerida" value={count('Inspección requerida')} icon="alert" tone="danger" sub="Requieren revisión" />
      </div>

      {/* Filtros */}
      <div className="card p-4 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-sm text-night-500 font-semibold">
          <Icon name="filter" className="w-4 h-4" /> Filtrar
        </div>
        <div className="flex items-center gap-1.5">
          <button onClick={() => setFloorFilter('all')} className={`chip ${floorFilter === 'all' ? 'bg-night-900 text-white' : 'bg-night-100 text-night-600'}`}>Todos los pisos</button>
          {floors.map(f => (
            <button key={f} onClick={() => setFloorFilter(f)} className={`chip ${floorFilter === f ? 'bg-night-900 text-white' : 'bg-night-100 text-night-600'}`}>Piso {f}</button>
          ))}
        </div>
        <div className="w-px h-5 bg-night-200 hidden sm:block" />
        <div className="flex items-center gap-1.5">
          {['all', 'Alta', 'Media', 'Baja'].map(p => (
            <button key={p} onClick={() => setPrioFilter(p)} className={`chip ${prioFilter === p ? 'bg-accent-500 text-white' : 'bg-night-100 text-night-600'}`}>{p === 'all' ? 'Toda prioridad' : p}</button>
          ))}
        </div>
      </div>

      {/* Kanban */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {STATUSES.map(status => {
          const cm = columnMeta[status]
          const items = filtered.filter(t => t.status === status)
          return (
            <div key={status} className="card p-4 bg-night-50/40">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${cm.dot}`} />
                  <h3 className="font-bold text-night-900 text-sm">{status}</h3>
                </div>
                <span className="chip bg-white text-night-500 shadow-card">{items.length}</span>
              </div>
              <div className="space-y-3">
                {items.length === 0 && (
                  <div className="text-xs text-night-400 text-center py-6 border border-dashed border-night-200 rounded-xl">Sin tareas</div>
                )}
                {items.map(t => (
                  <div key={t.id} className="bg-white rounded-2xl border border-night-100 p-3.5 shadow-card">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-extrabold text-night-900 text-lg leading-none">Hab. {t.room}</div>
                        <div className="text-xs text-night-400 mt-1">Piso {t.floor} · {t.requestedAt}</div>
                      </div>
                      <Badge tone={priorityTone[t.priority]} dot>{t.priority}</Badge>
                    </div>
                    <div className="flex items-center gap-1.5 mt-2.5">
                      <Badge tone={typeTone[t.type]}>{t.type}</Badge>
                    </div>
                    <button onClick={() => setAssignTask(t)} className="mt-3 w-full flex items-center gap-2 text-left rounded-xl bg-night-50 hover:bg-night-100 transition px-2.5 py-2">
                      <div className="w-6 h-6 rounded-full bg-night-900 text-white grid place-items-center text-[10px] font-bold shrink-0">
                        {t.assignee.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-xs font-semibold text-night-700 truncate flex-1">{t.assignee}</span>
                      <Icon name="chevronDown" className="w-3.5 h-3.5 text-night-400" />
                    </button>
                    <div className="flex items-center gap-1.5 mt-3">
                      {status === 'Pendiente' && (
                        <button onClick={() => changeStatus(t.id, 'En proceso', t.room)} className="btn btn-ghost flex-1 text-xs py-1.5 bg-info/10 text-info hover:bg-info/20">
                          <Icon name="play" className="w-3.5 h-3.5" /> Iniciar
                        </button>
                      )}
                      {status === 'En proceso' && (
                        <button onClick={() => changeStatus(t.id, 'Inspección requerida', t.room)} className="btn btn-ghost flex-1 text-xs py-1.5 bg-night-100 text-night-600 hover:bg-night-200">
                          <Icon name="search" className="w-3.5 h-3.5" /> Inspección
                        </button>
                      )}
                      {status !== 'Limpia' && (
                        <button onClick={() => changeStatus(t.id, 'Limpia', t.room)} className="btn flex-1 text-xs py-1.5 bg-success text-white hover:opacity-90">
                          <Icon name="check" className="w-3.5 h-3.5" /> Limpia
                        </button>
                      )}
                      {status === 'Limpia' && (
                        <span className="flex-1 text-xs font-semibold text-success flex items-center justify-center gap-1 py-1.5">
                          <Icon name="check" className="w-3.5 h-3.5" /> Lista para vender
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {/* Historial */}
      <div className="card p-5">
        <SectionTitle title="Historial de limpieza" sub="Últimos registros por habitación"
          action={<Badge tone="neutral">{HISTORY.length} registros</Badge>} />
        <div className="overflow-x-auto -mx-2">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-night-400 uppercase tracking-wide">
                <th className="font-semibold px-2 pb-2">Habitación</th>
                <th className="font-semibold px-2 pb-2">Responsable</th>
                <th className="font-semibold px-2 pb-2">Fecha / Hora</th>
                <th className="font-semibold px-2 pb-2">Estado</th>
              </tr>
            </thead>
            <tbody>
              {HISTORY.map((h, i) => {
                const m = cleaningStatusMeta[h.status as CleaningTask['status']]
                return (
                  <tr key={i} className="border-t border-night-50 hover:bg-night-50/60 transition">
                    <td className="px-2 py-3 font-semibold text-night-900">Hab. {h.room}</td>
                    <td className="px-2 py-3 text-night-700">{h.assignee}</td>
                    <td className="px-2 py-3 text-night-500">{h.when}</td>
                    <td className="px-2 py-3"><span className={`chip ${m.bg} ${m.color}`}><span className="w-1.5 h-1.5 rounded-full bg-current" />{h.status}</span></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal asignación */}
      <Modal open={!!assignTask} onClose={() => setAssignTask(null)} title={`Asignar responsable`} sub={assignTask ? `Hab. ${assignTask.room} · Piso ${assignTask.floor}` : ''} icon="user">
        <div className="space-y-2">
          {CLEANERS.map(c => (
            <button key={c} onClick={() => assignTo(c)} className={`w-full flex items-center gap-3 rounded-xl border p-3 transition text-left ${assignTask?.assignee === c ? 'border-accent-500 bg-accent-500/5' : 'border-night-100 hover:bg-night-50'}`}>
              <div className="w-9 h-9 rounded-full bg-night-900 text-white grid place-items-center text-xs font-bold">{c.split(' ').map(n => n[0]).join('')}</div>
              <span className="font-semibold text-night-800 flex-1">{c}</span>
              {assignTask?.assignee === c && <Icon name="check" className="w-5 h-5 text-accent-600" />}
            </button>
          ))}
        </div>
      </Modal>
    </div>
  )
}
