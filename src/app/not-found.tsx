import { Button } from '@/components/shared/Button';

export default function NotFound() {
  return <div className="grid min-h-[80vh] place-items-center bg-ivory px-4 pt-24 text-center"><div><p className="text-sm font-black uppercase tracking-[.28em] text-crimson">404</p><h1 className="mt-4 text-4xl font-black tracking-tight text-ink sm:text-6xl">Looks like this order got lost.</h1><p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-zinc-600">The page you’re looking for isn’t on the menu anymore.</p><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Button href="/">Back Home</Button><Button href="/menu" variant="secondary">Explore Menu</Button></div></div></div>;
}
