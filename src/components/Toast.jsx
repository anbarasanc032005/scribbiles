import React from 'react';
import { useStore } from '../context/StoreContext';

export default function Toast() {
  const { toast } = useStore();

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-inverse-surface text-inverse-on-surface px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 pointer-events-none transition-all duration-300 font-body-sm text-body-sm ${
        toast.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
      }`}
    >
      <span className="material-symbols-outlined text-primary-fixed text-[18px]">done</span>
      <span>{toast.message}</span>
    </div>
  );
}
