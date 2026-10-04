'use client';

import { usePathname } from 'next/navigation';
import { Header } from './Header';
import { Footer } from './Footer';
import { MobileNavigation } from './MobileNavigation';

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const admin = pathname.startsWith('/admin');
  if (admin) return <>{children}</>;
  return <><Header /><main>{children}</main><Footer /><MobileNavigation /></>;
}
