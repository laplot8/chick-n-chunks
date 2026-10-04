'use client';

import { useState } from 'react';
import { Button } from '@/components/shared/Button';
import { isValidEmail } from '@/lib/validation';
import { useToast } from '@/providers/ToastProvider';
import { simulateRequest } from '@/services/mockApi';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { notify } = useToast();
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!isValidEmail(email)) { setError('Enter a valid email address.'); return; }
    setError(''); setLoading(true);
    try { await simulateRequest({ ok: true }); notify('Reset instructions simulated for this demo.', 'info'); }
    catch { notify('We couldn’t process that request.', 'error'); }
    finally { setLoading(false); }
  };
  return <div className="min-h-screen bg-ivory px-4 pb-24 pt-32"><form onSubmit={submit} className="mx-auto max-w-md rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-soft sm:p-8" noValidate><p className="text-xs font-bold uppercase tracking-[.22em] text-crimson">Account recovery</p><h1 className="mt-3 text-3xl font-black text-ink">Forgot password?</h1><p className="mt-3 text-sm leading-6 text-zinc-600">Enter your email. Production email delivery can be connected to Brevo later.</p><label className="mt-6 block text-sm font-bold text-ink">Email<input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setError(''); }} className="mt-2 h-12 w-full rounded-xl border border-zinc-200 px-4 outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/[0.15]" />{error && <span className="mt-1 block text-xs text-red-700">{error}</span>}</label><Button type="submit" className="mt-6 w-full" disabled={loading}>{loading ? 'Sending...' : 'Send Reset Instructions'}</Button></form></div>;
}
