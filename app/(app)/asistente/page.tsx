'use client'
import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Icon } from '@/components/Icon'
import { Badge, PageHeader, Spinner } from '@/components/ui'
import { useToast } from '@/components/Toast'
import { VOICE_REPLIES, VOICE_SUGGESTIONS } from '@/lib/data'

type Phase = 'idle' | 'escuchando' | 'procesando' | 'respondiendo'
interface Msg { role: 'user' | 'assistant'; text: string; actions?: string[] }

const ACTION_HREF: Record<string, string> = {
  'Ver mapa de habitaciones': '/habitaciones', 'Ver mapa': '/habitaciones', 'Crear reserva': '/reservas/nueva',
  'Confirmar reserva': '/reservas/nueva', 'Cambiar habitación': '/habitaciones', 'Ver tarifas': '/habitaciones',
  'Ver caja del día': '/caja', 'Registrar limpieza': '/limpieza',
}

export default function AsistentePage() {
  const { push } = useToast()
  const [phase, setPhase] = useState<Phase>('idle')
  const [messages, setMessages] = useState<Msg[]>([])
  const [typing, setTyping] = useState('')
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const scrollRef = useRef<HTMLDivElement>(null)

  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current = [] }
  useEffect(() => () => clearTimers(), [])
  useEffect(() => { scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' }) }, [messages, typing, phase])

  const busy = phase !== 'idle'

  const run = (command: string) => {
    if (busy) return
    clearTimers()
    setPhase('escuchando'); setTyping('')

    // 1) Escuchando 1s -> escribe transcripción
    timers.current.push(setTimeout(() => {
      let i = 0
      const typeIn = () => {
        i++
        setTyping(command.slice(0, i))
        if (i < command.length) { timers.current.push(setTimeout(typeIn, 26)) }
        else {
          // commit user msg
          timers.current.push(setTimeout(() => {
            setMessages(m => [...m, { role: 'user', text: command }])
            setTyping('')
            setPhase('procesando')
            // 2) Procesando -> responde
            timers.current.push(setTimeout(() => {
              const r = VOICE_REPLIES[command]
              const reply = r?.reply ?? 'Entendido. Estoy procesando tu solicitud y te muestro el resultado en pantalla.'
              setPhase('respondiendo')
              setMessages(m => [...m, { role: 'assistant', text: reply, actions: r?.actions }])
              timers.current.push(setTimeout(() => setPhase('idle'), 500))
            }, 1100))
          }, 300))
        }
      }
      typeIn()
    }, 1000))
  }

  const micLabel: Record<Phase, string> = {
    idle: 'Toca para hablar', escuchando: 'Escuchando…', procesando: 'Procesando…', respondiendo: 'Respondiendo',
  }

  const onAction = (a: string) => {
    if (ACTION_HREF[a]) return // handled by Link
    push({ title: a, desc: 'Acción ejecutada por el asistente', tone: 'success' })
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Asistente por voz" sub="Controla tu hotel hablando · IA conversacional" icon="mic">
        <Badge tone={busy ? 'accent' : 'neutral'} dot>{busy ? 'En conversación' : 'Disponible'}</Badge>
        <button onClick={() => { setMessages([]); setPhase('idle'); setTyping(''); clearTimers() }} className="btn-outline"><Icon name="refresh" className="w-4 h-4" /> Limpiar</button>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ----- Centro: conversación ----- */}
        <div className="lg:col-span-2 rounded-3xl bg-night-gradient text-white relative overflow-hidden flex flex-col min-h-[560px]">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-accent-500/20 blur-3xl" />
          <div className="absolute -left-20 bottom-0 w-72 h-72 rounded-full bg-violet-500/20 blur-3xl" />

          {/* Chat */}
          <div ref={scrollRef} className="relative flex-1 overflow-y-auto p-6 space-y-4">
            {messages.length === 0 && phase === 'idle' && !typing && (
              <div className="h-full min-h-[280px] flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-2xl glass border border-white/15 grid place-items-center mb-4">
                  <Icon name="sparkle" className="w-8 h-8 text-accent-300" />
                </div>
                <h3 className="text-lg font-bold">Hola, soy Estela</h3>
                <p className="text-white/55 text-sm mt-1.5 max-w-xs">Pregúntame por disponibilidad, precios, ventas del día o pídeme una reserva.</p>
              </div>
            )}

            {messages.map((m, i) => (
              m.role === 'user' ? (
                <div key={i} className="flex justify-end animate-fade-in">
                  <div className="max-w-[80%] rounded-2xl rounded-br-md bg-accent-500 text-white px-4 py-2.5 text-sm font-medium shadow-card">{m.text}</div>
                </div>
              ) : (
                <div key={i} className="flex gap-2.5 animate-fade-in">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-400 to-violet-500 grid place-items-center shrink-0"><Icon name="sparkle" className="w-4 h-4 text-white" /></div>
                  <div className="max-w-[80%]">
                    <div className="rounded-2xl rounded-tl-md glass border border-white/10 px-4 py-2.5 text-sm text-white/90">{m.text}</div>
                    {m.actions && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {m.actions.map(a => ACTION_HREF[a] ? (
                          <Link key={a} href={ACTION_HREF[a]} className="chip bg-white/10 text-accent-300 hover:bg-white/20 transition"><Icon name="bolt" className="w-3 h-3" /> {a}</Link>
                        ) : (
                          <button key={a} onClick={() => onAction(a)} className="chip bg-white/10 text-accent-300 hover:bg-white/20 transition"><Icon name="check" className="w-3 h-3" /> {a}</button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )
            ))}

            {/* transcripción en vivo */}
            {typing && (
              <div className="flex justify-end">
                <div className="max-w-[80%] rounded-2xl rounded-br-md bg-accent-500/70 text-white px-4 py-2.5 text-sm font-medium">{typing}<span className="animate-pulse">|</span></div>
              </div>
            )}

            {/* procesando */}
            {phase === 'procesando' && (
              <div className="flex gap-2.5">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-400 to-violet-500 grid place-items-center shrink-0"><Icon name="sparkle" className="w-4 h-4 text-white" /></div>
                <div className="rounded-2xl rounded-tl-md glass border border-white/10 px-4 py-3 flex items-center gap-2 text-sm text-white/70"><Spinner className="w-4 h-4 text-accent-300" /> Procesando…</div>
              </div>
            )}
          </div>

          {/* Mic */}
          <div className="relative p-6 border-t border-white/10 flex flex-col items-center gap-3">
            <button onClick={() => run(VOICE_SUGGESTIONS[0])} disabled={busy}
              className={`w-20 h-20 rounded-full grid place-items-center transition shadow-premium disabled:cursor-not-allowed
                ${phase === 'escuchando' ? 'bg-accent-500 animate-pulse-ring' : phase === 'procesando' ? 'bg-violet-500' : 'bg-accent-500 hover:bg-accent-600'}`}>
              {phase === 'procesando' ? <Spinner className="w-8 h-8 text-white" /> : <Icon name="mic" className="w-9 h-9 text-white" />}
            </button>
            <p className="text-sm font-semibold text-white/80">{micLabel[phase]}</p>
          </div>
        </div>

        {/* ----- Lateral: comandos sugeridos ----- */}
        <div className="space-y-6">
          <div className="card p-5">
            <div className="flex items-center gap-2 mb-1">
              <Icon name="bolt" className="w-5 h-5 text-accent-500" />
              <h3 className="text-base font-bold text-night-900">Comandos sugeridos</h3>
            </div>
            <p className="text-sm text-night-400 mb-4">Toca uno para probar el asistente</p>
            <div className="space-y-2">
              {VOICE_SUGGESTIONS.map(s => (
                <button key={s} onClick={() => run(s)} disabled={busy}
                  className="card card-hover p-3 flex items-center gap-3 w-full text-left group disabled:opacity-50 disabled:cursor-not-allowed">
                  <div className="w-9 h-9 rounded-lg bg-night-50 text-accent-600 grid place-items-center shrink-0 group-hover:bg-accent-500 group-hover:text-white transition"><Icon name="mic" className="w-4.5 h-4.5" /></div>
                  <span className="text-sm font-medium text-night-700 leading-snug flex-1">{s}</span>
                  <Icon name="chevron" className="w-4 h-4 text-night-300 group-hover:translate-x-0.5 transition" />
                </button>
              ))}
            </div>
          </div>

          <div className="card p-5 bg-accent-500/5 border-accent-500/15">
            <div className="flex items-center gap-2 mb-2"><Icon name="sparkle" className="w-5 h-5 text-accent-500" /><span className="font-bold text-night-900 text-sm">¿Sabías que…?</span></div>
            <p className="text-sm text-night-500 leading-relaxed">Estela entiende lenguaje natural en español. Pídele reservas, consultas de caja o disponibilidad sin tocar la pantalla.</p>
          </div>
        </div>
      </div>

      {/* Nota demo */}
      <div className="flex items-center justify-center gap-2 text-xs text-night-400">
        <Icon name="mic" className="w-3.5 h-3.5" /> Demostración — la voz está simulada. Toca el micrófono o un comando para verlo en acción.
      </div>
    </div>
  )
}
