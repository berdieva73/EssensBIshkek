import { ArrowRight, Clock, Instagram, MessageSquare, Phone, Search, Tag, Truck, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { ChatWidget } from './components/ChatWidget';
import { ClubModal } from './components/ClubModal';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import {
  CATEGORIES,
  CategoryId,
  HERO_IMAGE,
  Product,
  PRODUCTS,
  ProductVariant,
} from './data/catalog';
import { Lang, LANGUAGES, TRANSLATIONS } from './i18n/translations';

type SortOrder = 'featured' | 'price-asc' | 'price-desc';

const CART_STORAGE_KEY = 'essens_kg_cart_v2';
const LANG_STORAGE_KEY = 'essens_kg_lang_v1';

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'ky' || saved === 'ru' || saved === 'uz' || saved === 'en') {
        return saved;
      }
    } catch {
      // Ignore storage error
    }
    return 'ky';
  });

  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');
  const [heroImageError, setHeroImageError] = useState(false);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as CartItem[];
      }
    } catch {
      // Ignore malformed storage
    }
    return [];
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [clubOpen, setClubOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<{
    product: Product;
    variant: ProductVariant;
  } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
      document.documentElement.lang = lang;
    } catch {
      // Ignore storage error
    }
  }, [lang]);

  const pack = TRANSLATIONS[lang];

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.subtitle.toLowerCase().includes(query) ||
        item.sku.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query)
      );
    });

    if (sortOrder === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortOrder === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, searchQuery, sortOrder]);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const handleAddToCart = (
    product: Product,
    variant: ProductVariant,
    quantity = 1
  ) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((i) => i.variant.id === variant.id);
      if (existingIndex >= 0) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity,
        };
        return next;
      }
      return [...prev, { product, variant, quantity }];
    });
  };

  const handleUpdateQty = (variantId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.variant.id === variantId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (variantId: string) => {
    setCartItems((prev) => prev.filter((item) => item.variant.id !== variantId));
  };

  const scrollToCatalog = (category?: CategoryId) => {
    if (category) setSelectedCategory(category);
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#111827]">
      <Navbar
        lang={lang}
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        onSelectCategory={setSelectedCategory}
        onOpenClub={() => setClubOpen(true)}
      />

      <main className="flex-1">
        {/* Section 1: Storefront Hero */}
        <section className="border-b border-[#002E5D]/10 bg-gradient-to-b from-[#EFF5FA]/70 to-white">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-5 pb-10 lg:pb-14">
            {/* Language Switcher Row (Hero Toolbar) */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
              <div className="flex items-center gap-2 text-xs text-[#475569]">
                <span className="font-semibold text-[#002E5D]">{pack.hero.eyebrow1}</span>
                <span aria-hidden="true">·</span>
                <span>{pack.hero.eyebrow2}</span>
                <span aria-hidden="true">·</span>
                <span>{pack.hero.eyebrow3}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setChatOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#DC0069] hover:bg-[#B80058] text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{pack.chat.buttonLabel}</span>
                </button>

                <div
                  className="inline-flex items-center gap-1 p-1 bg-white border border-[#002E5D]/12 rounded-lg"
                  role="group"
                  aria-label="Language"
                >
                  {LANGUAGES.map((item) => {
                    const active = item.id === lang;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setLang(item.id)}
                        title={item.label}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#002E5D] text-white'
                            : 'text-[#475569] hover:text-[#002E5D] hover:bg-[#EFF5FA]'
                        }`}
                      >
                        {item.short}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-between gap-8 py-2">
                <div className="space-y-5">
                  <h1 className="font-display text-4xl sm:text-5xl lg:text-[50px] font-semibold text-[#002E5D] leading-[1.06] tracking-tight">
                    {pack.hero.title}
                  </h1>

                  <p className="text-[15px] sm:text-base text-[#475569] leading-relaxed max-w-lg">
                    {pack.hero.subtitle}
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => scrollToCatalog('all')}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#002E5D] hover:bg-[#002145] text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{pack.hero.ctaCatalog}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setClubOpen(true)}
                      className="inline-flex items-center px-5 py-3 bg-[#EFF5FA] hover:bg-[#E1ECF7] text-[#002E5D] text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {pack.hero.ctaClub}
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-5 border-t border-[#002E5D]/10 text-xs">
                    <div>
                      <span className="block text-[#64748B]">{pack.hero.factPerfume}</span>
                      <span className="mt-0.5 block text-sm font-bold text-[#002E5D] tabular-nums">
                        {pack.hero.factPerfumeVal}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[#64748B]">{pack.hero.factReg}</span>
                      <span className="mt-0.5 block text-sm font-bold text-[#DC0069] tabular-nums">
                        {pack.hero.factRegVal}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[#64748B]">{pack.hero.factPhone}</span>
                      <a
                        href="tel:+996705405494"
                        className="mt-0.5 block text-sm font-bold text-[#002E5D] hover:text-[#DC0069] tabular-nums"
                      >
                        +996 705 405 494
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-white border border-[#002E5D]/10 aspect-[16/9] lg:aspect-auto lg:min-h-[430px]">
                {!heroImageError ? (
                  <img
                    src={HERO_IMAGE}
                    alt="ESSENS"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImageError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-[#EFF5FA] flex flex-col items-center justify-center p-8 text-center">
                    <span className="font-display text-4xl font-bold tracking-[0.2em] text-[#002E5D]">
                      ESSENS
                    </span>
                    <span className="mt-2 text-xs text-[#475569]">
                      Parfum · 20% Aromatic Essences
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Interactive Catalog Grid */}
        <section id="catalog" className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="space-y-1.5">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#002E5D]">
                {pack.catalog.title}
              </h2>
              <p className="text-sm text-[#475569]">{pack.catalog.subtitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 sm:w-64">
                <Search
                  className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={pack.catalog.searchPlaceholder}
                  aria-label={pack.catalog.searchPlaceholder}
                  className="w-full pl-9 pr-8 py-2 text-sm bg-white border border-[#002E5D]/20 rounded-lg focus:outline-none focus:border-[#002E5D]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={pack.catalog.clearSearch}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#002E5D] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                aria-label="Sort"
                className="px-3.5 py-2 text-sm bg-white border border-[#002E5D]/20 rounded-lg text-[#002E5D] focus:outline-none focus:border-[#002E5D] cursor-pointer"
              >
                <option value="featured">{pack.catalog.sortFeatured}</option>
                <option value="price-asc">{pack.catalog.sortAsc}</option>
                <option value="price-desc">{pack.catalog.sortDesc}</option>
              </select>
            </div>
          </div>

          <div
            className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-8"
            role="tablist"
            aria-label={pack.catalog.title}
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#002E5D] text-white'
                      : 'bg-[#EFF5FA] text-[#334155] hover:text-[#002E5D] hover:bg-[#E1ECF7]'
                  }`}
                >
                  {pack.catalog.categories[category.id]}
                </button>
              );
            })}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-[#EFF5FA] rounded-2xl border border-[#002E5D]/10 py-16 px-6 text-center space-y-3">
              <p className="font-display text-2xl text-[#002E5D]">
                {pack.catalog.emptyTitle}
              </p>
              <p className="text-sm text-[#475569]">{pack.catalog.emptyDesc}</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2 text-sm font-medium bg-[#002E5D] text-white rounded-lg hover:bg-[#002145] cursor-pointer"
              >
                {pack.catalog.showAll}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  lang={lang}
                  product={product}
                  onQuickView={(prod, variant) =>
                    setActiveProduct({ product: prod, variant })
                  }
                  onAddToCart={(prod, variant) => handleAddToCart(prod, variant, 1)}
                />
              ))}
            </div>
          )}
        </section>

        {/* Section 3: Brand Quality & Online Support */}
        <section className="bg-[#EFF5FA] border-y border-[#002E5D]/10">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#DC0069]">
                {pack.quality.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#002E5D] leading-tight">
                {pack.quality.title}
              </h2>
              <p className="text-[15px] text-[#334155] leading-relaxed">
                {pack.quality.body}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-3">
                <div className="p-4 rounded-xl bg-white border border-[#002E5D]/10">
                  <span className="block text-xl font-bold text-[#002E5D] tabular-nums">
                    20%
                  </span>
                  <span className="mt-1 block text-xs text-[#475569]">
                    {pack.quality.stat1Desc}
                  </span>
                </div>
                <div className="p-4 rounded-xl bg-white border border-[#002E5D]/10">
                  <span className="block text-xl font-bold text-[#002E5D] tabular-nums">
                    GMP / ISO
                  </span>
                  <span className="mt-1 block text-xs text-[#475569]">
                    {pack.quality.stat2Desc}
                  </span>
                </div>
                <div className="p-4 rounded-xl bg-white border border-[#002E5D]/10">
                  <span className="block text-xl font-bold text-[#002E5D] tabular-nums">
                    {pack.quality.stat3Title}
                  </span>
                  <span className="mt-1 block text-xs text-[#475569]">
                    {pack.quality.stat3Desc}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-white border border-[#002E5D]/10 space-y-5">
              <div className="space-y-1">
                <h3 className="font-display text-2xl font-semibold text-[#002E5D]">
                  {pack.quality.cardTitle}
                </h3>
                <p className="text-xs text-[#64748B]">{pack.quality.cardSubtitle}</p>
              </div>

              <div className="space-y-3.5 text-sm text-[#111827]">
                <div className="flex items-start gap-3">
                  <Truck
                    className="w-4 h-4 text-[#DC0069] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-medium text-[#002E5D] block">
                      {pack.quality.deliveryTitle}
                    </span>
                    <span className="text-[#475569]">{pack.quality.deliveryDesc}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-4 h-4 text-[#DC0069] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-medium text-[#002E5D] block">
                      {pack.quality.hoursTitle}
                    </span>
                    <span className="text-[#475569]">{pack.quality.hoursDesc}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="w-4 h-4 text-[#DC0069] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div className="space-y-0.5 tabular-nums">
                    <a
                      href="tel:+996705405494"
                      className="block font-semibold text-[#002E5D] hover:text-[#DC0069]"
                    >
                      +996 705 405 494
                    </a>
                    <a
                      href="https://wa.me/996705405494"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-xs text-[#15803D] font-medium hover:underline"
                    >
                      {pack.quality.whatsappCta}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Instagram
                    className="w-4 h-4 text-[#DC0069] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <a
                      href="https://instagram.com/essens_bussines"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#002E5D] hover:text-[#DC0069]"
                    >
                      @essens_bussines
                    </a>
                    <span className="block text-xs text-[#475569]">Instagram</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Tag
                    className="w-4 h-4 text-[#DC0069] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div className="space-y-0.5">
                    <span className="block font-medium text-[#002E5D]">
                      {pack.quality.distTitle}{' '}
                      <span className="tabular-nums font-bold">950159356</span>
                    </span>
                    <span className="block text-xs text-[#475569]">
                      {pack.quality.distDesc}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#EFF5FA] flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setClubOpen(true)}
                  className="flex-1 py-2.5 px-4 bg-[#002E5D] hover:bg-[#002145] text-white text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  {pack.quality.btnRegister}
                </button>
                <button
                  type="button"
                  onClick={() => setChatOpen(true)}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 bg-[#DC0069] hover:bg-[#B80058] text-white text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>{pack.chat.buttonLabel}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCartOpen(true)}
                  className="py-2.5 px-4 bg-[#EFF5FA] hover:bg-[#E1ECF7] text-[#002E5D] text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  {pack.quality.btnOrder}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Section 4: Footer (No street address) */}
      <footer className="bg-white border-t border-[#002E5D]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-[#64748B]">
          <div className="space-y-1">
            <span className="font-display text-lg font-bold tracking-[0.14em] text-[#002E5D] block">
              ESSENS KYRGYZSTAN
            </span>
            <p className="tabular-nums">{pack.footer.line}</p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[#334155]">
            <a
              href="https://instagram.com/essens_bussines"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#002E5D] hover:text-[#DC0069] font-medium"
            >
              <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
              <span>@essens_bussines</span>
            </a>
            <button
              type="button"
              onClick={() => scrollToCatalog('women')}
              className="hover:text-[#002E5D] cursor-pointer"
            >
              {pack.nav.perfume}
            </button>
            <button
              type="button"
              onClick={() => scrollToCatalog('care')}
              className="hover:text-[#002E5D] cursor-pointer"
            >
              {pack.nav.care}
            </button>
            <button
              type="button"
              onClick={() => scrollToCatalog('health')}
              className="hover:text-[#002E5D] cursor-pointer"
            >
              {pack.nav.health}
            </button>
            <button
              type="button"
              onClick={() => setClubOpen(true)}
              className="hover:text-[#DC0069] cursor-pointer"
            >
              {pack.nav.club}
            </button>
          </div>
        </div>
      </footer>

      <ProductModal
        lang={lang}
        product={activeProduct?.product ?? null}
        initialVariant={activeProduct?.variant ?? null}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        lang={lang}
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      <ClubModal lang={lang} open={clubOpen} onClose={() => setClubOpen(false)} />

      <ChatWidget lang={lang} open={chatOpen} onOpenChange={setChatOpen} />
    </div>
  );
}
