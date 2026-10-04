import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Common = { children: ReactNode; className?: string; variant?: 'primary' | 'secondary' | 'ghost' | 'danger'; size?: 'sm' | 'md' | 'lg' };
type ButtonProps = Common & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };
type LinkProps = Common & { href: string };

const styles = {
  primary: 'bg-crimson text-white hover:bg-[#ee1d26] focus-visible:ring-crimson',
  secondary: 'bg-gold text-ink hover:bg-[#ffc857] focus-visible:ring-gold',
  ghost: 'border border-white/[0.15] bg-white/5 text-white hover:bg-white/10 focus-visible:ring-white/40',
  danger: 'bg-red-700 text-white hover:bg-red-600 focus-visible:ring-red-500'
};
const sizes = { sm: 'h-10 px-4 text-sm', md: 'h-12 px-5 text-sm sm:text-base', lg: 'h-14 px-6 text-base' };
const base = 'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition active:scale-[.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:cursor-not-allowed disabled:opacity-50';

export function Button(props: ButtonProps | LinkProps) {
  const variant = props.variant ?? 'primary';
  const size = props.size ?? 'md';
  const className = `${base} ${styles[variant]} ${sizes[size]} ${props.className ?? ''}`;
  if ('href' in props && props.href) {
    return <Link href={props.href} className={className}>{props.children}</Link>;
  }
  const { children, className: _ignored, variant: _variant, size: _size, ...buttonProps } = props as ButtonProps;
  return <button className={className} {...buttonProps}>{children}</button>;
}
