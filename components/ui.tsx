import React from 'react'
import { Icon } from './Icon'

// --- Badge ----------------------------------------------------------------
export function Badge({ children, tone = 'neutral', dot = false, className = '' }: {
  children: React.ReactNode
  tone?: 'neutral' | 'success' | 'danger' | 'warning' | 'info' | 'violet' | 'accent'
  dot?: boolean
  className?: string
}) {
  const tones: Record<string, string> = {
    neutral: 'bg-night-100 text-night-600',
    success: 'bg-success/10 text-success',
    danger: 'bg-danger/10 text-danger',
    warning: 'bg-warning/10 text-[#B45309]',
    info: 'bg-info/10 text-info',
    violet: 'bg-violet-500/10 text-violet-600',
    accent: 'bg-accent-500/10 text-accent-600',
  }
  const dots: Record<string, string> = {
    neutral: 'bg-night-400', success: 'bg-success', danger: 'bg-danger',
    warning: 'bg-warning', info: 'bg-info', violet: 'bg-violet-500', accent: 'bg-accent-500',
  }
  return (
    <span className={`chip ${tones[tone]} ${className}`}>
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dots[tone]}`} />}
      {children}
    </span>
  )
}

// --- StatCard -------------------------------------------------------------
export function StatCard({ label, value, sub, icon, tone = 'night', trend }: {
  label: string
  value: React.ReactNode
  sub?: string
  icon: string
  tone?: 'night' | 'accent' | 'success' | 'danger' | 'warning' | 'violet'
  trend?: { dir: 'up' | 'down'; value: string }
}) {
  const tones: Record<string, string> = {
    night: 'bg-night-900 text-white', accent: 'bg-accent-500 text-white',
    success: 'bg-success text-white', danger: 'bg-danger text-white',
    warning: 'bg-warning text-white', violet: 'bg-violet-500 text-white',
  }
  return (
    <div className="card card-hover p-5">
      <div className="flex items-start justify-between">
        <div className={`w-11 h-11 rounded-xl grid place-items-center ${tones[tone]} shadow-card`}>
          <Icon name={icon} className="w-5.5 h-5.5" />
        </div>
        {trend && (
          <span className={`chip ${trend.dir === 'up' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`}>
            <Icon name={trend.dir === 'up' ? 'arrowUp' : 'arrowDown'} className="w-3 h-3" />
            {trend.value}
          </span>
        )}
      </div>
      <div className="mt-4">
        <div className="text-2xl font-extrabold text-night-900 tracking-tight">{value}</div>
        <div className="stat-label mt-1">{label}</div>
        {sub && <div className="text-xs text-night-400 mt-1">{sub}</div>}
      </div>
    </div>
  )
}

// --- Section header -------------------------------------------------------
export function SectionTitle({ title, sub, action }: { title: string; sub?: string; action?: React.ReactNode }) {
  return (
    <div className="flex items-end justify-between mb-4">
      <div>
        <h3 className="text-base font-bold text-night-900">{title}</h3>
        {sub && <p className="text-sm text-night-400 mt-0.5">{sub}</p>}
      </div>
      {action}
    </div>
  )
}

// --- Bar chart ------------------------------------------------------------
export function BarChart({ data, height = 180, accent = '#06B6D4', prefix = 'S/ ' }: {
  data: { day: string; value: number }[]; height?: number; accent?: string; prefix?: string
}) {
  const max = Math.max(...data.map(d => d.value)) * 1.15
  return (
    <div>
      <div className="flex items-end gap-3" style={{ height }}>
        {data.map((d, i) => (
          <div key={i} className="flex-1 flex flex-col items-center justify-end gap-2 group">
            <span className="text-[11px] font-semibold text-night-500 opacity-0 group-hover:opacity-100 transition">{prefix}{d.value.toLocaleString('es-PE')}</span>
            <div className="w-full rounded-t-lg transition-all duration-300 group-hover:opacity-100 opacity-85"
              style={{ height: `${(d.value / max) * 100}%`, background: `linear-gradient(to top, ${accent}, ${accent}99)`, minHeight: 6 }} />
            <span className="text-[11px] font-medium text-night-400">{d.day}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// --- Area/line chart ------------------------------------------------------
export function AreaChart({ data, height = 180, accent = '#8B5CF6' }: {
  data: { h: string; value: number }[]; height?: number; accent?: string
}) {
  const w = 520, h = height, pad = 8
  const max = 100
  const pts = data.map((d, i) => {
    const x = pad + (i / (data.length - 1)) * (w - pad * 2)
    const y = h - pad - (d.value / max) * (h - pad * 2)
    return [x, y]
  })
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
  const area = `${line} L ${pts[pts.length - 1][0].toFixed(1)} ${h - pad} L ${pts[0][0].toFixed(1)} ${h - pad} Z`
  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height }} preserveAspectRatio="none">
        <defs>
          <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.28" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[25, 50, 75].map(g => (
          <line key={g} x1={pad} x2={w - pad} y1={h - pad - (g / max) * (h - pad * 2)} y2={h - pad - (g / max) * (h - pad * 2)} stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 4" />
        ))}
        <path d={area} fill="url(#areaFill)" />
        <path d={line} fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="3.5" fill="#fff" stroke={accent} strokeWidth="2" />)}
      </svg>
      <div className="flex justify-between mt-1 px-1">
        {data.map((d, i) => <span key={i} className="text-[11px] text-night-400">{d.h}h</span>)}
      </div>
    </div>
  )
}

// --- Donut ----------------------------------------------------------------
export function Donut({ data, size = 150, label }: {
  data: { label: string; value: number; color: string }[]; size?: number; label?: string
}) {
  const total = data.reduce((s, d) => s + d.value, 0)
  const r = size / 2 - 14, c = 2 * Math.PI * r
  let offset = 0
  return (
    <div className="flex items-center gap-5">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90 shrink-0">
        {data.map((d, i) => {
          const len = (d.value / total) * c
          const el = (
            <circle key={i} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={d.color} strokeWidth="14"
              strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-offset} strokeLinecap="round" />
          )
          offset += len
          return el
        })}
      </svg>
      <div className="space-y-2">
        {label && <div className="text-xs font-semibold text-night-400 uppercase">{label}</div>}
        {data.map((d, i) => (
          <div key={i} className="flex items-center gap-2 text-sm">
            <span className="w-2.5 h-2.5 rounded-sm" style={{ background: d.color }} />
            <span className="text-night-600 font-medium">{d.label}</span>
            <span className="text-night-400 ml-auto pl-3 font-semibold">{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// --- Progress bar ---------------------------------------------------------
export function Progress({ value, tone = 'accent', className = '' }: { value: number; tone?: string; className?: string }) {
  const tones: Record<string, string> = {
    accent: 'bg-accent-500', success: 'bg-success', warning: 'bg-warning', danger: 'bg-danger', violet: 'bg-violet-500', night: 'bg-night-700',
  }
  return (
    <div className={`h-2 rounded-full bg-night-100 overflow-hidden ${className}`}>
      <div className={`h-full rounded-full ${tones[tone]} transition-all duration-500`} style={{ width: `${Math.min(100, value)}%` }} />
    </div>
  )
}

// --- Empty state ----------------------------------------------------------
export function EmptyState({ icon = 'search', title, sub, action }: { icon?: string; title: string; sub?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-14 h-14 rounded-2xl bg-night-50 grid place-items-center text-night-300 mb-4">
        <Icon name={icon} className="w-7 h-7" />
      </div>
      <h4 className="font-semibold text-night-700">{title}</h4>
      {sub && <p className="text-sm text-night-400 mt-1 max-w-xs">{sub}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

// --- Loader ---------------------------------------------------------------
export function Spinner({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={`animate-spin ${className}`} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-20" />
      <path d="M22 12a10 10 0 0 1-10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

// --- Page header ----------------------------------------------------------
export function PageHeader({ title, sub, icon, children }: { title: string; sub?: string; icon?: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div className="flex items-center gap-3">
        {icon && (
          <div className="w-11 h-11 rounded-xl bg-night-900 text-white grid place-items-center shadow-card shrink-0">
            <Icon name={icon} className="w-5.5 h-5.5" />
          </div>
        )}
        <div>
          <h1 className="text-xl font-extrabold text-night-900 tracking-tight">{title}</h1>
          {sub && <p className="text-sm text-night-400 mt-0.5">{sub}</p>}
        </div>
      </div>
      {children && <div className="flex items-center gap-2 flex-wrap">{children}</div>}
    </div>
  )
}
