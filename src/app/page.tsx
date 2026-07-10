'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/services/api';
import { BUNDLED_PRODUCTS } from '@/data/products';
import { OPERATOR_INFO, CATEGORIES } from '@/utils/constants';
import { detectOperator } from '@/utils/operator';
import { validatePhone } from '@/utils/validators';
import type { Category, Product } from '@/types';

const operators = ['0', '1', '3'] as const;

export default function Home() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [operator, setOperator] = useState<string>('0');
  const [category, setCategory] = useState<Category>('load');
  const [selected, setSelected] = useState<Product | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const products = useMemo(() => BUNDLED_PRODUCTS.filter(p => p.operator === operator && p.category === category), [operator, category]);
  const detected = phone.length >= 4 ? detectOperator(phone) : null;

  const onPhone = (value: string) => {
    const clean = value.replace(/\D/g, '').slice(0, 11);
    setPhone(clean); setError('');
    if (clean.length >= 4) { const found = detectOperator(clean); if (found) { setOperator(found); setSelected(null); } }
  };

  const submit = async () => {
    if (!selected) return;
    if (!validatePhone(phone).valid) { setError('Please enter a valid 11-digit Philippine mobile number.'); return; }
    setBusy(true); setError('');
    try {
      const res = await apiClient.createOrder(phone, selected.planId, localStorage.getItem('openid') || undefined);
      if (res.code === 0 && res.data) { localStorage.setItem('lastPhone', phone); localStorage.setItem('currentOrder', JSON.stringify({ ...res.data, productName: selected.name })); router.push(`/payment?orderNo=${res.data.orderNo}`); }
      else setError(res.message || 'Unable to create order. Please try again.');
    } catch { setError('Connection error. Please try again.'); } finally { setBusy(false); }
  };

  return <main className="min-h-screen bg-[#f6f8fb] text-slate-900">
    <section className="hero-bg px-5 pb-10 pt-6 text-white"><div className="mx-auto max-w-5xl">
      <nav className="flex items-center justify-between"><div className="flex items-center gap-3"><div className="logo-mark">⚡</div><span className="text-xl font-extrabold tracking-tight">SULIT<span className="text-cyan-300">LOAD</span></span></div><span className="rounded-full border border-white/20 px-3 py-1 text-xs font-medium text-cyan-100">🇵🇭 Philippines</span></nav>
      <div className="mt-12 max-w-xl"><p className="mb-3 text-sm font-bold uppercase tracking-[.2em] text-cyan-300">Fast. Easy. Sulit.</p><h1 className="text-4xl font-black leading-tight sm:text-5xl">Stay connected.<br/><span className="text-cyan-300">Load in seconds.</span></h1><p className="mt-4 max-w-md text-base leading-7 text-slate-200">Top up your mobile load or data anytime. Secure payments, instant delivery.</p></div>
    </div></section>
    <section className="relative z-10 mx-auto -mt-6 max-w-5xl px-5 pb-16"><div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
      <div className="card p-5 sm:p-7"><div className="mb-6 flex items-center gap-3"><div className="step">1</div><div><h2 className="text-lg font-extrabold">Enter mobile number</h2><p className="text-sm text-slate-500">We&apos;ll detect your network automatically</p></div></div>
        <label className="label">Philippine mobile number</label><div className="phone-wrap"><span className="text-sm font-bold text-slate-400">+63</span><input value={phone} onChange={e => onPhone(e.target.value)} placeholder="9XX XXX XXXX" inputMode="numeric"/><span className="text-lg">{detected ? '✓' : '📱'}</span></div>
        <div className="mt-6 flex items-center justify-between"><div><p className="label mb-0">Choose network</p><p className="text-xs text-slate-400">Tap to switch if needed</p></div><div className="flex gap-2">{operators.map(code => <button key={code} onClick={() => {setOperator(code);setSelected(null)}} className={`operator ${operator === code ? 'operator-active' : ''}`} style={operator === code ? {backgroundColor: OPERATOR_INFO[code].color} : {}}>{OPERATOR_INFO[code].name}</button>)}</div></div>
        <div className="mt-7 flex rounded-xl bg-slate-100 p-1">{CATEGORIES.map(c => <button key={c.key} onClick={() => {setCategory(c.key as Category);setSelected(null)}} className={`flex-1 rounded-lg py-3 text-sm font-bold ${category === c.key ? 'bg-white text-[#123a70] shadow-sm' : 'text-slate-500'}`}>{c.key === 'load' ? '📲  Regular Load' : '📡  Data Promos'}</button>)}</div>
      </div>
      <div className="card p-5 sm:p-7"><div className="mb-5 flex items-center gap-3"><div className="step">2</div><div><h2 className="text-lg font-extrabold">Select a promo</h2><p className="text-sm text-slate-500">Best value for your budget</p></div></div><div className="grid grid-cols-2 gap-3">{products.map(p => <button key={p.planId} onClick={() => setSelected(p)} className={`plan ${selected?.planId === p.planId ? 'plan-active' : ''}`}><span className="text-xl font-black">₱{p.amount}</span><span className="mt-1 text-xs text-slate-500">{p.name}</span></button>)}</div>{!products.length && <p className="py-8 text-center text-sm text-slate-400">No promos available right now.</p>}{error && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p>}{selected && <div className="mt-6 border-t border-slate-100 pt-5"><div className="mb-4 flex justify-between text-sm"><span className="text-slate-500">{selected.name}</span><b>₱{selected.amount}</b></div><button onClick={submit} disabled={busy} className="primary w-full">{busy ? 'Processing...' : `Continue to payment  •  ₱${selected.amount}`}</button></div>}</div>
    </div><div className="mt-6 flex flex-wrap justify-center gap-x-7 gap-y-2 text-xs font-medium text-slate-400"><span>🔒 Secure checkout</span><span>⚡ Instant delivery</span><span>💬 Support available</span></div></section>
  </main>;
}
