import type { Metadata } from 'next';
import { AuthForm } from '@/components/auth/AuthForm';
export const metadata: Metadata = { title: 'Login', robots: { index: false, follow: true } };
export default function LoginPage() { return <div className="min-h-screen bg-ivory px-4 pb-24 pt-32 sm:pt-36"><div className="mx-auto max-w-md"><p className="text-center text-xs font-bold uppercase tracking-[.24em] text-crimson">Welcome back</p><h1 className="mt-3 text-center text-4xl font-black text-ink sm:text-5xl">Sign in</h1><p className="mx-auto mt-4 max-w-sm text-center leading-7 text-zinc-600">Access previous orders and a lightweight restaurant focused profile.</p><div className="mt-8"><AuthForm mode="login" /></div></div></div>; }
