'use client';

import { useState } from 'react';
import type { OrderStatus } from '@/types';
import { useToast } from '@/providers/ToastProvider';

const steps: Array<{ label: string; status: OrderStatus }> = [
  { label: 'Accept Order', status: 'confirmed' },
  { label: 'Preparing', status: 'preparing' },
  { label: 'Ready', status: 'ready' },
  { label: 'Out for Delivery', status: 'out-for-delivery' },
  { label: 'Delivered', status: 'delivered' }
];

export function AdminOrderActions({ initialStatus }: { initialStatus: OrderStatus }) {
  const [status, setStatus] = useState(initialStatus);
  const { notify } = useToast();
  return <div><p className="text-xs font-bold uppercase tracking-[.18em] text-zinc-400">Current status</p><div className="mt-2 inline-flex rounded-full bg-crimson/10 px-3 py-1 text-xs font-bold capitalize text-crimson">{status.replaceAll('-',' ')}</div><div className="mt-5 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">{steps.map((step) => <button key={step.status} onClick={() => { setStatus(step.status); notify(`Order updated to ${step.label}.`, 'info'); }} className={`rounded-xl border px-4 py-3 text-sm font-bold transition ${status === step.status ? 'border-crimson bg-crimson text-white' : 'border-zinc-200 bg-white hover:border-zinc-300'}`}>{step.label}</button>)}</div></div>;
}
