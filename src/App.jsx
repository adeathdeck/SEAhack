import { useMemo, useState } from 'react';

const NAV_LINKS = [
  { label: 'Shop', id: 'shop' },
  { label: 'Collections', id: 'collections' },
  { label: 'Story', id: 'story' },
  { label: 'Reviews', id: 'reviews' },
];

const PRODUCTS = [
  {
    id: 'classic-bear',
    name: 'Classic Bear Beanie',
    tagline: 'The original red & honey combo',
    price: 34,
    category: 'Beanies',
    badge: 'Bestseller',
    colors: ['Red', 'Honey', 'Cream'],
    rating: 4.9,
    reviews: 428,
    description:
      'Soft merino wool beanie with embroidered bear ears and our signature red band. Cozy enough for misty mornings in the forest.',
    hatStyle: 'beanie-red',
  },
  {
    id: 'honey-pot',
    name: 'Honey Pot Bucket Hat',
    tagline: 'Sweet shade for sunny days',
    price: 38,
    category: 'Bucket Hats',
    badge: 'New',
    colors: ['Golden', 'Amber', 'Cream'],
    rating: 4.8,
    reviews: 156,
    description:
      'Wide-brim bucket hat with honey-drip embroidery and a soft cotton lining. Perfect for picnics and pondering.',
    hatStyle: 'bucket-honey',
  },
  {
    id: 'hundred-acre',
    name: 'Hundred Acre Explorer Cap',
    tagline: 'Adventure-ready forest cap',
    price: 32,
    category: 'Caps',
    badge: null,
    colors: ['Forest Green', 'Khaki', 'Navy'],
    rating: 4.7,
    reviews: 203,
    description:
      'Lightweight cotton cap with a curved brim and woodland patch. Adjustable strap for every explorer.',
    hatStyle: 'cap-forest',
  },
  {
    id: 'fluffy-ears',
    name: 'Fluffy Ears Winter Hat',
    tagline: 'Extra cozy for chilly days',
    price: 42,
    category: 'Beanies',
    badge: 'Cozy Pick',
    colors: ['Brown', 'Cream', 'Gray'],
    rating: 5.0,
    reviews: 312,
    description:
      'Plush fleece beanie with oversized faux-fur bear ears. Lined for warmth on the frostiest forest walks.',
    hatStyle: 'beanie-fluffy',
  },
  {
    id: 'striped-knit',
    name: 'Striped Knit Bear Hat',
    tagline: 'Hand-knit charm, every time',
    price: 36,
    category: 'Beanies',
    badge: null,
    colors: ['Red & Cream', 'Honey & Brown'],
    rating: 4.6,
    reviews: 89,
    description:
      'Chunky knit stripes inspired by a certain bear\'s favorite shirt. Fold-over cuff with a tiny honey pot charm.',
    hatStyle: 'beanie-striped',
  },
  {
    id: 'bounce-cap',
    name: 'Bounce Back Trucker Cap',
    tagline: 'Spring in every step',
    price: 30,
    category: 'Caps',
    badge: 'Fun',
    colors: ['Orange', 'Black', 'White'],
    rating: 4.5,
    reviews: 74,
    description:
      'Mesh-back trucker with bold stripes and a cheerful bounce logo. For days when you need extra energy.',
    hatStyle: 'cap-trucker',
  },
  {
    id: 'cloud-gray',
    name: 'Cloudy Day Slouch Beanie',
    tagline: 'Soft comfort for thoughtful days',
    price: 34,
    category: 'Beanies',
    badge: null,
    colors: ['Gray', 'Blue Gray', 'Charcoal'],
    rating: 4.8,
    reviews: 167,
    description:
      'Relaxed slouch fit in heathered wool blend. Subtle embroidered tail detail on the back — a quiet nod to a dear friend.',
    hatStyle: 'beanie-slouch',
  },
  {
    id: 'mini-bear',
    name: 'Little Cub Beanie',
    tagline: 'Sized for the smallest adventurers',
    price: 26,
    category: 'Kids',
    badge: 'Kids',
    colors: ['Red', 'Pink', 'Honey'],
    rating: 4.9,
    reviews: 241,
    description:
      'Adorable mini beanie with soft ears for toddlers and little cubs. Same quality, pint-sized charm.',
    hatStyle: 'beanie-mini',
  },
];

const COLLECTIONS = [
  {
    title: 'Forest Classics',
    copy: 'Timeless bear beanies in red, honey, and cream — our most loved styles.',
    icon: '🌲',
    gradient: 'from-forest-700 to-forest-500',
    count: 12,
  },
  {
    title: 'Honey Harvest',
    copy: 'Golden tones and sweet details for sunny days and honey hunts.',
    icon: '🍯',
    gradient: 'from-honey-600 to-honey-400',
    count: 8,
  },
  {
    title: 'Woodland Friends',
    copy: 'Caps and beanies inspired by every friend in the hundred acre wood.',
    icon: '🐾',
    gradient: 'from-bear-brown to-amber-700',
    count: 15,
  },
];

const REVIEWS = [
  {
    name: 'Christopher R.',
    location: 'Ashdown Forest',
    text: 'The Classic Bear Beanie is exactly what I imagined — soft, warm, and the ears are perfectly silly. I wear it on every adventure.',
    stars: 5,
    product: 'Classic Bear Beanie',
  },
  {
    name: 'Maria S.',
    location: 'Portland, OR',
    text: 'Bought the Honey Pot Bucket Hat for my daughter and she refuses to take it off. Quality is outstanding and shipping was fast!',
    stars: 5,
    product: 'Honey Pot Bucket Hat',
  },
  {
    name: 'James T.',
    location: 'London, UK',
    text: 'The Fluffy Ears Winter Hat kept me warm through a whole snowy winter. Already ordered two more as gifts.',
    stars: 5,
    product: 'Fluffy Ears Winter Hat',
  },
  {
    name: 'Elena K.',
    location: 'Toronto, CA',
    text: 'Such a charming store! The packaging even came with a little honey stick. The Little Cub Beanie is adorable.',
    stars: 5,
    product: 'Little Cub Beanie',
  },
];

function scrollToSection(id) {
  const element = document.getElementById(id);
  if (!element) return;
  const top = element.getBoundingClientRect().top + window.scrollY - 80;
  window.scrollTo({ top, behavior: 'smooth' });
}

function HatIllustration({ style, className = '' }) {
  const illustrations = {
    'beanie-red': (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <ellipse cx="60" cy="95" rx="45" ry="8" fill="rgba(120,53,15,0.1)" />
        <path d="M25 75 Q60 20 95 75 Q95 95 60 98 Q25 95 25 75" fill="#e63946" />
        <path d="M30 72 Q60 28 90 72" fill="none" stroke="#c1121f" strokeWidth="2" />
        <circle cx="40" cy="55" r="12" fill="#8b5a2b" />
        <circle cx="80" cy="55" r="12" fill="#8b5a2b" />
        <ellipse cx="40" cy="50" rx="6" ry="8" fill="#a0522d" />
        <ellipse cx="80" cy="50" rx="6" ry="8" fill="#a0522d" />
        <path d="M55 85 Q60 90 65 85" fill="none" stroke="#fef9ef" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    'bucket-honey': (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <ellipse cx="60" cy="95" rx="42" ry="7" fill="rgba(120,53,15,0.1)" />
        <path d="M30 55 L25 80 Q60 92 95 80 L90 55 Z" fill="#fbbf24" />
        <ellipse cx="60" cy="55" rx="32" ry="10" fill="#f59e0b" />
        <path d="M50 65 Q60 75 70 65" fill="#d97706" opacity="0.6" />
        <text x="60" y="72" textAnchor="middle" fontSize="14" fill="#92400e">🍯</text>
      </svg>
    ),
    'cap-forest': (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <ellipse cx="60" cy="95" rx="40" ry="7" fill="rgba(120,53,15,0.1)" />
        <path d="M25 70 Q60 35 95 70 L95 78 Q60 85 25 78 Z" fill="#166534" />
        <path d="M55 70 L95 82 Q97 84 95 86 L55 76 Z" fill="#14532d" />
        <circle cx="60" cy="58" r="8" fill="#fef9ef" opacity="0.3" />
        <text x="60" y="62" textAnchor="middle" fontSize="10" fill="#fef9ef">🌲</text>
      </svg>
    ),
    'beanie-fluffy': (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <ellipse cx="60" cy="95" rx="44" ry="8" fill="rgba(120,53,15,0.1)" />
        <path d="M22 78 Q60 18 98 78 Q98 96 60 99 Q22 96 22 78" fill="#8b5a2b" />
        <circle cx="35" cy="42" r="16" fill="#a0522d" />
        <circle cx="85" cy="42" r="16" fill="#a0522d" />
        <circle cx="35" cy="38" r="10" fill="#c9956c" opacity="0.5" />
        <circle cx="85" cy="38" r="10" fill="#c9956c" opacity="0.5" />
        <ellipse cx="60" cy="82" rx="8" ry="5" fill="#6b4423" />
      </svg>
    ),
    'beanie-striped': (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <ellipse cx="60" cy="95" rx="43" ry="8" fill="rgba(120,53,15,0.1)" />
        <path d="M24 76 Q60 22 96 76 Q96 95 60 98 Q24 95 24 76" fill="#e63946" />
        <path d="M28 68 Q60 30 92 68" fill="none" stroke="#fef9ef" strokeWidth="6" />
        <path d="M30 78 Q60 40 90 78" fill="none" stroke="#fef9ef" strokeWidth="4" />
        <rect x="52" y="88" width="16" height="8" rx="4" fill="#fbbf24" />
      </svg>
    ),
    'cap-trucker': (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <ellipse cx="60" cy="95" rx="40" ry="7" fill="rgba(120,53,15,0.1)" />
        <path d="M28 68 Q60 38 92 68 L92 76 Q60 82 28 76 Z" fill="#ea580c" />
        <path d="M28 68 L28 76 Q60 80 92 76 L92 68" fill="#c2410c" opacity="0.5" />
        <path d="M52 68 L92 80 Q94 82 92 84 L52 74 Z" fill="#9a3412" />
        <path d="M35 60 L85 60" stroke="#fef9ef" strokeWidth="3" />
        <path d="M35 64 L85 64" stroke="#1c1917" strokeWidth="3" />
      </svg>
    ),
    'beanie-slouch': (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <ellipse cx="60" cy="95" rx="42" ry="7" fill="rgba(120,53,15,0.1)" />
        <path d="M26 72 Q60 15 94 72 Q98 88 60 92 Q22 88 26 72" fill="#6b7280" />
        <path d="M30 70 Q60 25 90 70" fill="none" stroke="#9ca3af" strokeWidth="2" />
        <path d="M88 80 Q92 88 88 92" fill="none" stroke="#4b5563" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    'beanie-mini': (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <ellipse cx="60" cy="95" rx="35" ry="6" fill="rgba(120,53,15,0.1)" />
        <path d="M32 78 Q60 35 88 78 Q88 92 60 94 Q32 92 32 78" fill="#e63946" />
        <circle cx="44" cy="62" r="8" fill="#8b5a2b" />
        <circle cx="76" cy="62" r="8" fill="#8b5a2b" />
        <circle cx="60" cy="82" r="3" fill="#fef9ef" />
      </svg>
    ),
  };

  return illustrations[style] || illustrations['beanie-red'];
}

function BearLogo() {
  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-bear-red shadow-md shadow-bear-red/25">
      <svg viewBox="0 0 40 40" className="h-7 w-7" aria-hidden="true">
        <circle cx="12" cy="14" r="5" fill="#8b5a2b" />
        <circle cx="28" cy="14" r="5" fill="#8b5a2b" />
        <ellipse cx="20" cy="24" rx="12" ry="11" fill="#fbbf24" />
        <ellipse cx="20" cy="26" rx="7" ry="5" fill="#fef9ef" />
        <circle cx="16" cy="22" r="2" fill="#1c1917" />
        <circle cx="24" cy="22" r="2" fill="#1c1917" />
        <ellipse cx="20" cy="27" rx="2" ry="1.5" fill="#1c1917" />
      </svg>
    </div>
  );
}

function ProductCard({ product, onAddToCart }) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);

  return (
    <article className="product-card group">
      <div className="hat-preview relative h-52 bg-gradient-to-b from-honey-50 to-honey-100">
        {product.badge && (
          <span className="absolute left-4 top-4 z-10 rounded-full bg-bear-red px-3 py-1 text-xs font-bold text-white shadow-sm">
            {product.badge}
          </span>
        )}
        <HatIllustration style={product.hatStyle} className="h-36 w-36 transition duration-300 group-hover:scale-110" />
      </div>
      <div className="p-6">
        <p className="text-xs font-bold uppercase tracking-widest text-forest-600">{product.category}</p>
        <h3 className="mt-1 font-display text-xl font-bold text-honey-900">{product.name}</h3>
        <p className="mt-1 text-sm text-honey-700/70">{product.tagline}</p>
        <div className="mt-3 flex items-center gap-1 text-sm">
          <span className="text-honey-500">★</span>
          <span className="font-bold text-honey-800">{product.rating}</span>
          <span className="text-honey-600/60">({product.reviews})</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {product.colors.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => setSelectedColor(color)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                selectedColor === color
                  ? 'bg-honey-400 text-honey-900'
                  : 'bg-honey-100 text-honey-700 hover:bg-honey-200'
              }`}
            >
              {color}
            </button>
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between border-t border-honey-100 pt-5">
          <span className="font-display text-2xl font-bold text-honey-900">${product.price}</span>
          <button
            type="button"
            onClick={() => onAddToCart(product, selectedColor)}
            className="btn-bear px-5 py-2 text-sm"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}

export default function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [filter, setFilter] = useState('All');
  const [addedToast, setAddedToast] = useState(null);

  const categories = ['All', ...new Set(PRODUCTS.map((p) => p.category))];

  const filteredProducts = useMemo(() => {
    if (filter === 'All') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === filter);
  }, [filter]);

  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart],
  );

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);

  const addToCart = (product, color) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id && item.color === color);
      if (existing) {
        return current.map((item) =>
          item.id === product.id && item.color === color ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [
        ...current,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          color,
          hatStyle: product.hatStyle,
          qty: 1,
        },
      ];
    });
    setAddedToast(`${product.name} added!`);
    setTimeout(() => setAddedToast(null), 2500);
  };

  const updateQty = (index, delta) => {
    setCart((current) =>
      current
        .map((item, i) => (i === index ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0),
    );
  };

  const removeFromCart = (index) => {
    setCart((current) => current.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen honey-pattern font-sans text-honey-900 selection:bg-honey-200">
      {addedToast && (
        <div className="fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 animate-bounce-gentle rounded-full bg-forest-700 px-6 py-3 font-display font-semibold text-white shadow-xl">
          🐻 {addedToast}
        </div>
      )}

      <nav className="sticky top-0 z-50 border-b-2 border-honey-200/80 bg-bear-cream/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-3 transition hover:opacity-80"
          >
            <BearLogo />
            <div className="text-left">
              <span className="block font-display text-lg font-bold leading-tight text-honey-900 sm:text-xl">
                Hundred Acre Hats
              </span>
              <span className="hidden text-xs font-semibold text-honey-600 sm:block">Cozy bear hats since forever</span>
            </div>
          </button>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map(({ label, id }) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollToSection(id)}
                className="rounded-full px-4 py-2 font-display text-sm font-semibold text-honey-800 transition hover:bg-honey-100"
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowCart(true)}
            className="relative flex items-center gap-2 rounded-full bg-honey-400 px-4 py-2.5 font-display text-sm font-bold text-honey-900 shadow-md transition hover:bg-honey-300"
          >
            <span>🛒</span>
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-bear-red text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      <header id="home" className="relative overflow-hidden">
        <div className="forest-gradient absolute inset-0 opacity-95" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute left-[10%] top-[20%] text-6xl animate-float">🌳</div>
          <div className="absolute right-[15%] top-[30%] text-5xl animate-float-delayed">🍯</div>
          <div className="absolute bottom-[25%] left-[20%] text-4xl animate-float">🐝</div>
          <div className="absolute bottom-[30%] right-[25%] text-5xl animate-float-delayed">🌻</div>
        </div>

        <div className="relative mx-auto flex min-h-[620px] max-w-7xl flex-col items-center justify-center px-6 py-20 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-bold text-honey-100 backdrop-blur-sm">
            🐻 Handcrafted with honey & heart
          </span>
          <h1 className="mt-8 max-w-4xl font-display text-5xl font-bold leading-tight text-white text-shadow-soft sm:text-6xl lg:text-7xl">
            Bear Hats for Every Adventure
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg font-medium leading-relaxed text-honey-100/90">
            From cozy beanies with floppy ears to sunny-day bucket hats — discover hats inspired by
            the warmest corner of the hundred acre wood.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button type="button" onClick={() => scrollToSection('shop')} className="btn-honey">
              Shop All Hats
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('story')}
              className="rounded-full border-2 border-white/40 bg-white/10 px-6 py-3 font-display font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Our Story
            </button>
          </div>

          <div className="mt-16 flex animate-float items-end justify-center gap-6">
            <HatIllustration style="beanie-red" className="h-28 w-28 drop-shadow-lg" />
            <HatIllustration style="bucket-honey" className="h-32 w-32 drop-shadow-xl" />
            <HatIllustration style="beanie-fluffy" className="h-28 w-28 drop-shadow-lg" />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-bear-cream to-transparent" />
      </header>

      <main>
        <section className="border-b border-honey-200 bg-white px-4 py-12 sm:px-6">
          <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-3">
            {[
              { icon: '🧶', title: 'Premium Materials', text: 'Soft merino wool, organic cotton, and plush fleece.' },
              { icon: '🚚', title: 'Free Shipping', text: 'On all orders over $50 — delivered with a honey stick.' },
              { icon: '💛', title: 'Happiness Guarantee', text: 'Not cozy enough? Full refund within 30 days.' },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4 rounded-2xl bg-honey-50 p-5">
                <span className="text-3xl">{item.icon}</span>
                <div>
                  <h3 className="font-display font-bold text-honey-900">{item.title}</h3>
                  <p className="mt-1 text-sm text-honey-700/70">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="shop" className="scroll-mt-24 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="section-label">The Shop</p>
                <h2 className="mt-3 font-display text-4xl font-bold text-honey-900 sm:text-5xl">
                  Find Your Perfect Hat
                </h2>
                <p className="mt-4 max-w-xl text-honey-700/70">
                  Every hat is designed with bear-level coziness. Pick your style, choose your color,
                  and get ready for your next adventure.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={`rounded-full px-4 py-2 font-display text-sm font-semibold transition ${
                      filter === cat
                        ? 'bg-bear-red text-white shadow-md'
                        : 'bg-honey-100 text-honey-800 hover:bg-honey-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
              ))}
            </div>
          </div>
        </section>

        <section id="collections" className="scroll-mt-24 border-y border-honey-200 bg-honey-50 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <p className="section-label">Collections</p>
              <h2 className="mt-3 font-display text-4xl font-bold text-honey-900 sm:text-5xl">
                Curated for Every Mood
              </h2>
            </div>
            <div className="mt-14 grid gap-8 md:grid-cols-3">
              {COLLECTIONS.map((collection) => (
                <article
                  key={collection.title}
                  className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br ${collection.gradient} p-8 text-white shadow-xl transition hover:-translate-y-1 hover:shadow-2xl`}
                >
                  <span className="text-5xl">{collection.icon}</span>
                  <h3 className="mt-6 font-display text-2xl font-bold">{collection.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/85">{collection.copy}</p>
                  <p className="mt-6 text-sm font-bold uppercase tracking-widest text-white/70">
                    {collection.count} hats
                  </p>
                  <button
                    type="button"
                    onClick={() => scrollToSection('shop')}
                    className="mt-6 rounded-full bg-white/20 px-5 py-2 font-display text-sm font-bold backdrop-blur-sm transition group-hover:bg-white/30"
                  >
                    Browse →
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="story" className="scroll-mt-24 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div className="relative">
                <div className="overflow-hidden rounded-[2rem] border-4 border-honey-200 bg-honey-100 p-8 shadow-xl">
                  <div className="flex items-center justify-center gap-4">
                    <HatIllustration style="beanie-red" className="h-32 w-32 animate-float" />
                    <div className="text-6xl animate-honey-drip">🍯</div>
                    <HatIllustration style="beanie-fluffy" className="h-32 w-32 animate-float-delayed" />
                  </div>
                  <div className="mt-6 rounded-2xl bg-white/80 p-6 text-center backdrop-blur-sm">
                    <p className="font-display text-lg font-bold italic text-honey-800">
                      &ldquo;Sometimes the smallest hat takes up the most room in your heart.&rdquo;
                    </p>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 rounded-2xl bg-bear-red px-6 py-4 font-display font-bold text-white shadow-lg">
                  Est. in the Hundred Acre Wood 🌲
                </div>
              </div>

              <div>
                <p className="section-label">Our Story</p>
                <h2 className="mt-3 font-display text-4xl font-bold text-honey-900 sm:text-5xl">
                  Born in a Sunny Clearing
                </h2>
                <div className="mt-6 space-y-4 leading-relaxed text-honey-800/80">
                  <p>
                    Hundred Acre Hats started with a simple idea: everyone deserves a hat that feels
                    like a warm hug from a friendly bear. What began as hand-knit beanies for forest
                    friends has grown into a beloved shop serving cozy adventurers worldwide.
                  </p>
                  <p>
                    Each hat is still crafted with the same care — soft materials, playful details,
                    and a sprinkle of honey-sweet charm. Whether you&apos;re exploring the woods or
                    simply enjoying a blustery day, we&apos;ve got your head covered.
                  </p>
                  <p>
                    We believe in slow fashion, fair wages, and packaging that&apos;s as kind to the
                    planet as our hats are to your ears.
                  </p>
                </div>
                <div className="mt-8 grid grid-cols-3 gap-4">
                  {[
                    { stat: '12K+', label: 'Happy customers' },
                    { stat: '48', label: 'Hat styles' },
                    { stat: '100%', label: 'Cozy guarantee' },
                  ].map((item) => (
                    <div key={item.label} className="rounded-2xl bg-honey-100 p-4 text-center">
                      <p className="font-display text-2xl font-bold text-honey-900">{item.stat}</p>
                      <p className="mt-1 text-xs font-semibold text-honey-600">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="reviews" className="scroll-mt-24 border-t border-honey-200 bg-white px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <p className="section-label">Reviews</p>
              <h2 className="mt-3 font-display text-4xl font-bold text-honey-900 sm:text-5xl">
                Loved by Forest Friends
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-honey-700/70">
                Thousands of happy adventurers trust Hundred Acre Hats for warmth, quality, and smiles.
              </p>
            </div>
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {REVIEWS.map((review) => (
                <article key={review.name} className="rounded-3xl border-2 border-honey-100 bg-honey-50/50 p-7">
                  <div className="flex gap-1 text-honey-500">
                    {Array.from({ length: review.stars }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p className="mt-4 leading-relaxed text-honey-800/80">&ldquo;{review.text}&rdquo;</p>
                  <div className="mt-6 flex items-center justify-between border-t border-honey-200 pt-5">
                    <div>
                      <p className="font-display font-bold text-honey-900">{review.name}</p>
                      <p className="text-sm text-honey-600/70">{review.location}</p>
                    </div>
                    <span className="rounded-full bg-honey-200 px-3 py-1 text-xs font-semibold text-honey-800">
                      {review.product}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="forest-gradient px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-5xl">📬</span>
            <h2 className="mt-6 font-display text-4xl font-bold text-white sm:text-5xl">
              Join the Honey Club
            </h2>
            <p className="mt-4 text-lg text-honey-100/90">
              Get 10% off your first order, early access to new hats, and a monthly dose of cozy inspiration.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.alert('Welcome to the Honey Club! Check your inbox for 10% off. 🍯');
                e.target.reset();
              }}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                placeholder="you@email.com"
                className="flex-1 rounded-full border-2 border-white/20 bg-white/10 px-5 py-3 font-semibold text-white placeholder:text-honey-200 outline-none transition focus:border-white/50 focus:bg-white/20"
              />
              <button type="submit" className="btn-honey whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-honey-200 bg-bear-cream px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3">
                <BearLogo />
                <span className="font-display text-xl font-bold text-honey-900">Hundred Acre Hats</span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-honey-700/70">
                Cozy bear-inspired hats for adventurers of all ages. Made with love, honey, and a little bit of whimsy.
              </p>
            </div>
            <div>
              <h4 className="font-display font-bold text-honey-900">Shop</h4>
              <ul className="mt-4 space-y-2 text-sm text-honey-700/70">
                <li><button type="button" onClick={() => scrollToSection('shop')} className="hover:text-honey-900">All Hats</button></li>
                <li><button type="button" onClick={() => scrollToSection('collections')} className="hover:text-honey-900">Collections</button></li>
                <li><button type="button" onClick={() => { setFilter('Kids'); scrollToSection('shop'); }} className="hover:text-honey-900">Kids</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-bold text-honey-900">Help</h4>
              <ul className="mt-4 space-y-2 text-sm text-honey-700/70">
                <li>Shipping & Returns</li>
                <li>Size Guide</li>
                <li>Contact Us</li>
              </ul>
            </div>
          </div>
          <div className="mt-10 border-t border-honey-200 pt-8 text-center text-sm text-honey-600/60">
            © 2026 Hundred Acre Hats · A cozy corner of the forest · Made with 💛 and 🍯
          </div>
        </div>
      </footer>

      {showCart && (
        <div className="fixed inset-0 z-[60] flex justify-end bg-honey-900/40 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-md flex-col bg-bear-cream shadow-2xl">
            <div className="flex items-center justify-between border-b-2 border-honey-200 p-6">
              <h2 className="font-display text-2xl font-bold text-honey-900">
                Your Cart 🛒
              </h2>
              <button
                type="button"
                onClick={() => setShowCart(false)}
                className="rounded-full p-2 font-bold text-honey-700 transition hover:bg-honey-100"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <span className="text-6xl">🐻</span>
                  <p className="mt-4 font-display text-lg font-bold text-honey-800">Your cart is empty</p>
                  <p className="mt-2 text-sm text-honey-600/70">Time to find a cozy hat!</p>
                  <button
                    type="button"
                    onClick={() => {
                      setShowCart(false);
                      scrollToSection('shop');
                    }}
                    className="btn-honey mt-6"
                  >
                    Browse Hats
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item, index) => (
                    <div key={`${item.id}-${item.color}`} className="flex gap-4 rounded-2xl border-2 border-honey-100 bg-white p-4">
                      <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-honey-50">
                        <HatIllustration style={item.hatStyle} className="h-14 w-14" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-display font-bold text-honey-900">{item.name}</p>
                        <p className="text-sm text-honey-600/70">{item.color}</p>
                        <p className="mt-1 font-bold text-honey-800">${item.price}</p>
                        <div className="mt-2 flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => updateQty(index, -1)}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-honey-100 font-bold text-honey-800 hover:bg-honey-200"
                          >
                            −
                          </button>
                          <span className="font-bold">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(index, 1)}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-honey-100 font-bold text-honey-800 hover:bg-honey-200"
                          >
                            +
                          </button>
                          <button
                            type="button"
                            onClick={() => removeFromCart(index)}
                            className="ml-auto text-xs font-semibold text-bear-red hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t-2 border-honey-200 p-6">
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-bold text-honey-900">Total</span>
                  <span className="font-display text-2xl font-bold text-honey-900">${cartTotal.toFixed(2)}</span>
                </div>
                {cartTotal >= 50 && (
                  <p className="mt-2 text-sm font-semibold text-forest-600">🎉 You qualify for free shipping!</p>
                )}
                <button
                  type="button"
                  onClick={() => window.alert('Thank you! Your cozy hats are on their way. 🐻🍯')}
                  className="btn-bear mt-4 w-full"
                >
                  Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
