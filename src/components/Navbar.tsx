import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { CategoryId } from '../data/catalog';
import { Lang, TRANSLATIONS } from '../i18n/translations';

interface NavbarProps {
  lang: Lang;
  cartCount: number;
  onOpenCart: () => void;
  onSelectCategory: (category: CategoryId) => void;
  onOpenClub: () => void;
}

export function Navbar({
  lang,
  cartCount,
  onOpenCart,
  onSelectCategory,
  onOpenClub,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[lang].nav;

  const handleNavClick = (category?: CategoryId, isClub?: boolean) => {
    setMobileOpen(false);
    if (isClub) {
      onOpenClub();
      return;
    }
    if (category) {
      onSelectCategory(category);
      const el = document.getElementById('catalog');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#002E5D]/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-2xl sm:text-[27px] font-bold tracking-[0.16em] text-[#002E5D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#002E5D]"
        >
          ESSENS
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#334155]"
        >
          <button
            type="button"
            onClick={() => handleNavClick('women')}
            className="hover:text-[#002E5D] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 border-transparent hover:border-[#DC0069]"
          >
            {t.perfume}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('care')}
            className="hover:text-[#002E5D] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 border-transparent hover:border-[#DC0069]"
          >
            {t.care}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('health')}
            className="hover:text-[#002E5D] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 border-transparent hover:border-[#DC0069]"
          >
            {t.health}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="hover:text-[#002E5D] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 border-transparent hover:border-[#DC0069]"
          >
            {t.home}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(undefined, true)}
            className="hover:text-[#DC0069] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 border-transparent hover:border-[#DC0069]"
          >
            {t.club}
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2.5 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#002E5D] hover:bg-[#002145] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#002E5D]"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>{t.cart}</span>
            <span className="tabular-nums text-[#E2ECF5]">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.menuClose : t.menuOpen}
            aria-expanded={mobileOpen}
            className="md:hidden p-2 text-[#002E5D] hover:bg-[#EFF5FA] rounded-lg transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#002E5D]/10 bg-white px-4 py-4 space-y-1">
          <button
            type="button"
            onClick={() => handleNavClick('women')}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-[#002E5D] hover:bg-[#EFF5FA] rounded-lg"
          >
            {t.perfume}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('care')}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-[#002E5D] hover:bg-[#EFF5FA] rounded-lg"
          >
            {t.care}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('health')}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-[#002E5D] hover:bg-[#EFF5FA] rounded-lg"
          >
            {t.health}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-[#002E5D] hover:bg-[#EFF5FA] rounded-lg"
          >
            {t.home}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(undefined, true)}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-[#DC0069] hover:bg-[#EFF5FA] rounded-lg"
          >
            {t.club}
          </button>
        </div>
      )}
    </header>
  );
}
