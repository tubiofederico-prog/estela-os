'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { Icon } from '@/components/Icon'
import { Modal } from '@/components/Modal'
import { useToast } from '@/components/Toast'
import { DASH, ROOMS, money, roomStatusMeta } from '@/lib/data'

export default function DemoLanding() {
  const { push } = useToast()
  const [demo, setDemo] = useState(false)

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault()
    setDemo(false)
    push({ title: 'Te contactaremos pronto', desc: 'Un asesor de EstelaOS se comunicará contigo en breve.', tone: 'success' })
  }

  const stats = [
    { value: '+200', label: 'Habitaciones gestionadas', icon: 'bed' },
    { value: 'S/ 1.2M', label: 'Procesado en pagos', icon: 'money' },
    { value: '98%', label: 'Menos pérdidas por descuadre', icon: 'shield' },
    { value: '30 seg', label: 'Por cada check-in', icon: 'bolt' },
  ]

  const benefits = [
    { icon: 'doc', tone: 'bg-accent-500', title: 'Adiós al cuaderno y lapicero', desc: 'Olvídate de las hojas sueltas y la letra ilegible. Todo queda registrado, ordenado y respaldado en la nube.' },
    { icon: 'grid', tone: 'bg-violet-500', title: 'Habitaciones en tiempo real', desc: 'Mapa visual de todo tu hotel: qué está ocupado, libre, en limpieza o reservado, actualizado al instante.' },
    { icon: 'shield', tone: 'bg-night-900', title: 'Registro legal de huéspedes', desc: 'Captura el DNI o carnet con la cámara y guarda el registro de cada huésped como exige la ley.' },
    { icon: 'wallet', tone: 'bg-success', title: 'Menos pérdidas de plata', desc: 'Cada estadía se cobra y se registra. Detecta descuadres de caja y movimientos sospechosos al momento.' },
    { icon: 'crown', tone: 'bg-warning', title: 'Control remoto para dueños', desc: 'Mira las ventas, la ocupación y la caja de tu hotel desde tu celular, estés donde estés.' },
    { icon: 'mic', tone: 'bg-info', title: 'Operación por voz', desc: '"Reservá la 205 por 3 horas". Tu recepción trabaja hablándole al sistema, sin teclear.' },
  ]

  const steps = [
    { n: '1', icon: 'camera', title: 'Captura el documento con IA', desc: 'La cámara lee el DNI o carnet del huésped y crea el registro automáticamente.' },
    { n: '2', icon: 'bed', title: 'Asigna habitación y tarifa', desc: 'Elige la habitación y el tipo de estadía: 3 horas, 6 horas o noche completa.' },
    { n: '3', icon: 'wallet', title: 'Cobra y registra', desc: 'Efectivo, Yape, Plin o tarjeta. El pago entra a la caja del turno al instante.' },
    { n: '4', icon: 'crown', title: 'El dueño ve todo en vivo', desc: 'Ocupación, ingresos y alertas en tiempo real, desde cualquier celular.' },
  ]

  const mockups = [
    { icon: 'grid', title: 'Mapa de habitaciones', desc: 'Estado de cada cuarto de un vistazo.', href: '/habitaciones', cta: 'Ver mapa en vivo' },
    { icon: 'mic', title: 'Asistente por voz', desc: 'Da órdenes hablando, sin teclear.', href: '/asistente', cta: 'Probar asistente IA' },
    { icon: 'shield', title: 'Panel del dueño · Antifraude', desc: 'Detecta descuadres y movimientos raros.', href: '/dueno', cta: 'Ver panel del dueño' },
  ]

  const beforeAfter = {
    before: [
      'Reservas anotadas a mano en un cuaderno',
      'No sabes cuánto vendiste hasta cerrar caja',
      'Habitaciones ocupadas sin registrar el pago',
      'El dueño tiene que ir al hotel para enterarse',
      'Datos de huéspedes en papel, sin respaldo',
      'Imposible detectar quién hizo qué',
    ],
    after: [
      'Todo digital, ordenado y respaldado en la nube',
      'Ventas e ingresos del día en tiempo real',
      'Cada estadía cobrada y registrada al instante',
      'El dueño controla todo desde su celular',
      'Registro legal de huéspedes con foto del documento',
      'Auditoría completa: usuario, hora y acción',
    ],
  }

  const previewRooms = ROOMS.slice(0, 12)

  return (
    <div className="min-h-screen bg-white text-night-900">
      {/* NAV */}
      <nav className="fixed top-0 inset-x-0 z-[120] glass border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/demo" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-500 to-violet-500 grid place-items-center text-white shadow-card">
              <Icon name="bed" className="w-5 h-5" />
            </div>
            <span className="font-extrabold text-white text-lg tracking-tight">EstelaOS</span>
          </Link>
          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-white/70">
            <a href="#beneficios" className="hover:text-white transition">Beneficios</a>
            <a href="#como-funciona" className="hover:text-white transition">Cómo funciona</a>
            <a href="#demo" className="hover:text-white transition">Demo</a>
          </div>
          <div className="flex items-center gap-2.5">
            <Link href="/" className="btn glass border border-white/15 text-white hover:bg-white/15 hidden sm:inline-flex">
              <Icon name="logout" className="w-4 h-4" /> Entrar al sistema
            </Link>
            <button onClick={() => setDemo(true)} className="btn bg-white text-night-900 hover:bg-white/90 font-bold">
              Solicitar demo
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="relative bg-night-gradient text-white overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute -right-32 -top-24 w-[34rem] h-[34rem] rounded-full bg-accent-500/20 blur-3xl" />
        <div className="absolute -left-32 bottom-0 w-[30rem] h-[30rem] rounded-full bg-violet-500/20 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <div className="animate-fade-in">
            <span className="chip bg-white/10 text-accent-300 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-400" /> Hecho para hoteles de paso en Perú
            </span>
            <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight leading-[1.05] text-balance">
              Deja el cuaderno y el lapicero. <span className="bg-gradient-to-r from-accent-300 to-violet-300 bg-clip-text text-transparent">Controla tu hotel desde el celular.</span>
            </h1>
            <p className="text-white/65 mt-6 text-lg max-w-xl leading-relaxed">
              EstelaOS es el sistema que digitaliza tu hotel de paso: reservas, habitaciones, caja y huéspedes en un solo lugar. Sin papeles, sin pérdidas, sin sorpresas.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <button onClick={() => setDemo(true)} className="btn bg-white text-night-900 hover:bg-white/90 font-bold px-6 py-3 text-base">
                <Icon name="rocket" className="w-5 h-5" /> Solicitar demo
              </button>
              <Link href="/habitaciones" className="btn glass border border-white/15 text-white hover:bg-white/15 px-6 py-3 text-base">
                <Icon name="grid" className="w-5 h-5" /> Ver habitaciones
              </Link>
            </div>
            <div className="flex items-center gap-6 mt-9 text-sm text-white/55">
              <span className="flex items-center gap-2"><Icon name="check" className="w-4 h-4 text-accent-400" /> Sin instalación</span>
              <span className="flex items-center gap-2"><Icon name="check" className="w-4 h-4 text-accent-400" /> Funciona en el celular</span>
              <span className="flex items-center gap-2"><Icon name="check" className="w-4 h-4 text-accent-400" /> Soporte en español</span>
            </div>
          </div>

          {/* Dashboard mockup */}
          <div className="relative animate-fade-in">
            <div className="absolute -inset-4 bg-gradient-to-tr from-accent-500/30 to-violet-500/30 blur-2xl rounded-3xl" />
            <div className="relative bg-white rounded-3xl shadow-premium p-5 text-night-900 rotate-1 hover:rotate-0 transition-transform duration-500">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-500 to-violet-500 grid place-items-center text-white">
                    <Icon name="bed" className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold leading-none">Hotel Aurora · Surco</div>
                    <div className="text-[11px] text-night-400 mt-0.5">Panel en vivo</div>
                  </div>
                </div>
                <span className="chip bg-success/10 text-success"><span className="w-1.5 h-1.5 rounded-full bg-success" /> En vivo</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 mb-4">
                <div className="rounded-xl bg-success/10 p-3">
                  <div className="text-xl font-extrabold text-success">{DASH.disponibles}</div>
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-night-400">Libres</div>
                </div>
                <div className="rounded-xl bg-danger/10 p-3">
                  <div className="text-xl font-extrabold text-danger">{DASH.ocupadas}</div>
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-night-400">Ocupadas</div>
                </div>
                <div className="rounded-xl bg-warning/10 p-3">
                  <div className="text-xl font-extrabold text-[#B45309]">{DASH.limpieza}</div>
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-night-400">Limpieza</div>
                </div>
              </div>
              <div className="rounded-xl bg-night-900 text-white p-4 mb-4 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-white/50">Ingresos del día</div>
                  <div className="text-2xl font-extrabold mt-0.5">{money(DASH.ingresosDia)}</div>
                </div>
                <span className="chip bg-success/20 text-success"><Icon name="arrowUp" className="w-3 h-3" /> 8%</span>
              </div>
              <div className="grid grid-cols-6 gap-1.5">
                {previewRooms.map(r => {
                  const m = roomStatusMeta[r.status]
                  return (
                    <div key={r.id} className={`aspect-square rounded-lg border ${m.ring} ${m.bg} grid place-items-center relative`}>
                      <span className={`text-[10px] font-bold ${m.color}`}>{r.number}</span>
                      <span className={`absolute top-1 right-1 w-1 h-1 rounded-full ${m.dot}`} />
                    </div>
                  )
                })}
              </div>
            </div>
            {/* Floating metrics */}
            <div className="absolute -left-4 lg:-left-8 top-1/3 bg-white rounded-2xl shadow-premium p-3.5 flex items-center gap-3 animate-fade-in">
              <div className="w-9 h-9 rounded-lg bg-violet-500/10 text-violet-600 grid place-items-center"><Icon name="trend" className="w-5 h-5" /></div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wide text-night-400">Ocupación</div>
                <div className="text-base font-extrabold text-night-900">{DASH.ocupacion}%</div>
              </div>
            </div>
            <div className="absolute -right-3 lg:-right-6 bottom-8 bg-white rounded-2xl shadow-premium p-3.5 flex items-center gap-3 animate-fade-in">
              <div className="w-9 h-9 rounded-lg bg-accent-500/10 text-accent-600 grid place-items-center"><Icon name="receipt" className="w-5 h-5" /></div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wide text-night-400">Reservas hoy</div>
                <div className="text-base font-extrabold text-night-900">{DASH.reservasHoy}</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* CREDIBILITY BAR */}
      <section className="bg-night-950 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/5 text-accent-400 grid place-items-center shrink-0">
                <Icon name={s.icon} className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight">{s.value}</div>
                <div className="text-xs text-white/50 mt-0.5">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BENEFITS */}
      <section id="beneficios" className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="chip bg-accent-500/10 text-accent-600 mb-4">Beneficios</span>
          <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-balance">Todo lo que tu hotel necesita, en un solo sistema</h2>
          <p className="text-night-500 mt-4 text-lg">Pensado para dueños y recepcionistas que hoy trabajan con papel. Simple, rápido y a prueba de errores.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map((b, i) => (
            <div key={i} className="card card-hover p-6">
              <div className={`w-14 h-14 rounded-2xl ${b.tone} text-white grid place-items-center shadow-card mb-5`}>
                <Icon name={b.icon} className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-lg text-night-900">{b.title}</h3>
              <p className="text-night-500 mt-2 leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="como-funciona" className="bg-night-50/60 border-y border-night-100">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="chip bg-violet-500/10 text-violet-600 mb-4">Cómo funciona</span>
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-balance">De la llegada del huésped al control total en 4 pasos</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s, i) => (
              <div key={i} className="relative card p-6">
                <div className="absolute -top-3 -left-3 w-9 h-9 rounded-xl bg-night-900 text-white grid place-items-center font-extrabold text-sm shadow-card">{s.n}</div>
                <div className="w-12 h-12 rounded-2xl bg-accent-500/10 text-accent-600 grid place-items-center mb-4 mt-1">
                  <Icon name={s.icon} className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-night-900">{s.title}</h3>
                <p className="text-sm text-night-500 mt-2 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERNAL MOCKUPS */}
      <section id="demo" className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="chip bg-accent-500/10 text-accent-600 mb-4">Por dentro</span>
          <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-balance">Mira EstelaOS en acción</h2>
          <p className="text-night-500 mt-4 text-lg">Pantallas reales del sistema. Entra y pruébalas tú mismo.</p>
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Mapa */}
          <div className="card card-hover overflow-hidden">
            <div className="bg-night-gradient p-5 relative overflow-hidden">
              <div className="absolute inset-0 bg-grid opacity-30" />
              <div className="relative grid grid-cols-6 gap-1.5">
                {ROOMS.slice(0, 18).map(r => {
                  const m = roomStatusMeta[r.status]
                  return (
                    <div key={r.id} className={`aspect-square rounded-lg border ${m.ring} ${m.bg} grid place-items-center relative`}>
                      <span className={`text-[9px] font-bold ${m.color}`}>{r.number}</span>
                    </div>
                  )
                })}
              </div>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2.5 mb-1.5">
                <div className="w-8 h-8 rounded-lg bg-violet-500/10 text-violet-600 grid place-items-center"><Icon name="grid" className="w-4.5 h-4.5" /></div>
                <h3 className="font-bold text-night-900">{mockups[0].title}</h3>
              </div>
              <p className="text-sm text-night-500">{mockups[0].desc}</p>
              <Link href={mockups[0].href} className="btn-outline w-full mt-4">
                <Icon name="play" className="w-4 h-4" /> {mockups[0].cta}
              </Link>
            </div>
          </div>

          {/* Asistente por voz */}
          <div className="card card-hover overflow-hidden">
            <div className="bg-night-gradient p-5 relative overflow-hidden min-h-[152px] flex flex-col justify-center gap-2.5">
              <div className="absolute inset-0 bg-grid opacity-30" />
              <div className="relative self-end max-w-[80%] bg-accent-500 text-white text-xs rounded-2xl rounded-br-sm px-3.5 py-2">Reservá la habitación 205 por 3 horas</div>
              <div className="relative self-start max-w-[85%] bg-white/10 text-white text-xs rounded-2xl rounded-bl-sm px-3.5 py-2 backdrop-blur">Listo, preparé la reserva de la Hab. 205 (Suite) por 3 horas a S/60.</div>
              <div className="relative flex items-center gap-2 self-center mt-1">
                <span className="w-9 h-9 rounded-full bg-white/15 grid place-items-center text-white"><Icon name="mic" className="w-4.5 h-4.5" /></span>
                <span className="text-[11px] text-white/50">Escuchando…</span>
              </div>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2.5 mb-1.5">
                <div className="w-8 h-8 rounded-lg bg-info/10 text-info grid place-items-center"><Icon name="mic" className="w-4.5 h-4.5" /></div>
                <h3 className="font-bold text-night-900">{mockups[1].title}</h3>
              </div>
              <p className="text-sm text-night-500">{mockups[1].desc}</p>
              <Link href={mockups[1].href} className="btn-outline w-full mt-4">
                <Icon name="play" className="w-4 h-4" /> {mockups[1].cta}
              </Link>
            </div>
          </div>

          {/* Panel del dueño / Antifraude */}
          <div className="card card-hover overflow-hidden">
            <div className="bg-night-gradient p-5 relative overflow-hidden min-h-[152px] flex flex-col justify-center gap-2.5">
              <div className="absolute inset-0 bg-grid opacity-30" />
              <div className="relative rounded-xl bg-white/10 backdrop-blur p-3 flex items-center justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-wide text-white/50">Ingresos del mes</div>
                  <div className="text-lg font-extrabold text-white">{money(DASH.ingresosMes)}</div>
                </div>
                <span className="chip bg-success/20 text-success"><Icon name="arrowUp" className="w-3 h-3" /> 12%</span>
              </div>
              <div className="relative rounded-xl bg-danger/15 backdrop-blur p-3 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-danger/20 text-danger grid place-items-center shrink-0"><Icon name="alert" className="w-4 h-4" /></span>
                <div className="text-xs text-white/80 leading-snug">Descuadre de caja S/40 detectado · Turno tarde</div>
              </div>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2.5 mb-1.5">
                <div className="w-8 h-8 rounded-lg bg-night-900 text-white grid place-items-center"><Icon name="shield" className="w-4.5 h-4.5" /></div>
                <h3 className="font-bold text-night-900">{mockups[2].title}</h3>
              </div>
              <p className="text-sm text-night-500">{mockups[2].desc}</p>
              <Link href={mockups[2].href} className="btn-outline w-full mt-4">
                <Icon name="play" className="w-4 h-4" /> {mockups[2].cta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BEFORE VS AFTER */}
      <section className="bg-night-50/60 border-y border-night-100">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 py-20 lg:py-28">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="chip bg-violet-500/10 text-violet-600 mb-4">El cambio</span>
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-balance">Antes vs. después de EstelaOS</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card p-7 border-danger/20">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-xl bg-danger/10 text-danger grid place-items-center"><Icon name="doc" className="w-5.5 h-5.5" /></div>
                <div>
                  <h3 className="font-bold text-night-900">Cuaderno y lapicero</h3>
                  <p className="text-xs text-night-400">Cómo trabajas hoy</p>
                </div>
              </div>
              <ul className="space-y-3">
                {beforeAfter.before.map((t, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-night-600">
                    <span className="w-5 h-5 rounded-full bg-danger/10 text-danger grid place-items-center shrink-0 mt-0.5"><Icon name="x" className="w-3 h-3" /></span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-7 ring-2 ring-accent-500/30 shadow-elevated relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-accent-500/10 blur-2xl" />
              <div className="relative flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-accent-500 to-violet-500 text-white grid place-items-center"><Icon name="bed" className="w-5.5 h-5.5" /></div>
                <div>
                  <h3 className="font-bold text-night-900">EstelaOS</h3>
                  <p className="text-xs text-night-400">Cómo trabajarás mañana</p>
                </div>
              </div>
              <ul className="relative space-y-3">
                {beforeAfter.after.map((t, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-night-700 font-medium">
                    <span className="w-5 h-5 rounded-full bg-success/10 text-success grid place-items-center shrink-0 mt-0.5"><Icon name="check" className="w-3 h-3" /></span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="max-w-4xl mx-auto px-5 lg:px-8 py-20 lg:py-28">
        <div className="card p-8 lg:p-12 relative overflow-hidden">
          <div className="absolute -left-12 -top-12 w-48 h-48 rounded-full bg-violet-500/5 blur-2xl" />
          <div className="relative">
            <div className="flex gap-1 mb-5">
              {Array.from({ length: 5 }).map((_, i) => <Icon key={i} name="star" className="w-5 h-5 text-warning fill-warning" strokeWidth={0} />)}
            </div>
            <p className="text-xl lg:text-2xl font-semibold text-night-800 leading-relaxed text-balance">
              "Antes anotaba todo en un cuaderno y al final del día nunca cuadraba la plata. Con EstelaOS veo desde mi celular cuánto entró, qué habitaciones están ocupadas y quién atendió. Dejé de perder dinero y tiempo."
            </p>
            <div className="flex items-center gap-4 mt-7">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-night-800 to-night-950 text-white grid place-items-center font-extrabold text-lg shadow-card">RM</div>
              <div>
                <div className="font-bold text-night-900">Ricardo Montalván</div>
                <div className="text-sm text-night-400">Dueño · Hotel Las Palmeras · Lima</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative bg-night-gradient text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute -right-24 top-0 w-96 h-96 rounded-full bg-accent-500/20 blur-3xl" />
        <div className="absolute -left-24 bottom-0 w-96 h-96 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="relative max-w-3xl mx-auto px-5 lg:px-8 py-20 lg:py-28 text-center">
          <span className="chip bg-white/10 text-accent-300 mb-5"><Icon name="rocket" className="w-3.5 h-3.5" /> Empieza hoy</span>
          <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-balance">Digitaliza tu hotel de paso hoy mismo</h2>
          <p className="text-white/65 mt-5 text-lg max-w-xl mx-auto">Solicita una demo gratuita y descubre en minutos cómo dejar atrás el cuaderno para siempre.</p>
          <div className="flex flex-wrap gap-3 justify-center mt-9">
            <button onClick={() => setDemo(true)} className="btn bg-white text-night-900 hover:bg-white/90 font-bold px-7 py-3.5 text-base">
              <Icon name="rocket" className="w-5 h-5" /> Solicitar demo
            </button>
            <Link href="/asistente" className="btn glass border border-white/15 text-white hover:bg-white/15 px-7 py-3.5 text-base">
              <Icon name="mic" className="w-5 h-5" /> Probar asistente IA
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-night-950 text-white/50">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-500 to-violet-500 grid place-items-center text-white">
              <Icon name="bed" className="w-4 h-4" />
            </div>
            <span className="font-bold text-white">EstelaOS</span>
            <span className="text-sm">· Gestión para hoteles de paso</span>
          </div>
          <div className="text-xs">Prototipo visual · datos simulados · Perú 2026</div>
        </div>
      </footer>

      {/* DEMO MODAL */}
      <Modal open={demo} onClose={() => setDemo(false)} title="Solicitar demo" sub="Déjanos tus datos y te contactamos" icon="rocket"
        footer={<>
          <button className="btn-outline" onClick={() => setDemo(false)}>Cancelar</button>
          <button className="btn-accent" onClick={() => submit()}><Icon name="check" className="w-4 h-4" /> Enviar solicitud</button>
        </>}>
        <form onSubmit={submit} className="grid grid-cols-2 gap-4">
          <div className="col-span-2"><label className="label">Nombre completo</label><input className="input" placeholder="Ej. Ricardo Montalván" required /></div>
          <div><label className="label">Nombre del hotel</label><input className="input" placeholder="Ej. Hotel Las Palmeras" /></div>
          <div><label className="label">Ciudad</label><input className="input" placeholder="Ej. Lima" /></div>
          <div><label className="label">Teléfono / WhatsApp</label><input className="input" placeholder="Ej. 999 888 777" /></div>
          <div><label className="label">N° de habitaciones</label><input className="input" type="number" placeholder="Ej. 24" /></div>
        </form>
      </Modal>
    </div>
  )
}
