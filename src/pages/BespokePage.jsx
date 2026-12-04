import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import Jewel3DViewer from '../components/Jewel3DViewer';

export default function BespokePage() {
  const { submitBespokeRequest, navigate } = useStore();
  const [form, setForm] = useState({
    customerName: '',
    email: '',
    jewelType: 'pendant',
    finish: '18K Gold Plated',
    botanicalTheme: 'forget-me-not',
    floralSource: 'Send Your Own Wedding / Milestone Flowers',
    botanicalNotes: '',
  });
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.customerName.trim() || !form.email.trim() || !form.botanicalNotes.trim()) return;
    const created = submitBespokeRequest(form);
    setSubmitted(created);
  };

  return (
    <div className="max-w-5xl mx-auto px-margin-mobile pt-space-md pb-space-lg flex flex-col gap-space-md">
      <section className="flex flex-col gap-1">
        <div className="flex items-center gap-space-xs text-primary">
          <span className="material-symbols-outlined text-[16px]">auto_fix_high</span>
          <span className="font-label-caps text-label-caps uppercase tracking-[0.2em]">
            Bridal &amp; Sentimental Keepsakes
          </span>
        </div>
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
          Bespoke Floral Preservation
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
          Send us blossoms from your wedding varmala, anniversary bouquet, or garden—we dehydrate and cast them into heirloom optical resin.
        </p>
      </section>

      {submitted ? (
        <div className="p-space-xl rounded-xl bg-surface-container-low shadow-sm flex flex-col items-center text-center gap-3">
          <div className="w-16 h-16 rounded-full bg-secondary-container text-secondary flex items-center justify-center">
            <span className="material-symbols-outlined text-[32px] filled">verified</span>
          </div>
          <span className="font-label-caps text-label-caps uppercase tracking-widest text-secondary">
            Commission Logged • {submitted.id}
          </span>
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Our Master Artisan Will Reach Out Shortly
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
            We have emailed petal-packing instructions to <strong>{submitted.email}</strong>. You can also view this commission inside the Admin Portal.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              onClick={() => setSubmitted(null)}
              className="px-6 py-3 rounded-full bg-surface-container-high text-on-surface font-label-caps text-label-caps uppercase tracking-wider"
            >
              New Commission
            </button>
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="px-6 py-3 rounded-full bg-inverse-surface text-inverse-on-surface font-label-caps text-label-caps uppercase tracking-wider"
            >
              Explore Ready Pieces
            </button>
          </div>
        </div>
      ) : (
        <div className="md:grid md:grid-cols-12 md:gap-space-lg flex flex-col gap-space-md">
          <div className="md:col-span-5 flex flex-col gap-3">
            <Jewel3DViewer
              modelType={form.jewelType}
              finish={form.finish}
              botanicalTheme={form.botanicalTheme}
              heightClass="h-[320px] md:h-[400px]"
            />
            <div className="p-space-md rounded-xl bg-surface-container flex flex-col gap-2">
              <span className="font-label-caps text-label-caps uppercase text-primary font-semibold">
                How Preservation Works
              </span>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                1. Courier dried/fresh petals in our cushioned kit • 2. 14-day botanical dehydration • 3. 72-hour multi-layer optical casting • 4. Insured delivery in 14–18 days.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="md:col-span-7 p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-3"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={form.customerName}
                  onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                  placeholder="e.g. Riya Deshmukh"
                  className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="riya@example.com"
                  className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                  3D Piece Silhouette
                </label>
                <select
                  value={form.jewelType}
                  onChange={(e) => setForm({ ...form, jewelType: e.target.value })}
                  className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="pendant">Dewdrop Pendant</option>
                  <option value="necklace">Illusion Bib Necklace</option>
                  <option value="earrings">Chandelier Earrings</option>
                  <option value="ring">Flora Dome Ring</option>
                  <option value="bangle">Botanical Bangle Cuff</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                  Hardware Finish
                </label>
                <select
                  value={form.finish}
                  onChange={(e) => setForm({ ...form, finish: e.target.value })}
                  className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="18K Gold Plated">18K Gold Plated</option>
                  <option value="Rose Gold">Rose Gold</option>
                  <option value="Sterling Silver 925">Sterling Silver 925</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                  Floral Palette Preview
                </label>
                <select
                  value={form.botanicalTheme}
                  onChange={(e) => setForm({ ...form, botanicalTheme: e.target.value })}
                  className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="forget-me-not">Blue &amp; Ivory Petals</option>
                  <option value="calendula-gold">Marigold / Calendula &amp; Gold</option>
                  <option value="hydrangea-azure">Lilac &amp; Pastel Hydrangea</option>
                  <option value="wild-fern">Greens &amp; Forest Fern</option>
                  <option value="babys-breath">White Baby's Breath</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                  Flower Source
                </label>
                <select
                  value={form.floralSource}
                  onChange={(e) => setForm({ ...form, floralSource: e.target.value })}
                  className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option>Send Your Own Wedding / Milestone Flowers</option>
                  <option>Select From SCRIBBILES Seasonal Harvest</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                Story &amp; Customization Notes
              </label>
              <textarea
                rows={3}
                required
                value={form.botanicalNotes}
                onChange={(e) => setForm({ ...form, botanicalNotes: e.target.value })}
                placeholder="Describe your blossoms, gold foil preference, engraving, or event date..."
                className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary resize-none"
              />
            </div>

            <button
              type="submit"
              className="mt-2 py-3.5 px-6 rounded-full bg-inverse-surface text-inverse-on-surface font-label-caps text-label-caps uppercase tracking-widest shadow-md hover:bg-on-primary-container transition-all"
            >
              Request Bespoke Commission
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
