import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MenuBrowser } from '@/components/menu/MenuBrowser';
import { categories } from '@/data/products';

export function generateStaticParams() { return categories.map((category) => ({ category: category.slug })); }

export function generateMetadata({ params }: { params: { category: string } }): Metadata {
  const item = categories.find((category) => category.slug === params.category);
  return { title: item ? `${item.name} Menu` : 'Menu', description: item ? `Browse ${item.name.toLowerCase()} at Chick N Chunks.` : 'Browse the Chick N Chunks menu.' };
}

export default function CategoryMenuPage({ params }: { params: { category: string } }) {
  const item = categories.find((category) => category.slug === params.category);
  if (!item) notFound();
  return <div className="min-h-screen bg-ivory pb-24 pt-32 sm:pt-36"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><p className="text-xs font-bold uppercase tracking-[.24em] text-crimson">Menu category</p><h1 className="mt-3 text-4xl font-black tracking-tight text-ink sm:text-6xl">{item.name}</h1><p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-600">Browse the category or switch instantly using the menu filters.</p><div className="mt-10"><MenuBrowser initialCategory={item.slug} /></div></div></div>;
}
