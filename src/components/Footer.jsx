import React from 'react';
import { CakeSlice, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { CDN_IMAGES } from '../data/mockData';

export default function Footer({ onNavigate }) {
  const gallery = [
    CDN_IMAGES.heroCake,
    CDN_IMAGES.chocolateGanache,
    CDN_IMAGES.berryPastry,
    CDN_IMAGES.strawberryCake,
    CDN_IMAGES.artisanCoffee,
    CDN_IMAGES.bakeryDisplay,
  ];

  return (
    <footer className="bg-roast text-[#F4EAE3] mt-20 wave-top pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-9 h-9 rounded-full bg-[var(--primary)] text-white flex items-center justify-center">
              <CakeSlice className="w-5 h-5" />
            </span>
            <span className="font-serif text-2xl font-bold">
              Sweets <span className="italic font-normal text-caramel">City</span>
            </span>
          </div>
          <p className="text-sm text-[#D3C3B8] leading-relaxed mb-5">
            Handcrafted celebration cakes &amp; modern bakery SaaS—designed from 26 curated patisserie references for unforgettable moments.
          </p>
          <div className="flex items-center gap-2 text-xs text-caramel">
            <span className="px-2.5 py-1 rounded-full border border-white/15 bg-white/5">Visa</span>
            <span className="px-2.5 py-1 rounded-full border border-white/15 bg-white/5">Mastercard</span>
            <span className="px-2.5 py-1 rounded-full border border-white/15 bg-white/5">Apple Pay</span>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-lg font-semibold mb-4 text-white">Explore</h4>
          <ul className="space-y-2.5 text-sm text-[#D3C3B8]">
            <li><button onClick={() => onNavigate('home')} className="hover:text-white transition">Storefront Home</button></li>
            <li><button onClick={() => onNavigate('order')} className="hover:text-white transition">Order &amp; Delivery Checkout</button></li>
            <li><button onClick={() => onNavigate('onboarding')} className="hover:text-white transition">Bakery SaaS Onboarding</button></li>
            <li><button onClick={() => onNavigate('admin')} className="hover:text-white transition">Admin Operations Panel</button></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg font-semibold mb-4 text-white">Patisserie Desk</h4>
          <ul className="space-y-3 text-sm text-[#D3C3B8]">
            <li className="flex items-start gap-2.5"><MapPin className="w-4 h-4 text-caramel shrink-0 mt-0.5" /><span>24 Atelier Lane, Rose Quarter</span></li>
            <li className="flex items-center gap-2.5"><Phone className="w-4 h-4 text-caramel shrink-0" /><span>+1 (555) 284-1920</span></li>
            <li className="flex items-center gap-2.5"><Mail className="w-4 h-4 text-caramel shrink-0" /><span>hello@sweetscity.bakery</span></li>
          </ul>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-serif text-lg font-semibold text-white">Instagram</h4>
            <Instagram className="w-4 h-4 text-caramel" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {gallery.map((src, i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden bg-white/10">
                <img src={src} alt={`Sweets City creation ${i + 1}`} loading="lazy" className="w-full h-full object-cover hover:scale-110 transition duration-500" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#BCA99E]">
        <span>© {new Date().getFullYear()} Sweets City Patisserie &amp; SaaS. All rights reserved.</span>
        <span>Built with Vercel-ready React + Vite + Tailwind architecture</span>
      </div>
    </footer>
  );
}
