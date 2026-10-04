'use client';

import Link from 'next/link';
import { Home, MenuSquare, Percent, ReceiptText, UserRound } from 'lucide-react';
import { usePathname } from 'next/navigation';

const items = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Menu', href: '/menu', icon: MenuSquare },
  { label: 'Deals', href: '/deals', icon: Percent },
  { label: 'Orders', href: '/profile/orders', icon: ReceiptText },
  { label: 'Profile', href: '/profile', icon: UserRound }
];

export function MobileNavigation() {
  const pathname = usePathname();
  if (pathname.startsWith('/admin')) return null;
  return <nav className="fixed inset-x-3 bottom-[max(.75rem,env(safe-area-inset-bottom))] z-40 grid grid-cols-5 rounded-2xl border border-white/10 bg-charcoal/95 p-1.5 text-white shadow-soft backdrop-blur-xl sm:hidden" aria-label="Bottom navigation">{items.map(({ label, href, icon: Icon }) => { const active = href === '/' ? pathname === '/' : pathname.startsWith(href); return <Link key={href} href={href} className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-[10px] font-semibold transition ${active ? 'bg-crimson text-white' : 'text-white/[0.65] hover:bg-white/10 hover:text-white'}`}><Icon className="h-5 w-5" /><span>{label}</span></Link>; })}</nav>;
}
