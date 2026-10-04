'use client';

import { useState } from 'react';
import { Button } from '@/components/shared/Button';
import { useToast } from '@/providers/ToastProvider';

export function ProfileDetailsForm() {
  const { notify } = useToast();
  const [form, setForm] = useState({ name: 'Ayesha Khan', email: 'ayesha@example.com', phone: '0300 1234567' });
  const field = 'mt-2 h-12 w-full rounded-xl border border-zinc-200 px-4 outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15';
  return <form onSubmit={(event) => { event.preventDefault(); notify('Profile changes saved for this demo.', 'info'); }} className="mt-8 grid gap-5 rounded-3xl border border-zinc-200 bg-white p-7 sm:grid-cols-2"><label className="text-sm font-bold">Full Name<input className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label><label className="text-sm font-bold">Email<input className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label><label className="text-sm font-bold">Phone<input className={field} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label><Button type="submit" className="self-end">Save Demo Changes</Button></form>;
}
