import { ShoppingBag } from 'lucide-react';
import { Button } from './Button';

export function EmptyState({ title, description, actionLabel = 'Explore Menu', href = '/menu' }: { title: string; description: string; actionLabel?: string; href?: string }) {
  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-8 text-center shadow-soft sm:p-12">
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-crimson/10 text-crimson"><ShoppingBag className="h-6 w-6" /></div>
      <h2 className="mt-5 text-2xl font-black text-ink">{title}</h2>
      <p className="mx-auto mt-3 max-w-md leading-7 text-zinc-600">{description}</p>
      <Button href={href} className="mt-6">{actionLabel}</Button>
    </div>
  );
}
