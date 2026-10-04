'use client';

import Link from 'next/link';
import { Heart, Plus } from 'lucide-react';
import { useCart } from '@/providers/CartProvider';
import { useToast } from '@/providers/ToastProvider';
import { formatPrice } from '@/lib/format';
import type { Product } from '@/types';
import { SafeImage } from '@/components/shared/SafeImage';

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { notify } = useToast();
  const quickAdd = () => {
    addItem({ productId: product.id, name: product.name, image: product.image, price: product.price });
    notify(`${product.name} added to cart.`);
  };
  return <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-[0_10px_40px_rgba(0,0,0,.06)] transition duration-300 hover:-translate-y-1 hover:shadow-soft"><Link href={`/product/${product.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-zinc-100"><SafeImage src={product.image} alt={product.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />{product.badges?.[0] && <span className="absolute left-3 top-3 rounded-full bg-ink/90 px-3 py-1 text-[11px] font-bold text-white backdrop-blur">{product.badges[0]}</span>}<button onClick={(event) => { event.preventDefault(); notify('Saved to favorites for this demo.', 'info'); }} className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink shadow-sm transition hover:bg-white" aria-label={`Save ${product.name}`}><Heart className="h-4 w-4" /></button></Link><div className="flex flex-1 flex-col p-5"><div className="flex-1"><div className="flex items-start justify-between gap-3"><h3 className="text-lg font-black leading-tight text-ink"><Link href={`/product/${product.slug}`}>{product.name}</Link></h3>{product.spicy && <span className="rounded-full bg-crimson/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-crimson">Spicy</span>}</div><p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-600">{product.shortDescription}</p></div><div className="mt-5 flex items-center justify-between gap-3"><div><span className="font-black text-ink">{formatPrice(product.price)}</span>{product.compareAtPrice && <span className="ml-2 text-xs text-zinc-400 line-through">{formatPrice(product.compareAtPrice)}</span>}</div><button onClick={quickAdd} className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-crimson text-white transition hover:bg-[#ee1d26] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2" aria-label={`Quick add ${product.name}`}><Plus className="h-5 w-5" /></button></div></div></article>;
}
