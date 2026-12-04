import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';

const RING_SIZES = [
  { us: '6', india: '12', diameter: '16.5 mm', circumference: '51.9 mm' },
  { us: '7', india: '14', diameter: '17.3 mm', circumference: '54.4 mm' },
  { us: '8', india: '16', diameter: '18.1 mm', circumference: '57.0 mm' },
  { us: '9', india: '18', diameter: '19.0 mm', circumference: '59.5 mm' },
];

const BANGLE_SIZES = [
  { label: 'Small (2.2)', diameter: '54.0 mm', circumference: '17.0 cm', fit: 'Petite wrist' },
  { label: 'Medium (2.4)', diameter: '57.2 mm', circumference: '18.0 cm', fit: 'Standard Indian fit' },
  { label: 'Large (2.6)', diameter: '60.3 mm', circumference: '19.0 cm', fit: 'Relaxed wrist' },
];

const NECKLACE_LENGTHS = [
  { length: '16"', style: 'Choker', drape: 'Sits gracefully right above the collarbone' },
  { length: '18"', style: 'Standard Princess', drape: 'Rests just below the collarbone — most popular' },
  { length: '20"', style: 'Layering Matinee', drape: 'Ideal for pairing over collars and layered strands' },
];

export default function SizeGuidePage() {
  const { navigate } = useStore();
  const [activeTab, setActiveTab] = useState('necklaces');

  return (
    <div className="max-w-4xl mx-auto px-margin-mobile pt-space-md pb-space-lg flex flex-col gap-space-md">
      <section className="flex flex-col gap-1">
        <div className="flex items-center gap-space-xs text-primary">
          <span className="material-symbols-outlined text-[16px]">straighten</span>
          <span className="font-label-caps text-label-caps uppercase tracking-[0.2em]">
            Atelier Fit Studio
          </span>
        </div>
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
          Jewellery Size &amp; Fit Guide
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
          Measure at home with a soft ribbon or existing heirloom piece to find your exact fit.
        </p>
      </section>

      <div className="flex gap-2 flex-wrap">
        {[
          { id: 'necklaces', label: 'Necklace Lengths' },
          { id: 'rings', label: 'Ring Size Chart' },
          { id: 'bangles', label: 'Bangle & Cuff Fit' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-full font-label-caps text-label-caps uppercase tracking-wider transition-all ${
              activeTab === tab.id
                ? 'bg-inverse-surface text-inverse-on-surface shadow-sm'
                : 'bg-surface-container text-on-surface-variant'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'necklaces' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-md">
          {NECKLACE_LENGTHS.map((item) => (
            <div
              key={item.length}
              className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-2"
            >
              <span className="font-display-hero-mobile text-display-hero-mobile text-primary">
                {item.length}
              </span>
              <h2 className="font-title-editorial text-title-editorial text-on-surface">
                {item.style}
              </h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                {item.drape}
              </p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'rings' && (
        <div className="rounded-xl bg-surface-container-low overflow-hidden shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container text-on-surface font-label-caps text-label-caps uppercase">
                <th className="p-3.5">US Size</th>
                <th className="p-3.5">India Size</th>
                <th className="p-3.5">Inner Diameter</th>
                <th className="p-3.5">Circumference</th>
              </tr>
            </thead>
            <tbody>
              {RING_SIZES.map((row) => (
                <tr key={row.us} className="border-t border-outline-variant/25 font-body-sm text-body-sm">
                  <td className="p-3.5 font-semibold text-on-surface">US {row.us}</td>
                  <td className="p-3.5 text-primary font-medium">{row.india}</td>
                  <td className="p-3.5 text-on-surface-variant">{row.diameter}</td>
                  <td className="p-3.5 text-on-surface-variant">{row.circumference}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'bangles' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-md">
          {BANGLE_SIZES.map((b) => (
            <div
              key={b.label}
              className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-1.5"
            >
              <span className="font-title-editorial text-title-editorial text-on-surface">
                {b.label}
              </span>
              <span className="font-price-lg text-[20px] text-primary">{b.diameter}</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                Inner circumference: {b.circumference}
              </span>
              <span className="font-label-micro text-label-micro uppercase text-secondary pt-1">
                {b.fit}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="p-space-md rounded-xl bg-surface-container flex items-center justify-between flex-wrap gap-3">
        <div className="flex flex-col">
          <span className="font-title-editorial text-title-editorial text-on-surface">
            Need a Custom Chain Extender or Sizing?
          </span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            Every SCRIBBILES piece includes a complimentary 7-day atelier exchange.
          </span>
        </div>
        <button
          type="button"
          onClick={() => navigate('shop')}
          className="px-6 py-2.5 rounded-full bg-inverse-surface text-inverse-on-surface font-label-caps text-label-caps uppercase tracking-wider"
        >
          Shop Jewellery
        </button>
      </div>
    </div>
  );
}
