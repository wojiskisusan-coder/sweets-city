export const THEME_PALETTES = [
  {
    id: 'blush',
    name: 'Blush & Rose Patisserie',
    desc: 'Cream canvas, soft blush wash, dusty rose CTAs, deep espresso ink.',
    swatch: ['#FFF9F6', '#FBE8EA', '#D96B7D', '#2A1E1B'],
  },
  {
    id: 'espresso',
    name: 'Espresso & Caramel',
    desc: 'Ivory linen, dark roast anchors, toasted caramel gold highlights.',
    swatch: ['#FAF4EC', '#241610', '#C8925A', '#5C3828'],
  },
  {
    id: 'matcha',
    name: 'Matcha Sage & Cream',
    desc: 'Off-white canvas, botanical sage tint, forest green accents.',
    swatch: ['#FAF8F3', '#E9EFE6', '#2F4F2F', '#FBE8EA'],
  },
  {
    id: 'wine',
    name: 'Editorial Wine & Blush',
    desc: 'French patisserie blush pink wash with deep plum/wine serif elegance.',
    swatch: ['#FAF2F2', '#F7E6E6', '#4A1C24', '#D96B7D'],
  },
];

export const CDN_IMAGES = {
  heroCake: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=85',
  chocolateGanache: 'https://images.unsplash.com/photo-1605807646983-377bc5a76493?auto=format&fit=crop&w=800&q=80',
  strawberryCake: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
  berryPastry: 'https://images.unsplash.com/photo-1525203135335-74d272fc8d9c?auto=format&fit=crop&w=800&q=80',
  artisanCoffee: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80',
  bakeryDisplay: 'https://images.unsplash.com/photo-1569173112611-52a7cd38bea9?auto=format&fit=crop&w=900&q=80',
  dessertSpread: 'https://images.unsplash.com/photo-1543353071-c953d88f7033?auto=format&fit=crop&w=800&q=80',
  patisserieTable: 'https://images.unsplash.com/photo-1512310604669-443f26c35f52?auto=format&fit=crop&w=800&q=80',
};

export const CATEGORIES = [
  { id: 'all', name: 'All Creations', count: 140, image: CDN_IMAGES.heroCake },
  { id: 'birthday', name: 'Birthday', count: 38, image: CDN_IMAGES.chocolateGanache },
  { id: 'wedding', name: 'Wedding', count: 22, image: CDN_IMAGES.bakeryDisplay },
  { id: 'anniversary', name: 'Anniversary', count: 24, image: CDN_IMAGES.berryPastry },
  { id: 'custom', name: 'Custom Cakes', count: 31, image: CDN_IMAGES.heroCake },
  { id: 'cupcakes', name: 'Cupcakes', count: 16, image: CDN_IMAGES.strawberryCake },
  { id: 'macarons', name: 'Macarons', count: 12, image: CDN_IMAGES.patisserieTable },
];

export const INITIAL_PRODUCTS = [
  {
    id: 'sc-1',
    name: 'Velvet Raspberry Cloud',
    subtitle: 'Vanilla sponge, mascarpone whip & ruby raspberries',
    category: 'birthday',
    price: 58,
    originalPrice: 68,
    rating: 4.9,
    reviews: 342,
    badge: 'BEST SELLER',
    stock: 14,
    active: true,
    image: CDN_IMAGES.berryPastry,
  },
  {
    id: 'sc-2',
    name: 'Midnight Belgian Ganache',
    subtitle: '70% dark chocolate layers & salted caramel drip',
    category: 'birthday',
    price: 64,
    originalPrice: null,
    rating: 5.0,
    reviews: 518,
    badge: 'BEST SELLER',
    stock: 9,
    active: true,
    image: CDN_IMAGES.chocolateGanache,
  },
  {
    id: 'sc-3',
    name: 'Parisian Rose & Lychee',
    subtitle: 'Delicate floral cream, rose sponge & fresh berries',
    category: 'wedding',
    price: 86,
    originalPrice: null,
    rating: 4.9,
    reviews: 194,
    badge: 'NEW',
    stock: 6,
    active: true,
    image: CDN_IMAGES.heroCake,
  },
  {
    id: 'sc-4',
    name: 'Matcha Yuzu Layer Cake',
    subtitle: 'Ceremonial Uji matcha & bright citrus curd',
    category: 'anniversary',
    price: 62,
    originalPrice: 72,
    rating: 4.8,
    reviews: 215,
    badge: 'NEW',
    stock: 11,
    active: true,
    image: CDN_IMAGES.strawberryCake,
  },
  {
    id: 'sc-5',
    name: 'Caramel Espresso Torte',
    subtitle: 'Roast espresso sponge & toasted pecan praline',
    category: 'custom',
    price: 54,
    originalPrice: null,
    rating: 4.9,
    reviews: 163,
    badge: 'SIGNATURE',
    stock: 18,
    active: true,
    image: CDN_IMAGES.artisanCoffee,
  },
  {
    id: 'sc-6',
    name: 'Royal Macaron Gift Box',
    subtitle: '24 handcrafted French macarons in velvet box',
    category: 'macarons',
    price: 48,
    originalPrice: 60,
    rating: 4.9,
    reviews: 409,
    badge: 'SAVE 20%',
    stock: 25,
    active: true,
    image: CDN_IMAGES.bakeryDisplay,
  },
];

export const TRENDING_STYLES = [
  { name: 'Minimalist Korean Cake', tag: 'Trending #1', price: '$45+', image: CDN_IMAGES.heroCake },
  { name: 'Vintage Heart Cake', tag: 'Lambeth Piping', price: '$55+', image: CDN_IMAGES.berryPastry },
  { name: 'Bento Lunchbox Cake', tag: 'Gift Favorite', price: '$24+', image: CDN_IMAGES.strawberryCake },
  { name: 'Burn Away Surprise Cake', tag: 'Viral Hit', price: '$72+', image: CDN_IMAGES.chocolateGanache },
  { name: 'Tiered Floral Wedding', tag: 'Bespoke', price: '$180+', image: CDN_IMAGES.bakeryDisplay },
];

export const COMBO_DEALS = [
  {
    id: 'combo-1',
    title: 'Celebration Trio Box',
    desc: '6-inch Signature Cake + 12 Macarons + Artisan Espresso Pack',
    price: 89,
    compareAt: 112,
    savings: 'SAVE 20%',
    image: CDN_IMAGES.chocolateGanache,
  },
  {
    id: 'combo-2',
    title: 'Weekend Tea Patisserie Set',
    desc: 'Mini Berry Tart + 6 Cupcakes + Hand-poured Cardamom Brew',
    price: 62,
    compareAt: 78,
    savings: 'SAVE 20%',
    image: CDN_IMAGES.artisanCoffee,
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Nadia Rahman',
    role: 'Event Planner, Dhaka',
    quote:
      'Every tier arrived chilled, spotless, and photo-ready. Our clients literally gasped before cutting the first slice.',
    rating: 5,
    avatar: 'NR',
  },
  {
    id: 't2',
    name: 'Tariq Hassan',
    role: 'Owner, Atelier Crumb',
    quote:
      'Switching to Sweets City SaaS cut our custom cake quoting time by 60% and lifted repeat weekend orders.',
    rating: 5,
    avatar: 'TH',
  },
  {
    id: 't3',
    name: 'Farhana Kabir',
    role: 'Verified Customer',
    quote:
      'The live cake builder made designing our anniversary Vintage Heart cake effortless—and delivery hit the exact 15-minute slot.',
    rating: 5,
    avatar: 'FK',
  },
];

export const INITIAL_ORDERS = [
  {
    id: 'SC-4821',
    customer: 'Maya Lin',
    item: 'Velvet Raspberry Cloud (6")',
    type: 'Delivery',
    slot: 'Today, 3:00 PM',
    total: 58,
    status: 'Baking',
  },
  {
    id: 'SC-4820',
    customer: 'Rafiul Islam',
    item: 'Midnight Belgian Ganache + Macarons',
    type: 'Delivery',
    slot: 'Today, 5:30 PM',
    total: 112,
    status: 'Out for Delivery',
  },
  {
    id: 'SC-4819',
    customer: 'Elena Vance',
    item: 'Custom Vintage Heart Cake',
    type: 'Pickup',
    slot: 'Tomorrow, 11:00 AM',
    total: 84,
    status: 'Confirmed',
  },
  {
    id: 'SC-4818',
    customer: 'Sajid Karim',
    item: 'Matcha Yuzu Layer Cake',
    type: 'Delivery',
    slot: 'Delivered',
    total: 62,
    status: 'Delivered',
  },
];

export const CUSTOM_REQUESTS = [
  {
    id: 'CR-104',
    client: 'Anika Chowdhury',
    occasion: '25th Birthday',
    spec: '8" Heart • Red Velvet • Cream Cheese • Ivory Piping',
    date: 'Dec 29',
    quote: 95,
    status: 'Pending Review',
  },
  {
    id: 'CR-103',
    client: 'Daniel Brooks',
    occasion: 'Wedding Tasting',
    spec: '3-Tier • Rose Lychee & Dark Chocolate • Gold Leaf',
    date: 'Jan 04',
    quote: 320,
    status: 'Approved',
  },
];

export const REVENUE_SERIES = [
  { day: 'Mon', value: 1420 },
  { day: 'Tue', value: 1860 },
  { day: 'Wed', value: 2150 },
  { day: 'Thu', value: 1980 },
  { day: 'Fri', value: 3240 },
  { day: 'Sat', value: 4180 },
  { day: 'Sun', value: 3690 },
];
