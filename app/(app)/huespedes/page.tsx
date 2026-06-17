'use client'
import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import { Icon } from '@/components/Icon'
import { Badge, EmptyState, PageHeader, StatCard } from '@/components/ui'
import { Modal } from '@/components/Modal'
import { useToast } from '@/components/Toast'
import { GUESTS } from '@/lib/data'

const docTone: Record<string, any> = { DNI: 'accent', CE: 'violet', Pasaporte: 'warning' }

export default function HuespedesPage() {
  const { push } = useToast()
  const [q, setQ] = useState('')
  const [nat, setNat] = useState('Todas')
  const [doc, setDoc] = useState('Todos')
  const [exportOpen, setExportOpen] = useState(false)
  const [newOpen, setNewOpen] = useState(false)

  const nationalities = useMemo(() => ['Todas', ...Array.from(new Set(GUESTS.map(g => g.nationality)))], [])
  const docTypes = ['Todos', 'DNI', 'CE', 'Pasaporte']

  const filtered = useMemo(() => GUESTS.filter(g => {
    const t = q.toLowerCase()
    const okQ = !t || g.name.toLowerCase().includes(t) || g.doc.includes(t)
    const okN = nat === 'Todas' || g.nationality === nat
    const okD = doc === 'Todos' || g.docType === doc
    return okQ && okN && okD
  }), [q, nat, doc])

  const total = GUESTS.length
  const peruanos = GUESTS.filter(g => g.nationality === 'Peruana').length
  const pctPeru = Math.round((peruanos / total) * 100)
  const frecuentes = GUESTS.filter(g => g.visits > 4).length
  const visitasMes = GUESTS.reduce((s, g) => s + g.visits, 0)

  return (
    <div className="space-y-6">
      <PageHeader title="Registro de huéspedes" sub="Cumplimiento legal · libro de huéspedes (Perú)" icon="users">
        <button onClick={() => push({ title: 'Exportación iniciada', desc: 'Planilla legal lista para descargar', tone: 'info' })} className="btn-outline">
          <Icon name="download" className="w-4 h-4" /> Exportar
        </button>
        <button onClick={() => setNewOpen(true)} className="btn-primary"><Icon name="plus" className="w-4 h-4" /> Nuevo huésped</button>
      </PageHeader>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Huéspedes registrados" value={total} icon="users" tone="night" sub="Base histórica" />
        <StatCard label="Visitas del mes" value={visitasMes} icon="calendar" tone="accent" trend={{ dir: 'up', value: '9%' }} />
        <StatCard label="Peruanos / Extranjeros" value={`${pctPeru}% / ${100 - pctPeru}%`} icon="pin" tone="violet" sub={`${peruanos} nacionales`} />
        <StatCard label="Huéspedes frecuentes" value={frecuentes} icon="crown" tone="success" sub="Más de 4 visitas" />
      </div>

      {/* Filtros */}
      <div className="card p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="lg:col-span-2 relative">
            <Icon name="search" className="w-4 h-4 text-night-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input value={q} onChange={e => setQ(e.target.value)} className="input pl-10" placeholder="Buscar por nombre o documento…" />
          </div>
          <select value={nat} onChange={e => setNat(e.target.value)} className="input">
            {nationalities.map(n => <option key={n}>{n}</option>)}
          </select>
          <select value={doc} onChange={e => setDoc(e.target.value)} className="input">
            {docTypes.map(d => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-night-100">
          <span className="text-sm text-night-500">{filtered.length} de {total} huéspedes</span>
          <button onClick={() => setExportOpen(true)} className="btn-accent text-sm"><Icon name="sheet" className="w-4 h-4" /> Exportación visual</button>
        </div>
      </div>

      {/* Tabla */}
      <div className="card p-5">
        {filtered.length === 0 ? (
          <EmptyState icon="filter" title="Sin resultados" sub="Ajusta la búsqueda o los filtros para encontrar huéspedes."
            action={<button onClick={() => { setQ(''); setNat('Todas'); setDoc('Todos') }} className="btn-outline text-sm">Limpiar filtros</button>} />
        ) : (
          <div className="overflow-x-auto -mx-2">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-night-400 uppercase tracking-wide">
                  <th className="font-semibold px-2 pb-3">Huésped</th>
                  <th className="font-semibold px-2 pb-3">Documento</th>
                  <th className="font-semibold px-2 pb-3">Nacionalidad</th>
                  <th className="font-semibold px-2 pb-3">Primera visita</th>
                  <th className="font-semibold px-2 pb-3">Hab.</th>
                  <th className="font-semibold px-2 pb-3">Estadía</th>
                  <th className="font-semibold px-2 pb-3">Pago</th>
                  <th className="font-semibold px-2 pb-3">Visitas</th>
                  <th className="font-semibold px-2 pb-3"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(g => (
                  <tr key={g.id} className="border-t border-night-50 hover:bg-night-50/60 transition group">
                    <td className="px-2 py-3">
                      <Link href={`/huespedes/${g.id}`} className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-full bg-night-900 text-white grid place-items-center text-xs font-bold shrink-0">
                          {g.name.split(' ').slice(0, 2).map(p => p[0]).join('')}
                        </span>
                        <span className="font-semibold text-night-900 group-hover:text-accent-600 transition">{g.name}</span>
                      </Link>
                    </td>
                    <td className="px-2 py-3">
                      <div className="flex items-center gap-2">
                        <Badge tone={docTone[g.docType]}>{g.docType}</Badge>
                        <span className="text-night-600 font-medium">{g.doc}</span>
                      </div>
                    </td>
                    <td className="px-2 py-3 text-night-600">{g.nationality}</td>
                    <td className="px-2 py-3 text-night-500">{g.firstVisit}</td>
                    <td className="px-2 py-3"><span className="chip bg-night-100 text-night-700">{g.lastRoom}</span></td>
                    <td className="px-2 py-3 text-night-500">{g.lastStay}</td>
                    <td className="px-2 py-3 text-night-600">{g.lastMethod}</td>
                    <td className="px-2 py-3">
                      <span className="inline-flex items-center gap-1 font-semibold text-night-900">
                        {g.visits > 4 && <Icon name="crown" className="w-3.5 h-3.5 text-warning" />}{g.visits}
                      </span>
                    </td>
                    <td className="px-2 py-3 text-right">
                      <Link href={`/huespedes/${g.id}`} className="text-night-300 hover:text-accent-600"><Icon name="chevron" className="w-4 h-4" /></Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal exportación legal */}
      <Modal open={exportOpen} onClose={() => setExportOpen(false)} title="Planilla legal de huéspedes" sub="Vista previa del libro de registro" icon="sheet" size="xl"
        footer={<>
          <button className="btn-outline" onClick={() => setExportOpen(false)}>Cerrar</button>
          <button className="btn-ghost" onClick={() => push({ title: 'Excel generado', desc: 'libro-huespedes.xlsx descargado', tone: 'success' })}><Icon name="sheet" className="w-4 h-4" /> Excel</button>
          <button className="btn-accent" onClick={() => push({ title: 'PDF generado', desc: 'libro-huespedes.pdf descargado', tone: 'success' })}><Icon name="download" className="w-4 h-4" /> PDF</button>
        </>}>
        <div className="rounded-xl border border-night-200 overflow-hidden">
          <div className="bg-night-gradient text-white p-4">
            <p className="text-xs text-white/60 uppercase tracking-wider">Hotel Aurora — Sede Surco · RUC 20512345678</p>
            <p className="font-bold mt-0.5">Libro de Registro de Huéspedes · Junio 2026</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="bg-night-50 text-night-500 uppercase">
                <tr>
                  <th className="px-3 py-2 text-left font-semibold">Apellidos y nombres</th>
                  <th className="px-3 py-2 text-left font-semibold">Tipo doc.</th>
                  <th className="px-3 py-2 text-left font-semibold">N° documento</th>
                  <th className="px-3 py-2 text-left font-semibold">Nacionalidad</th>
                  <th className="px-3 py-2 text-left font-semibold">Ingreso</th>
                  <th className="px-3 py-2 text-left font-semibold">Hab.</th>
                </tr>
              </thead>
              <tbody>
                {GUESTS.slice(0, 10).map(g => (
                  <tr key={g.id} className="border-t border-night-100">
                    <td className="px-3 py-2 font-medium text-night-800">{g.name}</td>
                    <td className="px-3 py-2 text-night-600">{g.docType}</td>
                    <td className="px-3 py-2 text-night-600">{g.doc}</td>
                    <td className="px-3 py-2 text-night-600">{g.nationality}</td>
                    <td className="px-3 py-2 text-night-600">{g.firstVisit}</td>
                    <td className="px-3 py-2 text-night-600">{g.lastRoom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-night-50/60 px-3 py-2 text-[11px] text-night-400 border-t border-night-100">
            Documento generado por EstelaOS · cumple con el registro de huéspedes exigido por la normativa peruana.
          </div>
        </div>
      </Modal>

      {/* Modal nuevo huésped */}
      <Modal open={newOpen} onClose={() => setNewOpen(false)} title="Nuevo huésped" sub="Registra los datos legales del huésped" icon="user"
        footer={<>
          <button className="btn-outline" onClick={() => setNewOpen(false)}>Cancelar</button>
          <Link href="/captura" className="btn-ghost"><Icon name="camera" className="w-4 h-4" /> Capturar con IA</Link>
          <button className="btn-accent" onClick={() => { setNewOpen(false); push({ title: 'Huésped registrado', desc: 'Agregado al libro de huéspedes', tone: 'success' }) }}>Guardar</button>
        </>}>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2"><label className="label">Nombre completo</label><input className="input" placeholder="Apellidos y nombres" /></div>
          <div><label className="label">Tipo de documento</label><select className="input"><option>DNI</option><option>CE</option><option>Pasaporte</option></select></div>
          <div><label className="label">N° de documento</label><input className="input" placeholder="46582013" /></div>
          <div><label className="label">Nacionalidad</label><input className="input" defaultValue="Peruana" /></div>
          <div><label className="label">Fecha de nacimiento</label><input className="input" placeholder="dd/mm/aaaa" /></div>
        </div>
        <div className="mt-4 rounded-xl bg-accent-500/5 border border-accent-500/15 p-3 flex items-center gap-2.5 text-sm text-night-600">
          <Icon name="sparkle" className="w-4 h-4 text-accent-500 shrink-0" /> Tip: usa <span className="font-semibold text-accent-600">Capturar con IA</span> para llenar estos campos automáticamente.
        </div>
      </Modal>
    </div>
  )
}
