import { Check, Plus } from 'lucide-react';
import { useState } from 'react';
import { formatKgs, Product, ProductVariant } from '../data/catalog';
import { Lang, TRANSLATIONS } from '../i18n/translations';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  lang: Lang;
  product: Product;
  onQuickView: (product: Product, selectedVariant: ProductVariant) => void;
  onAddToCart: (product: Product, variant: ProductVariant) => void;
}

export function ProductCard({
  lang,
  product,
  onQuickView,
  onAddToCart,
}: ProductCardProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    product.variants[0].id
  );
  const [justAdded, setJustAdded] = useState(false);

  const pack = TRANSLATIONS[lang];
  const t = pack.catalog;

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, selectedVariant);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const localizedCategory =
    t.categoryTags[product.categoryLabel] ?? product.categoryLabel;
  const localizedBadge = product.featuredTag
    ? t.featuredTags[product.featuredTag] ?? product.featuredTag
    : null;

  return (
    <article className="group bg-white rounded-xl border border-[#002E5D]/10 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-10px_rgba(0,46,93,0.16)]">
      <button
        type="button"
        onClick={() => onQuickView(product, selectedVariant)}
        className="relative aspect-[4/3] w-full overflow-hidden text-left bg-white border-b border-[#EFF5FA] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#002E5D]"
      >
        <ProductVisual product={product} />
        {localizedBadge && (
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#EFF5FA] text-[11px] font-semibold tracking-wide text-[#002E5D] rounded">
            {localizedBadge}
          </span>
        )}
      </button>

      <div className="p-5 flex flex-col flex-1 justify-between gap-4 bg-white">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-[#64748B]">
            <span>{localizedCategory}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {t.art} {selectedVariant.sku}
            </span>
          </div>

          <h3 className="text-base font-semibold text-[#002E5D] leading-snug">
            <button
              type="button"
              onClick={() => onQuickView(product, selectedVariant)}
              className="text-left hover:text-[#DC0069] transition-colors cursor-pointer"
            >
              {product.name}
            </button>
          </h3>

          <p className="text-xs text-[#475569] line-clamp-2 leading-relaxed">
            {product.subtitle}
          </p>
        </div>

        <div className="space-y-3 pt-1">
          {product.variants.length > 1 && (
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label={pack.productModal.format}
            >
              {product.variants.map((variant) => {
                const active = variant.id === selectedVariant.id;
                const label =
                  variant.label === 'Пробник 1.5 мл' ? t.volume15 : variant.label;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={`px-2.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#002E5D] text-white font-medium'
                        : 'bg-[#EFF5FA] text-[#334155] hover:text-[#002E5D]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex items-center justify-between gap-3 pt-2.5 border-t border-[#EFF5FA]">
            <span className="text-[15px] font-bold text-[#002E5D] tabular-nums whitespace-nowrap">
              {formatKgs(selectedVariant.price, pack.currency)}
            </span>

            <button
              type="button"
              onClick={handleAdd}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                justAdded
                  ? 'bg-[#15803D] text-white'
                  : 'bg-[#EFF5FA] text-[#002E5D] hover:bg-[#002E5D] hover:text-white'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.added}</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.addToCart}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
