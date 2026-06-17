'use client'
import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Icon } from '@/components/Icon'
import { Badge, PageHeader, Progress, Spinner } from '@/components/ui'
import { useToast } from '@/components/Toast'

type Phase = 'idle' | 'capturando' | 'analizando' | 'extraido' | 'validado'

const ANALYSIS_STEPS = ['Detectando bordes', 'Leyendo texto', 'Validando MRZ', 'Cotejando RENIEC']

const FIELDS = [
  { key: 'nombre', label: 'Nombre completo', value: 'JULIO CÉSAR RAMÍREZ SOTO', conf: 99, icon: 'user' },
  { key: 'doc', label: 'N° de documento', value: '46582013', conf: 98, icon: 'doc' },
  { key: 'birth', label: 'Fecha de nacimiento', value: '14/03/1989', conf: 97, icon: 'calendar' },
  { key: 'nationality', label: 'Nacionalidad', value: 'Peruana', conf: 99, icon: 'pin' },
  { key: 'sex', label: 'Sexo', value: 'Masculino', conf: 96, icon: 'user' },
  { key: 'vigencia', label: 'Vigencia', value: '20/08/2031', conf: 94, icon: 'shield' },
]

export default function CapturaPage() {
  const { push } = useToast()
  const [phase, setPhase] = useState<Phase>('idle')
  const [progress, setProgress] = useState(0)
  const [stepIdx, setStepIdx] = useState(0)
  const [editing, setEditing] = useState(false)
  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries(FIELDS.map(f => [f.key, f.value]))
  )
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current = [] }
  useEffect(() => () => clearTimers(), [])

  const reset = () => {
    clearTimers()
    setPhase('idle'); setProgress(0); setStepIdx(0); setEditing(false)
    setValues(Object.fromEntries(FIELDS.map(f => [f.key, f.value])))
  }

  const startCapture = () => {
    clearTimers()
    setEditing(false)
    setPhase('capturando'); setProgress(0); setStepIdx(0)
    timers.current.push(setTimeout(() => {
      setPhase('analizando')
      // progress + steps
      let p = 0
      const tick = () => {
        p += 4 + Math.random() * 5
        if (p >= 100) {
          setProgress(100)
          timers.current.push(setTimeout(() => setPhase('extraido'), 400))
          return
        }
        setProgress(Math.round(p))
        setStepIdx(Math.min(ANALYSIS_STEPS.length - 1, Math.floor((p / 100) * ANALYSIS_STEPS.length)))
        timers.current.push(setTimeout(tick, 180))
      }
      tick()
    }, 1100))
  }

  const confirm = () => {
    setPhase('validado'); setEditing(false)
    push({ title: 'Datos validados', desc: 'Documento verificado y listo para el registro de huésped', tone: 'success' })
  }

  const phaseMeta: Record<Phase, { label: string; tone: any }> = {
    idle: { label: 'Listo para capturar', tone: 'neutral' },
    capturando: { label: 'Capturando…', tone: 'info' },
    analizando: { label: 'Analizando documento…', tone: 'violet' },
    extraido: { label: 'Datos detectados', tone: 'accent' },
    validado: { label: 'Validación completada', tone: 'success' },
  }

  const showDoc = phase !== 'idle'
  const showData = phase === 'extraido' || phase === 'validado'

  return (
    <div className="space-y-6">
      <PageHeader title="Captura de documento con IA" sub="Lectura inteligente de DNI / CE · OCR + verificación" icon="camera">
        <Badge tone={phaseMeta[phase].tone} dot>{phaseMeta[phase].label}</Badge>
        <Link href="/huespedes" className="btn-outline"><Icon name="users" className="w-4 h-4" /> Huéspedes</Link>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ---------- IZQUIERDA: zona de captura ---------- */}
        <div className="rounded-3xl bg-night-gradient text-white p-6 relative overflow-hidden min-h-[460px] flex flex-col">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-accent-500/20 blur-3xl" />
          <div className="absolute -left-16 bottom-0 w-64 h-64 rounded-full bg-violet-500/20 blur-3xl" />

          <div className="relative flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse" />
              <span className="text-xs font-semibold text-white/70 uppercase tracking-wider">Escáner EstelaOS</span>
            </div>
            <Badge tone="accent" className="bg-white/10 text-accent-300">IA · v2.4</Badge>
          </div>

          <div className="relative flex-1 flex items-center justify-center">
            {/* IDLE */}
            {phase === 'idle' && (
              <div className="text-center max-w-xs">
                <div className="w-24 h-24 mx-auto rounded-3xl glass border border-white/15 grid place-items-center mb-5">
                  <Icon name="camera" className="w-11 h-11 text-accent-300" />
                </div>
                <h3 className="text-lg font-bold">Coloca el documento en el marco</h3>
                <p className="text-white/55 text-sm mt-1.5">Asegúrate de buena iluminación y que se vean los 4 bordes.</p>
              </div>
            )}

            {/* DOC PREVIEW (capturando / analizando / extraido / validado) */}
            {showDoc && (
              <div className="w-full max-w-sm">
                <div className="relative">
                  {/* marco escaneo */}
                  <div className="absolute -inset-2 rounded-2xl border-2 border-accent-400/50 pointer-events-none" />
                  <span className="absolute -top-2 -left-2 w-5 h-5 border-t-2 border-l-2 border-accent-400 rounded-tl-lg" />
                  <span className="absolute -top-2 -right-2 w-5 h-5 border-t-2 border-r-2 border-accent-400 rounded-tr-lg" />
                  <span className="absolute -bottom-2 -left-2 w-5 h-5 border-b-2 border-l-2 border-accent-400 rounded-bl-lg" />
                  <span className="absolute -bottom-2 -right-2 w-5 h-5 border-b-2 border-r-2 border-accent-400 rounded-br-lg" />

                  {/* línea de escaneo */}
                  {phase === 'analizando' && (
                    <div className="absolute inset-x-0 top-0 h-0.5 bg-accent-400 shadow-glow rounded-full animate-[shimmer_1.5s_infinite]"
                      style={{ animation: 'pulse-ring 1.6s infinite' }} />
                  )}

                  {/* DNI mock */}
                  <DniMock values={values} masked={phase === 'capturando' || phase === 'analizando'} />
                </div>

                {/* progreso analizando */}
                {phase === 'analizando' && (
                  <div className="mt-6 glass border border-white/15 rounded-2xl p-4">
                    <div className="flex items-center gap-2.5 mb-3">
                      <Spinner className="w-4 h-4 text-accent-300" />
                      <span className="text-sm font-semibold">{ANALYSIS_STEPS[stepIdx]}…</span>
                      <span className="ml-auto text-sm font-bold text-accent-300">{progress}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-accent-400 to-violet-400 transition-all duration-200" style={{ width: `${progress}%` }} />
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {ANALYSIS_STEPS.map((s, i) => (
                        <span key={s} className={`chip text-[11px] ${i <= stepIdx ? 'bg-accent-500/20 text-accent-300' : 'bg-white/5 text-white/40'}`}>
                          {i < stepIdx && <Icon name="check" className="w-3 h-3" />}{s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {phase === 'capturando' && (
                  <div className="mt-6 flex items-center justify-center gap-2.5 text-white/70 text-sm">
                    <Spinner className="w-4 h-4 text-accent-300" /> Capturando imagen del documento…
                  </div>
                )}

                {phase === 'validado' && (
                  <div className="mt-6 glass border border-success/30 bg-success/10 rounded-2xl p-4 flex items-center gap-3 animate-fade-in">
                    <div className="w-10 h-10 rounded-full bg-success grid place-items-center shrink-0 shadow-card">
                      <Icon name="check" className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-success">Validación completada</p>
                      <p className="text-xs text-white/60">Identidad verificada · listo para registrar</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* botones de captura */}
          <div className="relative mt-5 flex flex-col sm:flex-row gap-3">
            {phase === 'idle' ? (
              <>
                <button onClick={startCapture} className="btn bg-accent-500 hover:bg-accent-600 text-white font-bold flex-1 py-3">
                  <Icon name="camera" className="w-5 h-5" /> Tomar foto del documento
                </button>
                <button onClick={startCapture} className="btn glass border border-white/15 text-white hover:bg-white/15 flex-1 py-3">
                  <Icon name="doc" className="w-5 h-5" /> Subir imagen
                </button>
              </>
            ) : (
              <button onClick={reset} className="btn glass border border-white/15 text-white hover:bg-white/15 w-full py-3">
                <Icon name="refresh" className="w-4 h-4" /> Reintentar captura
              </button>
            )}
          </div>
        </div>

        {/* ---------- DERECHA: datos detectados ---------- */}
        <div className="card p-6 flex flex-col">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-base font-bold text-night-900 flex items-center gap-2">
                <Icon name="sparkle" className="w-5 h-5 text-accent-500" /> Datos detectados
              </h3>
              <p className="text-sm text-night-400 mt-0.5">Extraídos automáticamente del documento</p>
            </div>
            {showData && <Badge tone={phase === 'validado' ? 'success' : 'accent'} dot>{phase === 'validado' ? 'Validado' : 'Pendiente'}</Badge>}
          </div>

          {!showData ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-10">
              <div className="w-16 h-16 rounded-2xl bg-night-50 grid place-items-center text-night-300 mb-4">
                <Icon name="doc" className="w-8 h-8" />
              </div>
              <h4 className="font-semibold text-night-700">Aún no hay datos</h4>
              <p className="text-sm text-night-400 mt-1 max-w-xs">
                {phase === 'idle' ? 'Captura un documento para ver la lectura automática.' : 'Analizando el documento, espera un momento…'}
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-3 flex-1">
                {FIELDS.map((f, i) => (
                  <div key={f.key} className="rounded-xl border border-night-100 p-3.5 animate-fade-in" style={{ animationDelay: `${i * 70}ms` }}>
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-7 h-7 rounded-lg bg-night-50 grid place-items-center text-night-500">
                        <Icon name={f.icon} className="w-4 h-4" />
                      </div>
                      <span className="stat-label">{f.label}</span>
                      <div className="ml-auto flex items-center gap-1.5">
                        <Badge tone={f.conf >= 97 ? 'success' : 'warning'} className="text-[11px]">{f.conf}%</Badge>
                        <Badge tone="accent" dot className="text-[11px]">Detectado</Badge>
                      </div>
                    </div>
                    {editing ? (
                      <input className="input mt-1" value={values[f.key]} onChange={e => setValues(v => ({ ...v, [f.key]: e.target.value }))} />
                    ) : (
                      <p className="text-sm font-bold text-night-900 pl-9">{values[f.key]}</p>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-5 border-t border-night-100">
                {phase === 'validado' ? (
                  <div className="rounded-xl bg-success/10 border border-success/20 p-4 flex items-center gap-3">
                    <Icon name="check" className="w-5 h-5 text-success" />
                    <div className="flex-1">
                      <p className="text-sm font-bold text-success">Datos confirmados</p>
                      <p className="text-xs text-night-500">Continúa al registro del huésped.</p>
                    </div>
                    <Link href="/huespedes" className="btn-accent text-sm">Registrar huésped</Link>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button onClick={confirm} className="btn-primary flex-1 py-3"><Icon name="check" className="w-4 h-4" /> Confirmar datos</button>
                    <button onClick={() => setEditing(e => !e)} className="btn-outline flex-1 py-3">
                      <Icon name={editing ? 'check' : 'doc'} className="w-4 h-4" /> {editing ? 'Listo' : 'Editar manualmente'}
                    </button>
                  </div>
                )}
                <button onClick={reset} className="btn-ghost w-full mt-3 text-sm"><Icon name="refresh" className="w-4 h-4" /> Reintentar captura</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

function DniMock({ values, masked }: { values: Record<string, string>; masked: boolean }) {
  const mask = (s: string) => (masked ? '•'.repeat(Math.min(s.length, 10)) : s)
  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#FAFCFF] to-[#E8EEF7] text-night-900 p-4 shadow-premium relative overflow-hidden">
      <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-accent-500/5" />
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-gradient-to-br from-red-600 to-red-500" />
          <div className="leading-tight">
            <p className="text-[9px] font-bold tracking-wide">REPÚBLICA DEL PERÚ</p>
            <p className="text-[8px] text-night-500">REGISTRO NACIONAL · RENIEC</p>
          </div>
        </div>
        <span className="text-[8px] font-bold text-night-400">DNI</span>
      </div>
      <div className="flex gap-3">
        <div className="w-20 h-24 rounded-lg bg-night-200 grid place-items-center shrink-0 overflow-hidden">
          <Icon name="user" className="w-10 h-10 text-night-400" />
        </div>
        <div className="flex-1 min-w-0 space-y-1.5">
          <Field label="Apellidos / Nombres" value={mask(values.nombre)} />
          <div className="grid grid-cols-2 gap-1.5">
            <Field label="DNI" value={mask(values.doc)} />
            <Field label="Sexo" value={masked ? '•' : values.sex[0]} />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <Field label="Nacimiento" value={mask(values.birth)} />
            <Field label="Vigencia" value={mask(values.vigencia)} />
          </div>
        </div>
      </div>
      <div className="mt-2.5 h-4 rounded bg-night-800/80 grid grid-cols-12 gap-px overflow-hidden">
        {Array.from({ length: 36 }).map((_, i) => (
          <span key={i} className="bg-white/0" style={{ background: i % 2 ? '#0B1026' : 'transparent', width: i % 3 ? 1 : 2 }} />
        ))}
      </div>
    </div>
  )
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <p className="text-[8px] font-semibold text-night-400 uppercase tracking-wide">{label}</p>
      <p className="text-[11px] font-bold text-night-900 truncate">{value}</p>
    </div>
  )
}
