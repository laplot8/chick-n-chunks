import type { Metadata } from 'next';
import { CartView } from '@/components/cart/CartView';

export const metadata: Metadata = { title: 'Cart', robots: { index: false, follow: true } };
export default function CartPage() { return <div className="min-h-screen bg-ivory pb-24 pt-32"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><p className="text-xs font-bold uppercase tracking-[.24em] text-crimson">Your order</p><h1 className="mt-3 text-4xl font-black text-ink sm:text-6xl">Cart</h1><div className="mt-9"><CartView /></div></div></div>; }
