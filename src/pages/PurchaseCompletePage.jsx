import React from 'react';
import { CheckCircle2, Clock, Printer, ShoppingBag, Sparkles, Truck } from 'lucide-react';

export default function PurchaseCompletePage({ order, onNavigate }) {
  const safeOrder = order || {
    id: 'SC-4829', customer: 'Guest Customer', date: '2026-12-28', slot: '2:00 PM – 4:00 PM', address: '24 Atelier Lane, Rose Quarter', items: [], total: 0,
  };
  const timeline = [
    { title: 'Order Confirmed', desc: 'Received by patisserie desk', icon: CheckCircle2, active: true },
    { title: 'Baking & Piping', desc: 'Fresh layers in progress', icon: Sparkles, active: true },
    { title: 'Chilled Quality Check', desc: 'Final photo & temp scan', icon: Clock, active: false },
    { title: 'Out for Delivery', desc: `${safeOrder.date}, ${safeOrder.slot}`, icon: Truck, active: false },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="bg-white rounded-[2rem] p-8 sm:p-12 shadow-warmLg border border-[var(--bg-tint)] text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-sage text-matcha mx-auto flex items-center justify-center shadow-sm"><CheckCircle2 className="w-10 h-10" /></div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-matcha mb-1">Purchase Complete</p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold">Thank you, <span className="italic font-medium text-[var(--primary)]">{safeOrder.customer}</span>!</h1>
          <p className="text-sm text-[#6C5A55] mt-2">Order <strong>#{safeOrder.id}</strong> is confirmed and scheduled for <strong>{safeOrder.date}</strong> ({safeOrder.slot}).</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 text-left">
          {timeline.map((step, i) => (
            <div key={i} className={`p-3.5 rounded-2xl border ${step.active ? 'bg-[var(--bg-tint)]/55 border-[var(--primary)]/30' : 'bg-[var(--bg-canvas)] border-[var(--bg-tint)] opacity-60'}`}>
              <step.icon className={`w-4 h-4 mb-2 ${step.active ? 'text-[var(--primary)]' : 'text-[#8B7872]'}`} />
              <p className="text-xs font-bold">{step.title}</p>
              <p className="text-[11px] text-[#6C5A55] mt-0.5">{step.desc}</p>
            </div>
          ))}
        </div>
        <div className="bg-[var(--bg-canvas)] rounded-2xl p-5 text-left border border-[var(--bg-tint)] space-y-2.5">
          <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-[#8B7872] pb-2 border-b border-[var(--bg-tint)]"><span>Receipt Summary</span><span>#{safeOrder.id}</span></div>
          {safeOrder.items.map((item) => <div key={item.id} className="flex justify-between text-sm"><span>{item.qty}× {item.name}</span><span className="font-semibold">${(item.price * item.qty).toFixed(2)}</span></div>)}
          <div className="flex justify-between text-base font-bold pt-2 border-t border-[var(--bg-tint)]"><span>Total Paid</span><span className="text-[var(--primary)]">${safeOrder.total.toFixed(2)}</span></div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button onClick={() => window.print()} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--bg-tint)] text-sm font-semibold hover:bg-[var(--bg-canvas)]"><Printer className="w-4 h-4" /> Print Receipt</button>
          <button onClick={() => onNavigate('home')} className="btn-shimmer inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-sm font-semibold shadow-roseGlow"><ShoppingBag className="w-4 h-4" /> Back to Sweets City</button>
        </div>
      </div>
    </div>
  );
}
