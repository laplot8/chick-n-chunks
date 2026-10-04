import Link from 'next/link';
import { Clock3, CookingPot, DollarSign, PackageCheck, ReceiptText } from 'lucide-react';
import { mockOrders } from '@/data/orders';
import { formatPrice } from '@/lib/format';

export default function AdminDashboardPage() {
  const cards = [
    { label: "Today's Orders", value: '42', icon: ReceiptText },
    { label: "Today's Revenue", value: 'Rs. 74,850', icon: DollarSign },
    { label: 'Pending Orders', value: '6', icon: Clock3 },
    { label: 'Preparing', value: '9', icon: CookingPot },
    { label: 'Completed', value: '27', icon: PackageCheck }
  ];
  return <div className="mx-auto max-w-7xl"><div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-sm text-zinc-500">Operational snapshot</p><h2 className="mt-1 text-3xl font-black">Dashboard</h2></div><p className="text-xs text-zinc-400">Mock metrics for presentation only</p></div><div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">{cards.map(({ label, value, icon: Icon }) => <div key={label} className="rounded-2xl border border-zinc-200 bg-white p-5"><span className="grid h-10 w-10 place-items-center rounded-xl bg-crimson/10 text-crimson"><Icon className="h-4 w-4" /></span><p className="mt-5 text-xs font-bold uppercase tracking-wide text-zinc-400">{label}</p><strong className="mt-1 block text-2xl text-ink">{value}</strong></div>)}</div><section className="mt-7 overflow-hidden rounded-3xl border border-zinc-200 bg-white"><div className="flex items-center justify-between border-b border-zinc-200 p-5 sm:p-6"><div><h3 className="text-xl font-black">Recent Orders</h3><p className="mt-1 text-sm text-zinc-500">Designed for fast operational scanning.</p></div><Link href="/admin/orders" className="text-sm font-bold text-crimson">View all</Link></div><div className="divide-y divide-zinc-100">{mockOrders.map((order) => <Link key={order.id} href={`/admin/orders/${order.id}`} className="grid gap-3 p-5 transition hover:bg-zinc-50 sm:grid-cols-[1fr_1fr_.8fr_.8fr] sm:items-center"><div><strong>#{order.id}</strong><p className="mt-1 text-sm text-zinc-500">{order.customer}</p></div><div className="text-sm text-zinc-600">{order.type}<span className="block text-xs text-zinc-400">{order.payment}</span></div><span className="w-fit rounded-full bg-crimson/10 px-3 py-1 text-xs font-bold capitalize text-crimson">{order.status.replaceAll('-',' ')}</span><strong className="sm:text-right">{formatPrice(order.total)}</strong></Link>)}</div></section></div>;
}
