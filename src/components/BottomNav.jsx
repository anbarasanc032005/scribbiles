import React from 'react';
import { useStore } from '../context/StoreContext';

export default function BottomNav() {
  const { route, navigate, bagCount, wishlist } = useStore();

  // Product detail & checkout have their own sticky bottom action bar
  if (route.screen === 'product' || route.screen === 'checkout') {
    return null;
  }

  const tabs = [
    { id: 'home', icon: 'home', label: 'Home' },
    { id: 'shop', icon: 'diamond', label: 'Shop' },
    { id: 'wishlist', icon: 'favorite', label: 'Wishlist', count: wishlist.length, badgeTone: 'bg-secondary text-on-secondary' },
    { id: 'bag', icon: 'shopping_bag', label: 'Cart', count: bagCount, badgeTone: 'bg-primary text-on-primary' },
    { id: 'account', icon: 'person', label: 'Account' },
  ];

  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 pb-safe bg-surface/90 backdrop-blur-2xl shadow-[0_-2px_16px_rgba(114,91,56,0.06)] md:hidden">
      <div className="flex justify-around items-center h-16 px-space-xs">
        {tabs.map((tab) => {
          const active = route.screen === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-current={active ? 'page' : undefined}
              onClick={() => navigate(tab.id)}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-w-[56px] h-12 transition-all ${
                active ? 'text-primary font-medium' : 'text-on-surface-variant'
              }`}
            >
              <span className={`material-symbols-outlined text-[22px] ${active ? 'filled' : ''}`}>
                {tab.icon}
              </span>
              {tab.count > 0 && (
                <span
                  className={`absolute top-1 right-2.5 min-w-[14px] h-3.5 px-0.5 rounded-full font-label-micro text-[8px] flex items-center justify-center font-bold ${tab.badgeTone}`}
                >
                  {tab.count}
                </span>
              )}
              <span className="font-label-micro text-label-micro">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
