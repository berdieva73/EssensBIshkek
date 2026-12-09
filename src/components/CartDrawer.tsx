import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { formatKgs, Product, ProductVariant } from '../data/catalog';
import { Lang, TRANSLATIONS } from '../i18n/translations';
import { ProductVisual } from './ProductVisual';

export interface CartItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

interface CartDrawerProps {
  lang: Lang;
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (variantId: string, delta: number) => void;
  onRemoveItem: (variantId: string) => void;
  onClearCart: () => void;
}

const FREE_DELIVERY_THRESHOLD = 5000;

export function CartDrawer({
  lang,
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'courier'>('courier');
  const [cityOrDistrict, setCityOrDistrict] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'mbank'>('mbank');
  const [orderReceipt, setOrderReceipt] = useState<{
    orderNumber: string;
    total: number;
    method: 'pickup' | 'courier';
  } | null>(null);
  const [formError, setFormError] = useState('');

  if (!open) return null;

  const pack = TRANSLATIONS[lang];
  const t = pack.cart;

  const subtotal = items.reduce(
    (sum, item) => sum + item.variant.price * item.quantity,
    0
  );
  const deliveryFee =
    deliveryMethod === 'pickup' || subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0
      ? 0
      : 200;
  const total = subtotal + deliveryFee;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || phone.trim().length < 9) {
      setFormError(t.errContact);
      return;
    }
    if (deliveryMethod === 'courier' && !cityOrDistrict.trim()) {
      setFormError(t.errCity);
      return;
    }
    setFormError('');
    const orderNumber = `KG-${Math.floor(1000 + Math.random() * 8999)}`;
    setOrderReceipt({
      orderNumber,
      total,
      method: deliveryMethod,
    });
    onClearCart();
  };

  const resetAndClose = () => {
    setOrderReceipt(null);
    setFormError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#002E5D]/35 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
      onClick={resetAndClose}
    >
      <aside
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#002E5D]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#002E5D]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-[#002E5D]">
              {t.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label={t.close}
            className="p-2 rounded-lg hover:bg-[#EFF5FA] text-[#002E5D] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {orderReceipt ? (
            <div className="py-10 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#15803D] mx-auto" />
              <div className="space-y-1.5">
                <h3 className="font-display text-2xl font-semibold text-[#002E5D]">
                  #{orderReceipt.orderNumber} — {t.orderConfirmed}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {orderReceipt.method === 'pickup' ? t.pickupMsg : t.courierMsg}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#EFF5FA] border border-[#002E5D]/10 text-sm flex items-center justify-between">
                <span className="text-[#475569]">{t.toPay}</span>
                <span className="font-semibold text-[#002E5D] tabular-nums">
                  {formatKgs(orderReceipt.total, pack.currency)}
                </span>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="w-full py-3 bg-[#002E5D] text-white text-sm font-medium rounded-lg hover:bg-[#002145] transition-colors cursor-pointer"
              >
                {t.backToCatalog}
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="font-display text-2xl text-[#002E5D]">{t.emptyTitle}</p>
              <p className="text-sm text-[#64748B] max-w-xs mx-auto">{t.emptyDesc}</p>
            </div>
          ) : (
            <>
              <div className="p-3.5 rounded-xl bg-[#EFF5FA] border border-[#002E5D]/10 space-y-2">
                <p className="text-xs text-[#334155]">
                  {remainingForFree === 0
                    ? t.freeActive
                    : `${t.freeRemaining} ${formatKgs(remainingForFree, pack.currency)}`}
                </p>
                <div className="h-1.5 w-full bg-[#DCE6F2] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#DC0069] transition-all duration-300"
                    style={{
                      width: `${Math.min(
                        100,
                        (subtotal / FREE_DELIVERY_THRESHOLD) * 100
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <ul className="divide-y divide-[#EFF5FA]">
                {items.map((item) => (
                  <li key={item.variant.id} className="py-4 flex gap-4">
                    <div className="w-20 h-16 rounded-lg overflow-hidden shrink-0 border border-[#EFF5FA] bg-white">
                      <ProductVisual product={item.product} />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-semibold text-[#002E5D] truncate">
                            {item.product.name}
                          </h3>
                          <p className="text-xs text-[#64748B]">
                            {item.variant.label} · {pack.catalog.art} {item.variant.sku}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.variant.id)}
                          aria-label={item.product.name}
                          className="p-1 text-[#64748B] hover:text-[#DC0069] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <div className="inline-flex items-center border border-[#002E5D]/15 rounded-md">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.variant.id, -1)}
                            aria-label="-"
                            className="p-1.5 text-[#002E5D] hover:bg-[#EFF5FA] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.variant.id, 1)}
                            aria-label="+"
                            className="p-1.5 text-[#002E5D] hover:bg-[#EFF5FA] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-[#002E5D] tabular-nums">
                          {formatKgs(item.variant.price * item.quantity, pack.currency)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <form id="checkout-form" onSubmit={handleCheckout} className="space-y-4 pt-2">
                <h3 className="text-sm font-semibold text-[#002E5D]">{t.checkoutTitle}</h3>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('courier')}
                    className={`px-3 py-2 text-xs rounded-lg border text-left transition-colors cursor-pointer ${
                      deliveryMethod === 'courier'
                        ? 'border-[#002E5D] bg-[#EFF5FA] font-medium text-[#002E5D]'
                        : 'border-[#002E5D]/15 text-[#475569]'
                    }`}
                  >
                    {t.courier}
                    <span className="block text-[11px] text-[#64748B] mt-0.5">
                      {subtotal >= FREE_DELIVERY_THRESHOLD
                        ? t.free
                        : formatKgs(200, pack.currency)}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('pickup')}
                    className={`px-3 py-2 text-xs rounded-lg border text-left transition-colors cursor-pointer ${
                      deliveryMethod === 'pickup'
                        ? 'border-[#002E5D] bg-[#EFF5FA] font-medium text-[#002E5D]'
                        : 'border-[#002E5D]/15 text-[#475569]'
                    }`}
                  >
                    {t.pickup}
                    <span className="block text-[11px] text-[#64748B] mt-0.5">
                      {t.freeByCall}
                    </span>
                  </button>
                </div>

                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder={t.namePlaceholder}
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#002E5D]/20 bg-white focus:outline-none focus:border-[#002E5D]"
                  />
                  <input
                    type="tel"
                    placeholder={t.phonePlaceholder}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#002E5D]/20 bg-white focus:outline-none focus:border-[#002E5D]"
                  />
                  {deliveryMethod === 'courier' && (
                    <input
                      type="text"
                      placeholder={t.cityPlaceholder}
                      value={cityOrDistrict}
                      onChange={(e) => setCityOrDistrict(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#002E5D]/20 bg-white focus:outline-none focus:border-[#002E5D]"
                    />
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('mbank')}
                    className={`flex-1 py-2 rounded-lg border cursor-pointer ${
                      paymentMethod === 'mbank'
                        ? 'border-[#002E5D] bg-[#002E5D] text-white font-medium'
                        : 'border-[#002E5D]/20 text-[#475569]'
                    }`}
                  >
                    {t.payMbank}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cash')}
                    className={`flex-1 py-2 rounded-lg border cursor-pointer ${
                      paymentMethod === 'cash'
                        ? 'border-[#002E5D] bg-[#002E5D] text-white font-medium'
                        : 'border-[#002E5D]/20 text-[#475569]'
                    }`}
                  >
                    {t.payCash}
                  </button>
                </div>

                {formError && (
                  <p className="text-xs text-[#DC0069]" role="alert">
                    {formError}
                  </p>
                )}
              </form>
            </>
          )}
        </div>

        {items.length > 0 && !orderReceipt && (
          <div className="px-6 py-5 border-t border-[#002E5D]/10 bg-[#EFF5FA] space-y-3">
            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-[#475569]">
                <span>{t.itemsLabel}</span>
                <span className="tabular-nums">{formatKgs(subtotal, pack.currency)}</span>
              </div>
              <div className="flex justify-between text-[#475569]">
                <span>{t.deliveryLabel}</span>
                <span className="tabular-nums">
                  {deliveryFee === 0 ? t.free : formatKgs(deliveryFee, pack.currency)}
                </span>
              </div>
              <div className="flex justify-between font-bold text-base text-[#002E5D] pt-1">
                <span>{t.totalLabel}</span>
                <span className="tabular-nums">{formatKgs(total, pack.currency)}</span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="w-full py-3 px-6 bg-[#002E5D] hover:bg-[#002145] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
            >
              {t.submitOrder}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
