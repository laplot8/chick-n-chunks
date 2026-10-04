'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Info, X, AlertTriangle } from 'lucide-react';
import type { ToastType } from '@/types';

type Toast = { id: number; message: string; type: ToastType };
type ToastContextValue = { notify: (message: string, type?: ToastType) => void };
const ToastContext = createContext<ToastContextValue | null>(null);

const iconMap = {
  success: CheckCircle2,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const notify = useCallback((message: string, type: ToastType = 'success') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((current) => [...current, { id, message, type }]);
    window.setTimeout(() => setToasts((current) => current.filter((toast) => toast.id !== id)), 3200);
  }, []);

  const value = useMemo(() => ({ notify }), [notify]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-x-3 bottom-24 z-[90] flex flex-col items-end gap-2 sm:bottom-5" aria-live="polite" aria-atomic="true">
        {toasts.map((toast) => {
          const Icon = iconMap[toast.type];
          return (
            <div key={toast.id} className="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border border-white/10 bg-charcoal/95 px-4 py-3 text-sm text-white shadow-soft backdrop-blur-md">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              <span className="flex-1 leading-6">{toast.message}</span>
              <button className="rounded-full p-1 text-white/70 hover:bg-white/10 hover:text-white" onClick={() => setToasts((current) => current.filter((item) => item.id !== toast.id))} aria-label="Dismiss notification">
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used within ToastProvider');
  return context;
}
