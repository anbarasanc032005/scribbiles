import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';

const INFO_CONTENT = {
  story: {
    eyebrow: 'The Atelier Story',
    title: 'From the Hands of Nature',
    lead: 'Each SCRIBBILES piece begins in sunlit Himalayan meadows and quiet monsoon gardens, where fallen wildflowers are ethically gathered and pressed.',
    cards: [
      {
        icon: 'filter_vintage',
        title: 'Botanical Pressing',
        body: 'Wild forget-me-nots, calendula, hydrangea, and forest ferns are dehydrated over 14 days in linen presses to preserve vivid natural pigments.',
      },
      {
        icon: 'water_drop',
        title: '72-Hour Resin Curing',
        body: 'We hand-pour optical UV-stable resin in thin micro-layers inside our Mumbai studio, eliminating air bubbles for glass-like clarity.',
      },
      {
        icon: 'verified',
        title: 'Heirloom Finishing',
        body: 'Every droplet is wet-sanded and hand-buffed with beeswax, then paired with hypoallergenic 18K gold vermeil or 925 sterling silver.',
      },
    ],
  },
  care: {
    eyebrow: 'Resin Care Guide',
    title: 'Preserving Eternal Clarity',
    lead: 'Our optical jewellery-grade resin is engineered against yellowing, and a few mindful rituals keep your piece luminous for decades.',
    cards: [
      {
        icon: 'spa',
        title: 'Wear Last, Remove First',
        body: 'Apply perfumes, mists, and lotions before putting on your SCRIBBILES piece so delicate botanicals stay untouched by alcohol.',
      },
      {
        icon: 'cleaning_services',
        title: 'Microfibre Buffing',
        body: 'Use the complimentary linen-soft polishing cloth after wear to restore the natural dewdrop refraction.',
      },
      {
        icon: 'inventory_2',
        title: 'Linen Pouch Storage',
        body: 'Store inside your handmade seed-paper box away from prolonged direct afternoon heat when not worn.',
      },
    ],
  },
  delivery: {
    eyebrow: 'Shipping Policy',
    title: 'PAN India Insured Delivery',
    lead: 'Every creation travels from our Mumbai atelier in tamper-proof, cushioned seed-paper packaging with full transit insurance.',
    cards: [
      {
        icon: 'local_shipping',
        title: 'Free Express Over ₹1,999',
        body: 'Complimentary insured courier across 19,000+ Indian pin codes on orders above ₹1,999 (₹149 flat below threshold).',
      },
      {
        icon: 'schedule',
        title: '48-Hour Studio Dispatch',
        body: 'Ready-to-ship drops leave within 48 hours. Metro deliveries arrive in 3–5 days; rest of India in 5–7 business days.',
      },
      {
        icon: 'published_with_changes',
        title: '7-Day Atelier Exchange',
        body: 'Need a different chain length or bangle size? Enjoy complimentary 7-day size exchanges and instant damage protection.',
      },
    ],
  },
};

export default function InfoPage({ page }) {
  const { navigate, showToast } = useStore();
  const [contactForm, setContactForm] = useState({ name: '', email: '', note: '' });
  const [sent, setSent] = useState(false);

  if (page === 'contact') {
    const handleSend = (e) => {
      e.preventDefault();
      setSent(true);
      setContactForm({ name: '', email: '', note: '' });
      showToast('Message received by our Mumbai atelier');
    };

    return (
      <div className="max-w-3xl mx-auto px-margin-mobile pt-space-md pb-space-lg flex flex-col gap-space-md">
        <div className="flex flex-col gap-1">
          <span className="font-label-caps text-label-caps text-primary uppercase tracking-[0.2em]">
            Customer Care &amp; Bespoke
          </span>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
            Speak With Our Atelier
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Inquire about bridal botanical preservation, custom chain lengths, or order tracking.
          </p>
        </div>

        <form
          onSubmit={handleSend}
          className="p-space-lg rounded-xl bg-surface-container-low flex flex-col gap-3 shadow-sm"
        >
          <input
            type="text"
            required
            value={contactForm.name}
            onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
            placeholder="Your full name"
            className="px-4 py-3 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <input
            type="email"
            required
            value={contactForm.email}
            onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
            placeholder="Email address"
            className="px-4 py-3 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <textarea
            rows={4}
            required
            value={contactForm.note}
            onChange={(e) => setContactForm({ ...contactForm, note: e.target.value })}
            placeholder="Tell us about your bespoke botanical request or order question..."
            className="px-4 py-3 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary resize-none"
          />
          <button
            type="submit"
            className="py-3.5 px-6 rounded-full bg-inverse-surface text-inverse-on-surface font-label-caps text-label-caps uppercase tracking-widest shadow-md"
          >
            Send to Atelier
          </button>
          {sent && (
            <p className="font-body-sm text-secondary font-medium text-center">
              Thank you — Ananya’s studio team will reply within 12 hours.
            </p>
          )}
        </form>
      </div>
    );
  }

  const data = INFO_CONTENT[page] || INFO_CONTENT.story;

  return (
    <div className="max-w-4xl mx-auto px-margin-mobile pt-space-md pb-space-lg flex flex-col gap-space-md">
      <div className="p-space-lg rounded-xl bg-surface-container flex flex-col gap-2">
        <span className="font-label-caps text-label-caps text-primary uppercase tracking-[0.2em]">
          {data.eyebrow}
        </span>
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
          {data.title}
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
          {data.lead}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
        {data.cards.map((card) => (
          <div
            key={card.title}
            className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-2"
          >
            <div className="w-11 h-11 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-[22px]">{card.icon}</span>
            </div>
            <h2 className="font-title-editorial text-title-editorial text-on-surface">
              {card.title}
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              {card.body}
            </p>
          </div>
        ))}
      </div>

      <div className="flex justify-center pt-2">
        <button
          type="button"
          onClick={() => navigate('shop')}
          className="px-8 py-3.5 rounded-full bg-inverse-surface text-inverse-on-surface font-label-caps text-label-caps uppercase tracking-widest shadow-md"
        >
          Browse Botanical Collection
        </button>
      </div>
    </div>
  );
}
