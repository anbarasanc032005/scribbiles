import React from 'react';
import { formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export default function WishlistPage() {
  const { products, wishlist, toggleWishlist, addToBag, navigate } = useStore();
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-5xl mx-auto px-margin-mobile pt-space-md pb-space-lg flex flex-col gap-space-md">
      <div className="flex items-baseline justify-between">
        <div>
          <span className="font-label-caps text-label-caps text-primary uppercase tracking-[0.2em]">
            Curated Favourites
          </span>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
            Atelier Wishlist
          </h1>
        </div>
        <span className="font-label-caps text-label-caps text-secondary bg-secondary-container px-3 py-1 rounded-full">
          {savedProducts.length} Saved
        </span>
      </div>

      {savedProducts.length === 0 ? (
        <div className="p-space-xl rounded-xl bg-surface-container-low text-center flex flex-col items-center gap-3">
          <span className="material-symbols-outlined text-primary text-[40px]">favorite</span>
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Your Wishlist is Waiting
          </h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xs">
            Tap the heart on any botanical creation to keep it close for your next celebration.
          </p>
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="mt-1 px-7 py-3 rounded-full bg-inverse-surface text-inverse-on-surface font-label-caps text-label-caps uppercase tracking-widest"
          >
            Explore Pieces
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-space-md">
          {savedProducts.map((product) => (
            <article
              key={product.id}
              onClick={() => navigate('product', product.id)}
              className="p-3 rounded-xl bg-surface-container-low shadow-sm flex gap-3 cursor-pointer group"
            >
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-24 h-28 rounded-lg object-cover shrink-0 bg-surface-container"
              />
              <div className="flex flex-col justify-between flex-grow min-w-0">
                <div>
                  <div className="flex items-start justify-between gap-1">
                    <h2 className="font-title-editorial text-[16px] text-on-surface leading-tight truncate">
                      {product.name}
                    </h2>
                    <button
                      type="button"
                      aria-label="Remove from wishlist"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(product.id);
                      }}
                      className="text-error p-0.5"
                    >
                      <span className="material-symbols-outlined text-[18px] filled">favorite</span>
                    </button>
                  </div>
                  <span className="font-label-micro text-label-micro text-primary uppercase tracking-wider">
                    {product.collectionTag}
                  </span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="font-price-lg text-[18px] text-on-surface font-semibold">
                      {formatINR(product.price)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    addToBag(product.id);
                  }}
                  className="w-full py-2 px-3 rounded-full bg-inverse-surface text-inverse-on-surface font-label-caps text-[10px] uppercase tracking-wider flex items-center justify-center gap-1"
                >
                  <span className="material-symbols-outlined text-[14px]">shopping_bag</span>
                  <span>Move to Bag</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
