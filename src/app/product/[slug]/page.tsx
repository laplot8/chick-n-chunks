import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { products, getProductBySlug } from '@/data/products';
import { formatPrice } from '@/lib/format';
import { SafeImage } from '@/components/shared/SafeImage';
import { ProductCustomizer } from '@/components/menu/ProductCustomizer';
import { ProductCard } from '@/components/menu/ProductCard';

export function generateStaticParams() { return products.map((product) => ({ slug: product.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata { const product = getProductBySlug(params.slug); return product ? { title: product.name, description: product.shortDescription } : { title: 'Product' }; }

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();
  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 3);
  const schema = { '@context': 'https://schema.org', '@type': 'Product', name: product.name, description: product.description, image: product.image, offers: { '@type': 'Offer', priceCurrency: 'PKR', price: product.price, availability: 'https://schema.org/InStock' } };
  return <div className="min-h-screen bg-ivory pb-24 pt-28 sm:pt-32"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><nav className="mb-6 flex items-center gap-1 overflow-hidden text-sm text-zinc-500" aria-label="Breadcrumb"><Link href="/menu">Menu</Link><ChevronRight className="h-4 w-4" /><Link href={`/menu/${product.category}`} className="capitalize">{product.category.replace('-', ' & ')}</Link><ChevronRight className="h-4 w-4" /><span className="truncate text-ink">{product.name}</span></nav><div className="grid gap-8 lg:grid-cols-[1.05fr_.95fr] lg:items-start"><div><div className="aspect-[4/3] overflow-hidden rounded-[2rem] bg-zinc-100 shadow-soft"><SafeImage src={product.image} alt={product.name} loading="eager" className="h-full w-full object-cover" /></div><div className="mt-6"><div className="flex flex-wrap items-center gap-2">{product.badges?.map((badge) => <span key={badge} className="rounded-full bg-ink px-3 py-1 text-xs font-bold text-white">{badge}</span>)}{product.spicy && <span className="rounded-full bg-crimson/10 px-3 py-1 text-xs font-bold text-crimson">Spicy</span>}</div><h1 className="mt-4 text-4xl font-black tracking-tight text-ink sm:text-6xl">{product.name}</h1><p className="mt-4 text-2xl font-black text-crimson">From {formatPrice(product.price)}</p><p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-600">{product.description}</p></div></div><ProductCustomizer product={product} /></div>{related.length > 0 && <section className="mt-16"><h2 className="text-3xl font-black text-ink">Complete your order</h2><p className="mt-2 text-zinc-600">More from the same menu category.</p><div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{related.map((item) => <ProductCard key={item.id} product={item} />)}</div></section>}</div></div>;
}
