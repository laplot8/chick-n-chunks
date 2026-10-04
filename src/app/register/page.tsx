import type { Metadata } from 'next';
import { AuthForm } from '@/components/auth/AuthForm';
export const metadata: Metadata = { title: 'Register', robots: { index: false, follow: true } };
export default function RegisterPage() { return <div className="min-h-screen bg-ivory px-4 pb-24 pt-32 sm:pt-36"><div className="mx-auto max-w-md"><p className="text-center text-xs font-bold uppercase tracking-[.24em] text-crimson">Optional account</p><h1 className="mt-3 text-center text-4xl font-black text-ink sm:text-5xl">Create account</h1><p className="mx-auto mt-4 max-w-sm text-center leading-7 text-zinc-600">Save time on future orders while guest checkout remains fully available.</p><div className="mt-8"><AuthForm mode="register" /></div></div></div>; }
