import Link from 'next/link';
import { ChevronRight, ReceiptText } from 'lucide-react';
import { mockOrders } from '@/data/orders';
import { formatPrice } from '@/lib/format';

export default function PreviousOrdersPage() {
  return <div className="min-h-screen bg-ivory pb-24 pt-32"><div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8"><p className="text-xs font-bold uppercase tracking-[.24em] text-crimson">Account</p><h1 className="mt-3 text-4xl font-black text-ink sm:text-6xl">Previous Orders</h1><div className="mt-8 space-y-4">{mockOrders.map((order) => <Link key={order.id} href={`/orders/${order.id}`} className="group flex flex-col gap-4 rounded-3xl border border-zinc-200 bg-white p-5 transition hover:shadow-soft sm:flex-row sm:items-center"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-zinc-100 text-ink"><ReceiptText className="h-5 w-5" /></span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h2 className="font-black text-ink">#{order.id}</h2><span className="rounded-full bg-crimson/10 px-2.5 py-1 text-[10px] font-bold uppercase text-crimson">{order.status.replaceAll('-',' ')}</span></div><p className="mt-1 text-sm text-zinc-500">{order.items.map((item) => `${item.quantity}× ${item.name}`).join(' • ')}</p></div><div className="flex items-center justify-between gap-4 sm:justify-end"><strong className="text-ink">{formatPrice(order.total)}</strong><ChevronRight className="h-5 w-5 text-zinc-300 transition group-hover:translate-x-1" /></div></Link>)}</div></div></div>;
}
