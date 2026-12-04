import React, { useState } from 'react';
import { formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';

const PIPELINE = [
  'Confirmed • Atelier Curing Check',
  'Artisan Polishing',
  'Seed-Paper Boxed',
  'In Transit • BlueDart Insured',
  'Delivered • Insured Courier',
];

export default function TrackOrderPage() {
  const { orders, navigate } = useStore();
  const [queryId, setQueryId] = useState(orders[0]?.id || 'SCR-2026-4108');
  const [searchedId, setSearchedId] = useState(orders[0]?.id || 'SCR-2026-4108');

  const foundOrder = orders.find(
    (o) => o.id.toLowerCase() === searchedId.trim().toLowerCase()
  );
  const stageIdx = foundOrder
    ? Math.max(0, PIPELINE.indexOf(foundOrder.status))
    : -1;

  const handleLookup = (e) => {
    e.preventDefault();
    setSearchedId(queryId);
  };

  return (
    <div className="max-w-3xl mx-auto px-margin-mobile pt-space-md pb-space-lg flex flex-col gap-space-md">
      <section className="flex flex-col gap-1">
        <div className="flex items-center gap-space-xs text-primary">
          <span className="material-symbols-outlined text-[16px]">local_shipping</span>
          <span className="font-label-caps text-label-caps uppercase tracking-[0.2em]">
            Insured Courier Telemetry
          </span>
        </div>
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
          Track Your Parcel
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant">
          Enter your SCRIBBILES order reference (e.g., {orders[0]?.id || 'SCR-2026-4108'}).
        </p>
      </section>

      <form
        onSubmit={handleLookup}
        className="flex items-center gap-2 bg-surface-container-low p-1.5 pl-4 rounded-full shadow-sm"
      >
        <input
          type="text"
          value={queryId}
          onChange={(e) => setQueryId(e.target.value)}
          placeholder="Enter Order ID (SCR-2026-...)"
          className="flex-grow bg-transparent text-body-md text-on-surface focus:outline-none uppercase"
        />
        <button
          type="submit"
          className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-wider"
        >
          Track
        </button>
      </form>

      {/* Quick chips */}
      <div className="flex flex-wrap gap-2">
        {orders.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => {
              setQueryId(o.id);
              setSearchedId(o.id);
            }}
            className={`px-3 py-1 rounded-full font-label-micro text-label-micro uppercase tracking-wider ${
              searchedId.toLowerCase() === o.id.toLowerCase()
                ? 'bg-inverse-surface text-inverse-on-surface'
                : 'bg-surface-container text-on-surface-variant'
            }`}
          >
            {o.id}
          </button>
        ))}
      </div>

      {foundOrder ? (
        <div className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-md">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <span className="font-label-micro text-label-micro uppercase text-primary tracking-wider">
                Order Reference
              </span>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                {foundOrder.id}
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-micro text-label-micro uppercase font-semibold">
              {foundOrder.status}
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {PIPELINE.map((step, i) => {
              const reached = i <= stageIdx;
              return (
                <div key={step} className="flex items-center gap-3">
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      reached ? 'text-secondary filled' : 'text-outline-variant'
                    }`}
                  >
                    {reached ? 'check_circle' : 'radio_button_unchecked'}
                  </span>
                  <span
                    className={`font-body-md text-body-md ${
                      reached ? 'text-on-surface font-medium' : 'text-on-surface-variant'
                    }`}
                  >
                    {step}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="pt-3 border-t border-outline-variant/25 flex items-center justify-between text-body-sm">
            <span className="text-on-surface-variant">
              Destination: <strong className="text-on-surface">{foundOrder.address}</strong>
            </span>
            <span className="font-price-lg text-[18px] text-primary font-semibold">
              {formatINR(foundOrder.total)}
            </span>
          </div>
        </div>
      ) : (
        <div className="p-space-lg rounded-xl bg-surface-container text-center flex flex-col items-center gap-2">
          <span className="material-symbols-outlined text-outline text-[32px]">search_off</span>
          <p className="font-body-md text-body-md text-on-surface">
            No order found matching "{searchedId}".
          </p>
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="mt-1 px-5 py-2 rounded-full bg-primary text-on-primary font-label-caps text-label-caps uppercase"
          >
            Shop Jewellery
          </button>
        </div>
      )}
    </div>
  );
}
