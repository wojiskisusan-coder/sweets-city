import React, { useState } from 'react';
import {
  Award, CalendarClock, Check, Clock, Heart, Leaf, Palette, ShieldCheck, ShoppingCart, Sparkles, Star, Truck,
} from 'lucide-react';
import { CATEGORIES, CDN_IMAGES, COMBO_DEALS, TESTIMONIALS, TRENDING_STYLES } from '../data/mockData';

export default function HomePage({ products, wishlist, onToggleWishlist, onAddToCart, onNavigate, searchQuery }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [cakeSize, setCakeSize] = useState('6" (8-10 slices)');
  const [cakeFlavor, setCakeFlavor] = useState('Vanilla Bean');
  const [cakeFilling, setCakeFilling] = useState('Raspberry Compote');
  const [frostingColor, setFrostingColor] = useState('#FBE8EA');
  const [topperText, setTopperText] = useState('Happy Birthday!');

  const sizePriceMap = { '4" Bento (2 slices)': 28, '6" (8-10 slices)': 58, '8" (14-16 slices)': 82, '2-Tier (30+ slices)': 168 };
  const customPrice = sizePriceMap[cakeSize] + (cakeFilling === 'Gold Leaf Truffle' ? 14 : cakeFilling === 'Pistachio Cream' ? 8 : 0);

  const filteredProducts = products.filter((p) => {
    if (!p.active) return false;
    const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-20 pb-8">
      <section className="relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-20">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[var(--bg-tint)] blur-3xl opacity-70 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[var(--bg-tint)] shadow-sm text-xs font-semibold tracking-wide text-[var(--primary)]">
              <Sparkles className="w-3.5 h-3.5" /> Sweets City Patisserie &amp; SaaS Platform
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl font-bold leading-[1.08] tracking-tight">
              Delicious Cakes for Every <span className="italic font-medium text-[var(--primary)]">Celebration</span>
            </h1>
            <p className="text-base sm:text-lg text-[#6C5A55] max-w-xl leading-relaxed">
              Handcrafted daily with Belgian chocolate, farm-fresh cream, and botanical infusions—paired with a seamless custom cake builder and live bakery operations suite.
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button onClick={() => onNavigate('order')} className="btn-shimmer px-7 py-3.5 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white font-semibold shadow-roseGlow transition">Order Fresh Today</button>
              <a href="#custom-builder" className="px-7 py-3.5 rounded-full border-2 border-[var(--ink)]/15 hover:border-[var(--primary)] bg-white/80 font-semibold transition">Custom Cake Builder</a>
            </div>
            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white shadow-warm border border-[var(--bg-tint)]">
              <div className="flex -space-x-2">
                {['NR', 'TH', 'FK'].map((init, i) => (
                  <span key={i} className="w-7 h-7 rounded-full border-2 border-white bg-[var(--bg-tint)] text-[10px] font-bold flex items-center justify-center text-[var(--wine)]">{init}</span>
                ))}
              </div>
              <div className="text-xs">
                <div className="flex items-center gap-1 font-bold"><Star className="w-3.5 h-3.5 fill-caramel text-caramel" /> 4.9 Rating</div>
                <span className="text-[#6C5A55]">12,400+ happy customers</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative w-full max-w-md aspect-[4/5] rounded-t-full rounded-b-[2rem] overflow-hidden shadow-warmLg border-8 border-white bg-blush">
              <img src={CDN_IMAGES.heroCake} alt="Signature celebration layer cake" className="w-full h-full object-cover" />
            </div>
            <div className="animate-float absolute top-10 -left-2 sm:left-2 bg-white/95 backdrop-blur px-4 py-3 rounded-2xl shadow-warm border border-[var(--bg-tint)] flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-sage text-matcha flex items-center justify-center"><Clock className="w-4 h-4" /></span>
              <div className="text-xs"><p className="font-bold">Same Day Delivery</p><p className="text-[#6C5A55]">Chilled van dispatch</p></div>
            </div>
            <div className="animate-float absolute bottom-10 -right-2 sm:right-2 bg-roast text-white px-4 py-3 rounded-2xl shadow-warmLg flex items-center gap-2.5" style={{ animationDelay: '1.2s' }}>
              <span className="w-8 h-8 rounded-full bg-caramel/20 text-caramel flex items-center justify-center"><Leaf className="w-4 h-4" /></span>
              <div className="text-xs"><p className="font-bold">100% Natural</p><p className="text-[#D3C3B8]">Zero artificial glaze</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
        <div className="bg-white rounded-3xl shadow-warm border border-[var(--bg-tint)] p-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Leaf, title: 'Fresh Ingredients', desc: 'Organic butter & real berries' },
            { icon: Award, title: 'Baked Daily', desc: 'Small-batch morning ovens' },
            { icon: Truck, title: 'Scheduled Delivery', desc: 'Exact 15-min arrival slots' },
            { icon: ShieldCheck, title: 'Secure Payments', desc: 'Protected instant checkout' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-[var(--bg-tint)] text-[var(--primary)] flex items-center justify-center shrink-0"><item.icon className="w-5 h-5" /></div>
              <div><h3 className="font-semibold text-sm">{item.title}</h3><p className="text-xs text-[#6C5A55]">{item.desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)] mb-1">Curated Collections</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">Shop by <span className="italic font-medium">Category</span></h2>
          </div>
          <button onClick={() => setSelectedCategory('all')} className="text-sm font-semibold text-[var(--primary)] hover:underline">View all 140+ creations</button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
          {CATEGORIES.map((cat) => (
            <button key={cat.id} onClick={() => setSelectedCategory(cat.id)} className={`group flex flex-col items-center text-center p-3 rounded-3xl transition ${selectedCategory === cat.id ? 'bg-white shadow-warm ring-2 ring-[var(--primary)]' : 'hover:bg-white/70'}`}>
              <div className="w-20 h-20 rounded-full overflow-hidden mb-3 ring-4 ring-[var(--bg-tint)] group-hover:scale-105 transition">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
              </div>
              <span className="font-semibold text-xs sm:text-sm">{cat.name}</span>
              <span className="text-[11px] text-[#7D6B65]">{cat.count} items</span>
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)] mb-1">Customer Favorites</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">Our <span className="italic font-medium">Bestsellers</span></h2>
          </div>
          <span className="text-xs px-3 py-1.5 rounded-full bg-sage text-matcha font-semibold">Showing {filteredProducts.length} fresh creations</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const isFav = wishlist.includes(product.id);
            return (
              <article key={product.id} className="group bg-white rounded-3xl p-4 shadow-warm border border-[var(--bg-tint)] flex flex-col hover:-translate-y-1 transition duration-300">
                <div className="relative h-60 rounded-2xl overflow-hidden bg-blush mb-4">
                  <img src={product.image} alt={product.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  {product.badge && <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider bg-white/95 text-[var(--wine)] shadow-sm">{product.badge}</span>}
                  <button onClick={() => onToggleWishlist(product.id)} aria-label="Toggle wishlist" className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-sm transition">
                    <Heart className={`w-4 h-4 ${isFav ? 'fill-berry text-berry' : 'text-[var(--ink)]'}`} />
                  </button>
                </div>
                <div className="flex items-center gap-1 text-xs mb-1.5"><Star className="w-3.5 h-3.5 fill-caramel text-caramel" /><span className="font-semibold">{product.rating.toFixed(1)}</span><span className="text-[#8B7872]">({product.reviews})</span></div>
                <h3 className="font-serif text-xl font-bold mb-1">{product.name}</h3>
                <p className="text-xs text-[#6C5A55] mb-4 flex-1">{product.subtitle}</p>
                <div className="flex items-center justify-between pt-3 border-t border-[var(--bg-tint)]/70">
                  <div className="flex items-baseline gap-2"><span className="font-bold text-lg">${product.price}</span>{product.originalPrice && <span className="text-xs text-[#9E8B85] line-through">${product.originalPrice}</span>}</div>
                  <button onClick={() => onAddToCart(product)} className="btn-shimmer inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-xs font-semibold transition">
                    <ShoppingCart className="w-3.5 h-3.5" /> Add
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {COMBO_DEALS.map((deal) => (
            <div key={deal.id} className="relative overflow-hidden rounded-[2rem] bg-roast text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 shadow-warmLg">
              <img src={deal.image} alt={deal.title} className="w-full sm:w-44 h-44 rounded-2xl object-cover shrink-0 ring-2 ring-caramel/30" />
              <div className="space-y-3 flex-1">
                <span className="inline-block px-3 py-1 rounded-full bg-caramel text-roast text-[10px] font-bold tracking-wider">{deal.savings}</span>
                <h3 className="font-serif text-2xl font-bold">{deal.title}</h3>
                <p className="text-sm text-[#D3C3B8]">{deal.desc}</p>
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-baseline gap-2"><span className="text-2xl font-bold text-caramel">${deal.price}</span><span className="text-xs line-through text-[#9E8B85]">${deal.compareAt}</span></div>
                  <button onClick={() => onAddToCart({ id: deal.id, name: deal.title, price: deal.price, image: deal.image })} className="btn-shimmer px-5 py-2 rounded-full bg-caramel hover:bg-[#B88049] text-roast text-xs font-bold transition">Claim Combo</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)] mb-1">Most Requested</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold">Trending <span className="italic font-medium">Aesthetics</span></h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {TRENDING_STYLES.map((style, i) => (
            <div key={i} className="bg-white rounded-2xl p-3 border border-[var(--bg-tint)] shadow-sm hover:shadow-warm transition">
              <div className="h-36 rounded-xl overflow-hidden mb-3 bg-blush"><img src={style.image} alt={style.name} className="w-full h-full object-cover" /></div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--primary)]">{style.tag}</span>
              <h4 className="font-serif font-semibold text-sm mt-0.5">{style.name}</h4>
              <p className="text-xs text-[#6C5A55] mt-1">{style.price}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[var(--bg-tint)]/55 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-t-full rounded-b-3xl overflow-hidden shadow-warmLg border-8 border-white aspect-[4/5]">
              <img src={CDN_IMAGES.bakeryDisplay} alt="Artisan bakery craft" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">Baked with Passion</p>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold leading-tight">Making Life Sweeter, One <span className="italic font-medium text-[var(--primary)]">Layer</span> at a Time</h2>
            <p className="text-[#5C4B46] leading-relaxed">Sweets City began as a boutique pastry studio and evolved into a complete digital storefront and SaaS platform—empowering bakeries to showcase craftsmanship, automate custom quotes, and deliver chilled perfection on time.</p>
            <div className="grid grid-cols-3 gap-4 py-4">
              {[{ num: '12+', label: 'Years Crafting' }, { num: '12k+', label: 'Happy Customers' }, { num: '140+', label: 'Cake Varieties' }].map((stat, i) => (
                <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-[var(--bg-tint)] text-center">
                  <div className="font-serif text-2xl sm:text-3xl font-bold text-[var(--primary)]">{stat.num}</div>
                  <div className="text-xs text-[#6C5A55] mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {[{ step: '01', title: 'Choose Cake', icon: Sparkles }, { step: '02', title: 'Pick Date & Time', icon: CalendarClock }, { step: '03', title: 'Delivered Fresh', icon: Truck }].map((s, i) => (
                <div key={i} className="flex items-center gap-3 bg-white/80 rounded-2xl p-3.5 border border-white">
                  <span className="font-serif font-bold text-lg text-[var(--primary)]">{s.step}</span>
                  <span className="text-sm font-semibold">{s.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="custom-builder" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[2rem] shadow-warmLg border border-[var(--bg-tint)] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-64 h-64 rounded-full flex flex-col items-center justify-center p-6 text-center shadow-warm transition-colors duration-300 border-8 border-white ring-4 ring-[var(--bg-tint)]" style={{ backgroundColor: frostingColor }}>
              <Palette className="w-7 h-7 text-[var(--wine)]/70 mb-2" />
              <p className="font-serif italic text-xl font-semibold text-[var(--wine)] leading-tight">“{topperText || 'Your Message'}”</p>
              <p className="text-xs mt-2 text-[var(--wine)]/80 font-medium">{cakeSize} • {cakeFlavor}</p>
              <p className="text-[11px] text-[var(--wine)]/70">{cakeFilling}</p>
            </div>
            <div className="mt-6 text-center">
              <span className="text-xs uppercase tracking-widest text-[#8B7872]">Estimated Price</span>
              <p className="font-serif text-4xl font-bold text-[var(--primary)]">${customPrice}</p>
            </div>
          </div>
          <div className="lg:col-span-7 space-y-5">
            <div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)] mb-1">Bespoke Studio</p><h2 className="font-serif text-3xl sm:text-4xl font-bold">Build Your <span className="italic font-medium">Custom Cake</span></h2></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><label className="text-xs font-semibold block mb-1.5">Size</label><select value={cakeSize} onChange={(e) => setCakeSize(e.target.value)} className="w-full rounded-xl border border-[var(--bg-tint)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm">{Object.keys(sizePriceMap).map((s) => <option key={s}>{s}</option>)}</select></div>
              <div><label className="text-xs font-semibold block mb-1.5">Sponge Flavor</label><select value={cakeFlavor} onChange={(e) => setCakeFlavor(e.target.value)} className="w-full rounded-xl border border-[var(--bg-tint)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm">{['Vanilla Bean', 'Belgian Chocolate', 'Red Velvet', 'Uji Matcha', 'Lemon Blossom'].map((f) => <option key={f}>{f}</option>)}</select></div>
              <div><label className="text-xs font-semibold block mb-1.5">Signature Filling</label><select value={cakeFilling} onChange={(e) => setCakeFilling(e.target.value)} className="w-full rounded-xl border border-[var(--bg-tint)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm">{['Raspberry Compote', 'Salted Caramel', 'Pistachio Cream', 'Gold Leaf Truffle'].map((f) => <option key={f}>{f}</option>)}</select></div>
              <div><label className="text-xs font-semibold block mb-1.5">Piped Message</label><input type="text" maxLength={28} value={topperText} onChange={(e) => setTopperText(e.target.value)} placeholder="Happy Birthday!" className="w-full rounded-xl border border-[var(--bg-tint)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm" /></div>
            </div>
            <div>
              <label className="text-xs font-semibold block mb-2">Frosting Palette</label>
              <div className="flex items-center gap-3">
                {[{ hex: '#FBE8EA', label: 'Blush Rose' }, { hex: '#FFF9F6', label: 'Chantilly Ivory' }, { hex: '#E9EFE6', label: 'Matcha Sage' }, { hex: '#EFE3D3', label: 'Caramel Latte' }, { hex: '#E8D6DC', label: 'French Wine Mist' }].map((sw) => (
                  <button key={sw.hex} title={sw.label} onClick={() => setFrostingColor(sw.hex)} className={`w-9 h-9 rounded-full border-2 transition ${frostingColor === sw.hex ? 'border-[var(--primary)] scale-110 shadow' : 'border-white shadow-sm'}`} style={{ backgroundColor: sw.hex }} />
                ))}
              </div>
            </div>
            <button onClick={() => onAddToCart({ id: `custom-${Date.now()}`, name: `Custom ${cakeFlavor} Cake`, price: customPrice, image: CDN_IMAGES.heroCake, note: `${cakeSize} • ${cakeFilling} • "${topperText || 'No message'}"` })} className="btn-shimmer px-8 py-3.5 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white font-semibold shadow-roseGlow transition">
              Add Custom Creation (${customPrice})
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)] mb-1">Sweet Words</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold">Loved by <span className="italic font-medium">Thousands</span></h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white rounded-3xl p-6 shadow-warm border border-[var(--bg-tint)] flex flex-col justify-between">
              <div><div className="flex gap-1 mb-4">{[...Array(t.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-caramel text-caramel" />)}</div><p className="text-sm text-[#4F403B] leading-relaxed mb-6">“{t.quote}”</p></div>
              <div className="flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-[var(--bg-tint)] text-[var(--wine)] font-bold text-xs flex items-center justify-center">{t.avatar}</div><div><h4 className="font-semibold text-sm">{t.name}</h4><p className="text-xs text-[#8B7872]">{t.role}</p></div></div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[var(--bg-tint)] rounded-[2.5rem] p-8 sm:p-12 text-center shadow-warm border border-white">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-2">Craving Something <span className="italic font-medium text-[var(--primary)]">Sweet?</span></h2>
          <p className="text-sm text-[#6C5A55] max-w-md mx-auto mb-6">Join the Sweets City club for early seasonal drops and an instant 15% off coupon.</p>
          {subscribed ? (
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sage text-matcha text-sm font-semibold"><Check className="w-4 h-4" /> Welcome! Check your inbox for code SWEET15.</div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); if (email.trim()) setSubscribed(true); }} className="flex flex-col sm:flex-row max-w-md mx-auto gap-3">
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="flex-1 px-5 py-3 rounded-full bg-white border border-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/40" />
              <button type="submit" className="btn-shimmer px-7 py-3 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-sm font-semibold shadow-roseGlow transition">Subscribe</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
