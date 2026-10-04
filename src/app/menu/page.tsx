import type { Metadata } from 'next';
import { MenuBrowser } from '@/components/menu/MenuBrowser';

export const metadata: Metadata = { title: 'Menu', description: 'Browse Chick N Chunks burgers, chicken, wraps, sides, deals and drinks.' };

export default function MenuPage() {
  return <div className="min-h-screen bg-ivory pb-24 pt-32 sm:pt-36"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><p className="text-xs font-bold uppercase tracking-[.24em] text-crimson">Full menu</p><h1 className="mt-3 text-4xl font-black tracking-tight text-ink sm:text-6xl">Find exactly what you’re craving.</h1><p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-600">Search, filter and jump into customization without unnecessary ordering friction.</p><div className="mt-10"><MenuBrowser /></div></div></div>;
}
