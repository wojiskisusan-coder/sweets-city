import React, { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import { PageShimmer } from './components/Shimmer';
import HomePage from './pages/HomePage';
import OrderPage from './pages/OrderPage';
import OnboardingPage from './pages/OnboardingPage';
import PurchaseCompletePage from './pages/PurchaseCompletePage';
import AdminPage from './pages/AdminPage';
import { INITIAL_ORDERS, INITIAL_PRODUCTS, THEME_PALETTES } from './data/mockData';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [loadingRoute, setLoadingRoute] = useState(false);
  const [theme, setTheme] = useState('blush');
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [cart, setCart] = useState([
    {
      id: 'sc-1',
      name: 'Velvet Raspberry Cloud',
      price: 58,
      qty: 1,
      image: INITIAL_PRODUCTS[0].image,
    },
  ]);
  const [wishlist, setWishlist] = useState(['sc-2']);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme === 'blush' ? '' : theme);
  }, [theme]);

  const handleNavigate = (page) => {
    if (page === activePage) return;
    setLoadingRoute(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setActivePage(page);
      setLoadingRoute(false);
    }, 240);
  };

  const handleCycleTheme = () => {
    const ids = THEME_PALETTES.map((t) => t.id);
    setTheme(ids[(ids.indexOf(theme) + 1) % ids.length]);
  };

  const handleAddToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...item, qty: 1 }];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (id, qty) => {
    if (qty <= 0) setCart((prev) => prev.filter((i) => i.id !== id));
    else setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
  };

  const handleRemove = (id) => setCart((prev) => prev.filter((i) => i.id !== id));
  const handleApplyPromo = (code) => {
    if (code === 'SWEET20' || code === 'SWEET15') setPromoApplied(true);
  };
  const handleToggleWishlist = (id) =>
    setWishlist((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));

  const handleCompleteOrder = (orderData) => {
    setLastOrder(orderData);
    setOrders((prev) => [
      {
        id: orderData.id,
        customer: orderData.customer,
        item: orderData.items.map((i) => i.name).join(', '),
        type: orderData.fulfillment === 'delivery' ? 'Delivery' : 'Pickup',
        slot: `${orderData.date}, ${orderData.slot}`,
        total: Math.round(orderData.total),
        status: 'Confirmed',
      },
      ...prev,
    ]);
    setCart([]);
    handleNavigate('complete');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
        cartCount={cart.reduce((s, i) => s + i.qty, 0)}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        theme={theme}
        onCycleTheme={handleCycleTheme}
      />

      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-roast/40 backdrop-blur-sm flex items-start justify-center pt-24 px-4">
          <div className="w-full max-w-lg bg-white rounded-3xl p-4 shadow-2xl border border-[var(--bg-tint)] flex items-center gap-3">
            <Search className="w-5 h-5 text-[var(--primary)]" />
            <input
              autoFocus
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activePage !== 'home') setActivePage('home');
              }}
              placeholder="Search cakes, flavors, macarons..."
              className="flex-1 text-sm focus:outline-none"
            />
            <button onClick={() => setSearchOpen(false)} className="p-1.5 rounded-full hover:bg-[var(--bg-tint)]">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">
        {loadingRoute ? (
          <PageShimmer />
        ) : activePage === 'home' ? (
          <HomePage
            products={products}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onNavigate={handleNavigate}
            searchQuery={searchQuery}
          />
        ) : activePage === 'order' ? (
          <OrderPage
            cart={cart}
            promoApplied={promoApplied}
            onApplyPromo={handleApplyPromo}
            onCompleteOrder={handleCompleteOrder}
          />
        ) : activePage === 'onboarding' ? (
          <OnboardingPage theme={theme} onSetTheme={setTheme} onNavigate={handleNavigate} />
        ) : activePage === 'complete' ? (
          <PurchaseCompletePage order={lastOrder} onNavigate={handleNavigate} />
        ) : (
          <AdminPage
            products={products}
            onAddProduct={(p) => setProducts((prev) => [p, ...prev])}
            onToggleProduct={(id) =>
              setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p)))
            }
            orders={orders}
            onUpdateOrderStatus={(id, status) =>
              setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)))
            }
            theme={theme}
            onSetTheme={setTheme}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        promoApplied={promoApplied}
        onApplyPromo={handleApplyPromo}
        onCheckout={() => {
          setCartOpen(false);
          handleNavigate('order');
        }}
      />
    </div>
  );
}
