import { Check, Minus, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { formatKgs, Product, ProductVariant } from '../data/catalog';
import { Lang, TRANSLATIONS } from '../i18n/translations';
import { ProductVisual } from './ProductVisual';

interface ProductModalProps {
  lang: Lang;
  product: Product | null;
  initialVariant: ProductVariant | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant, quantity: number) => void;
}

export function ProductModal({
  lang,
  product,
  initialVariant,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    initialVariant
  );
  const [quantity, setQuantity] = useState(1);

  const pack = TRANSLATIONS[lang];
  const t = pack.productModal;

  useEffect(() => {
    if (product) {
      setSelectedVariant(initialVariant ?? product.variants[0]);
      setQuantity(1);
    }
  }, [product, initialVariant]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product || !selectedVariant) return null;

  const localizedCategory =
    pack.catalog.categoryTags[product.categoryLabel] ?? product.categoryLabel;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#002E5D]/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2 max-h-[90vh] overflow-y-auto border border-[#002E5D]/10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#EFF5FA] hover:bg-[#E2ECF5] text-[#002E5D] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[4/3] md:aspect-auto md:min-h-[440px] bg-white border-b md:border-b-0 md:border-r border-[#EFF5FA] flex items-center justify-center p-4">
          <ProductVisual product={product} />
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <span>{localizedCategory}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {pack.catalog.art} {selectedVariant.sku}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-[#15803D] font-semibold">{t.inStock}</span>
            </div>

            <div>
              <h2
                id="pdp-title"
                className="font-display text-3xl font-semibold text-[#002E5D] leading-tight"
              >
                {product.name}
              </h2>
              <p className="mt-1.5 text-sm text-[#475569]">{product.subtitle}</p>
            </div>

            <div className="text-2xl font-bold text-[#002E5D] tabular-nums">
              {formatKgs(selectedVariant.price * quantity, pack.currency)}
            </div>

            <p className="text-sm text-[#475569] leading-relaxed">
              {product.description}
            </p>

            {product.notes && (
              <div className="p-4 rounded-xl bg-[#EFF5FA] border border-[#002E5D]/10 space-y-2 text-xs">
                <div className="grid grid-cols-[105px_1fr] gap-2">
                  <span className="text-[#64748B]">{t.topNotes}</span>
                  <span className="text-[#002E5D] font-medium">{product.notes.top}</span>
                </div>
                <div className="grid grid-cols-[105px_1fr] gap-2">
                  <span className="text-[#64748B]">{t.heartNotes}</span>
                  <span className="text-[#002E5D] font-medium">{product.notes.heart}</span>
                </div>
                <div className="grid grid-cols-[105px_1fr] gap-2">
                  <span className="text-[#64748B]">{t.baseNotes}</span>
                  <span className="text-[#002E5D] font-medium">{product.notes.base}</span>
                </div>
              </div>
            )}

            <ul className="space-y-1.5 text-xs text-[#475569]">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check
                    className="w-3.5 h-3.5 text-[#DC0069] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 pt-4 border-t border-[#EFF5FA]">
            {product.variants.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-medium text-[#475569]">{t.format}</span>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const active = variant.id === selectedVariant.id;
                    const label =
                      variant.label === 'Пробник 1.5 мл'
                        ? pack.catalog.volume15
                        : variant.label;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={`px-3 py-2 text-xs rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-[#002E5D] text-white font-medium'
                            : 'bg-[#EFF5FA] text-[#002E5D] hover:bg-[#E2ECF5]'
                        }`}
                      >
                        {label} — {formatKgs(variant.price, pack.currency)}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-[#002E5D]/20 rounded-lg">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="-"
                  className="p-2.5 text-[#002E5D] hover:bg-[#EFF5FA] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-9 text-center text-sm font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="+"
                  className="p-2.5 text-[#002E5D] hover:bg-[#EFF5FA] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, selectedVariant, quantity);
                  onClose();
                }}
                className="flex-1 py-3 px-6 bg-[#002E5D] hover:bg-[#002145] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
              >
                {t.addToBag}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
