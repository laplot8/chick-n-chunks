'use client';

import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '@/providers/CartProvider';
import { formatPrice } from '@/lib/format';

export function StickyCartBar() {
  const { itemCount, subtotal } = useCart();
  if (!itemCount) return null;
  return (
    <Link
      href="/cart"
      className="fixed inset-x-4 bottom-24 z-30 flex h-14 items-center justify-between rounded-2xl bg-crimson px-4 font-bold text-white shadow-glow sm:bottom-5 sm:left-auto sm:right-5 sm:w-80 transition hover:bg-[#ee1d26]"
    >
      <span className="flex items-center gap-2">
        <ShoppingBag className="h-5 w-5" />
        {itemCount} {itemCount === 1 ? 'Item' : 'Items'} • {formatPrice(subtotal)}
      </span>
      <span className="text-sm">View Cart</span>
    </Link>
  );
}
