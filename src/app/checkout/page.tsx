import type { Metadata } from 'next';
import { CheckoutForm } from '@/components/cart/CheckoutForm';
export const metadata: Metadata = { title: 'Checkout', robots: { index: false, follow: false } };
export default function CheckoutPage() { return <div className="min-h-screen bg-ivory pb-24 pt-32"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><p className="text-xs font-bold uppercase tracking-[.24em] text-crimson">Final step</p><h1 className="mt-3 text-4xl font-black text-ink sm:text-6xl">Checkout</h1><p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-600">One focused page with guest checkout, order type and payment selection.</p><div className="mt-9"><CheckoutForm /></div></div></div>; }
