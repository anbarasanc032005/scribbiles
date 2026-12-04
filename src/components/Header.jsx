import React from 'react';
import { useStore } from '../context/StoreContext';
import ScribbilesLogo from './ScribbilesLogo';

const NAV_COLORS = [
  { bg: 'bg-gradient-to-r from-primary/10 to-tertiary/10', text: 'text-primary', hover: 'hover:bg-primary/20 hover:text-primary', border: 'border-primary/20' },
  { bg: 'bg-gradient-to-r from-secondary/10 to-amber/10', text: 'text-secondary', hover: 'hover:bg-secondary/20 hover:text-secondary', border: 'border-secondary/20' },
  { bg: 'bg-gradient-to-r from-tertiary/10 to-rose/10', text: 'text-tertiary', hover: 'hover:bg-tertiary/20 hover:text-tertiary', border: 'border-tertiary/20' },
  { bg: 'bg-gradient-to-r from-quartz/10 to-lavender/10', text: 'text-quartz', hover: 'hover:bg-quartz/20 hover:text-quartz', border: 'border-quartz/20' },
  { bg: 'bg-gradient-to-r from-emerald/10 to-primary/10', text: 'text-emerald', hover: 'hover:bg-emerald/20 hover:text-emerald', border: 'border-emerald/20' },
];

const navItems = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'collections', label: 'Collections', icon: 'diamond' },
  { id: 'shop', label: 'Shop All', icon: 'storefront' },
  { id: 'studio3d', label: '3D Studio', icon: '3d_rotation' },
  { id: 'bespoke', label: 'Bespoke', icon: 'design_services' },
];

export default function Header() {
  const {
    auth,
    isAdmin,
    logout,
    route,
    navigate,
    goBack,
    bagCount,
    wishlist,
    setDrawerOpen,
    showToast,
  } = useStore();

  const isStackHeader = route.screen === 'product' || route.screen === 'checkout';
  const stackTitle = route.screen === 'checkout' ? 'Atelier Checkout' : 'Product Detail';

  if (isStackHeader) {
    return (
      <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-2xl pt-safe shadow-[0_1px_8px_rgba(0,0,0,0.03)] border-b border-secondary/10">
        <div className="max-w-5xl mx-auto h-16 px-margin-mobile flex items-center justify-between gap-space-sm">
          <div className="flex items-center gap-space-sm">
            <button
              aria-label="Go Back"
              type="button"
              onClick={goBack}
              className="w-11 h-11 flex items-center justify-center text-on-surface hover:text-primary transition-colors focus:outline-none rounded-xl glass-box-hover"
            >
              <span className="material-symbols-outlined text-[24px]">arrow_back</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('home')}
              className="flex items-center gap-space-xs text-left group"
            >
              <ScribbilesLogo className="h-8 w-8 group-hover:rotate-3 transition-transform duration-300" />
              <h1 className="font-title-editorial text-title-editorial text-on-surface font-medium tracking-wide truncate max-w-[190px]">
                {stackTitle}
              </h1>
            </button>
          </div>
          <div className="flex items-center gap-1">
            {route.screen === 'product' && (
              <button
                aria-label="Share Piece"
                type="button"
                onClick={() => {
                  if (navigator.clipboard) {
                    navigator.clipboard.writeText(window.location.href).catch(() => {});
                  }
                  showToast('Atelier piece link copied');
                }}
                className="w-11 h-11 flex items-center justify-center text-on-surface hover:text-primary transition-colors rounded-xl glass-box-hover"
              >
                <span className="material-symbols-outlined text-[22px]">share</span>
              </button>
            )}
            <button
              aria-label="Shopping Bag"
              type="button"
              onClick={() => navigate('bag')}
              className="relative w-11 h-11 flex items-center justify-center text-on-surface hover:text-primary transition-colors rounded-xl glass-box-hover"
            >
              <span className="material-symbols-outlined text-[22px]">shopping_bag</span>
              {bagCount > 0 && (
                <span className="absolute top-2 right-2 min-w-[16px] h-4 px-1 rounded-full bg-primary text-on-primary font-label-micro text-[9px] flex items-center justify-center font-semibold animate-pulse">
                  {bagCount}
                </span>
              )}
            </button>
            <button
              aria-label="Account"
              type="button"
              onClick={() => navigate('account')}
              className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-tertiary flex items-center justify-center ml-1 shadow-lg shadow-primary/25"
            >
              <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
            </button>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-2xl pt-safe transition-all shadow-[0_1px_8px_rgba(0,0,0,0.03)] border-b border-secondary/10">
      <div className="max-w-5xl mx-auto h-16 px-margin-mobile flex items-center justify-between gap-space-sm">
        <div className="flex items-center gap-space-sm">
          <button
            aria-label="Open Atelier Menu"
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="w-11 h-11 flex items-center justify-center text-on-surface hover:text-primary transition-colors focus:outline-none rounded-xl glass-box-hover"
          >
            <span className="material-symbols-outlined text-[24px]">menu</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-space-xs text-left group"
          >
            <ScribbilesLogo className="h-8 w-8 group-hover:rotate-3 transition-transform duration-300" />
            <div className="flex flex-col ml-1">
              <span className="font-title-editorial text-title-editorial tracking-[0.15em] text-on-surface uppercase leading-none font-medium text-gradient">
                SCRIBBILES
              </span>
              <span className="font-label-micro text-label-micro text-primary uppercase tracking-[0.2em] mt-0.5">
                From the Hands of Nature
              </span>
            </div>
          </button>
        </div>

        <nav className="hidden lg:flex items-center gap-3" role="navigation" aria-label="Main navigation">
          {navItems.map((item, idx) => {
            const colors = NAV_COLORS[idx % NAV_COLORS.length];
            const isActive = route.screen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`
                  relative font-label-caps text-label-caps uppercase tracking-widest transition-all duration-300
                  px-4 py-2 rounded-full min-w-[110px] text-center
                  glass-box glass-box-hover
                  ${colors.bg} ${colors.text} ${colors.hover} ${colors.border}
                  ${isActive ? 'font-semibold shadow-lg' : ''}
                  ${isActive ? `shadow-${item.id === 'home' ? 'primary' : item.id === 'collections' ? 'secondary' : item.id === 'shop' ? 'tertiary' : item.id === 'studio3d' ? 'quartz' : 'emerald'}/25` : ''}
                `}
                style={{ borderWidth: isActive ? '2px' : '1px' }}
              >
                <span className="flex items-center justify-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">{item.icon}</span>
                  {item.label}
                </span>
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-current opacity-60 animate-pulse" aria-hidden="true" />
                )}
              </button>
            );
          })}
          {isAdmin && (
            <button
              type="button"
              onClick={() => navigate('admin')}
              className="font-label-caps text-label-caps uppercase tracking-widest transition-all duration-300 px-4 py-2 rounded-full min-w-[110px] text-center glass-box glass-box-hover bg-gradient-to-r from-obsidian/10 to-primary/10 text-obsidian hover:bg-obsidian/20 hover:text-obsidian border-obsidian/20"
            >
              <span className="flex items-center justify-center gap-1.5">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">admin_panel_settings</span>
                Admin
              </span>
            </button>
          )}
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            aria-label="Search"
            type="button"
            onClick={() => navigate('shop', 'search')}
            className="w-11 h-11 flex items-center justify-center text-on-surface hover:text-primary transition-colors rounded-xl glass-box-hover group"
          >
            <span className="material-symbols-outlined text-[22px] group-hover:rotate-12 transition-transform duration-300">search</span>
          </button>
          <button
            aria-label="Wishlist"
            type="button"
            onClick={() => navigate('wishlist')}
            className="relative w-11 h-11 flex items-center justify-center text-on-surface hover:text-rose transition-colors rounded-xl glass-box-hover group"
          >
            <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform duration-300">favorite</span>
            {wishlist.length > 0 && (
              <span className="absolute top-2 right-2 min-w-[16px] h-4 px-1 rounded-full bg-rose text-on-rose font-label-micro text-[9px] flex items-center justify-center animate-bounce">
                {wishlist.length}
              </span>
            )}
          </button>
          <button
            aria-label="Shopping Bag"
            type="button"
            onClick={() => navigate('bag')}
            className="relative w-11 h-11 flex items-center justify-center text-on-surface hover:text-primary transition-colors rounded-xl glass-box-hover group"
          >
            <span className="material-symbols-outlined text-[22px] group-hover:-rotate-6 transition-transform duration-300">shopping_bag</span>
            {bagCount > 0 && (
              <span className="absolute top-2 right-2 min-w-[16px] h-4 px-1 rounded-full bg-primary text-on-primary font-label-micro text-[9px] flex items-center justify-center font-semibold animate-pulse">
                {bagCount}
              </span>
            )}
          </button>
          <button
            aria-label="Account"
            type="button"
            onClick={() => navigate(isAdmin ? 'admin' : 'account')}
            title={auth?.name || 'Account'}
            className="w-9 h-9 rounded-full bg-gradient-to-br from-primary via-tertiary to-secondary flex items-center justify-center ml-0.5 shadow-lg shadow-primary/25 group"
          >
            <span className="material-symbols-outlined text-on-primary text-[18px] group-hover:scale-110 transition-transform duration-300">person</span>
          </button>
          <button
            aria-label="Sign Out"
            title="Sign Out"
            type="button"
            onClick={logout}
            className="hidden sm:flex w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-error transition-colors rounded-xl glass-box-hover"
          >
            <span className="material-symbols-outlined text-[18px]">logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
