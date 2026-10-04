'use client';

import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';

export function OfflineBanner() {
  const online = useOnlineStatus();
  if (online) return null;
  return <div className="fixed inset-x-0 top-0 z-[100] flex items-center justify-center gap-2 bg-gold px-4 py-2 text-center text-sm font-semibold text-ink"><WifiOff className="h-4 w-4" /> You’re currently offline. Some features may be unavailable.</div>;
}
