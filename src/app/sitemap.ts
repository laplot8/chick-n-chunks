import type { MetadataRoute } from 'next';
import { products, categories } from '@/data/products';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
  const routes = ['', '/menu', '/deals', '/about', '/contact', '/login', '/register'];
  return [
    ...routes.map((route) => ({ url: `${base}${route}`, changeFrequency: 'weekly' as const, priority: route === '' ? 1 : 0.7 })),
    ...categories.map((category) => ({ url: `${base}/menu/${category.slug}`, changeFrequency: 'weekly' as const, priority: 0.8 })),
    ...products.map((product) => ({ url: `${base}/product/${product.slug}`, changeFrequency: 'weekly' as const, priority: 0.8 }))
  ];
}
