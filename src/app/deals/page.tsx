import type { Metadata } from 'next';
import { BadgePercent } from 'lucide-react';
import { ProductCard } from '@/components/menu/ProductCard';
import { products } from '@/data/products';
export const metadata: Metadata = { title: 'Deals', description: 'Explore value focused Chick N Chunks meal deals.' };
export default function DealsPage() { const deals = products.filter((product) => product.category === 'deals'); return <div className="min-h-screen bg-ivory pb-24 pt-32"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="rounded-[2rem] bg-ink p-7 text-white sm:p-10"><BadgePercent className="h-8 w-8 text-gold" /><p className="mt-7 text-xs font-bold uppercase tracking-[.24em] text-gold">Meal value</p><h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight sm:text-6xl">Deals built for bigger cravings.</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-white/60">Presentation ready combos with clear savings and no hidden ordering complexity.</p></div><div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{deals.map((product) => <ProductCard key={product.id} product={product} />)}</div></div></div>; }
