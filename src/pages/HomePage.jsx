import React, { useEffect, useState } from 'react';
import { CATEGORIES, formatINR, PATRON_REVIEWS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import Jewel3DViewer from '../components/Jewel3DViewer';

const HERO_SLIDES = [
  {
    src: '/images/hero-bib-necklace.png',
    tag: 'Crystalline Dewdrop Collection',
    title: 'Dewdrop Illusion Bib Necklace',
    productId: 'dewdrop-illusion-web-necklace',
  },
  {
    src: '/images/cascade-necklace.png',
    tag: 'Invisible Strand Series',
    title: 'Floating Waterdrop Choker',
    productId: 'floating-waterdrop-choker',
  },
  {
    src: '/images/azure-chandelier.png',
    tag: 'Pressed Hydrangea Drop',
    title: 'Azure Droplet Chandelier Earrings',
    productId: 'azure-droplet-chandelier',
  },
  {
    src: '/images/triple-tier-collar.png',
    tag: '24K Sunlit Amber',
    title: 'Cascade Triple-Tier Collar',
    productId: 'cascade-triple-tier-collar',
  },
  {
    src: '/images/ethereal-dangler.png',
    tag: 'Morning Mist Drops',
    title: 'Ethereal Dewdrop Earring',
    productId: 'ethereal-dewdrop-dangler',
  },
  {
    src: '/images/sunlit-y-necklace.png',
    tag: 'Faceted Light Catcher',
    title: 'Sunlit Dewdrop Y-Necklace',
    productId: 'sunlit-dewdrop-y-necklace',
  },
  {
    src: '/images/petal-dewdrop-pendant.jpg',
    tag: 'Himalayan Forget-Me-Not',
    title: 'Petal & Dewdrop Pendant',
    productId: 'petal-dewdrop-pendant',
  },
  {
    src: '/images/meadow-whisper-bangle.jpg',
    tag: 'Botanical Cuff Atelier',
    title: 'Meadow Whisper Bangle',
    productId: 'meadow-whisper-bangle',
  },
  {
    src: '/images/fern-amber-choker.jpg',
    tag: 'Forest Moss & Fern',
    title: 'Fern & Amber Choker',
    productId: 'fern-amber-choker',
  },
];

const MARQUEE_COLORS = [
  'text-primary',
  'text-secondary',
  'text-tertiary',
  'text-quartz',
  'text-amber',
  'text-rose',
  'text-lavender',
  'text-emerald',
];

const MARQUEE_FONTS = [
  { fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontWeight: 600, fontSize: '15px' },
  { fontFamily: '"Cinzel", serif', fontStyle: 'normal', fontWeight: 600, fontSize: '12px', letterSpacing: '0.12em' },
  { fontFamily: '"Great Vibes", cursive', fontStyle: 'normal', fontWeight: 400, fontSize: '19px' },
  { fontFamily: '"Italiana", serif', fontStyle: 'normal', fontWeight: 400, fontSize: '15px', letterSpacing: '0.06em' },
  { fontFamily: '"Playfair Display", serif', fontStyle: 'italic', fontWeight: 600, fontSize: '14px' },
  { fontFamily: '"Tenor Sans", sans-serif', fontStyle: 'normal', fontWeight: 400, fontSize: '12px', letterSpacing: '0.1em' },
];

export default function HomePage() {
  const { products, navigate, showToast } = useStore();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [heroFinish, setHeroFinish] = useState('18K Gold Plated');
  const [slideIdx, setSlideIdx] = useState(0);

  // Auto-rotate 10 hero images every 6 seconds
  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];
  const bestSellers = products.filter((p) => p.isBestseller).slice(0, 4);
  const marqueeList = [...products, ...products];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
    showToast('Welcome to the atelier journal');
  };

  return (
    <div className="flex flex-col w-full">
      {/* Scrolling Product List Ticker with Different Designer Font Models & Colors */}
      <div className="w-full bg-surface text-on-surface py-2.5 overflow-hidden border-b border-secondary/30">
        <div className="animate-marquee items-center">
          {marqueeList.map((item, idx) => {
            const fontStyle = MARQUEE_FONTS[idx % MARQUEE_FONTS.length];
            const colorClass = MARQUEE_COLORS[idx % MARQUEE_COLORS.length];
            return (
              <button
                key={`${item.id}-${idx}`}
                type="button"
                onClick={() => navigate('product', item.id)}
                className="flex items-center gap-3 px-5 hover:text-secondary-fixed transition-colors whitespace-nowrap group"
              >
                <span className={`material-symbols-outlined text-[13px] ${colorClass}`}>
                  diamond
                </span>
                <span style={fontStyle} className={`leading-none ${colorClass}`}>
                  {item.name}
                </span>
                <span className="font-label-micro text-[10px] px-2 py-0.5 rounded-full bg-primary/40 text-primary-fixed border border-primary-fixed/25">
                  {formatINR(item.price)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Hero Section with 10-Image 6-Second Carousel */}
      <section className="max-w-5xl mx-auto w-full px-margin-mobile pt-space-md pb-space-lg">
        <div className="relative w-full rounded-lg overflow-hidden bg-surface-container-low shadow-[0_12px_32px_-4px_rgba(13,36,30,0.08)] md:grid md:grid-cols-12">
          {/* 10-Picture Auto Carousel (Changes Every 6 Seconds) */}
          <div className="relative w-full aspect-[4/5] md:aspect-auto md:h-[540px] md:col-span-7 overflow-hidden bg-inverse-surface">
            {HERO_SLIDES.map((slide, idx) => (
              <img
                key={slide.src}
                src={slide.src}
                alt={slide.title}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
                  idx === slideIdx ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/85 via-inverse-surface/20 to-transparent" />

            {/* Top Floating Tag + Slide Counter */}
            <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface/90 backdrop-blur-md shadow-sm">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="font-label-micro text-label-micro uppercase tracking-widest text-on-surface font-semibold">
                  {currentSlide.tag}
                </span>
              </div>
              <div className="px-2.5 py-1 rounded-full bg-inverse-surface/75 backdrop-blur-md text-inverse-on-surface font-label-micro text-[10px] tracking-widest">
                {String(slideIdx + 1).padStart(2, '0')} / {HERO_SLIDES.length}
              </div>
            </div>

            {/* Prev / Next Arrows */}
            <div className="absolute inset-y-0 inset-x-3 flex items-center justify-between pointer-events-none">
              <button
                type="button"
                aria-label="Previous Slide"
                onClick={() =>
                  setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
                className="w-9 h-9 rounded-full bg-surface/80 backdrop-blur-md text-on-surface flex items-center justify-center shadow-sm pointer-events-auto hover:bg-surface transition-all"
              >
                <span className="material-symbols-outlined text-[18px]">chevron_left</span>
              </button>
              <button
                type="button"
                aria-label="Next Slide"
                onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                className="w-9 h-9 rounded-full bg-surface/80 backdrop-blur-md text-on-surface flex items-center justify-center shadow-sm pointer-events-auto hover:bg-surface transition-all"
              >
                <span className="material-symbols-outlined text-[18px]">chevron_right</span>
              </button>
            </div>

            {/* Bottom Dots + Mobile Hero Copy */}
            <div className="absolute bottom-0 inset-x-0 p-space-md flex flex-col gap-space-xs text-inverse-on-surface">
              <div className="md:hidden flex flex-col gap-1">
                <span className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-secondary-fixed">
                  {currentSlide.title}
                </span>
                <h1 className="font-display-hero-mobile text-display-hero-mobile text-white leading-tight">
                  Nature, Captured in Every Drop.
                </h1>
                <p className="font-body-md text-body-md text-surface-container-highest/90 max-w-[90%] leading-relaxed">
                  Handcrafted resin jewellery, where every piece tells an eternal story of wild botanicals.
                </p>
              </div>

              <div className="flex items-center gap-1.5 pt-1">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.src}
                    type="button"
                    aria-label={`Show slide ${idx + 1}`}
                    onClick={() => setSlideIdx(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === slideIdx ? 'w-6 bg-secondary-fixed' : 'w-1.5 bg-white/45 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Action Pill Grouping & Desktop Editorial Spread */}
          <div className="p-space-md md:p-space-xl md:col-span-5 bg-surface-container-low flex flex-col justify-center gap-space-md">
            <div className="hidden md:flex flex-col gap-space-sm">
              <span className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-primary">
                {currentSlide.title}
              </span>
              <h1 className="font-display-hero text-[44px] leading-[50px] text-on-surface">
                Nature, Captured in Every Drop.
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Handcrafted resin jewellery, where every piece tells an eternal story of wild botanicals.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row md:flex-col gap-space-xs">
              <button
                type="button"
                onClick={() => navigate('shop')}
                className="w-full py-3.5 px-6 rounded-full bg-inverse-surface text-inverse-on-surface font-label-caps text-label-caps uppercase tracking-widest text-center shadow-md hover:bg-primary transition-all flex items-center justify-center gap-2"
              >
                <span>Explore Collection</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('product', currentSlide.productId)}
                className="w-full py-3.5 px-6 rounded-full bg-surface-container-high text-on-surface font-label-caps text-label-caps uppercase tracking-widest text-center hover:bg-primary-container transition-all"
              >
                Shop Featured Piece
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Value Anchor Trust Bar */}
      <section className="max-w-5xl mx-auto w-full px-margin-mobile py-space-xs">
        <div className="flex items-center justify-around py-3 px-4 rounded-xl bg-surface-container text-on-surface-variant">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[20px]">eco</span>
            <span className="font-label-caps text-label-caps uppercase tracking-wider">Real Botanicals</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-outline-variant" />
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[20px]">pan_tool_alt</span>
            <span className="font-label-caps text-label-caps uppercase tracking-wider">Hand-Poured</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-outline-variant" />
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[20px]">verified</span>
            <span className="font-label-caps text-label-caps uppercase tracking-wider">3D Atelier</span>
          </div>
        </div>
      </section>

      {/* Featured Collections Category Cards */}
      <section className="max-w-5xl mx-auto w-full px-margin-mobile pt-space-lg pb-space-sm flex flex-col gap-space-md">
        <div className="flex items-end justify-between">
          <div className="flex flex-col">
            <span className="font-label-caps text-label-caps text-primary uppercase tracking-[0.2em]">
              Curated Curios
            </span>
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
              Bespoke Categories
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('collections')}
            className="font-label-caps text-label-caps uppercase tracking-wider text-primary hover:text-on-primary-container flex items-center gap-1"
          >
            <span>Collections</span>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          </button>
        </div>

        {/* 3D Interactive Atelier Spotlight */}
        <div className="rounded-xl overflow-hidden bg-surface-container-low shadow-[0_6px_24px_rgba(13,36,30,0.06)] md:grid md:grid-cols-12">
          <div className="md:col-span-6">
            <Jewel3DViewer
              modelType="pendant"
              finish={heroFinish}
              botanicalTheme="wild-fern"
              heightClass="h-[300px] md:h-[340px]"
            />
          </div>
          <div className="md:col-span-6 p-space-lg flex flex-col justify-center gap-3">
            <span className="font-label-caps text-label-caps text-primary uppercase tracking-[0.2em]">
              Interactive 3D Atelier
            </span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">
              Inspect Every Refraction in 360° 3D
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              Spin our crystal resin droplets, preview 18K Gold, Rose Bronze, or Black Rhodium finishes, and customize botanical inclusions before ordering.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {['18K Gold Plated', 'Rose Gold', 'Sterling Silver 925', 'Black Rhodium'].map((fin) => (
                <button
                  key={fin}
                  type="button"
                  onClick={() => setHeroFinish(fin)}
                  className={`px-3 py-1 rounded-full font-label-micro text-[10px] uppercase tracking-wider transition-all ${
                    heroFinish === fin
                      ? 'bg-inverse-surface text-inverse-on-surface'
                      : 'bg-surface-container text-on-surface-variant'
                  }`}
                >
                  {fin}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                onClick={() => navigate('studio3d')}
                className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-wider shadow-sm hover:bg-on-primary-container transition-all flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[16px]">3d_rotation</span>
                <span>Open 3D Studio</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('bespoke')}
                className="px-5 py-2.5 rounded-full bg-surface-container-high text-on-surface font-label-caps text-label-caps uppercase tracking-wider hover:bg-primary-container transition-all"
              >
                Bespoke Preservation
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              onClick={() => navigate('shop', cat.id)}
              className="group relative rounded-xl overflow-hidden bg-surface-container-low shadow-[0_4px_20px_rgba(13,36,30,0.05)] cursor-pointer"
            >
              <div className="relative w-full h-56 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/75 via-transparent to-transparent" />
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-surface/90 backdrop-blur-md">
                  <span className="font-label-micro text-label-micro text-on-surface font-semibold tracking-wider uppercase">
                    {cat.countLabel}
                  </span>
                </div>
              </div>
              <div className="p-space-md flex items-center justify-between gap-2">
                <div className="flex flex-col">
                  <h3 className="font-title-editorial text-title-editorial text-on-surface">
                    {cat.title}
                  </h3>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    {cat.subtitle}
                  </span>
                </div>
                <span className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-sm flex-shrink-0 group-hover:bg-on-primary-container transition-colors">
                  <span className="material-symbols-outlined text-[18px]">east</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Best Selling Products */}
      <section className="max-w-5xl mx-auto w-full px-margin-mobile pt-space-lg pb-space-md">
        <div className="flex flex-col mb-space-md">
          <span className="font-label-caps text-label-caps text-primary uppercase tracking-[0.2em]">
            Curator's Choice
          </span>
          <div className="flex items-baseline justify-between">
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
              Best Selling Pieces
            </h2>
            <span className="font-body-sm text-body-sm text-on-surface-variant">Made in India</span>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-mobile md:gap-space-md">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} variant="home" />
          ))}
        </div>
      </section>

      {/* Brand Story Editorial Section */}
      <section className="max-w-5xl mx-auto w-full px-margin-mobile py-space-xl">
        <div className="p-space-lg rounded-xl bg-surface-container flex flex-col gap-space-md relative overflow-hidden">
          <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-primary-container/30 blur-2xl pointer-events-none" />
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[22px]">nature_people</span>
            <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-primary">
              Artisanal Ethos
            </span>
          </div>
          <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-normal">
            A Little Piece of Nature, Forever Yours.
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed max-w-2xl">
            At SCRIBBILES, every wildflower is mindfully hand-harvested from secluded Indian valleys and botanical gardens. In our sunlit studio, we press each petal under natural weight, suspending its transient beauty in crystal clear, UV-resistant resin.
          </p>
          <div className="p-space-md rounded-DEFAULT bg-surface/80 backdrop-blur-sm flex flex-col gap-2 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
            <p className="font-title-editorial text-title-editorial italic text-on-surface leading-snug">
              “Flowers fade in hours, but their grace can echo through generations when held with tender intention.”
            </p>
            <span className="font-label-micro text-label-micro uppercase tracking-widest text-primary font-semibold">
              — Ananya Sen, Master Resin Artisan
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-space-xs">
            <div className="p-3 rounded-DEFAULT bg-surface-container-high/60 flex items-center gap-2.5">
              <span className="material-symbols-outlined text-secondary text-[20px]">filter_vintage</span>
              <div className="flex flex-col">
                <span className="font-label-caps text-[10px] uppercase font-semibold text-on-surface">
                  Ethically Foraged
                </span>
                <span className="font-body-sm text-[11px] text-on-surface-variant">
                  Zero harm to flora
                </span>
              </div>
            </div>
            <div className="p-3 rounded-DEFAULT bg-surface-container-high/60 flex items-center gap-2.5">
              <span className="material-symbols-outlined text-secondary text-[20px]">water_drop</span>
              <div className="flex flex-col">
                <span className="font-label-caps text-[10px] uppercase font-semibold text-on-surface">
                  Jewellery-Grade Resin
                </span>
                <span className="font-body-sm text-[11px] text-on-surface-variant">
                  Non-yellowing clarity
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose SCRIBBILES */}
      <section className="max-w-5xl mx-auto w-full px-margin-mobile py-space-md">
        <div className="flex flex-col mb-space-md text-center items-center">
          <span className="font-label-caps text-label-caps text-primary uppercase tracking-[0.2em]">
            Our Promise
          </span>
          <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
            Why Choose SCRIBBILES
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-mobile md:gap-space-md">
          <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col items-center text-center gap-2 shadow-sm">
            <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-[24px]">pan_tool</span>
            </div>
            <h4 className="font-label-caps text-label-caps uppercase font-bold text-on-surface">
              100% Handmade
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-snug">
              Molded, cured, and sanded by master hands in our atelier.
            </p>
          </div>
          <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col items-center text-center gap-2 shadow-sm">
            <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-[24px]">yard</span>
            </div>
            <h4 className="font-label-caps text-label-caps uppercase font-bold text-on-surface">
              Nature Inspired
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-snug">
              Authentic dried blossoms, leaves, and 24K gold foil flakes.
            </p>
          </div>
          <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col items-center text-center gap-2 shadow-sm">
            <div className="w-12 h-12 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center">
              <span className="material-symbols-outlined text-[24px]">fingerprint</span>
            </div>
            <h4 className="font-label-caps text-label-caps uppercase font-bold text-on-surface">
              One-of-a-Kind
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-snug">
              No two petals are identical. Your piece is exclusively yours.
            </p>
          </div>
          <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col items-center text-center gap-2 shadow-sm">
            <div className="w-12 h-12 rounded-full bg-surface-container-high text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[24px]">favorite</span>
            </div>
            <h4 className="font-label-caps text-label-caps uppercase font-bold text-on-surface">
              Packed With Love
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-snug">
              Handmade seed-paper boxes ready for thoughtful gifting.
            </p>
          </div>
        </div>
      </section>

      {/* Patron Stories */}
      <section className="max-w-5xl mx-auto w-full px-margin-mobile pt-space-lg pb-space-md flex flex-col gap-space-md">
        <div className="flex flex-col text-center items-center">
          <div className="flex items-center gap-1 text-tertiary mb-1">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="material-symbols-outlined text-[16px] filled">
                star
              </span>
            ))}
          </div>
          <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
            Patron Stories
          </h2>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            Over 1,200+ delighted botanical wearers
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
          {PATRON_REVIEWS.map((rev) => (
            <div
              key={rev.name}
              className={`p-space-md rounded-xl ${rev.cardClass} flex flex-col justify-between gap-3 shadow-sm`}
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-10 h-10 rounded-full ${rev.avatarClass} flex items-center justify-center font-bold text-sm`}
                    >
                      {rev.initials}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-label-caps text-label-caps font-semibold text-on-surface">
                        {rev.name}
                      </span>
                      <span className="font-label-micro text-label-micro text-on-surface-variant">
                        {rev.location}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center text-tertiary">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-[16px] filled">
                        star
                      </span>
                    ))}
                  </div>
                </div>
                <p className="font-body-md text-body-md text-on-surface leading-relaxed">
                  {rev.quote}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('product', rev.productId)}
                className="flex items-center gap-2 pt-1 text-left hover:opacity-80 transition-opacity"
              >
                <span className="font-label-micro text-label-micro text-primary uppercase tracking-widest font-semibold">
                  Purchased:
                </span>
                <span className="font-label-micro text-label-micro text-on-surface-variant underline decoration-primary/40">
                  {rev.purchased}
                </span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="max-w-5xl mx-auto w-full px-margin-mobile py-space-md">
        <div className="p-space-lg rounded-xl bg-surface-container-high/60 flex flex-col items-center text-center gap-space-xs shadow-sm">
          <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-1">
            <span className="material-symbols-outlined text-[22px]">mark_email_read</span>
          </div>
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Stay Connected with Nature
          </h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant max-w-[320px]">
            Discover new collections, seasonal harvests, exclusive offers, and handmade stories from our studio.
          </p>
          <form
            onSubmit={handleSubscribe}
            className="w-full max-w-md flex flex-col gap-2.5 mt-space-sm"
          >
            <div className="relative w-full">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full py-3.5 pl-4 pr-10 rounded-full bg-surface text-on-surface font-body-sm text-body-sm placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-1 focus:ring-primary shadow-sm"
              />
              <span className="material-symbols-outlined absolute right-3.5 top-3.5 text-on-surface-variant text-[20px]">
                mail
              </span>
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-inverse-surface text-inverse-on-surface font-label-caps text-label-caps uppercase tracking-widest shadow-md hover:bg-primary transition-all"
            >
              Subscribe
            </button>
          </form>
          {subscribed && (
            <p className="font-label-micro text-label-micro text-secondary font-semibold mt-2">
              Welcome to the atelier journal ♥ Check your inbox.
            </p>
          )}
        </div>
      </section>

      {/* Social & Community Connection */}
      <section className="max-w-5xl mx-auto w-full px-margin-mobile pt-space-xs pb-space-lg flex flex-col items-center gap-space-sm">
        <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-on-surface-variant">
          Follow the Atelier
        </span>
        <div className="flex items-center gap-space-md text-on-surface">
          <a
            aria-label="Instagram"
            href="https://instagram.com"
            rel="noopener noreferrer"
            target="_blank"
            className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary-container transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">photo_camera</span>
          </a>
          <a
            aria-label="Pinterest"
            href="https://pinterest.com"
            rel="noopener noreferrer"
            target="_blank"
            className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary-container transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">push_pin</span>
          </a>
          <a
            aria-label="Facebook"
            href="https://facebook.com"
            rel="noopener noreferrer"
            target="_blank"
            className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary-container transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">share</span>
          </a>
        </div>
      </section>
    </div>
  );
}
