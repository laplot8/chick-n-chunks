'use client';

import { useMemo, useState } from 'react';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import type { Product, ProductOption } from '@/types';
import { formatPrice } from '@/lib/format';
import { Button } from '@/components/shared/Button';
import { useCart } from '@/providers/CartProvider';
import { useToast } from '@/providers/ToastProvider';

export function ProductCustomizer({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState<ProductOption | undefined>(product.sizes?.[0]);
  const [extras, setExtras] = useState<ProductOption[]>([]);
  const [instructions, setInstructions] = useState('');
  const { addItem } = useCart();
  const { notify } = useToast();

  const unitPrice = useMemo(() => product.price + (size?.priceDelta ?? 0) + extras.reduce((sum, extra) => sum + extra.priceDelta, 0), [product.price, size, extras]);
  const toggleExtra = (option: ProductOption) => setExtras((current) => current.some((item) => item.id === option.id) ? current.filter((item) => item.id !== option.id) : [...current, option]);
  const add = () => {
    addItem({ productId: product.id, name: product.name, image: product.image, price: product.price, quantity, selectedSize: size, selectedExtras: extras, instructions });
    notify(`${quantity} × ${product.name} added to cart.`);
  };

  return <div className="rounded-[2rem] border border-zinc-200 bg-white p-5 shadow-soft sm:p-7">
    {product.sizes?.length ? <fieldset><legend className="text-sm font-black text-ink">Choose Size</legend><div className="mt-3 grid grid-cols-2 gap-2">{product.sizes.map((option) => <button type="button" key={option.id} onClick={() => setSize(option)} className={`rounded-xl border px-4 py-3 text-left text-sm transition ${size?.id === option.id ? 'border-crimson bg-crimson/5 ring-1 ring-crimson' : 'border-zinc-200 hover:border-zinc-300'}`}><span className="font-bold text-ink">{option.label}</span>{option.priceDelta > 0 && <span className="mt-1 block text-xs text-zinc-500">+ {formatPrice(option.priceDelta)}</span>}</button>)}</div></fieldset> : null}
    {product.extras?.length ? <fieldset className="mt-6"><legend className="text-sm font-black text-ink">Add Extras</legend><div className="mt-3 grid gap-2">{product.extras.map((option) => { const checked = extras.some((item) => item.id === option.id); return <label key={option.id} className="flex cursor-pointer items-center justify-between rounded-xl border border-zinc-200 px-4 py-3"><span className="flex items-center gap-3"><input type="checkbox" checked={checked} onChange={() => toggleExtra(option)} className="h-4 w-4 accent-crimson" /><span className="text-sm font-semibold text-ink">{option.label}</span></span><span className="text-xs font-bold text-zinc-500">+ {formatPrice(option.priceDelta)}</span></label>; })}</div></fieldset> : null}
    <div className="mt-6"><label htmlFor="instructions" className="text-sm font-black text-ink">Special Instructions</label><textarea id="instructions" value={instructions} onChange={(event) => setInstructions(event.target.value.slice(0, 180))} placeholder="No onions, please." className="mt-3 min-h-24 w-full resize-none rounded-xl border border-zinc-200 bg-ivory/40 p-3 text-sm outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/[0.15]" /><p className="mt-1 text-right text-xs text-zinc-400">{instructions.length}/180</p></div>
    <div className="mt-6 flex items-center justify-between gap-4"><div className="flex h-12 items-center rounded-xl border border-zinc-200"><button onClick={() => setQuantity((value) => Math.max(1, value - 1))} className="grid h-12 w-12 place-items-center rounded-l-xl hover:bg-zinc-50" aria-label="Decrease quantity"><Minus className="h-4 w-4" /></button><span className="min-w-10 text-center font-black">{quantity}</span><button onClick={() => setQuantity((value) => Math.min(20, value + 1))} className="grid h-12 w-12 place-items-center rounded-r-xl hover:bg-zinc-50" aria-label="Increase quantity"><Plus className="h-4 w-4" /></button></div><span className="text-right"><span className="block text-xs uppercase tracking-wide text-zinc-500">Total</span><strong className="text-xl text-ink">{formatPrice(unitPrice * quantity)}</strong></span></div>
    <Button onClick={add} className="mt-5 w-full" size="lg"><ShoppingBag className="h-5 w-5" /> Add to Cart • {formatPrice(unitPrice * quantity)}</Button>
    <p className="mt-4 text-xs leading-5 text-zinc-500">Allergen details are a presentation placeholder. Confirm recipe and allergen information with restaurant operations before production launch.</p>
  </div>;
}
