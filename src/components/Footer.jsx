import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';

export default function Footer() {
  const { isAdmin, navigate, showToast } = useStore();
  const [email, setEmail] = useState('');

  const handleJoin = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setEmail('');
    showToast('Welcome to the Atelier Gazette');
  };

  return (
    <footer className="w-full bg-surface-container-low mt-space-xl pt-space-xl pb-space-lg px-margin-mobile text-on-surface">
      <div className="max-w-5xl mx-auto flex flex-col gap-space-lg">
        <div className="flex flex-col gap-space-xs">
          <span className="font-headline-sm text-headline-sm font-normal tracking-wide text-on-surface">
            SCRIBBILES
          </span>
          <span className="font-label-caps text-label-caps text-primary tracking-[0.2em] uppercase">
            From the Hands of Nature
          </span>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs leading-relaxed max-w-xl">
            Each wearable resin droplet captures wild botanicals, eternalizing transient moments of nature into luminous heirloom jewellery.
          </p>
        </div>

        <div className="p-space-md rounded-DEFAULT bg-surface-container flex items-start gap-space-sm shadow-[0_2px_12px_rgba(114,91,56,0.06)]">
          <span className="material-symbols-outlined text-primary text-[24px] mt-0.5">verified</span>
          <div className="flex flex-col">
            <span className="font-label-caps text-label-caps uppercase text-on-surface font-semibold">
              PAN India Delivery Guarantee
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              Insured tamper-proof transport with live tracking across all pin codes. Dispatched within 48 atelier hours.
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-space-md py-space-sm">
          <div className="flex flex-col gap-space-xs items-start">
            <span className="font-label-caps text-label-caps uppercase text-primary tracking-widest font-semibold">
              Explore
            </span>
            <button type="button" onClick={() => navigate('collections')} className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors">
              Collections
            </button>
            <button type="button" onClick={() => navigate('shop')} className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors">
              All Jewellery
            </button>
            <button type="button" onClick={() => navigate('studio3d')} className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors">
              3D Jewellery Studio
            </button>
            <button type="button" onClick={() => navigate('bespoke')} className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors">
              Bespoke Preservation
            </button>
            <button type="button" onClick={() => navigate('size-guide')} className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors">
              Size &amp; Fit Guide
            </button>
          </div>

          <div className="flex flex-col gap-space-xs items-start">
            <span className="font-label-caps text-label-caps uppercase text-primary tracking-widest font-semibold">
              Care &amp; Atelier
            </span>
            <button type="button" onClick={() => navigate('story')} className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors">
              The Atelier Story
            </button>
            <button type="button" onClick={() => navigate('care')} className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors">
              Resin Care Guide
            </button>
            <button type="button" onClick={() => navigate('track-order')} className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors">
              Track Order
            </button>
            <button type="button" onClick={() => navigate('contact')} className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors">
              Customer Care
            </button>
            {isAdmin && (
              <button type="button" onClick={() => navigate('admin')} className="font-body-sm text-body-sm text-primary font-medium hover:underline transition-colors">
                Admin Portal
              </button>
            )}
          </div>

          <form
            onSubmit={handleJoin}
            className="col-span-2 md:col-span-1 p-space-md rounded-DEFAULT bg-surface flex flex-col gap-space-xs shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
          >
            <span className="font-title-editorial text-title-editorial text-on-surface">
              Atelier Gazette
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              Receive exclusive previews of seasonal flower harvests and limited resin drops.
            </span>
            <div className="flex items-center gap-space-xs mt-space-xs">
              <div className="flex-1 px-space-sm py-2 rounded-full bg-surface-container-high/60 flex items-center">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="bg-transparent font-body-sm text-body-sm text-on-surface placeholder:text-on-surface-variant/60 w-full focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="px-space-md py-2 rounded-full bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-wider hover:bg-on-primary-container transition-colors shadow-sm"
              >
                Join
              </button>
            </div>
          </form>
        </div>

        <div className="pt-space-md flex flex-col items-center gap-1 text-center">
          <span className="font-label-micro text-label-micro text-on-surface-variant/70 tracking-widest uppercase">
            © SCRIBBILES JEWELLERY • ALL RIGHTS RESERVED
          </span>
          <span className="font-label-micro text-label-micro text-primary/80 uppercase">
            Handmade with Nature in India
          </span>
        </div>
      </div>
    </footer>
  );
}
