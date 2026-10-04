'use client';

import { useEffect, useRef } from 'react';
import { AlertTriangle, X } from 'lucide-react';

export function ConfirmDialog({ open, title, description, confirmLabel = 'Confirm', cancelLabel = 'Cancel', destructive = false, onConfirm, onCancel }: { open: boolean; title: string; description: string; confirmLabel?: string; cancelLabel?: string; destructive?: boolean; onConfirm: () => void; onCancel: () => void }) {
  const cancelRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCancel();
      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter((element) => !element.hasAttribute('disabled'));
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    cancelRef.current?.focus();
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; previous?.focus(); };
  }, [open, onCancel]);
  if (!open) return null;
  return <div className="fixed inset-0 z-[110] grid place-items-center bg-black/60 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.currentTarget === event.target) onCancel(); }}><div ref={dialogRef} role="alertdialog" aria-modal="true" aria-labelledby="confirm-title" aria-describedby="confirm-description" className="w-full max-w-md rounded-[2rem] border border-white/10 bg-charcoal p-6 text-white shadow-soft"><div className="flex items-start justify-between gap-4"><span className="grid h-12 w-12 place-items-center rounded-xl bg-gold/[0.15] text-gold"><AlertTriangle className="h-5 w-5" /></span><button className="grid h-10 w-10 place-items-center rounded-xl text-white/60 hover:bg-white/10 hover:text-white" onClick={onCancel} aria-label="Close dialog"><X className="h-4 w-4" /></button></div><h2 id="confirm-title" className="mt-6 text-2xl font-black">{title}</h2><p id="confirm-description" className="mt-3 text-sm leading-6 text-white/60">{description}</p><div className="mt-7 flex justify-end gap-3"><button ref={cancelRef} className="h-11 rounded-xl border border-white/[0.15] px-4 text-sm font-bold text-white hover:bg-white/10" onClick={onCancel}>{cancelLabel}</button><button className={`h-11 rounded-xl px-4 text-sm font-bold text-white ${destructive ? 'bg-red-700 hover:bg-red-600' : 'bg-crimson hover:bg-[#ee1d26]'}`} onClick={onConfirm}>{confirmLabel}</button></div></div></div>;
}
