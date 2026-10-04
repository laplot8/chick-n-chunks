'use client';

import { useState } from 'react';
import { Button } from '@/components/shared/Button';
import { useToast } from '@/providers/ToastProvider';
import { simulateRequest } from '@/services/mockApi';

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { notify } = useToast();
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (password.length < 8) { setError('Use at least 8 characters.'); return; }
    if (password !== confirmPassword) { setError('Passwords do not match.'); return; }
    setError(''); setLoading(true);
    try { await simulateRequest({ ok: true }); notify('Password reset simulated successfully.'); }
    catch { notify('We couldn’t reset the password.', 'error'); }
    finally { setLoading(false); }
  };
  const field = 'mt-2 h-12 w-full rounded-xl border border-zinc-200 px-4 outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/[0.15]';
  return <div className="min-h-screen bg-ivory px-4 pb-24 pt-32"><form onSubmit={submit} className="mx-auto max-w-md rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-soft sm:p-8"><p className="text-xs font-bold uppercase tracking-[.22em] text-crimson">Secure account</p><h1 className="mt-3 text-3xl font-black text-ink">Set a new password</h1><label className="mt-6 block text-sm font-bold text-ink">New password<input type="password" value={password} onChange={(e) => { setPassword(e.target.value); setError(''); }} className={field} /></label><label className="mt-5 block text-sm font-bold text-ink">Confirm password<input type="password" value={confirmPassword} onChange={(e) => { setConfirmPassword(e.target.value); setError(''); }} className={field} /></label>{error && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm font-medium text-red-800">{error}</p>}<Button type="submit" className="mt-6 w-full" disabled={loading}>{loading ? 'Updating...' : 'Update Password'}</Button></form></div>;
}
