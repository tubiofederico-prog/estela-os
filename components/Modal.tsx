'use client'
import React from 'react'
import { Icon } from './Icon'

export function Modal({ open, onClose, title, sub, icon, children, footer, size = 'md' }: {
  open: boolean
  onClose: () => void
  title: string
  sub?: string
  icon?: string
  children: React.ReactNode
  footer?: React.ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl'
}) {
  if (!open) return null
  const sizes = { sm: 'max-w-md', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-4xl' }
  return (
    <div className="fixed inset-0 z-[150] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-night-950/50 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div className={`relative w-full ${sizes[size]} bg-white rounded-t-3xl sm:rounded-3xl shadow-premium animate-scale-in max-h-[92vh] flex flex-col`}>
        <div className="flex items-start gap-3 p-5 border-b border-night-100">
          {icon && (
            <div className="w-10 h-10 rounded-xl bg-night-900 text-white grid place-items-center shrink-0">
              <Icon name={icon} className="w-5 h-5" />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-night-900">{title}</h3>
            {sub && <p className="text-sm text-night-400 mt-0.5">{sub}</p>}
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg grid place-items-center text-night-400 hover:bg-night-50 hover:text-night-700">
            <Icon name="x" className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto flex-1">{children}</div>
        {footer && <div className="p-4 border-t border-night-100 flex items-center justify-end gap-2 bg-night-50/50 rounded-b-3xl">{footer}</div>}
      </div>
    </div>
  )
}
