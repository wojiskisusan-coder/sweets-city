import React from 'react';
import { CakeSlice, Search, ShoppingBag, Sparkles, User, LayoutDashboard } from 'lucide-react';

export default function Header({
  activePage,
  onNavigate,
  cartCount,
  onOpenCart,
  onOpenSearch,
  theme,
  onCycleTheme,
}) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'order', label: 'Order & Checkout' },
    { id: 'onboarding', label: 'Onboarding' },
    { id: 'admin', label: 'Admin Panel' },
  ];

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-[var(--ink)] text-white text-xs py-2 px-4 text-center tracking-wide">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-caramel" />
          Free chilled same-day delivery over $60 · Use code{' '}
          <strong className="text-blushDeep font-semibold">SWEET20</strong> for 20% off your first celebration cake
        </span>
      </div>

      <div className="bg-[var(--bg-canvas)]/90 backdrop-blur-md border-b border-[var(--bg-tint)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <button onClick={() => onNavigate('home')} className="flex items-center gap-2.5 group focus:outline-none">
            <span className="w-9 h-9 rounded-full bg-[var(--primary)] text-white flex items-center justify-center shadow-roseGlow group-hover:scale-105 transition">
              <CakeSlice className="w-5 h-5" />
            </span>
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight">
              Sweets <span className="italic font-medium text-[var(--primary)]">City</span>
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-1 bg-white/70 border border-[var(--bg-tint)] rounded-full px-2 py-1 shadow-sm">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                  activePage === item.id
                    ? 'bg-[var(--primary)] text-white shadow-sm'
                    : 'text-[var(--ink)] hover:bg-[var(--bg-tint)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onCycleTheme}
              title={`Theme: ${theme} (click to switch)`}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--bg-tint)] bg-white text-xs font-medium hover:shadow-sm transition"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--primary)]" />
              <span className="capitalize">{theme}</span>
            </button>
            <button onClick={onOpenSearch} aria-label="Search cakes" className="p-2 rounded-full hover:bg-[var(--bg-tint)] transition">
              <Search className="w-4 h-4" />
            </button>
            <button onClick={() => onNavigate('admin')} aria-label="Admin panel" className="md:hidden p-2 rounded-full hover:bg-[var(--bg-tint)] transition">
              <LayoutDashboard className="w-4 h-4" />
            </button>
            <button onClick={() => onNavigate('onboarding')} aria-label="Onboarding" className="p-2 rounded-full hover:bg-[var(--bg-tint)] transition">
              <User className="w-4 h-4" />
            </button>
            <button onClick={onOpenCart} aria-label="Open cart" className="relative p-2 rounded-full hover:bg-[var(--bg-tint)] transition">
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[var(--primary)] text-white text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => onNavigate('order')}
              className="btn-shimmer hidden sm:inline-flex items-center px-5 py-2 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-sm font-semibold shadow-roseGlow transition"
            >
              Order Now
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
