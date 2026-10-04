'use client';

import { Minus, Plus, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useCart } from '@/providers/CartProvider';
import { useToast } from '@/providers/ToastProvider';
import { formatPrice } from '@/lib/format';
import { SafeImage } from '@/components/shared/SafeImage';
import { EmptyState } from '@/components/shared/EmptyState';
import { Button } from '@/components/shared/Button';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import { products } from '@/data/products';
import { ProductCard } from '@/components/menu/ProductCard';

export function CartView() {
  const { items, subtotal, removeItem, updateQuantity } = useCart();
  const { notify } = useToast();
  const router = useRouter();
  const [confirmKey, setConfirmKey] = useState<string | null>(null);

  if (!items.length) return <EmptyState title="Your cart is waiting for something delicious." description="Browse the menu and add your favorites. Your cart is stored locally for this mockup." />;

  const remove = (key: string, name: string) => {
    removeItem(key);
    setConfirmKey(null);
    notify(`${name} removed from cart.`, 'info');
  };

  return (
    <div className="space-y-12">
      <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:items-start">
        <div className="space-y-4">
          {items.map((item) => (
            <article key={item.key} className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-[0_8px_28px_rgba(0,0,0,.04)] sm:p-5">
              <div className="flex gap-4">
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-zinc-100 sm:h-28 sm:w-28">
                  <SafeImage src={item.image} alt={item.name} className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="font-black text-ink sm:text-lg">{item.name}</h2>
                      {item.selectedSize && <p className="mt-1 text-xs text-zinc-500">Size: {item.selectedSize.label}</p>}
                      {item.selectedExtras?.length ? <p className="mt-1 text-xs text-zinc-500">Extras: {item.selectedExtras.map((extra) => extra.label).join(', ')}</p> : null}
                    </div>
                    <strong className="shrink-0 text-sm text-ink sm:text-base">{formatPrice(item.unitPrice * item.quantity)}</strong>
                  </div>
                  {item.instructions && <p className="mt-2 line-clamp-2 text-xs text-zinc-500">“{item.instructions}”</p>}
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex h-10 items-center rounded-xl border border-zinc-200">
                      <button className="grid h-10 w-10 place-items-center" onClick={() => updateQuantity(item.key, item.quantity - 1)} aria-label={`Decrease ${item.name}`}>
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center text-sm font-black">{item.quantity}</span>
                      <button className="grid h-10 w-10 place-items-center" onClick={() => updateQuantity(item.key, item.quantity + 1)} aria-label={`Increase ${item.name}`}>
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <button className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-50" onClick={() => setConfirmKey(item.key)}>
                      <Trash2 className="h-4 w-4" /> Remove
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
        <aside className="sticky top-28 rounded-[2rem] bg-ink p-6 text-white shadow-soft sm:p-7">
          <p className="text-xs font-bold uppercase tracking-[.22em] text-gold">Order summary</p>
          <div className="mt-6 space-y-4 text-sm">
            <div className="flex justify-between text-white/[0.65]">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-white/[0.65]">
              <span>Delivery</span>
              <span className="font-bold text-gold">FREE</span>
            </div>
            <div className="border-t border-white/10 pt-4">
              <div className="flex items-end justify-between">
                <span className="font-bold">Total</span>
                <strong className="text-2xl">{formatPrice(subtotal)}</strong>
              </div>
            </div>
          </div>
          <Button onClick={() => router.push('/checkout')} className="mt-6 w-full" size="lg">
            Continue to Checkout
          </Button>
          <p className="mt-4 text-center text-xs leading-5 text-white/[0.45]">Guest checkout is available. No account required.</p>
        </aside>
      </div>

      <section className="border-t border-zinc-200/80 pt-10">
        <h2 className="text-3xl font-black text-ink">You may also like</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products
            .filter((product) => ['loaded-fries', 'hot-wings-8pc', 'chilled-cola'].includes(product.slug))
            .map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
        </div>
      </section>

      {confirmKey &&
        (() => {
          const target = items.find((item) => item.key === confirmKey);
          return (
            <ConfirmDialog
              open
              title="Remove this item?"
              description={target ? `${target.name} will be removed from your cart.` : 'This item will be removed from your cart.'}
              confirmLabel="Remove"
              cancelLabel="Keep"
              destructive
              onCancel={() => setConfirmKey(null)}
              onConfirm={() => target && remove(target.key, target.name)}
            />
          );
        })()}
    </div>
  );
}
