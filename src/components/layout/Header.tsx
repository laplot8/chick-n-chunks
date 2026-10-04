'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, ShoppingBag, UserRound, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCart } from '@/providers/CartProvider';

const links = [
  ['Home', '/'], ['Menu', '/menu'], ['Deals', '/deals'], ['About', '/about'], ['Contact', '/contact']
] as const;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { itemCount } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const dark = pathname === '/' && !scrolled;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${dark ? 'bg-transparent' : 'border-b border-zinc-200/80 bg-ivory/95 backdrop-blur-md'}`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className={`flex items-center gap-3 font-black tracking-tight ${dark ? 'text-white' : 'text-ink'}`} aria-label="Chick N Chunks home">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-crimson text-sm text-white shadow-glow">CNC</span>
          <span className="hidden sm:inline">Chick N Chunks</span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {links.map(([label, href]) => {
            const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? dark
                      ? 'bg-white/15 text-white shadow-sm'
                      : 'bg-crimson/10 text-crimson'
                    : dark
                    ? 'text-white/80 hover:bg-white/10 hover:text-white'
                    : 'text-zinc-700 hover:bg-zinc-100 hover:text-ink'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/profile" className={`hidden h-11 w-11 place-items-center rounded-xl transition sm:grid ${dark ? 'text-white hover:bg-white/10' : 'text-ink hover:bg-zinc-100'}`} aria-label="Profile"><UserRound className="h-5 w-5" /></Link>
          <Link href="/cart" className={`relative grid h-11 w-11 place-items-center rounded-xl transition ${dark ? 'text-white hover:bg-white/10' : 'text-ink hover:bg-zinc-100'}`} aria-label={`Cart with ${itemCount} items`}>
            <ShoppingBag className="h-5 w-5" />
            {itemCount > 0 && <span className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-crimson px-1 text-[10px] font-black text-white">{itemCount}</span>}
          </Link>
          <button onClick={() => setOpen((value) => !value)} className={`grid h-11 w-11 place-items-center rounded-xl lg:hidden ${dark ? 'text-white hover:bg-white/10' : 'text-ink hover:bg-zinc-100'}`} aria-label="Toggle navigation" aria-expanded={open}>{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
        </div>
      </div>
      {open && <div className="border-t border-zinc-200 bg-ivory px-4 py-4 lg:hidden"><nav className="mx-auto grid max-w-7xl gap-1" aria-label="Mobile navigation">{links.map(([label, href]) => <Link key={href} href={href} className="rounded-xl px-4 py-3 font-semibold text-ink hover:bg-zinc-100">{label}</Link>)}<Link href="/orders/CNC1048" className="rounded-xl px-4 py-3 font-semibold text-ink hover:bg-zinc-100">Track Order</Link><Link href="/login" className="rounded-xl px-4 py-3 font-semibold text-crimson hover:bg-crimson/10">Login</Link></nav></div>}
    </header>
  );
}
