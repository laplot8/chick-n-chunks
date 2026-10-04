'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/shared/Button';
import { formatPrice } from '@/lib/format';

type LastOrder = { id: string; total: number; itemCount: number; orderType: string; payment: string; customer: string };

export function OrderSuccessCard() {
  const [order, setOrder] = useState<LastOrder | null>(null);
  useEffect(() => { try { const saved = window.sessionStorage.getItem('cnc-last-order'); if (saved) setOrder(JSON.parse(saved) as LastOrder); } catch { setOrder(null); } }, []);
  const id = order?.id ?? 'CNC1048';
  return <div className="mx-auto max-w-2xl rounded-[2rem] border border-zinc-200 bg-white p-6 text-center shadow-soft sm:p-10"><div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-50 text-emerald-600"><CheckCircle2 className="h-10 w-10" /></div><p className="mt-7 text-xs font-bold uppercase tracking-[.22em] text-crimson">Order confirmed</p><h1 className="mt-3 text-4xl font-black text-ink sm:text-5xl">We’ve received your order.</h1><p className="mx-auto mt-4 max-w-lg leading-7 text-zinc-600">We’ll begin preparing it shortly. This is a mock confirmation flow for the client presentation.</p><div className="mt-8 grid gap-3 rounded-2xl bg-ivory p-5 text-left text-sm sm:grid-cols-2"><div><span className="block text-zinc-500">Order number</span><strong className="mt-1 block text-ink">#{id}</strong></div><div><span className="block text-zinc-500">Total</span><strong className="mt-1 block text-ink">{order ? formatPrice(order.total) : 'Rs. 2,350'}</strong></div><div><span className="block text-zinc-500">Order type</span><strong className="mt-1 block text-ink">{order?.orderType ?? 'Delivery'}</strong></div><div><span className="block text-zinc-500">Payment</span><strong className="mt-1 block text-ink">{order?.payment ?? 'Cash on Delivery'}</strong></div></div><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Button href={`/orders/${id}`}>Track Order</Button><Button href="/menu" variant="secondary">Back to Menu</Button></div></div>;
}
