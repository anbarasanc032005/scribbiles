import React from 'react';
import { useStore } from '../context/StoreContext';

export default function AtelierDrawer() {
  const { auth, isAdmin, logout, drawerOpen, setDrawerOpen, navigate } = useStore();

  return (
    <>
      <div
        onClick={() => setDrawerOpen(false)}
        className={`fixed inset-0 z-50 bg-inverse-surface/40 backdrop-blur-sm transition-opacity duration-300 ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-[85vw] max-w-[360px] bg-surface-container-low/95 backdrop-blur-2xl transition-transform duration-300 ease-out shadow-2xl flex flex-col justify-between pt-safe pb-safe ${
          drawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full overflow-y-auto">
          <div className="h-16 px-space-lg flex items-center justify-between">
            <div className="flex flex-col">
              <span className="font-title-editorial text-title-editorial uppercase text-on-surface">
                Atelier Directory
              </span>
              <span className="font-label-micro text-label-micro text-primary uppercase tracking-[0.16em]">
                Bespoke Botanicals
              </span>
            </div>
            <button
              aria-label="Close Drawer"
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="w-11 h-11 flex items-center justify-center text-on-surface hover:text-primary focus:outline-none"
            >
              <span className="material-symbols-outlined text-[24px]">close</span>
            </button>
          </div>

          <div className="px-space-lg py-space-sm flex items-center gap-space-xs text-secondary">
            <span className="material-symbols-outlined text-[16px]">local_shipping</span>
            <span className="font-label-caps text-label-caps text-secondary uppercase">
              PAN India Insured Delivery
            </span>
          </div>

          <nav className="px-space-lg py-space-md flex flex-col gap-1">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="py-space-sm font-title-editorial text-title-editorial text-on-surface hover:text-primary flex items-center justify-between transition-colors text-left"
            >
              <span>Home</span>
              <span className="material-symbols-outlined text-[18px] opacity-40">chevron_right</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('collections')}
              className="py-space-sm font-title-editorial text-title-editorial text-on-surface hover:text-primary flex items-center justify-between transition-colors text-left"
            >
              <span>Curated Collections</span>
              <span className="material-symbols-outlined text-[18px] opacity-40">chevron_right</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="py-space-sm font-title-editorial text-title-editorial text-on-surface hover:text-primary flex items-center justify-between transition-colors text-left"
            >
              <span>Shop / All Jewellery</span>
              <span className="material-symbols-outlined text-[18px] opacity-40">chevron_right</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('studio3d')}
              className="py-space-sm font-title-editorial text-title-editorial text-primary hover:text-on-primary-container flex items-center justify-between transition-colors text-left"
            >
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">view_in_ar</span>
                <span>3D Jewellery Studio</span>
              </span>
              <span className="material-symbols-outlined text-[18px] opacity-40">chevron_right</span>
            </button>

            <div className="my-space-xs pl-space-md py-space-xs flex flex-col gap-2 bg-surface-container/60 rounded-DEFAULT">
              <span className="font-label-caps text-label-caps text-primary uppercase pt-1">
                Categories
              </span>
              <button
                type="button"
                onClick={() => navigate('shop', 'necklaces')}
                className="py-1 font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors flex items-center gap-space-xs text-left"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary-container" />
                <span>Resin Necklaces</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('shop', 'earrings')}
                className="py-1 font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors flex items-center gap-space-xs text-left"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary-container" />
                <span>Dewdrop Earrings</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('shop', 'bracelets')}
                className="py-1 font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors flex items-center gap-space-xs text-left"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary-container" />
                <span>Resin Bracelets</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('shop', 'rings')}
                className="py-1 font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors flex items-center gap-space-xs text-left"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary-container" />
                <span>Resin Rings</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigate('bespoke')}
              className="py-space-sm font-title-editorial text-title-editorial text-on-surface hover:text-primary flex items-center justify-between transition-colors text-left"
            >
              <span>Bespoke Preservation</span>
              <span className="material-symbols-outlined text-[18px] opacity-40">chevron_right</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('size-guide')}
              className="py-space-sm font-title-editorial text-title-editorial text-on-surface hover:text-primary flex items-center justify-between transition-colors text-left"
            >
              <span>Size &amp; Fit Guide</span>
              <span className="material-symbols-outlined text-[18px] opacity-40">chevron_right</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('track-order')}
              className="py-space-sm font-title-editorial text-title-editorial text-on-surface hover:text-primary flex items-center justify-between transition-colors text-left"
            >
              <span>Track Order</span>
              <span className="material-symbols-outlined text-[18px] opacity-40">chevron_right</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('story')}
              className="py-space-sm font-title-editorial text-title-editorial text-on-surface hover:text-primary flex items-center justify-between transition-colors text-left"
            >
              <span>Our Story</span>
              <span className="material-symbols-outlined text-[18px] opacity-40">chevron_right</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('care')}
              className="py-space-sm font-title-editorial text-title-editorial text-on-surface hover:text-primary flex items-center justify-between transition-colors text-left"
            >
              <span>Product Care</span>
              <span className="material-symbols-outlined text-[18px] opacity-40">chevron_right</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('delivery')}
              className="py-space-sm font-title-editorial text-title-editorial text-on-surface hover:text-primary flex items-center justify-between transition-colors text-left"
            >
              <span>PAN India Delivery</span>
              <span className="material-symbols-outlined text-[18px] opacity-40">chevron_right</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="py-space-sm font-title-editorial text-title-editorial text-on-surface hover:text-primary flex items-center justify-between transition-colors text-left"
            >
              <span>Contact</span>
              <span className="material-symbols-outlined text-[18px] opacity-40">chevron_right</span>
            </button>

            {isAdmin && (
              <button
                type="button"
                onClick={() => navigate('admin')}
                className="mt-2 py-2.5 px-4 rounded-full bg-surface-container-high font-label-caps text-label-caps uppercase text-primary flex items-center justify-between transition-colors text-left hover:bg-primary hover:text-on-primary"
              >
                <span className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">admin_panel_settings</span>
                  <span>Atelier Admin Portal</span>
                </span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            )}

            <button
              type="button"
              onClick={logout}
              className="mt-2 py-2.5 px-4 rounded-full bg-error-container/60 font-label-caps text-label-caps uppercase text-on-error-container flex items-center justify-between transition-colors text-left hover:bg-error hover:text-on-error"
            >
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">logout</span>
                <span>Sign Out ({auth?.role === 'admin' ? 'Admin' : 'Patron'})</span>
              </span>
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </button>
          </nav>

          <div className="mt-auto p-space-lg bg-surface-container-high/50 m-space-lg rounded-DEFAULT">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest block mb-1">
              Artisanal Assurance
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              Handcrafted botanical droplets cured in eco-conscious clear resin. Made with patience in India.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
