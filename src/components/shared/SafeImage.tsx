'use client';

import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

type Props = { src: string; alt: string; className?: string; loading?: 'eager' | 'lazy' };

export function SafeImage({ src, alt, className = '', loading = 'lazy' }: Props) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <div className={`grid place-items-center bg-gradient-to-br from-zinc-800 to-zinc-950 ${className}`} role="img" aria-label={`${alt} image unavailable`}><UtensilsCrossed className="h-10 w-10 text-gold/70" /></div>;
  }
  return <img src={src} alt={alt} className={className} loading={loading} decoding="async" onError={() => setFailed(true)} />;
}
