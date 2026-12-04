import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BOTANICAL_CHIPS, formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function ShopPage() {
  const { products, route, navigate, showToast } = useStore();
  const searchInputRef = useRef(null);

  const CATEGORY_PILLS = useMemo(
    () => [
      { id: 'all', label: `All Pieces (${products.length})` },
      { id: 'necklaces', label: `Necklaces & Chains (${products.filter((p) => p.category === 'necklaces').length})` },
      { id: 'earrings', label: `Dewdrop Earrings (${products.filter((p) => p.category === 'earrings').length})` },
      { id: 'bracelets', label: `Resin Bracelets (${products.filter((p) => p.category === 'bracelets').length})` },
      { id: 'rings', label: `Resin Rings (${products.filter((p) => p.category === 'rings').length})` },
      { id: 'new', label: 'New Arrivals' },
      { id: 'bestsellers', label: 'Best Sellers' },
    ],
    [products]
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [viewMode, setViewMode] = useState('grid');
  const [filterOpen, setFilterOpen] = useState(false);

  const [draftMaxPrice, setDraftMaxPrice] = useState(6000);
  const [draftBotanicals, setDraftBotanicals] = useState([]);
  const [appliedMaxPrice, setAppliedMaxPrice] = useState(6000);
  const [appliedBotanicals, setAppliedBotanicals] = useState([]);
  const [visibleLimit, setVisibleLimit] = useState(12);

  useEffect(() => {
    if (route.param === 'search') {
      setSelectedCategory('all');
      window.setTimeout(() => searchInputRef.current?.focus(), 120);
    } else if (route.param && CATEGORY_PILLS.some((c) => c.id === route.param)) {
      setSelectedCategory(route.param);
    }
  }, [route.param, CATEGORY_PILLS]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory === 'new') {
      list = list.filter((p) => p.isNew);
    } else if (selectedCategory === 'bestsellers') {
      list = list.filter((p) => p.isBestseller);
    } else if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q) ||
          p.collectionTag.toLowerCase().includes(q) ||
          p.botanicals.some((b) => b.toLowerCase().includes(q))
      );
    }

    list = list.filter((p) => p.price <= appliedMaxPrice);

    if (appliedBotanicals.length > 0) {
      list = list.filter((p) =>
        appliedBotanicals.some((b) => p.botanicals.includes(b))
      );
    }

    if (sortBy === 'low-high') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'high-low') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    } else {
      list.sort((a, b) => b.reviewsCount - a.reviewsCount);
    }

    return list;
  }, [products, selectedCategory, searchQuery, appliedMaxPrice, appliedBotanicals, sortBy]);

  const shownProducts = filteredProducts.slice(0, visibleLimit);
  const progressPct = filteredProducts.length
    ? Math.min(100, Math.round((shownProducts.length / filteredProducts.length) * 100))
    : 0;

  const toggleDraftBotanical = (chip) => {
    setDraftBotanicals((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip]
    );
  };

  const resetFilters = () => {
    setDraftMaxPrice(6000);
    setDraftBotanicals([]);
    setAppliedMaxPrice(6000);
    setAppliedBotanicals([]);
    setSelectedCategory('all');
    setSearchQuery('');
    setFilterOpen(false);
    showToast('Filters reset to full harvest');
  };

  const applyFilters = () => {
    setAppliedMaxPrice(draftMaxPrice);
    setAppliedBotanicals(draftBotanicals);
    setFilterOpen(false);
    showToast('Filters applied to harvest');
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col w-full">
      {/* Editorial Page Intro */}
      <section className="px-margin-mobile pt-space-md pb-space-sm flex items-end justify-between flex-wrap gap-3">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-space-xs text-primary">
            <span className="material-symbols-outlined text-[16px]">eco</span>
            <span className="font-label-caps text-label-caps uppercase tracking-[0.2em]">
              Seasonal Harvest • 2026
            </span>
          </div>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface tracking-tight font-normal">
            The Botanical Collection
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant font-light max-w-md leading-relaxed">
            Every drop hand-poured with real botanicals, sun-cured into eternal crystalline glass.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('studio3d')}
          className="px-4 py-2 rounded-full bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-wider flex items-center gap-1.5 shadow-sm"
        >
          <span className="material-symbols-outlined text-[16px]">view_in_ar</span>
          <span>3D Studio</span>
        </button>
      </section>

      {/* Interactive Search Field */}
      <section className="px-margin-mobile py-space-xs">
        <div className="relative flex items-center bg-surface-container-high/70 backdrop-blur-md rounded-full shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)] px-space-md py-2.5 transition-all focus-within:bg-surface-container-lowest focus-within:shadow-[0_4px_16px_rgba(114,91,56,0.1)]">
          <span className="material-symbols-outlined text-primary text-[20px] mr-space-xs">
            search
          </span>
          <input
            ref={searchInputRef}
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search necklaces, bangles, rings, botanicals..."
            className="bg-transparent font-body-sm text-body-sm text-on-surface placeholder:text-on-surface-variant/60 w-full focus:outline-none"
          />
          {searchQuery && (
            <button
              aria-label="Clear search query"
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-on-surface-variant hover:text-primary transition-colors focus:outline-none ml-1 p-0.5"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          )}
        </div>
      </section>

      {/* Horizontal Scrolling Category Filter Pills */}
      <section className="py-space-sm pl-margin-mobile overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-2 pr-margin-mobile w-max">
          {CATEGORY_PILLS.map((pill) => {
            const active = selectedCategory === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(pill.id);
                  setVisibleLimit(6);
                }}
                className={`px-4 py-2 rounded-full font-label-caps text-label-caps uppercase tracking-wider transition-all ${
                  active
                    ? 'bg-inverse-surface text-inverse-on-surface shadow-sm'
                    : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Filter & Sort Control Bar */}
      <section className="px-margin-mobile py-space-xs flex items-center justify-between gap-space-sm flex-wrap">
        <button
          type="button"
          onClick={() => setFilterOpen(true)}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-container-low text-on-surface font-label-caps text-label-caps uppercase tracking-wider shadow-sm hover:bg-surface-container transition-all"
        >
          <span className="material-symbols-outlined text-[17px] text-primary">tune</span>
          <span>
            Filter • Up to {formatINR(appliedMaxPrice)}
            {appliedBotanicals.length > 0 ? ` (${appliedBotanicals.length})` : ''}
          </span>
        </button>

        <div className="flex items-center gap-space-xs">
          <div className="relative inline-block">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none bg-surface-container-low pl-3 pr-8 py-2 rounded-full font-label-caps text-label-caps uppercase tracking-wider text-on-surface focus:outline-none focus:bg-surface-container shadow-sm cursor-pointer"
            >
              <option value="popular">Most Popular</option>
              <option value="newest">Newest First</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
            </select>
            <span className="material-symbols-outlined text-[16px] text-on-surface-variant absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
              expand_more
            </span>
          </div>

          <div className="flex items-center p-0.5 rounded-full bg-surface-container-high shadow-inner">
            <button
              aria-label="Grid view"
              type="button"
              onClick={() => setViewMode('grid')}
              className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                viewMode === 'grid'
                  ? 'bg-surface text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[17px]">grid_view</span>
            </button>
            <button
              aria-label="Editorial list view"
              type="button"
              onClick={() => setViewMode('list')}
              className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                viewMode === 'list'
                  ? 'bg-surface text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[17px]">view_agenda</span>
            </button>
          </div>
        </div>
      </section>

      {/* Product Listing Grid */}
      {shownProducts.length > 0 ? (
        <section
          className={`px-margin-mobile pt-space-sm pb-space-lg grid gap-gutter-mobile md:gap-space-md transition-all ${
            viewMode === 'list' ? 'grid-cols-1' : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
          }`}
        >
          {shownProducts.map((product) => (
            <ProductCard key={product.id} product={product} viewMode={viewMode} />
          ))}
        </section>
      ) : (
        <section className="px-margin-mobile py-space-xl text-center flex flex-col items-center gap-3">
          <span className="material-symbols-outlined text-primary text-[40px]">spa</span>
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            No matching botanical pieces
          </h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xs">
            Try clearing your search or broadening your price and botanical inclusion filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-2 px-6 py-2.5 rounded-full bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-wider shadow-sm"
          >
            Reset All Filters
          </button>
        </section>
      )}

      {/* Small Batch Provenance & Delivery Trust Banner */}
      <section className="px-margin-mobile my-space-sm">
        <div className="p-space-md rounded-xl bg-surface-container flex items-center gap-space-sm shadow-[0_2px_12px_rgba(114,91,56,0.05)]">
          <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-primary flex-shrink-0 shadow-sm">
            <span className="material-symbols-outlined text-[20px]">handyman</span>
          </div>
          <div className="flex flex-col">
            <span className="font-label-caps text-label-caps uppercase tracking-wider text-on-surface font-semibold">
              Handcrafted In Small Batches
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant leading-snug">
              Insured PAN India delivery in 5–7 business days in bespoke linen cases.
            </span>
          </div>
        </div>
      </section>

      {/* Pagination / Load More */}
      {filteredProducts.length > 0 && (
        <section className="px-margin-mobile pt-space-xs pb-space-lg flex flex-col items-center gap-3">
          <span className="font-label-micro text-label-micro uppercase tracking-[0.16em] text-on-surface-variant">
            Showing {shownProducts.length} of {filteredProducts.length} hand-poured creations
          </span>
          <div className="w-36 h-1 rounded-full bg-surface-container-high overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          {shownProducts.length < filteredProducts.length ? (
            <button
              type="button"
              onClick={() => {
                setVisibleLimit(filteredProducts.length);
                showToast('All artisanal creations loaded');
              }}
              className="mt-1 px-8 py-3 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-caps text-label-caps uppercase tracking-[0.18em] transition-all shadow-sm active:scale-95 flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px] text-primary">spa</span>
              <span>Load More Pieces</span>
            </button>
          ) : (
            <span className="mt-1 px-6 py-2.5 rounded-full bg-surface-container-low text-on-surface-variant font-label-caps text-label-caps uppercase tracking-[0.18em] flex items-center gap-1.5 opacity-80">
              <span className="material-symbols-outlined text-[16px] text-primary">check</span>
              <span>All {filteredProducts.length} Drops Loaded</span>
            </span>
          )}
        </section>
      )}

      {/* Slide-Up Filter Bottom Sheet */}
      <div
        onClick={() => setFilterOpen(false)}
        className={`fixed inset-0 z-50 bg-inverse-surface/40 backdrop-blur-sm transition-opacity duration-300 ${
          filterOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />
      <div
        className={`fixed bottom-0 inset-x-0 z-50 max-w-lg mx-auto bg-surface-container-lowest rounded-t-xl p-space-lg transition-transform duration-300 ease-out shadow-2xl flex flex-col gap-space-md max-h-[85vh] overflow-y-auto ${
          filterOpen ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="w-12 h-1 rounded-full bg-surface-variant self-center mb-1" />
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-title-editorial text-title-editorial text-on-surface">
              Refine Atelier Pieces
            </span>
            <span className="font-label-micro text-label-micro text-primary uppercase tracking-wider">
              Curate by Price &amp; Botanicals
            </span>
          </div>
          <button
            aria-label="Close Filter"
            type="button"
            onClick={() => setFilterOpen(false)}
            className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface focus:outline-none"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <div className="flex flex-col gap-2 pt-space-xs">
          <div className="flex items-center justify-between">
            <span className="font-label-caps text-label-caps uppercase text-on-surface tracking-wider font-semibold">
              Max Price
            </span>
            <span className="font-price-lg text-[18px] text-primary">
              {formatINR(draftMaxPrice)}
            </span>
          </div>
          <input
            type="range"
            min="1500"
            max="6000"
            step="100"
            value={draftMaxPrice}
            onChange={(e) => setDraftMaxPrice(Number(e.target.value))}
            className="w-full accent-[#725b38] bg-surface-container-high h-1.5 rounded-full cursor-pointer"
          />
          <div className="flex justify-between font-label-micro text-label-micro text-on-surface-variant uppercase">
            <span>₹ 1,500</span>
            <span>₹ 6,000+</span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-label-caps text-label-caps uppercase text-on-surface tracking-wider font-semibold">
            Botanical Inclusions
          </span>
          <div className="flex flex-wrap gap-2">
            {BOTANICAL_CHIPS.map((chip) => {
              const selected = draftBotanicals.includes(chip);
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => toggleDraftBotanical(chip)}
                  className={`px-3 py-1.5 rounded-full font-label-caps text-label-caps uppercase transition-all ${
                    selected
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {chip}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-space-sm pt-space-sm pb-space-xs">
          <button
            type="button"
            onClick={resetFilters}
            className="w-1/2 py-3 rounded-full bg-surface-container text-on-surface font-label-caps text-label-caps uppercase tracking-wider text-center"
          >
            Reset Filters
          </button>
          <button
            type="button"
            onClick={applyFilters}
            className="w-1/2 py-3 rounded-full bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-wider text-center shadow-sm hover:bg-on-primary-container"
          >
            Apply Selection
          </button>
        </div>
      </div>
    </div>
  );
}
