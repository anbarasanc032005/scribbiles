import React from 'react';
import { FONT_PAIRINGS, formatINR, THEME_PALETTES } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export default function AccountPage() {
  const {
    auth,
    isAdmin,
    logout,
    orders,
    wishlist,
    bagCount,
    navigate,
    themePaletteId,
    setThemePaletteId,
    fontPairingId,
    setFontPairingId,
    showToast,
  } = useStore();

  return (
    <div className="max-w-4xl mx-auto px-margin-mobile pt-space-md pb-space-lg flex flex-col gap-space-md">
      {/* Patron Profile Card */}
      <section className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-primary text-on-primary flex items-center justify-center font-title-editorial text-[22px] shadow-sm">
            AS
          </div>
          <div className="flex flex-col">
            <span className="font-label-micro text-label-micro text-primary uppercase tracking-widest">
              {isAdmin ? 'Administrator Access' : 'Atelier Patron Circle'}
            </span>
            <h1 className="font-headline-sm text-headline-sm text-on-surface">
              {auth?.name || 'Ananya Sen'}
            </h1>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              {auth?.email || 'Mumbai • Member since 2025'}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate('track-order')}
            className="hidden sm:inline-flex px-4 py-2.5 rounded-full bg-surface-container-high text-on-surface font-label-caps text-label-caps uppercase tracking-wider"
          >
            Track Order
          </button>
          {isAdmin && (
            <button
              type="button"
              onClick={() => navigate('admin')}
              className="px-4 py-2.5 rounded-full bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-wider"
            >
              Admin Portal
            </button>
          )}
          <button
            type="button"
            onClick={logout}
            className="px-4 py-2.5 rounded-full bg-error-container text-on-error-container font-label-caps text-label-caps uppercase tracking-wider"
          >
            Sign Out
          </button>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="grid grid-cols-3 gap-gutter-mobile">
        <button
          type="button"
          onClick={() => navigate('bag')}
          className="p-space-md rounded-xl bg-surface-container flex flex-col items-center text-center gap-1"
        >
          <span className="font-price-lg text-price-lg text-primary">{bagCount}</span>
          <span className="font-label-micro text-label-micro uppercase text-on-surface-variant">
            In Bag
          </span>
        </button>
        <button
          type="button"
          onClick={() => navigate('wishlist')}
          className="p-space-md rounded-xl bg-surface-container flex flex-col items-center text-center gap-1"
        >
          <span className="font-price-lg text-price-lg text-secondary">{wishlist.length}</span>
          <span className="font-label-micro text-label-micro uppercase text-on-surface-variant">
            Saved
          </span>
        </button>
        <div className="p-space-md rounded-xl bg-surface-container flex flex-col items-center text-center gap-1">
          <span className="font-price-lg text-price-lg text-on-surface">{orders.length}</span>
          <span className="font-label-micro text-label-micro uppercase text-on-surface-variant">
            Orders
          </span>
        </div>
      </section>

      {/* Personalize Atelier Colours & Fonts */}
      <section className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-3">
        <span className="font-label-caps text-label-caps text-primary uppercase tracking-widest">
          Customize Storefront Colours &amp; Fonts
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {THEME_PALETTES.map((pal) => (
            <button
              key={pal.id}
              type="button"
              onClick={() => {
                setThemePaletteId(pal.id);
                showToast(`Theme: ${pal.name}`);
              }}
              className={`px-3 py-1.5 rounded-full flex items-center gap-2 text-body-sm transition-all ${
                themePaletteId === pal.id
                  ? 'bg-inverse-surface text-inverse-on-surface shadow-sm'
                  : 'bg-surface text-on-surface-variant'
              }`}
            >
              <span
                className="w-3 h-3 rounded-full border border-white/60"
                style={{ backgroundColor: pal.swatch }}
              />
              <span>{pal.name}</span>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {FONT_PAIRINGS.map((fp) => (
            <button
              key={fp.id}
              type="button"
              onClick={() => {
                setFontPairingId(fp.id);
                showToast(`Font: ${fp.name}`);
              }}
              className={`px-3 py-1.5 rounded-full text-body-sm transition-all ${
                fontPairingId === fp.id
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'bg-surface text-on-surface-variant'
              }`}
            >
              {fp.name} ({fp.tag})
            </button>
          ))}
        </div>
      </section>

      {/* Recent Orders */}
      <section className="flex flex-col gap-space-sm">
        <span className="font-label-caps text-label-caps text-primary uppercase tracking-widest">
          Order History &amp; Tracking
        </span>
        {orders.map((order) => (
          <div
            key={order.id}
            className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-3"
          >
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex flex-col">
                <span className="font-title-editorial text-title-editorial text-on-surface">
                  Order {order.id}
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  {order.date} • {order.paymentMethod}
                </span>
              </div>
              <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-micro text-label-micro uppercase font-semibold">
                {order.status}
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-14 rounded object-cover bg-surface-container"
                  />
                  <div className="flex flex-col flex-grow min-w-0">
                    <span className="font-body-md text-body-md font-medium text-on-surface truncate">
                      {item.name}
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                      {item.variant} • Qty {item.qty}
                    </span>
                  </div>
                  <span className="font-body-md text-body-md font-semibold text-on-surface">
                    {formatINR(item.price * item.qty)}
                  </span>
                </div>
              ))}
            </div>
            <div className="pt-2 border-t border-outline-variant/30 flex items-center justify-between">
              <span className="font-body-sm text-body-sm text-on-surface-variant truncate max-w-[70%]">
                {order.address}
              </span>
              <span className="font-price-lg text-[18px] text-primary font-semibold">
                {formatINR(order.total)}
              </span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
