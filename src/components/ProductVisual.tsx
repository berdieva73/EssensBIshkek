import { useState } from 'react';
import { Product } from '../data/catalog';

interface ProductVisualProps {
  product: Product;
  className?: string;
}

export function ProductVisual({ product, className = '' }: ProductVisualProps) {
  const [imageError, setImageError] = useState(false);

  if (!imageError) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-white ${className}`}>
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImageError(true)}
          className={`w-full h-full object-contain p-4 transition-all duration-500 ease-out ${
            product.secondaryImage
              ? 'group-hover:opacity-0 group-hover:scale-[1.03]'
              : 'group-hover:scale-[1.04]'
          }`}
        />
        {product.secondaryImage && (
          <img
            src={product.secondaryImage}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-contain p-6 opacity-0 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-[1.04]"
          />
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#EFF5FA] flex flex-col items-center justify-center p-6 text-center ${className}`}
    >
      <span className="font-display text-2xl font-semibold tracking-[0.18em] text-[#002E5D]">
        ESSENS
      </span>
      <span className="mt-1 text-xs font-medium text-[#52525B] tabular-nums">
        {product.sku}
      </span>
    </div>
  );
}
