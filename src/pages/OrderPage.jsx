import React, { useState } from 'react';
import { Calendar, CheckCircle2, CreditCard, MapPin, ShieldCheck, Store, Truck } from 'lucide-react';

export default function OrderPage({ cart, promoApplied, onApplyPromo, onCompleteOrder }) {
  const [fulfillment, setFulfillment] = useState('delivery');
  const [date, setDate] = useState('2026-12-28');
  const [slot, setSlot] = useState('2:00 PM – 4:00 PM');
  const [payment, setPayment] = useState('card');
  const [promoInput, setPromoInput] = useState(promoApplied ? 'SWEET20' : '');
  const [form, setForm] = useState({ name: '', phone: '', address: '', giftNote: '' });

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = promoApplied ? subtotal * 0.2 : 0;
  const deliveryFee = fulfillment === 'pickup' || subtotal >= 60 || subtotal === 0 ? 0 : 8;
  const total = Math.max(0, subtotal - discount + deliveryFee);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    onCompleteOrder({
      id: `SC-${Math.floor(4822 + Math.random() * 900)}`,
      customer: form.name || 'Guest Customer',
      phone: form.phone,
      address: fulfillment === 'delivery' ? form.address : 'Sweets City Flagship Pickup',
      fulfillment, date, slot, giftNote: form.giftNote, payment, items: cart, subtotal, discount, deliveryFee, total,
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)] mb-1">Checkout</p>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold">Schedule Your <span className="italic font-medium text-[var(--primary)]">Sweet Delivery</span></h1>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-warm border border-[var(--bg-tint)] space-y-4">
            <h3 className="font-serif text-xl font-bold">1. Fulfillment Method</h3>
            <div className="grid grid-cols-2 gap-3">
              {[{ id: 'delivery', label: 'Chilled Delivery', desc: 'Right to your doorstep', icon: Truck }, { id: 'pickup', label: 'Patisserie Pickup', desc: 'Ready in 2 hours', icon: Store }].map((opt) => (
                <button type="button" key={opt.id} onClick={() => setFulfillment(opt.id)} className={`flex items-start gap-3 p-4 rounded-2xl border text-left transition ${fulfillment === opt.id ? 'border-[var(--primary)] bg-[var(--bg-tint)]/60 ring-1 ring-[var(--primary)]' : 'border-[var(--bg-tint)] hover:bg-[var(--bg-canvas)]'}`}>
                  <opt.icon className="w-5 h-5 text-[var(--primary)] shrink-0 mt-0.5" />
                  <div><p className="font-semibold text-sm">{opt.label}</p><p className="text-xs text-[#6C5A55]">{opt.desc}</p></div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-warm border border-[var(--bg-tint)] space-y-4">
            <h3 className="font-serif text-xl font-bold flex items-center gap-2"><Calendar className="w-5 h-5 text-[var(--primary)]" /> 2. Date &amp; Time Slot</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><label className="text-xs font-semibold block mb-1.5">Preferred Date</label><input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full rounded-xl border border-[var(--bg-tint)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm" /></div>
              <div><label className="text-xs font-semibold block mb-1.5">Arrival Window</label><select value={slot} onChange={(e) => setSlot(e.target.value)} className="w-full rounded-xl border border-[var(--bg-tint)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm"><option>10:00 AM – 12:00 PM</option><option>2:00 PM – 4:00 PM</option><option>5:00 PM – 7:00 PM</option><option>7:30 PM – 9:00 PM</option></select></div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-warm border border-[var(--bg-tint)] space-y-4">
            <h3 className="font-serif text-xl font-bold flex items-center gap-2"><MapPin className="w-5 h-5 text-[var(--primary)]" /> 3. Recipient Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input required placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-xl border border-[var(--bg-tint)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm" />
              <input required placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="rounded-xl border border-[var(--bg-tint)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm" />
            </div>
            {fulfillment === 'delivery' && <input required placeholder="Full Street Address & Apartment" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full rounded-xl border border-[var(--bg-tint)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm" />}
            <textarea rows={2} placeholder="Optional gift card note or cake inscription instructions..." value={form.giftNote} onChange={(e) => setForm({ ...form, giftNote: e.target.value })} className="w-full rounded-xl border border-[var(--bg-tint)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm" />
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-warm border border-[var(--bg-tint)] space-y-4">
            <h3 className="font-serif text-xl font-bold flex items-center gap-2"><CreditCard className="w-5 h-5 text-[var(--primary)]" /> 4. Payment</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[{ id: 'card', label: 'Credit / Debit Card' }, { id: 'wallet', label: 'Apple / Google Pay' }, { id: 'cod', label: 'Cash on Delivery' }].map((m) => (
                <button type="button" key={m.id} onClick={() => setPayment(m.id)} className={`py-3 px-4 rounded-2xl text-xs font-semibold border transition ${payment === m.id ? 'border-[var(--primary)] bg-[var(--bg-tint)] text-[var(--wine)]' : 'border-[var(--bg-tint)] hover:bg-[var(--bg-canvas)]'}`}>{m.label}</button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-white rounded-3xl p-6 shadow-warmLg border border-[var(--bg-tint)] sticky top-28 space-y-5">
            <h3 className="font-serif text-xl font-bold">Order Summary</h3>
            {cart.length === 0 ? <p className="text-sm text-[#6C5A55] py-6">Your box is empty—add a cake from the storefront to complete checkout.</p> : (
              <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover" />
                    <div className="flex-1 min-w-0"><p className="text-sm font-medium truncate">{item.name}</p><p className="text-xs text-[#7D6B65]">Qty {item.qty}</p></div>
                    <span className="text-sm font-semibold">${(item.price * item.qty).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            )}
            <div className="flex gap-2">
              <input value={promoInput} onChange={(e) => setPromoInput(e.target.value)} placeholder="Code: SWEET20" className="flex-1 rounded-full border border-[var(--bg-tint)] bg-[var(--bg-canvas)] px-4 py-2 text-xs" />
              <button type="button" onClick={() => onApplyPromo(promoInput.trim().toUpperCase())} className="px-4 py-2 rounded-full border border-[var(--primary)] text-[var(--primary)] text-xs font-semibold hover:bg-[var(--bg-tint)]">Apply</button>
            </div>
            <div className="space-y-2 text-sm border-t border-[var(--bg-tint)] pt-4">
              <div className="flex justify-between text-[#6C5A55]"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              {promoApplied && <div className="flex justify-between text-matcha font-medium"><span>SWEET20 Discount</span><span>-${discount.toFixed(2)}</span></div>}
              <div className="flex justify-between text-[#6C5A55]"><span>Delivery</span><span>{deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}</span></div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t border-[var(--bg-tint)]"><span>Total Due</span><span className="text-[var(--primary)]">${total.toFixed(2)}</span></div>
            </div>
            <button type="submit" disabled={cart.length === 0} className="btn-shimmer w-full py-3.5 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] disabled:opacity-40 text-white font-semibold shadow-roseGlow flex items-center justify-center gap-2 transition">
              <CheckCircle2 className="w-4 h-4" /> Complete Purchase (${total.toFixed(2)})
            </button>
            <p className="text-[11px] text-center text-[#8B7872] flex items-center justify-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-matcha" /> Encrypted checkout • Chilled freshness guarantee</p>
          </div>
        </div>
      </form>
    </div>
  );
}
