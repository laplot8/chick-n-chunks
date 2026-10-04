export function LoadingGrid({ count = 6 }: { count?: number }) {
  return <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{Array.from({ length: count }).map((_, index) => <div key={index} className="overflow-hidden rounded-3xl border border-zinc-200 bg-white"><div className="aspect-[4/3] animate-pulse bg-zinc-200" /><div className="space-y-3 p-5"><div className="h-5 w-2/3 animate-pulse rounded bg-zinc-200" /><div className="h-4 w-full animate-pulse rounded bg-zinc-100" /><div className="h-11 w-full animate-pulse rounded-xl bg-zinc-200" /></div></div>)}</div>;
}
