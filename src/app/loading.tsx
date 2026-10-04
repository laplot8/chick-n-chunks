import { LoadingGrid } from '@/components/shared/LoadingGrid';

export default function Loading() {
  return <div className="min-h-screen bg-ivory pt-32"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="mb-8 h-12 w-72 animate-pulse rounded-xl bg-zinc-200" /><LoadingGrid /></div></div>;
}
