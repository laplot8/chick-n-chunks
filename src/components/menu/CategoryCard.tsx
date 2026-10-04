import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SafeImage } from '@/components/shared/SafeImage';

export function CategoryCard({ category }: { category: { slug: string; name: string; image: string } }) {
  return <Link href={`/menu/${category.slug}`} className="group relative min-h-48 overflow-hidden rounded-3xl bg-zinc-900"><SafeImage src={category.image} alt={category.name} className="absolute inset-0 h-full w-full object-cover opacity-75 transition duration-500 group-hover:scale-105 group-hover:opacity-90" /><div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" /><div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white"><h3 className="text-xl font-black">{category.name}</h3><span className="grid h-10 w-10 place-items-center rounded-full bg-white text-ink transition group-hover:rotate-12"><ArrowUpRight className="h-4 w-4" /></span></div></Link>;
}
