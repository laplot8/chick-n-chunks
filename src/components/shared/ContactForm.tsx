'use client';

import { useState } from 'react';
import { Button } from './Button';
import { useToast } from '@/providers/ToastProvider';
import { isValidEmail } from '@/lib/validation';
import { simulateRequest } from '@/services/mockApi';

export function ContactForm() {
  const { notify } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');
  const submit = async (event: React.FormEvent) => { event.preventDefault(); setError(''); if (form.name.trim().length < 2 || !isValidEmail(form.email) || form.message.trim().length < 10) { setError('Please complete all fields with valid information.'); return; } setLoading(true); try { await simulateRequest({ ok: true }); notify('Message captured for this demo.'); setForm({ name: '', email: '', message: '' }); } catch { notify('We couldn’t send the message. Please retry.', 'error'); } finally { setLoading(false); } };
  const field = 'mt-2 h-12 w-full rounded-xl border border-zinc-200 bg-white px-4 text-sm outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/[0.15]';
  return <form onSubmit={submit} className="rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-soft sm:p-8" noValidate><label className="block text-sm font-bold text-ink">Name<input className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" /></label><label className="mt-5 block text-sm font-bold text-ink">Email<input type="email" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" /></label><label className="mt-5 block text-sm font-bold text-ink">Message<textarea className="mt-2 min-h-36 w-full resize-none rounded-xl border border-zinc-200 bg-white p-4 text-sm outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/[0.15]" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value.slice(0, 600) })} /></label>{error && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm font-medium text-red-800">{error}</p>}<Button type="submit" className="mt-6 w-full" disabled={loading}>{loading ? 'Sending...' : 'Send Message'}</Button></form>;
}
