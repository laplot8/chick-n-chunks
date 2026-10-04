'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, ReceiptText, UtensilsCrossed, Tags, UsersRound, Settings, ArrowLeft } from 'lucide-react';

const nav = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Orders', href: '/admin/orders', icon: ReceiptText },
  { label: 'Menu', href: '/admin/menu', icon: UtensilsCrossed },
  { label: 'Categories', href: '/admin/categories', icon: Tags },
  { label: 'Customers', href: '/admin/customers', icon: UsersRound },
  { label: 'Settings', href: '/admin/settings', icon: Settings }
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return <div className="min-h-screen bg-zinc-100 text-ink"><aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-zinc-200 bg-ink p-5 text-white lg:block"><Link href="/admin" className="flex items-center gap-3 font-black"><span className="grid h-11 w-11 place-items-center rounded-xl bg-crimson text-xs">CNC</span><span>Admin Preview</span></Link><nav className="mt-8 space-y-1">{nav.map(({ label, href, icon: Icon }) => { const active = href === '/admin' ? pathname === '/admin' : pathname.startsWith(href.split('#')[0]); return <Link key={label} href={href} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${active ? 'bg-crimson text-white' : 'text-white/60 hover:bg-white/[0.08] hover:text-white'}`}><Icon className="h-4 w-4" />{label}</Link>; })}</nav><Link href="/" className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-xl border border-white/10 px-3 py-3 text-sm font-semibold text-white/60 hover:bg-white/[0.08] hover:text-white"><ArrowLeft className="h-4 w-4" />Back to restaurant</Link></aside><div className="lg:pl-64"><header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/95 backdrop-blur"><div className="flex h-[72px] items-center justify-between px-4 py-4 sm:px-6 lg:px-8"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-crimson">Role: Admin</p><h1 className="font-black">Chick N Chunks Operations</h1></div><Link href="/" className="rounded-xl border border-zinc-200 px-4 py-2 text-sm font-bold hover:bg-zinc-50 lg:hidden">Restaurant</Link></div></header><nav className="no-scrollbar flex gap-2 overflow-x-auto border-b border-zinc-200 bg-white px-4 py-3 lg:hidden" aria-label="Admin mobile navigation">{nav.map(({ label, href, icon: Icon }) => { const active = href === '/admin' ? pathname === '/admin' : pathname.startsWith(href); return <Link key={label} href={href} className={`flex h-10 shrink-0 items-center gap-2 rounded-xl px-3 text-xs font-bold ${active ? 'bg-crimson text-white' : 'bg-zinc-100 text-zinc-600'}`}><Icon className="h-4 w-4" />{label}</Link>; })}</nav><main className="p-4 sm:p-6 lg:p-8">{children}</main></div></div>;
}
