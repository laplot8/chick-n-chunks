'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CreditCard, MapPin, Package, Truck } from 'lucide-react';
import { Button } from '@/components/shared/Button';
import { useCart } from '@/providers/CartProvider';
import { useToast } from '@/providers/ToastProvider';
import { formatPrice } from '@/lib/format';
import { isValidEmail, isValidPakistanPhone } from '@/lib/validation';
import { business } from '@/data/business';
import { simulateRequest } from '@/services/mockApi';

type Errors = Partial<Record<'name' | 'phone' | 'email' | 'address' | 'area', string>>;

export function CheckoutForm() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const { notify } = useToast();
  const [orderType, setOrderType] = useState<'Delivery' | 'Takeaway'>('Delivery');
  const [payment, setPayment] = useState<'Cash on Delivery' | 'EasyPaisa' | 'JazzCash'>('Cash on Delivery');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '', area: '', landmark: '', notes: '', transactionId: '' });
  const itemCount = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);

  const validate = () => {
    const next: Errors = {};
    if (form.name.trim().length < 2) next.name = 'Enter your full name.';
    if (!isValidPakistanPhone(form.phone)) next.phone = 'Enter a valid Pakistani mobile number.';
    if (!isValidEmail(form.email)) next.email = 'Enter a valid email address.';
    if (orderType === 'Delivery' && form.address.trim().length < 8) next.address = 'Enter a complete delivery address.';
    if (orderType === 'Delivery' && form.area.trim().length < 2) next.area = 'Enter your area.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const update = (key: keyof typeof form, value: string) => { setForm((current) => ({ ...current, [key]: value })); setErrors((current) => ({ ...current, [key]: undefined })); };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!items.length) { notify('Your cart is empty.', 'warning'); router.push('/menu'); return; }
    if (!validate()) { notify('Please review the highlighted fields.', 'warning'); return; }
    setLoading(true);
    try {
      await simulateRequest({ ok: true }, false);
      window.sessionStorage.setItem('cnc-last-order', JSON.stringify({ id: 'CNC1049', total: subtotal, itemCount, orderType, payment, customer: form.name }));
      clearCart();
      router.push('/orders/success');
    } catch {
      notify('We couldn’t place your order right now. Please try again.', 'error');
    } finally { setLoading(false); }
  };

  const field = 'mt-2 h-12 w-full rounded-xl border bg-white px-4 text-sm outline-none transition focus:border-crimson focus:ring-2 focus:ring-crimson/[0.15]';
  return <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1fr_390px] lg:items-start" noValidate>
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-zinc-200 bg-white p-5 sm:p-7"><div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-crimson/10 text-crimson"><Package className="h-5 w-5" /></span><div><h2 className="text-xl font-black text-ink">Contact details</h2><p className="text-sm text-zinc-500">Guest checkout is enabled.</p></div></div><div className="mt-6 grid gap-5 sm:grid-cols-2"><label className="text-sm font-bold text-ink">Full Name<input className={`${field} ${errors.name ? 'border-red-500' : 'border-zinc-200'}`} value={form.name} onChange={(e) => update('name', e.target.value)} autoComplete="name" />{errors.name && <span className="mt-1 block text-xs font-medium text-red-700">{errors.name}</span>}</label><label className="text-sm font-bold text-ink">Phone Number<input className={`${field} ${errors.phone ? 'border-red-500' : 'border-zinc-200'}`} value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="0300 1234567" inputMode="tel" autoComplete="tel" />{errors.phone && <span className="mt-1 block text-xs font-medium text-red-700">{errors.phone}</span>}</label><label className="text-sm font-bold text-ink sm:col-span-2">Email<input className={`${field} ${errors.email ? 'border-red-500' : 'border-zinc-200'}`} value={form.email} onChange={(e) => update('email', e.target.value)} type="email" autoComplete="email" />{errors.email && <span className="mt-1 block text-xs font-medium text-red-700">{errors.email}</span>}</label></div></section>

      <section className="rounded-[2rem] border border-zinc-200 bg-white p-5 sm:p-7"><div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-gold/20 text-ink"><Truck className="h-5 w-5" /></span><div><h2 className="text-xl font-black text-ink">Order type</h2><p className="text-sm text-zinc-500">Delivery is free in this mock flow.</p></div></div><div className="mt-6 grid grid-cols-2 gap-3">{(['Delivery','Takeaway'] as const).map((type) => <button type="button" key={type} onClick={() => setOrderType(type)} className={`rounded-2xl border p-4 text-left transition ${orderType === type ? 'border-crimson bg-crimson/5 ring-1 ring-crimson' : 'border-zinc-200'}`}><span className="font-black text-ink">{type}</span><span className="mt-1 block text-xs text-zinc-500">{type === 'Delivery' ? 'Delivered to your address' : 'Collect from the restaurant'}</span></button>)}</div>{orderType === 'Delivery' && <div className="mt-6 grid gap-5 sm:grid-cols-2"><label className="text-sm font-bold text-ink sm:col-span-2">Address<input className={`${field} ${errors.address ? 'border-red-500' : 'border-zinc-200'}`} value={form.address} onChange={(e) => update('address', e.target.value)} autoComplete="street-address" />{errors.address && <span className="mt-1 block text-xs font-medium text-red-700">{errors.address}</span>}</label><label className="text-sm font-bold text-ink">Area<input className={`${field} ${errors.area ? 'border-red-500' : 'border-zinc-200'}`} value={form.area} onChange={(e) => update('area', e.target.value)} />{errors.area && <span className="mt-1 block text-xs font-medium text-red-700">{errors.area}</span>}</label><label className="text-sm font-bold text-ink">Nearby Landmark<input className={`${field} border-zinc-200`} value={form.landmark} onChange={(e) => update('landmark', e.target.value)} /></label></div>}<label className="mt-5 block text-sm font-bold text-ink">Order Notes<textarea className="mt-2 min-h-24 w-full resize-none rounded-xl border border-zinc-200 bg-white p-4 text-sm outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/[0.15]" value={form.notes} onChange={(e) => update('notes', e.target.value.slice(0, 250))} placeholder="Anything we should know?" /></label></section>

      <section className="rounded-[2rem] border border-zinc-200 bg-white p-5 sm:p-7"><div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-zinc-100 text-ink"><CreditCard className="h-5 w-5" /></span><div><h2 className="text-xl font-black text-ink">Payment method</h2><p className="text-sm text-zinc-500">Manual wallet instructions only in this phase.</p></div></div><div className="mt-6 grid gap-3">{(['Cash on Delivery','EasyPaisa','JazzCash'] as const).map((method) => <label key={method} className={`cursor-pointer rounded-2xl border p-4 transition ${payment === method ? 'border-crimson bg-crimson/5 ring-1 ring-crimson' : 'border-zinc-200'}`}><span className="flex items-center gap-3"><input type="radio" name="payment" value={method} checked={payment === method} onChange={() => setPayment(method)} className="accent-crimson" /><strong className="text-sm text-ink">{method}</strong></span>{method !== 'Cash on Delivery' && payment === method && <span className="mt-4 block rounded-xl bg-ivory p-4 text-sm leading-6 text-zinc-700">Send payment to <strong className="text-ink">{method === 'EasyPaisa' ? business.paymentNumbers.easypaisa : business.paymentNumbers.jazzcash}</strong><br/><span className="text-xs text-zinc-500">Placeholder number from centralized mock configuration.</span></span>}</label>)}</div>{payment !== 'Cash on Delivery' && <label className="mt-5 block text-sm font-bold text-ink">Transaction ID <span className="font-normal text-zinc-400">(optional)</span><input className={`${field} border-zinc-200`} value={form.transactionId} onChange={(e) => update('transactionId', e.target.value)} /></label>}</section>
    </div>

    <aside className="sticky top-28 rounded-[2rem] bg-ink p-6 text-white shadow-soft sm:p-7"><p className="text-xs font-bold uppercase tracking-[.22em] text-gold">Order summary</p><div className="mt-5 max-h-64 space-y-3 overflow-auto pr-1 text-sm">{items.map((item) => <div key={item.key} className="flex justify-between gap-3 text-white/70"><span>{item.quantity} × {item.name}</span><span>{formatPrice(item.unitPrice * item.quantity)}</span></div>)}</div><div className="mt-5 space-y-3 border-t border-white/10 pt-5 text-sm"><div className="flex justify-between text-white/60"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div><div className="flex justify-between text-white/60"><span>Delivery</span><span className="font-bold text-gold">FREE</span></div><div className="flex items-end justify-between border-t border-white/10 pt-4"><span className="font-bold">Total</span><strong className="text-2xl">{formatPrice(subtotal)}</strong></div></div><Button type="submit" className="mt-6 w-full" size="lg" disabled={loading}>{loading ? 'Placing Order...' : 'Place Order'}</Button><p className="mt-4 text-center text-xs leading-5 text-white/[0.45]">No real payment gateway or backend order is triggered in this presentation build.</p></aside>
  </form>;
}
