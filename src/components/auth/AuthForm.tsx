'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/shared/Button';
import { isValidEmail } from '@/lib/validation';
import { simulateRequest } from '@/services/mockApi';
import { useToast } from '@/providers/ToastProvider';

export function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const router = useRouter();
  const { notify } = useToast();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string }>({});
  const register = mode === 'register';

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const next: typeof errors = {};
    if (register && form.name.trim().length < 2) next.name = 'Enter your full name.';
    if (!isValidEmail(form.email)) next.email = 'Enter a valid email address.';
    if (form.password.length < 8) next.password = 'Use at least 8 characters.';
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    try {
      await simulateRequest({ ok: true });
      window.localStorage.setItem('cnc-demo-session', JSON.stringify({ name: form.name || 'Demo Customer', email: form.email }));
      notify(register ? 'Account created for this demo.' : 'Welcome back.');
      router.push('/profile');
    } catch { notify('We couldn’t complete that request. Please try again.', 'error'); }
    finally { setLoading(false); }
  };

  const input = 'mt-2 h-12 w-full rounded-xl border border-zinc-200 bg-white px-4 text-sm outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/[0.15]';
  return <form onSubmit={submit} className="rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-soft sm:p-8" noValidate>
    {register && <label className="block text-sm font-bold text-ink">Full Name<input className={input} value={form.name} onChange={(e) => { setForm({ ...form, name: e.target.value }); setErrors({ ...errors, name: undefined }); }} autoComplete="name" />{errors.name && <span className="mt-1 block text-xs text-red-700">{errors.name}</span>}</label>}
    <label className={`${register ? 'mt-5 ' : ''}block text-sm font-bold text-ink`}>Email<input className={input} type="email" value={form.email} onChange={(e) => { setForm({ ...form, email: e.target.value }); setErrors({ ...errors, email: undefined }); }} autoComplete="email" />{errors.email && <span className="mt-1 block text-xs text-red-700">{errors.email}</span>}</label>
    <label className="mt-5 block text-sm font-bold text-ink">Password<div className="relative"><input className={`${input} pr-12`} type={show ? 'text' : 'password'} value={form.password} onChange={(e) => { setForm({ ...form, password: e.target.value }); setErrors({ ...errors, password: undefined }); }} autoComplete={register ? 'new-password' : 'current-password'} /><button type="button" onClick={() => setShow((value) => !value)} className="absolute right-2 top-[18px] grid h-10 w-10 place-items-center rounded-lg text-zinc-500 hover:bg-zinc-100" aria-label={show ? 'Hide password' : 'Show password'}>{show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button></div>{errors.password && <span className="mt-1 block text-xs text-red-700">{errors.password}</span>}</label>
    {!register && <div className="mt-3 text-right"><Link href="/forgot-password" className="text-xs font-bold text-crimson">Forgot password?</Link></div>}
    <Button type="submit" className="mt-6 w-full" size="lg" disabled={loading}>{loading && <Loader2 className="h-4 w-4 animate-spin" />}{loading ? (register ? 'Creating Account...' : 'Signing In...') : (register ? 'Create Account' : 'Sign In')}</Button>
    <p className="mt-5 text-center text-sm text-zinc-500">{register ? 'Already have an account?' : 'New to Chick N Chunks?'} <Link href={register ? '/login' : '/register'} className="font-bold text-crimson">{register ? 'Sign in' : 'Create account'}</Link></p>
    {!register && <p className="mt-3 text-center text-xs text-zinc-400">You can also continue ordering as a guest.</p>}
  </form>;
}
