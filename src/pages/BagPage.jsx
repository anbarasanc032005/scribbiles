import React, { useState } from 'react';
import { formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export default function BagPage() {
  const {
    bag,
    bagCount,
    subtotal,
    discount,
    shippingFee,
    totalAmount,
    updateBagQty,
    removeFromBag,
    moveToWishlist,
    giftNoteEnabled,
    setGiftNoteEnabled,
    giftNoteText,
    setGiftNoteText,
    promoCode,
    applyPromo,
    removePromo,
    navigate,
  } = useStore();

  const [promoInput, setPromoInput] = useState(promoCode || 'NATUREFIRST');
  const expressGiftThreshold = 5999;
  const milestonePct = Math.min(100, Math.round((subtotal / expressGiftThreshold) * 100));
  const remainingForExpress = Math.max(0, expressGiftThreshold - subtotal);

  const handlePromoSubmit = (e) => {
    e.preventDefault();
    if (promoCode) {
      removePromo();
      setPromoInput('');
    } else {
      applyPromo(promoInput);
    }
  };

  if (bag.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-margin-mobile py-space-xl flex flex-col items-center text-center gap-4">
        <div className="w-20 h-20 rounded-full bg-surface-container flex items-center justify-center text-primary">
          <span className="material-symbols-outlined text-[36px]">shopping_bag</span>
        </div>
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
          Your Shopping Bag is Empty
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
          Explore our hand-poured botanical droplets and curate your heirloom collection.
        </p>
        <button
          type="button"
          onClick={() => navigate('shop')}
          className="mt-2 px-8 py-3.5 rounded-full bg-inverse-surface text-inverse-on-surface font-label-caps text-label-caps uppercase tracking-widest shadow-md hover:bg-on-primary-container transition-all"
        >
          Explore Collection
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto flex flex-col w-full pb-8">
      {/* Shopping Bag Header & Progress Tracker */}
      <section className="px-margin-mobile pt-space-md flex flex-col gap-space-sm">
        <div className="flex items-baseline justify-between">
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
            Your Shopping Bag
          </h1>
          <span className="font-label-caps text-label-caps text-primary uppercase tracking-widest bg-surface-container-high px-2.5 py-1 rounded-full">
            {bagCount} {bagCount === 1 ? 'Item' : 'Items'}
          </span>
        </div>

        <div className="p-space-md rounded-DEFAULT bg-surface-container-low shadow-sm flex flex-col gap-2 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-on-surface">
              <span className="material-symbols-outlined text-[18px] text-secondary">eco</span>
              <span className="font-body-sm text-body-sm font-medium">
                Complimentary Atelier Gift Box &amp; Priority Dispatch
              </span>
            </div>
            <span className="font-label-micro text-label-micro text-secondary font-semibold uppercase">
              {milestonePct}% Unlocked
            </span>
          </div>
          <div className="w-full h-1.5 bg-surface-variant rounded-full overflow-hidden">
            <div
              className="h-full bg-secondary rounded-full transition-all duration-700 ease-out"
              style={{ width: `${milestonePct}%` }}
            />
          </div>
          {remainingForExpress > 0 ? (
            <p className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
              <span>Add</span>
              <span className="font-semibold text-primary">{formatINR(remainingForExpress)}</span>
              <span>more to unlock priority insured dispatch &amp; wax-seal box!</span>
            </p>
          ) : (
            <p className="font-body-sm text-body-sm text-secondary font-medium flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">verified</span>
              <span>Priority Insured Express Shipping &amp; Wax-Seal Gift Box Unlocked!</span>
            </p>
          )}
        </div>
      </section>

      <div className="md:grid md:grid-cols-12 md:gap-space-lg md:px-margin-mobile">
        {/* Left Column: Items & Gifting */}
        <div className="md:col-span-7 flex flex-col">
          {/* Bag Items List */}
          <section className="px-margin-mobile md:px-0 mt-space-md flex flex-col gap-space-md">
            {bag.map((item) => (
              <article
                key={item.key}
                className="p-space-md rounded-DEFAULT bg-surface-container-lowest shadow-[0_4px_20px_rgba(114,91,56,0.05)] flex gap-space-md relative"
              >
                <button
                  type="button"
                  onClick={() => navigate('product', item.productId)}
                  className="relative w-24 h-28 rounded-lg overflow-hidden shrink-0 bg-surface-container"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded-full bg-surface-container-lowest/80 backdrop-blur-sm font-label-micro text-[8px] text-on-surface-variant uppercase">
                    {item.product.shortCategory}
                  </span>
                </button>

                <div className="flex flex-col justify-between flex-grow min-w-0">
                  <div className="flex flex-col">
                    <div className="flex items-start justify-between gap-1">
                      <button
                        type="button"
                        onClick={() => navigate('product', item.productId)}
                        className="font-title-editorial text-title-editorial text-on-surface leading-tight truncate text-left hover:text-primary"
                      >
                        {item.product.name}
                      </button>
                      <button
                        aria-label="Remove item"
                        type="button"
                        onClick={() => removeFromBag(item.key)}
                        className="text-outline hover:text-error transition-colors p-0.5"
                      >
                        <span className="material-symbols-outlined text-[18px]">close</span>
                      </button>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5 truncate">
                      {[
                        item.finish,
                        item.length,
                        item.designStyle,
                        item.customColour,
                        item.monogram ? `"${item.monogram}" (${item.engravingFont || 'Script'})` : '',
                      ]
                        .filter(Boolean)
                        .join(' • ')}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-2 pt-1">
                    <span className="font-price-lg text-price-lg text-on-surface">
                      {formatINR(item.product.price * item.qty)}
                    </span>
                    <div className="flex items-center gap-space-xs">
                      <button
                        type="button"
                        title="Move to Wishlist"
                        onClick={() => moveToWishlist(item)}
                        className="w-7 h-7 rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:text-primary transition-colors"
                      >
                        <span className="material-symbols-outlined text-[16px]">favorite</span>
                      </button>
                      <div className="flex items-center bg-surface-container-high rounded-full px-1.5 py-0.5 gap-2">
                        <button
                          type="button"
                          onClick={() => updateBagQty(item.key, -1)}
                          className="w-6 h-6 rounded-full flex items-center justify-center text-on-surface active:scale-95 text-xs font-semibold focus:outline-none"
                        >
                          -
                        </button>
                        <span className="font-body-sm text-body-sm font-medium text-on-surface w-4 text-center">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateBagQty(item.key, 1)}
                          className="w-6 h-6 rounded-full flex items-center justify-center text-on-surface active:scale-95 text-xs font-semibold focus:outline-none"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </section>

          {/* Atelier Gift Options */}
          <section className="px-margin-mobile md:px-0 mt-space-md">
            <div className="p-space-md rounded-DEFAULT bg-surface-container/70 flex flex-col gap-space-sm shadow-[0_2px_12px_rgba(114,91,56,0.03)]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[20px]">
                    featured_seasonal_and_gifts
                  </span>
                  <span className="font-label-caps text-label-caps text-on-surface uppercase tracking-wider">
                    Atelier Gifting Experience
                  </span>
                </div>
                <span className="font-label-micro text-label-micro uppercase text-secondary font-semibold">
                  Complimentary
                </span>
              </div>

              <label className="flex items-start gap-3 cursor-pointer pt-1">
                <div className="relative flex items-center justify-center mt-0.5">
                  <input
                    type="checkbox"
                    checked={giftNoteEnabled}
                    onChange={(e) => setGiftNoteEnabled(e.target.checked)}
                    className="peer sr-only"
                  />
                  <div className="w-5 h-5 rounded-md bg-surface-container-lowest peer-checked:bg-primary transition-all flex items-center justify-center shadow-sm">
                    {giftNoteEnabled && (
                      <span className="material-symbols-outlined text-[14px] text-on-primary">
                        check
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="font-body-md text-body-md font-medium text-on-surface">
                    Handwritten Calligraphy Note
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Inscribed by our studio calligrapher on wildflower seed paper.
                  </span>
                </div>
              </label>

              {giftNoteEnabled && (
                <div className="pl-8 pt-1">
                  <textarea
                    rows={2}
                    value={giftNoteText}
                    onChange={(e) => setGiftNoteText(e.target.value)}
                    placeholder="Write your heartfelt message here (up to 120 words)..."
                    className="w-full bg-surface-container-lowest p-2.5 rounded-DEFAULT font-body-sm text-body-sm text-on-surface placeholder:text-outline-variant focus:outline-none resize-none shadow-sm"
                  />
                </div>
              )}

              <div className="flex items-center gap-2 pl-8 pt-1">
                <span className="material-symbols-outlined text-[16px] text-secondary">
                  nest_eco_leaf
                </span>
                <span className="font-body-sm text-body-sm text-secondary">
                  Eco-friendly luxury botanical unboxing included.
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Voucher, Price Summary, Checkout */}
        <div className="md:col-span-5 flex flex-col">
          {/* Promo Code */}
          <section className="px-margin-mobile md:px-0 mt-space-md">
            <form
              onSubmit={handlePromoSubmit}
              className="p-space-md rounded-DEFAULT bg-surface-container-lowest shadow-sm flex flex-col gap-2"
            >
              <span className="font-label-caps text-label-caps uppercase text-on-surface-variant tracking-wider">
                Atelier Privilege Code
              </span>
              <div className="flex items-center gap-2 bg-surface-container-high/60 rounded-full p-1 pl-4">
                <div className="flex items-center gap-2 flex-grow min-w-0">
                  <span className="material-symbols-outlined text-[18px] text-primary">sell</span>
                  <input
                    type="text"
                    readOnly={!!promoCode}
                    value={promoCode || promoInput}
                    onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                    placeholder="Enter NATUREFIRST"
                    className="bg-transparent font-title-editorial text-title-editorial uppercase text-on-surface font-medium focus:outline-none w-full tracking-wider"
                  />
                </div>
                <button
                  type="submit"
                  className={`px-3 py-1.5 rounded-full font-label-micro text-label-micro uppercase tracking-wider flex items-center gap-1 ${
                    promoCode
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-primary text-on-primary'
                  }`}
                >
                  <span>{promoCode ? 'Applied' : 'Apply'}</span>
                  <span className="material-symbols-outlined text-[14px]">
                    {promoCode ? 'done' : 'arrow_forward'}
                  </span>
                </button>
              </div>
              {promoCode ? (
                <p className="font-body-sm text-body-sm text-secondary flex items-center gap-1 pl-1">
                  <span className="material-symbols-outlined text-[16px]">celebration</span>
                  <span>
                    Welcoming Atelier Perk: {formatINR(discount)} saved on your pure botanical piece.
                  </span>
                </p>
              ) : (
                <p className="font-body-sm text-body-sm text-on-surface-variant pl-1">
                  Use <strong className="text-primary">NATUREFIRST</strong> for ₹500 off.
                </p>
              )}
            </form>
          </section>

          {/* Price Summary */}
          <section className="px-margin-mobile md:px-0 mt-space-md">
            <div className="p-space-lg rounded-DEFAULT bg-surface-container-low shadow-[0_2px_16px_rgba(114,91,56,0.04)] flex flex-col gap-3">
              <span className="font-label-caps text-label-caps text-on-surface uppercase tracking-widest font-semibold pb-1">
                Price Details
              </span>
              <div className="flex items-center justify-between font-body-md text-body-md text-on-surface-variant">
                <span>
                  Subtotal ({bagCount} {bagCount === 1 ? 'item' : 'items'})
                </span>
                <span className="text-on-surface font-medium">{formatINR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex items-center justify-between font-body-md text-body-md text-secondary">
                  <span className="flex items-center gap-1">
                    <span>Botanical Welcome Voucher</span>
                    <span className="font-label-micro px-1.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container">
                      {promoCode}
                    </span>
                  </span>
                  <span className="font-medium">-{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex items-center justify-between font-body-md text-body-md text-on-surface-variant">
                <span>PAN India Express Shipping</span>
                <span className="text-secondary font-medium uppercase font-label-caps text-label-caps">
                  {shippingFee === 0 ? 'FREE' : formatINR(shippingFee)}
                </span>
              </div>
              <div className="h-px bg-surface-container-high my-1" />
              <div className="flex items-baseline justify-between pt-1">
                <div className="flex flex-col">
                  <span className="font-title-editorial text-title-editorial text-on-surface font-semibold">
                    Total Amount
                  </span>
                  <span className="font-label-micro text-label-micro text-on-surface-variant">
                    Inclusive of all artisanal taxes &amp; insurance
                  </span>
                </div>
                <span className="font-headline-sm text-headline-sm text-primary font-bold">
                  {formatINR(totalAmount)}
                </span>
              </div>
            </div>
          </section>

          {/* Checkout CTA & Trust Seals */}
          <section className="px-margin-mobile md:px-0 mt-space-lg flex flex-col gap-space-md">
            <button
              type="button"
              onClick={() => navigate('checkout')}
              className="w-full py-4 px-6 rounded-full bg-on-surface text-surface flex items-center justify-center gap-2 shadow-[0_12px_28px_rgba(31,27,23,0.18)] hover:bg-on-surface-variant active:scale-[0.99] transition-all group"
            >
              <span className="font-label-caps text-label-caps tracking-[0.16em] uppercase font-bold text-surface">
                Proceed to Checkout
              </span>
              <span className="text-surface-dim font-light">•</span>
              <span className="font-title-editorial text-title-editorial text-surface">
                {formatINR(totalAmount)}
              </span>
              <span className="material-symbols-outlined text-[18px] text-surface group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </button>

            <div className="flex items-center justify-center gap-2 text-center text-on-surface-variant py-1">
              <span className="material-symbols-outlined text-[18px] text-primary">
                local_shipping
              </span>
              <span className="font-body-sm text-body-sm">
                Estimated delivery:{' '}
                <strong className="text-on-surface font-semibold">5–7 business days</strong> to your doorstep
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2">
              <div className="p-2.5 rounded-DEFAULT bg-surface-container flex flex-col items-center text-center gap-1">
                <span className="material-symbols-outlined text-primary text-[22px]">verified</span>
                <span className="font-label-micro text-label-micro text-on-surface font-medium leading-tight">
                  100% Botanical Authenticity
                </span>
              </div>
              <div className="p-2.5 rounded-DEFAULT bg-surface-container flex flex-col items-center text-center gap-1">
                <span className="material-symbols-outlined text-secondary text-[22px]">lock</span>
                <span className="font-label-micro text-label-micro text-on-surface font-medium leading-tight">
                  UPI / Card Encrypted
                </span>
              </div>
              <div className="p-2.5 rounded-DEFAULT bg-surface-container flex flex-col items-center text-center gap-1">
                <span className="material-symbols-outlined text-tertiary text-[22px]">
                  published_with_changes
                </span>
                <span className="font-label-micro text-label-micro text-on-surface font-medium leading-tight">
                  7-Day Atelier Exchange
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
