import React, { useState } from 'react';
import { Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemove,
  promoApplied,
  onApplyPromo,
  onCheckout,
}) {
  const [code, setCode] = useState('');
  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = promoApplied ? subtotal * 0.2 : 0;
  const delivery = subtotal >= 60 || subtotal === 0 ? 0 : 8;
  const total = Math.max(0, subtotal - discount + delivery);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-roast/40 backdrop-blur-sm" onClick={onClose} />
      <aside className="relative w-full max-w-md bg-[var(--bg-canvas)] h-full shadow-2xl flex flex-col">
        <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--bg-tint)]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[var(--primary)]" />
            <h3 className="font-serif text-xl font-semibold">Your Cake Box</h3>
            <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--bg-tint)] font-semibold">
              {cart.reduce((s, i) => s + i.qty, 0)}
            </span>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-[var(--bg-tint)]"><X className="w-5 h-5" /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-full bg-[var(--bg-tint)] mx-auto flex items-center justify-center mb-4">
                <ShoppingBag className="w-7 h-7 text-[var(--primary)]" />
              </div>
              <p className="font-serif text-lg mb-1">Your cake box is empty</p>
              <p className="text-sm text-[#6C5A55]">Add a signature creation or build a custom cake to get started.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-3.5 p-3 rounded-2xl bg-white border border-[var(--bg-tint)] shadow-sm">
                <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover shrink-0 bg-blush" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-medium text-sm truncate">{item.name}</h4>
                    <button onClick={() => onRemove(item.id)} className="text-[#9E8B85] hover:text-berry" aria-label="Remove item">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  {item.note && <p className="text-[11px] text-[#7D6B65] truncate mt-0.5">{item.note}</p>}
                  <div className="flex items-center justify-between mt-3">
                    <span className="font-semibold text-sm">${(item.price * item.qty).toFixed(2)}</span>
                    <div className="flex items-center gap-2 bg-[var(--bg-canvas)] rounded-full px-2 py-0.5 border border-[var(--bg-tint)]">
                      <button onClick={() => onUpdateQty(item.id, item.qty - 1)} className="p-1 hover:text-[var(--primary)]"><Minus className="w-3 h-3" /></button>
                      <span className="text-xs font-semibold w-4 text-center">{item.qty}</span>
                      <button onClick={() => onUpdateQty(item.id, item.qty + 1)} className="p-1 hover:text-[var(--primary)]"><Plus className="w-3 h-3" /></button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 border-t border-[var(--bg-tint)] bg-white space-y-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Tag className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#9E8B85]" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Promo code (SWEET20)"
                className="w-full pl-9 pr-3 py-2 text-sm rounded-full border border-[var(--bg-tint)] bg-[var(--bg-canvas)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30"
              />
            </div>
            <button onClick={() => onApplyPromo(code.trim().toUpperCase())} className="px-4 py-2 rounded-full border border-[var(--primary)] text-[var(--primary)] text-xs font-semibold hover:bg-[var(--bg-tint)] transition">
              Apply
            </button>
          </div>
          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between text-[#6C5A55]"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            {promoApplied && <div className="flex justify-between text-matcha font-medium"><span>Promo SWEET20 (20%)</span><span>-${discount.toFixed(2)}</span></div>}
            <div className="flex justify-between text-[#6C5A55]"><span>Chilled Delivery</span><span>{delivery === 0 ? 'Free' : `$${delivery.toFixed(2)}`}</span></div>
            <div className="flex justify-between text-base font-bold pt-2 border-t border-[var(--bg-tint)]"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>
          <button
            disabled={cart.length === 0}
            onClick={onCheckout}
            className="btn-shimmer w-full py-3 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] disabled:opacity-40 text-white font-semibold shadow-roseGlow transition"
          >
            Proceed to Order &amp; Delivery
          </button>
        </div>
      </aside>
    </div>
  );
}
