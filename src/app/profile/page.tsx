import Link from 'next/link';
import { ChevronRight, Heart, MapPin, ReceiptText, UserRound } from 'lucide-react';
import { Button } from '@/components/shared/Button';

export default function ProfilePage() {
  return <div className="min-h-screen bg-ivory pb-24 pt-32"><div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8"><div className="rounded-[2rem] bg-ink p-6 text-white shadow-soft sm:p-9"><div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-4"><div className="grid h-16 w-16 place-items-center rounded-2xl bg-crimson"><UserRound className="h-7 w-7" /></div><div><p className="text-sm text-white/50">Demo customer</p><h1 className="text-3xl font-black">Ayesha Khan</h1><p className="mt-1 text-sm text-white/60">ayesha@example.com</p></div></div><Button href="/menu" variant="secondary">Order Something</Button></div></div><div className="mt-7 grid gap-4 sm:grid-cols-2">{[
    { icon: ReceiptText, title: 'Previous Orders', text: 'Review orders and track recent activity.', href: '/profile/orders' },
    { icon: Heart, title: 'Favorites', text: 'A prepared state for saved menu items.', href: '/profile/favorites' },
    { icon: MapPin, title: 'Saved Information', text: 'A future home for delivery details.', href: '/profile/saved' },
    { icon: UserRound, title: 'Profile Details', text: 'Keep the account experience lightweight.', href: '/profile/details' }
  ].map(({ icon: Icon, title, text, href }) => <Link key={title} href={href} className="group flex items-center gap-4 rounded-3xl border border-zinc-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-soft"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-crimson/10 text-crimson"><Icon className="h-5 w-5" /></span><div className="min-w-0 flex-1"><h2 className="font-black text-ink">{title}</h2><p className="mt-1 text-sm leading-6 text-zinc-500">{text}</p></div><ChevronRight className="h-5 w-5 text-zinc-300 transition group-hover:translate-x-1" /></Link>)}</div></div></div>;
}
