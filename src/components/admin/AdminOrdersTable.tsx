'use client';

import Link from 'next/link';
import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { MockOrder } from '@/types';
import { formatPrice } from '@/lib/format';

export function AdminOrdersTable({ orders }: { orders: MockOrder[] }) {
  const [query, setQuery] = useState('');
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return orders;
    return orders.filter((order) => `${order.id} ${order.customer} ${order.phone} ${order.status}`.toLowerCase().includes(q));
  }, [orders, query]);
  return <><div className="mt-6 flex max-w-md items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4"><Search className="h-4 w-4 text-zinc-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} className="h-12 flex-1 bg-transparent text-sm outline-none" placeholder="Search order or customer" aria-label="Search admin orders" /></div><div className="mt-6 overflow-hidden rounded-3xl border border-zinc-200 bg-white">{visible.length ? <div className="divide-y divide-zinc-100">{visible.map((order) => <Link href={`/admin/orders/${order.id}`} key={order.id} className="grid gap-3 p-5 transition hover:bg-zinc-50 md:grid-cols-[.8fr_1fr_.8fr_.8fr_.7fr] md:items-center"><div><strong>#{order.id}</strong><p className="mt-1 text-xs text-zinc-400">{order.createdAt}</p></div><div><strong className="text-sm">{order.customer}</strong><p className="mt-1 text-xs text-zinc-500">{order.phone}</p></div><span className="text-sm text-zinc-600">{order.type}</span><span className="w-fit rounded-full bg-zinc-100 px-3 py-1 text-xs font-bold capitalize text-zinc-700">{order.status.replaceAll('-',' ')}</span><strong className="md:text-right">{formatPrice(order.total)}</strong></Link>)}</div> : <div className="p-8 text-center"><strong>No matching orders</strong><p className="mt-2 text-sm text-zinc-500">Try a different order number, customer or phone.</p></div>}</div></>;
}
