'use client'
import React, { createContext, useContext, useState, useCallback } from 'react'
import { Icon } from './Icon'

type ToastTone = 'success' | 'info' | 'warning' | 'danger'
interface Toast { id: number; title: string; desc?: string; tone: ToastTone }

const ToastCtx = createContext<{ push: (t: Omit<Toast, 'id'>) => void }>({ push: () => {} })
export const useToast = () => useContext(ToastCtx)

const meta: Record<ToastTone, { icon: string; bar: string; bg: string; text: string }> = {
  success: { icon: 'check', bar: 'bg-success', bg: 'bg-success/10', text: 'text-success' },
  info: { icon: 'sparkle', bar: 'bg-info', bg: 'bg-info/10', text: 'text-info' },
  warning: { icon: 'alert', bar: 'bg-warning', bg: 'bg-warning/10', text: 'text-[#B45309]' },
  danger: { icon: 'x', bar: 'bg-danger', bg: 'bg-danger/10', text: 'text-danger' },
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const push = useCallback((t: Omit<Toast, 'id'>) => {
    const id = Date.now() + Math.floor(Math.random() * 1000)
    setToasts(p => [...p, { ...t, id }])
    setTimeout(() => setToasts(p => p.filter(x => x.id !== id)), 3600)
  }, [])
  return (
    <ToastCtx.Provider value={{ push }}>
      {children}
      <div className="fixed bottom-5 right-5 z-[200] space-y-3 w-[min(92vw,360px)]">
        {toasts.map(t => {
          const m = meta[t.tone]
          return (
            <div key={t.id} className="card shadow-premium overflow-hidden flex animate-slide-in">
              <div className={`w-1.5 ${m.bar}`} />
              <div className="flex items-start gap-3 p-3.5 flex-1">
                <div className={`w-8 h-8 rounded-lg grid place-items-center shrink-0 ${m.bg} ${m.text}`}>
                  <Icon name={m.icon} className="w-4.5 h-4.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-night-900">{t.title}</p>
                  {t.desc && <p className="text-xs text-night-400 mt-0.5">{t.desc}</p>}
                </div>
                <button onClick={() => setToasts(p => p.filter(x => x.id !== t.id))} className="text-night-300 hover:text-night-600">
                  <Icon name="x" className="w-4 h-4" />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </ToastCtx.Provider>
  )
}
