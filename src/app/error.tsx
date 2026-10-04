'use client';

import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/shared/Button';

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <div className="grid min-h-screen place-items-center bg-ivory px-4 py-24"><div className="max-w-lg text-center"><div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-crimson/10 text-crimson"><AlertTriangle className="h-7 w-7" /></div><h1 className="mt-6 text-4xl font-black text-ink">Something didn’t go as planned.</h1><p className="mt-4 leading-7 text-zinc-600">The page hit an unexpected problem. You can retry safely or return home.</p><div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row"><Button onClick={reset}>Try Again</Button><Button href="/" variant="secondary">Return Home</Button></div></div></div>;
}
