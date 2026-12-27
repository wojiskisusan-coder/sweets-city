import React, { useState } from 'react';
import { BarChart3, Cake, CheckCircle2, Package, Palette, Plus, ShoppingBag, Sparkles, TrendingUp } from 'lucide-react';
import { CUSTOM_REQUESTS, REVENUE_SERIES, THEME_PALETTES, CDN_IMAGES } from '../data/mockData';

export default function AdminPage({ products, onAddProduct, onToggleProduct, orders, onUpdateOrderStatus, theme, onSetTheme }) {
  const [tab, setTab] = useState('overview');
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newCat, setNewCat] = useState('birthday');
  const maxRev = Math.max(...REVENUE_SERIES.map((d) => d.value));

  const handleCreateProduct = (e) => {
    e.preventDefault();
    if (!newName.trim() || !newPrice) return;
    onAddProduct({
      id: `sc-${Date.now()}`, name: newName.trim(), subtitle: 'Small-batch patisserie special crafted daily', category: newCat, price: Number(newPrice), originalPrice: null, rating: 5.0, reviews: 1, badge: 'NEW', stock: 12, active: true, image: CDN_IMAGES.heroCake,
    });
    setNewName(''); setNewPrice('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)] mb-1">Operations Console</p><h1 className="font-serif text-3xl sm:text-4xl font-bold">Sweets City <span className="italic font-medium text-[var(--primary)]">Admin Panel</span></h1></div>
        <div className="flex flex-wrap gap-2 bg-white p-1.5 rounded-full border border-[var(--bg-tint)] shadow-sm">
          {[{ id: 'overview', label: 'Overview', icon: BarChart3 }, { id: 'orders', label: 'Orders', icon: ShoppingBag }, { id: 'menu', label: 'Menu CRUD', icon: Cake }, { id: 'custom', label: 'Custom Quotes', icon: Sparkles }, { id: 'themes', label: 'Themes', icon: Palette }].map((item) => (
            <button key={item.id} onClick={() => setTab(item.id)} className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition ${tab === item.id ? 'bg-[var(--primary)] text-white' : 'text-[var(--ink)] hover:bg-[var(--bg-tint)]'}`}>
              <item.icon className="w-3.5 h-3.5" /> {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[{ label: 'Weekly Revenue', value: '$18,520', change: '+22.4%', icon: TrendingUp }, { label: 'Active Orders', value: orders.length, change: '3 baking now', icon: Package }, { label: 'Menu Items', value: products.length, change: `${products.filter((p) => p.active).length} live`, icon: Cake }, { label: 'Avg. Rating', value: '4.92', change: '12.4k reviews', icon: CheckCircle2 }].map((kpi, i) => (
          <div key={i} className="bg-white rounded-3xl p-5 shadow-warm border border-[var(--bg-tint)]">
            <div className="flex items-center justify-between mb-3"><span className="text-xs font-medium text-[#7D6B65]">{kpi.label}</span><span className="w-8 h-8 rounded-full bg-[var(--bg-tint)] text-[var(--primary)] flex items-center justify-center"><kpi.icon className="w-4 h-4" /></span></div>
            <div className="font-serif text-3xl font-bold">{kpi.value}</div>
            <span className="text-[11px] font-semibold text-matcha">{kpi.change}</span>
          </div>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 shadow-warm border border-[var(--bg-tint)]">
            <div className="flex items-center justify-between mb-6"><h3 className="font-serif text-xl font-bold">Weekly Revenue</h3><span className="text-xs px-3 py-1 rounded-full bg-sage text-matcha font-semibold">Live Demo Data</span></div>
            <div className="flex items-end justify-between gap-3 h-52 pt-4">
              {REVENUE_SERIES.map((d) => (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[10px] font-semibold text-[#6C5A55]">${(d.value / 1000).toFixed(1)}k</span>
                  <div className="w-full rounded-t-xl bg-gradient-to-t from-[var(--primary)] to-blushDeep transition-all duration-500" style={{ height: `${Math.round((d.value / maxRev) * 100)}%` }} />
                  <span className="text-xs font-medium text-[#6C5A55]">{d.day}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-4 bg-roast text-white rounded-3xl p-6 shadow-warmLg space-y-4">
            <h3 className="font-serif text-xl font-bold text-white">Kitchen Highlights</h3>
            <p className="text-xs text-[#D3C3B8]">Today’s dispatch targets and chilled delivery health.</p>
            <div className="space-y-3 pt-2 text-sm">
              <div className="p-3.5 rounded-2xl bg-white/10 flex justify-between"><span>On-Time Rate</span><span className="font-bold text-caramel">99.2%</span></div>
              <div className="p-3.5 rounded-2xl bg-white/10 flex justify-between"><span>Chilled Van Temp</span><span className="font-bold text-caramel">4.0 °C</span></div>
              <div className="p-3.5 rounded-2xl bg-white/10 flex justify-between"><span>Custom Quotes Queue</span><span className="font-bold text-caramel">{CUSTOM_REQUESTS.length} open</span></div>
            </div>
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div className="bg-white rounded-3xl p-6 shadow-warm border border-[var(--bg-tint)] overflow-x-auto">
          <h3 className="font-serif text-xl font-bold mb-4">Orders Management</h3>
          <table className="w-full text-sm text-left">
            <thead className="text-xs uppercase text-[#8B7872] border-b border-[var(--bg-tint)]"><tr><th className="py-3 pr-4">Order ID</th><th className="py-3 pr-4">Customer</th><th className="py-3 pr-4">Item</th><th className="py-3 pr-4">Slot</th><th className="py-3 pr-4">Total</th><th className="py-3">Status</th></tr></thead>
            <tbody className="divide-y divide-[var(--bg-tint)]/70">
              {orders.map((o) => (
                <tr key={o.id}>
                  <td className="py-3 pr-4 font-semibold">#{o.id}</td>
                  <td className="py-3 pr-4">{o.customer}</td>
                  <td className="py-3 pr-4 text-[#6C5A55]">{o.item}</td>
                  <td className="py-3 pr-4 text-xs">{o.slot}</td>
                  <td className="py-3 pr-4 font-semibold">${o.total}</td>
                  <td className="py-3"><select value={o.status} onChange={(e) => onUpdateOrderStatus(o.id, e.target.value)} className="text-xs rounded-full px-3 py-1 border border-[var(--bg-tint)] bg-[var(--bg-canvas)] font-semibold">{['Confirmed', 'Baking', 'Out for Delivery', 'Delivered'].map((st) => <option key={st}>{st}</option>)}</select></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'menu' && (
        <div className="space-y-6">
          <form onSubmit={handleCreateProduct} className="bg-white rounded-3xl p-6 shadow-warm border border-[var(--bg-tint)] grid grid-cols-1 sm:grid-cols-4 gap-3 items-center">
            <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="New cake name..." className="rounded-xl border border-[var(--bg-tint)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm" />
            <input type="number" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} placeholder="Price ($)" className="rounded-xl border border-[var(--bg-tint)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm" />
            <select value={newCat} onChange={(e) => setNewCat(e.target.value)} className="rounded-xl border border-[var(--bg-tint)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm"><option value="birthday">Birthday</option><option value="wedding">Wedding</option><option value="anniversary">Anniversary</option><option value="custom">Custom Cakes</option><option value="macarons">Macarons</option></select>
            <button type="submit" className="btn-shimmer inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--primary)] text-white py-2.5 text-sm font-semibold shadow-roseGlow"><Plus className="w-4 h-4" /> Add Product</button>
          </form>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((p) => (
              <div key={p.id} className="bg-white rounded-2xl p-4 border border-[var(--bg-tint)] flex items-center gap-3.5">
                <img src={p.image} alt={p.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0"><h4 className="font-semibold text-sm truncate">{p.name}</h4><p className="text-xs text-[#6C5A55]">${p.price} • {p.category}</p></div>
                <button onClick={() => onToggleProduct(p.id)} className={`px-3 py-1 rounded-full text-[10px] font-bold ${p.active ? 'bg-sage text-matcha' : 'bg-[var(--bg-tint)] text-[#7D6B65]'}`}>{p.active ? 'LIVE' : 'HIDDEN'}</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'custom' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CUSTOM_REQUESTS.map((req) => (
            <div key={req.id} className="bg-white rounded-3xl p-6 shadow-warm border border-[var(--bg-tint)] space-y-2">
              <div className="flex items-center justify-between"><span className="text-xs font-bold text-[var(--primary)]">{req.id} • {req.date}</span><span className="px-3 py-1 rounded-full text-[10px] font-bold bg-[var(--bg-tint)] text-[var(--wine)]">{req.status}</span></div>
              <h4 className="font-serif text-xl font-bold">{req.client}</h4>
              <p className="text-xs font-semibold text-[#5C4B46]">{req.occasion}</p>
              <p className="text-xs text-[#7D6B65]">{req.spec}</p>
              <p className="font-bold text-lg text-[var(--primary)] pt-2">Quote: ${req.quote}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'themes' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {THEME_PALETTES.map((p) => (
            <button key={p.id} onClick={() => onSetTheme(p.id)} className={`bg-white rounded-3xl p-6 border text-left transition ${theme === p.id ? 'border-[var(--primary)] ring-2 ring-[var(--primary)]/25 shadow-warm' : 'border-[var(--bg-tint)]'}`}>
              <div className="flex items-center gap-2 mb-3">{p.swatch.map((hex, i) => <span key={i} className="w-7 h-7 rounded-full border border-black/10" style={{ backgroundColor: hex }} />)}</div>
              <h4 className="font-serif text-xl font-bold">{p.name}</h4>
              <p className="text-xs text-[#6C5A55] mt-1">{p.desc}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
