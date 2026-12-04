
import React, { useState } from 'react';
import { formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';

const BADGE_CLASSES = {
  secondary: 'bg-secondary text-on-secondary',
  primary: 'bg-primary text-on-primary',
  'primary-container': 'bg-primary-container text-on-primary-container',
  'secondary-fixed': 'bg-secondary-fixed text-on-secondary-fixed',
  'primary-fixed': 'bg-primary-fixed text-on-primary-fixed',
  'tertiary-fixed': 'bg-tertiary-fixed text-on-tertiary-fixed',
  surface: 'bg-surface-container-highest/90 text-on-surface backdrop-blur-sm',
};

const COLOR_BOX_CLASSES = [
  'color-box-primary',
  'color-box-secondary',
  'color-box-tertiary',
  'color-box-quartz',
  'color-box-amber',
  'color-box-rose',
  'color-box-lavender',
  'color-box-emerald',
  'color-box-pearl',
  'color-box-obsidian',
];

export default function ProductCard({
  product,
  viewMode = 'grid',
  variant = 'shop',
}) {
  const { navigate, addToBag, wishlist, toggleWishlist } = useStore();

  const [justAdded, setJustAdded] = useState(false);

  const wishlisted = wishlist.includes(product.id);

  const discountPct =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(
        ((product.originalPrice - product.price) /
          product.originalPrice) *
        100
      )
      : null;

  const colorBoxClass =
    COLOR_BOX_CLASSES[
    Math.abs(
      product.id
        .toString()
        .split('')
        .reduce((a, c) => a + c.charCodeAt(0), 0)
    ) % COLOR_BOX_CLASSES.length
    ];

  const handleAdd = (e) => {
    e.stopPropagation();

    addToBag(product.id);
    setJustAdded(true);

    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const badgeClass =
    BADGE_CLASSES[product.badgeTone] || BADGE_CLASSES.secondary;

  // LIST VIEW
  if (viewMode === 'list') {
    return (
      <article
        onClick={() => navigate('product', product.id)}
        className="flex bg-surface-container-low rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer group"
      >
        <div className="relative w-36 sm:w-44 shrink-0 bg-surface-container overflow-hidden">
          <img
            src={product.images?.[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {product.badge && (
            <span
              className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full font-label-micro text-label-micro uppercase tracking-widest shadow-sm ${badgeClass}`}
            >
              {product.badge}
            </span>
          )}
        </div>

        <div className="p-4 flex flex-col flex-grow justify-between gap-2">
          <div>
            <div className="flex items-center justify-between">
              <span
                className={`font-label-micro text-label-micro uppercase tracking-wider ${colorBoxClass} text-white px-2 py-0.5 rounded-full shadow-sm`}
              >
                {product.collectionTag}
              </span>

              <button
                type="button"
                aria-label={`Save ${product.name} to Wishlist`}
                onClick={handleWishlist}
                className={`w-8 h-8 rounded-full bg-surface/85 flex items-center justify-center transition-all ${wishlisted
                    ? 'text-error'
                    : 'text-on-surface hover:text-error'
                  }`}
              >
                <span
                  className={`material-symbols-outlined text-[18px] ${wishlisted ? 'filled' : ''
                    }`}
                >
                  favorite
                </span>
              </button>
            </div>

            <h2 className="font-title-editorial text-title-editorial text-on-surface leading-snug mt-0.5">
              {product.name}
            </h2>

            <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 line-clamp-2">
              {product.shortDesc}
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 pt-2">
            <div className="flex items-baseline gap-2">
              <span className="font-price-lg text-[20px] text-on-surface font-semibold">
                {formatINR(product.price)}
              </span>

              {product.originalPrice > product.price && (
                <span className="font-body-sm text-[11px] text-on-surface-variant line-through opacity-70">
                  {formatINR(product.originalPrice)}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="py-2 px-4 rounded-full bg-inverse-surface hover:bg-on-primary-container text-inverse-on-surface font-label-caps text-label-caps uppercase tracking-wider flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined text-[15px]">
                {justAdded ? 'done' : 'add_shopping_cart'}
              </span>

              <span>{justAdded ? 'Added' : 'Add'}</span>
            </button>
          </div>
        </div>
      </article>
    );
  }

  // GRID VIEW
  return (
    <article
      onClick={() => navigate('product', product.id)}
      className="group flex flex-col bg-surface-container-low rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 relative cursor-pointer"
    >
      <div className="relative w-full aspect-[4/5] bg-surface-container overflow-hidden">
        <img
          src={product.images?.[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {product.badge && (
          <span
            className={`absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full font-label-micro text-label-micro uppercase tracking-widest shadow-sm ${badgeClass}`}
          >
            {product.badge}
          </span>
        )}

        <button
          type="button"
          aria-label={`Save ${product.name} to Wishlist`}
          onClick={handleWishlist}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-surface/85 backdrop-blur-md flex items-center justify-center shadow-sm hover:scale-110 active:scale-95 transition-all ${wishlisted
              ? 'text-error'
              : 'text-on-surface hover:text-error'
            }`}
        >
          <span
            className={`material-symbols-outlined text-[18px] ${wishlisted ? 'filled' : ''
              }`}
          >
            favorite
          </span>
        </button>

        {variant === 'home' && (
          <button
            type="button"
            onClick={handleAdd}
            className="absolute bottom-2 inset-x-2 py-1.5 rounded-full bg-surface/90 backdrop-blur-md text-on-surface font-label-caps text-[10px] uppercase tracking-wider shadow-sm flex items-center justify-center gap-1 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-[14px]">
              {justAdded ? 'done' : 'add_shopping_cart'}
            </span>

            <span>{justAdded ? 'Added ✓' : 'Quick Add'}</span>
          </button>
        )}
      </div>

      <div className="p-3 flex flex-col flex-grow justify-between gap-2">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <span
              className={`font-label-micro text-label-micro uppercase tracking-wider ${colorBoxClass} text-white px-2 py-0.5 rounded-full shadow-sm`}
            >
              {product.collectionTag}
            </span>

            <span className="font-label-micro text-label-micro uppercase tracking-wider text-on-surface-variant">
              {product.shortCategory}
            </span>
          </div>

          <div className="flex items-center gap-0.5 text-tertiary">
            <span className="material-symbols-outlined text-[13px] filled">
              star
            </span>

            <span className="font-label-micro text-label-micro font-medium text-on-surface">
              {Number(product.rating || 0).toFixed(1)}
            </span>

            {variant === 'home' && (
              <span className="font-label-micro text-label-micro text-on-surface-variant">
                ({product.reviewsCount || 0})
              </span>
            )}
          </div>

          <h2 className="font-title-editorial text-[15px] leading-snug text-on-surface line-clamp-1">
            {product.name}
          </h2>

          {variant !== 'home' && (
            <p className="font-body-sm text-[11px] text-on-surface-variant line-clamp-1">
              {product.shortDesc}
            </p>
          )}

          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="font-price-lg text-[18px] text-on-surface font-semibold">
              {formatINR(product.price)}
            </span>

            {product.originalPrice > product.price && (
              <span className="font-body-sm text-[11px] text-on-surface-variant line-through opacity-70">
                {formatINR(product.originalPrice)}
              </span>
            )}

            {variant !== 'home' && discountPct && (
              <span className="font-label-micro text-[9px] text-secondary font-semibold uppercase">
                {discountPct}% off
              </span>
            )}
          </div>
        </div>

        {variant !== 'home' && (
          <button
            type="button"
            onClick={handleAdd}
            className="w-full mt-1 py-2 px-3 rounded-full bg-inverse-surface hover:bg-on-primary-container text-inverse-on-surface font-label-caps text-label-caps uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-sm active:scale-95"
          >
            <span className="material-symbols-outlined text-[15px]">
              {justAdded ? 'done' : 'add_shopping_cart'}
            </span>

            <span>{justAdded ? 'Added to Bag' : 'Add to Bag'}</span>
          </button>
        )}
      </div>
    </article>
  );
}
