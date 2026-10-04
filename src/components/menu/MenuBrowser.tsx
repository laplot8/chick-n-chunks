'use client';

import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { categories, products } from '@/data/products';
import { ProductCard } from './ProductCard';
import { EmptyState } from '@/components/shared/EmptyState';

export function MenuBrowser({ initialCategory = 'all' }: { initialCategory?: string }) {
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return products.filter((product) => {
      const categoryMatch = category === 'all' || product.category === category;
      const searchMatch = !normalized || `${product.name} ${product.shortDescription} ${product.category}`.toLowerCase().includes(normalized);
      return categoryMatch && searchMatch;
    });
  }, [category, query]);

  return <div>
    <div className="sticky top-20 z-20 -mx-4 border-y border-zinc-200 bg-ivory/95 px-4 py-4 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border sm:px-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-md">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search burgers, deals, wings..." className="h-12 w-full rounded-xl border border-zinc-200 bg-white pl-12 pr-11 text-sm outline-none transition focus:border-crimson focus:ring-2 focus:ring-crimson/[0.15]" aria-label="Search menu" />
          {query && <button className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-zinc-500 hover:bg-zinc-100" onClick={() => setQuery('')} aria-label="Clear search"><X className="h-4 w-4" /></button>}
        </div>
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1" aria-label="Menu categories">
          <button onClick={() => setCategory('all')} className={`h-10 shrink-0 rounded-full px-4 text-sm font-bold transition ${category === 'all' ? 'bg-ink text-white' : 'bg-white text-zinc-600 ring-1 ring-zinc-200 hover:text-ink'}`}>All</button>
          {categories.map((item) => <button key={item.slug} onClick={() => setCategory(item.slug)} className={`h-10 shrink-0 rounded-full px-4 text-sm font-bold transition ${category === item.slug ? 'bg-ink text-white' : 'bg-white text-zinc-600 ring-1 ring-zinc-200 hover:text-ink'}`}>{item.name}</button>)}
        </div>
      </div>
    </div>
    <div className="mt-8">
      {visible.length ? <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{visible.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <EmptyState title="No matching items found." description="Try a different search or browse the full menu instead." actionLabel="Clear Filters" href="/menu" />}
    </div>
  </div>;
}
