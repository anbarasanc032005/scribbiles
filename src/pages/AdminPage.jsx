import React, { useMemo, useState } from 'react';
import {
  CUSTOM_DESIGN_STYLES,
  FONT_PAIRINGS,
  formatINR,
  THEME_PALETTES,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import Jewel3DViewer from '../components/Jewel3DViewer';

const ORDER_STATUSES = [
  'Confirmed • Atelier Curing Check',
  'Artisan Polishing',
  'Seed-Paper Boxed',
  'In Transit • BlueDart Insured',
  'Delivered • Insured Courier',
];

const BESPOKE_STATUSES = [
  'Consultation Scheduled',
  'Pressing Botanicals',
  'Resin Curing (72h)',
  'Dispatched',
];

const IMAGE_PRESETS = [
  { label: 'Dewdrop Pendant', url: '/images/petal-dewdrop-pendant.jpg' },
  { label: 'Illusion Bib Necklace', url: '/images/hero-bib-necklace.png' },
  { label: 'Cascade Necklace', url: '/images/cascade-necklace.png' },
  { label: 'Azure Earrings', url: '/images/azure-chandelier.png' },
  { label: 'Meadow Bangle', url: '/images/meadow-whisper-bangle.jpg' },
  { label: 'Hydrangea Cuff', url: '/images/hydrangea-mist-cuff.jpg' },
  { label: 'Solaris Ring', url: '/images/ring-1-solaris.jpg' },
  { label: 'Forget-Me-Not Ring', url: '/images/ring-2-forgetmenot.jpg' },
  { label: 'Emerald Fern Ring', url: '/images/ring-3-emerald-fern.jpg' },
  { label: 'Amethyst Signet Ring', url: '/images/ring-4-amethyst-rose.jpg' },
  { label: 'Moonstone Bypass Ring', url: '/images/ring-5-moonstone-bypass.jpg' },
  { label: 'Amber Hex Ring', url: '/images/ring-6-amber-hex.jpg' },
  { label: 'Triple Collar', url: '/images/triple-tier-collar.png' },
];

function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 720;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function AdminPage() {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    orders,
    updateOrderStatus,
    promos,
    addPromo,
    togglePromoActive,
    bespokeRequests,
    updateBespokeStatus,
    themePaletteId,
    setThemePaletteId,
    fontPairingId,
    setFontPairingId,
    navigate,
    showToast,
  } = useStore();

  const [tab, setTab] = useState('inventory');
  const [newItem, setNewItem] = useState({
    name: '',
    category: 'necklaces',
    collectionSlug: 'crystalline-dewdrop',
    modelType: 'pendant',
    botanicalTheme: 'forget-me-not',
    designStyle: CUSTOM_DESIGN_STYLES[0],
    price: 2799,
    originalPrice: 3299,
    stock: 5,
    shortDesc: 'Hand-poured botanical droplet in optical resin',
    image: IMAGE_PRESETS[0].url,
    uploadedPreview: '',
  });

  const [newPromo, setNewPromo] = useState({
    code: '',
    type: 'flat',
    value: 300,
    label: 'Atelier Special',
  });

  const stats = useMemo(() => {
    const revenue = orders.reduce((acc, o) => acc + o.total, 0);
    const lowStock = products.filter((p) => (p.stock ?? 5) <= 4).length;
    return {
      revenue,
      orderCount: orders.length,
      catalogCount: products.length,
      lowStock,
      bespokeCount: bespokeRequests.length,
    };
  }, [orders, products, bespokeRequests]);

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file);
      setNewItem((prev) => ({
        ...prev,
        image: dataUrl,
        uploadedPreview: file.name,
      }));
      showToast(`Uploaded ${file.name}`);
    } catch {
      showToast('Could not process image file');
    }
  };

  const handleCreateJewel = (e) => {
    e.preventDefault();
    if (!newItem.name.trim()) return;
    const id =
      newItem.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') +
      '-' +
      Math.floor(100 + Math.random() * 900);

    const shortCategoryMap = {
      necklaces: 'Necklaces',
      earrings: 'Earrings',
      bracelets: 'Bracelets',
      rings: 'Rings',
    };

    addProduct({
      id,
      name: newItem.name.trim(),
      shortCategory: shortCategoryMap[newItem.category] || 'Jewellery',
      category: newItem.category,
      collectionSlug: newItem.collectionSlug,
      collectionTag: newItem.designStyle,
      designStyle: newItem.designStyle,
      modelType: newItem.modelType,
      botanicalTheme: newItem.botanicalTheme,
      badge: 'New Drop',
      badgeTone: 'secondary',
      price: Number(newItem.price) || 2499,
      originalPrice: Number(newItem.originalPrice) || Number(newItem.price) + 500,
      stock: Number(newItem.stock) || 5,
      rating: 5.0,
      reviewsCount: 1,
      botanicals: ['Forget-Me-Nots', '24K Gold Flakes'],
      isNew: true,
      isBestseller: false,
      batchLabel: `Only ${Number(newItem.stock) || 5} left in Batch #28`,
      shortDesc: newItem.shortDesc.trim() || 'Handcrafted artisanal botanical piece',
      description: `${newItem.shortDesc.trim()}. Crafted in ${newItem.designStyle} style using optical UV-stable crystal resin and customizable by patron.`,
      images: [newItem.image, '/images/atelier-gift-box.png'],
      finishes: [
        { id: '18k-gold', label: '18K Gold', fullLabel: '18K Gold Plated', swatchClass: 'bg-tertiary-fixed' },
        { id: 'rose-gold', label: 'Rose Gold', fullLabel: 'Rose Gold', swatchClass: 'bg-primary-container' },
        { id: 'silver-925', label: 'Silver 925', fullLabel: 'Sterling Silver 925', swatchClass: 'bg-surface-dim' },
        { id: 'black-rhodium', label: 'Rhodium', fullLabel: 'Black Rhodium', swatchClass: 'bg-[#3b4148]' },
      ],
      lengths: [
        { id: '16', label: '16" Choker', shortLabel: '16" (Choker)', fullLabel: '16 inches' },
        { id: '18', label: '18" Standard', shortLabel: '18" (Standard)', fullLabel: '18 inches' },
        { id: '20', label: '20" Layering', shortLabel: '20" (Long)', fullLabel: '20 inches' },
      ],
    });

    setNewItem({
      ...newItem,
      name: '',
      uploadedPreview: '',
    });
  };

  const handleCreatePromo = (e) => {
    e.preventDefault();
    const code = newPromo.code.trim().toUpperCase();
    if (!code) return;
    addPromo({
      code,
      type: newPromo.type,
      value: Number(newPromo.value) || 10,
      active: true,
      label: newPromo.label || code,
    });
    setNewPromo({ code: '', type: 'flat', value: 300, label: 'Atelier Special' });
  };

  return (
    <div className="max-w-5xl mx-auto px-margin-mobile pt-space-md pb-space-lg flex flex-col gap-space-md">
      {/* Header */}
      <section className="flex items-start justify-between flex-wrap gap-3">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-space-xs text-primary">
            <span className="material-symbols-outlined text-[16px]">admin_panel_settings</span>
            <span className="font-label-caps text-label-caps uppercase tracking-[0.2em]">
              SCRIBBILES Studio Operations
            </span>
          </div>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
            Atelier Admin Portal
          </h1>
        </div>
        <button
          type="button"
          onClick={() => navigate('home')}
          className="px-4 py-2 rounded-full bg-surface-container-high text-on-surface font-label-caps text-label-caps uppercase tracking-wider flex items-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[16px]">storefront</span>
          <span>Preview Home</span>
        </button>
      </section>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {[
          { id: 'inventory', label: `Add & Manage Jewels (${products.length})`, icon: 'diamond' },
          { id: 'overview', label: 'Overview', icon: 'analytics' },
          { id: 'orders', label: `Orders (${orders.length})`, icon: 'local_shipping' },
          { id: 'theme', label: 'Fonts & Colours', icon: 'palette' },
          { id: 'promos', label: 'Promos & Bespoke', icon: 'sell' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-full font-label-caps text-label-caps uppercase tracking-wider flex items-center gap-1.5 shrink-0 transition-all ${
              tab === t.id
                ? 'bg-inverse-surface text-inverse-on-surface shadow-sm'
                : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">{t.icon}</span>
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {tab === 'overview' && (
        <div className="flex flex-col gap-space-md">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-mobile md:gap-space-md">
            <div className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-1">
              <span className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                Atelier Revenue
              </span>
              <span className="font-price-lg text-price-lg text-primary font-semibold">
                {formatINR(stats.revenue)}
              </span>
            </div>
            <div className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-1">
              <span className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                Active Orders
              </span>
              <span className="font-price-lg text-price-lg text-on-surface font-semibold">
                {stats.orderCount}
              </span>
            </div>
            <div className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-1">
              <span className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                3D Catalog Pieces
              </span>
              <span className="font-price-lg text-price-lg text-secondary font-semibold">
                {stats.catalogCount}
              </span>
            </div>
            <div className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-1">
              <span className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                Low Stock Batches
              </span>
              <span className="font-price-lg text-price-lg text-tertiary font-semibold">
                {stats.lowStock}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
            <div className="p-space-md rounded-xl bg-surface-container flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="font-title-editorial text-title-editorial text-on-surface">
                  Recent Patron Orders
                </h2>
                <button
                  type="button"
                  onClick={() => setTab('orders')}
                  className="font-label-micro text-label-micro uppercase text-primary"
                >
                  Manage All
                </button>
              </div>
              {orders.slice(0, 3).map((o) => (
                <div
                  key={o.id}
                  className="p-3 rounded-lg bg-surface flex items-center justify-between gap-2"
                >
                  <div className="flex flex-col min-w-0">
                    <span className="font-body-md text-body-md font-medium text-on-surface">
                      {o.id} • {o.customerName || 'Patron'}
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                      {o.status}
                    </span>
                  </div>
                  <span className="font-body-md text-body-md font-semibold text-primary shrink-0">
                    {formatINR(o.total)}
                  </span>
                </div>
              ))}
            </div>

            <div className="p-space-md rounded-xl bg-surface-container flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="font-title-editorial text-title-editorial text-on-surface">
                  Bespoke Commissions ({stats.bespokeCount})
                </h2>
                <button
                  type="button"
                  onClick={() => setTab('promos')}
                  className="font-label-micro text-label-micro uppercase text-primary"
                >
                  View Queue
                </button>
              </div>
              {bespokeRequests.slice(0, 3).map((b) => (
                <div
                  key={b.id}
                  className="p-3 rounded-lg bg-surface flex items-center justify-between gap-2"
                >
                  <div className="flex flex-col min-w-0">
                    <span className="font-body-md text-body-md font-medium text-on-surface">
                      {b.id} • {b.customerName}
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                      {b.jewelType} ({b.finish})
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-micro text-[10px] uppercase shrink-0">
                    {b.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Inventory & Add Product with Image Upload */}
      {tab === 'inventory' && (
        <div className="flex flex-col gap-space-lg">
          <div className="p-space-md rounded-xl bg-surface-container-low shadow-sm md:grid md:grid-cols-12 md:gap-space-md flex flex-col gap-space-md">
            <div className="md:col-span-5 flex flex-col gap-3">
              <Jewel3DViewer
                modelType={newItem.modelType}
                botanicalTheme={newItem.botanicalTheme}
                heightClass="h-[250px] md:h-[280px]"
                showControls={false}
              />
              <div className="p-3 rounded-lg bg-surface flex items-center gap-3 border border-outline-variant/40">
                <img
                  src={newItem.image}
                  alt="Uploaded preview"
                  className="w-14 h-16 rounded-lg object-cover bg-surface-container shrink-0"
                />
                <div className="flex flex-col min-w-0">
                  <span className="font-label-micro text-label-micro uppercase text-primary">
                    Product Photo Preview
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                    {newItem.uploadedPreview || 'Using studio preset image'}
                  </span>
                </div>
              </div>
            </div>

            <form onSubmit={handleCreateJewel} className="md:col-span-7 flex flex-col gap-3">
              <span className="font-title-editorial text-title-editorial text-on-surface">
                Add New Product Item (Name, Rate, Design &amp; Photo Upload)
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="flex flex-col gap-1">
                  <label className="font-label-micro text-[10px] uppercase text-on-surface-variant">
                    Item Name
                  </label>
                  <input
                    type="text"
                    required
                    value={newItem.name}
                    onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                    placeholder="e.g. Moonlit Orchid Pendant"
                    className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="font-label-micro text-[10px] uppercase text-on-surface-variant">
                    Rate (₹ INR)
                  </label>
                  <input
                    type="number"
                    required
                    min={100}
                    value={newItem.price}
                    onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                    placeholder="2799"
                    className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="font-label-micro text-[10px] uppercase text-on-surface-variant">
                    Category
                  </label>
                  <select
                    value={newItem.category}
                    onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                    className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="necklaces">Necklaces</option>
                    <option value="earrings">Earrings</option>
                    <option value="bracelets">Bracelets</option>
                    <option value="rings">Rings</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="font-label-micro text-[10px] uppercase text-on-surface-variant">
                    Design Style
                  </label>
                  <select
                    value={newItem.designStyle}
                    onChange={(e) => setNewItem({ ...newItem, designStyle: e.target.value })}
                    className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    {CUSTOM_DESIGN_STYLES.map((style) => (
                      <option key={style} value={style}>
                        {style}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="font-label-micro text-[10px] uppercase text-on-surface-variant">
                    3D Model Silhouette
                  </label>
                    <select
                      value={newItem.modelType}
                      onChange={(e) => setNewItem({ ...newItem, modelType: e.target.value })}
                      className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                    >
                      <option value="pendant">3D: Celestial Pendant</option>
                      <option value="necklace">3D: Waterfall Collar</option>
                      <option value="earrings">3D: Halo Chandeliers</option>
                      <option value="ring-cathedral">3D: Cathedral Dome Ring</option>
                      <option value="ring-halo">3D: Pavé Floral Halo Ring</option>
                      <option value="ring-fern">3D: Emerald Baguette Ring</option>
                      <option value="ring-signet">3D: Cushion Signet Ring</option>
                      <option value="ring-bypass">3D: Twin-Band Bypass Ring</option>
                      <option value="ring-hex">3D: Honeycomb Hex Ring</option>
                      <option value="bangle">3D: Mobius Cuff</option>
                    </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="font-label-micro text-[10px] uppercase text-on-surface-variant">
                    Default Resin Colour
                  </label>
                  <select
                    value={newItem.botanicalTheme}
                    onChange={(e) => setNewItem({ ...newItem, botanicalTheme: e.target.value })}
                    className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="forget-me-not">Sapphire Dew</option>
                    <option value="wild-fern">Imperial Emerald</option>
                    <option value="calendula-gold">24K Sunlit Amber</option>
                    <option value="hydrangea-azure">Royal Amethyst</option>
                    <option value="babys-breath">Moonstone Pearl</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-label-micro text-[10px] uppercase text-on-surface-variant">
                  Design Notes / Description
                </label>
                <input
                  type="text"
                  value={newItem.shortDesc}
                  onChange={(e) => setNewItem({ ...newItem, shortDesc: e.target.value })}
                  placeholder="Describe craftsmanship, botanicals, and cut"
                  className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-end">
                <div className="flex flex-col gap-1">
                  <label className="font-label-micro text-[10px] uppercase text-on-surface-variant">
                    Upload Product Image
                  </label>
                  <label className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest border border-dashed border-primary/50 text-body-sm text-primary font-medium flex items-center justify-center gap-2 cursor-pointer hover:bg-primary-container/30 transition-colors">
                    <span className="material-symbols-outlined text-[18px]">upload_file</span>
                    <span>Choose Photo File</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="sr-only"
                    />
                  </label>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="font-label-micro text-[10px] uppercase text-on-surface-variant">
                    Or Preset Photo
                  </label>
                  <select
                    value={
                      IMAGE_PRESETS.some((i) => i.url === newItem.image)
                        ? newItem.image
                        : ''
                    }
                    onChange={(e) =>
                      e.target.value &&
                      setNewItem({ ...newItem, image: e.target.value, uploadedPreview: '' })
                    }
                    className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="">Custom Uploaded Image</option>
                    {IMAGE_PRESETS.map((img) => (
                      <option key={img.url} value={img.url}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="mt-1 py-3 px-6 rounded-full bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-widest shadow-sm hover:bg-on-primary-container transition-all"
              >
                + Publish Jewel to Storefront
              </button>
            </form>
          </div>

          {/* Existing Catalog */}
          <div className="flex flex-col gap-2.5">
            {products.map((p) => (
              <div
                key={p.id}
                className="p-3 rounded-xl bg-surface-container-low flex flex-wrap items-center justify-between gap-3 shadow-sm"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-12 h-14 rounded-lg object-cover bg-surface-container shrink-0"
                  />
                  <div className="flex flex-col min-w-0">
                    <button
                      type="button"
                      onClick={() => navigate('product', p.id)}
                      className="font-title-editorial text-[16px] text-on-surface truncate text-left hover:text-primary"
                    >
                      {p.name}
                    </button>
                    <span className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                      {p.shortCategory} • {p.designStyle || p.collectionTag} • 3D: {p.modelType}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => updateProduct(p.id, { price: Math.max(999, p.price - 100) })}
                    className="px-2.5 py-1 rounded-full bg-surface-container text-body-sm font-medium"
                  >
                    -₹100
                  </button>
                  <span className="font-price-lg text-[17px] text-primary font-semibold min-w-[70px] text-center">
                    {formatINR(p.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateProduct(p.id, { price: p.price + 100 })}
                    className="px-2.5 py-1 rounded-full bg-surface-container text-body-sm font-medium"
                  >
                    +₹100
                  </button>
                  <button
                    type="button"
                    onClick={() => updateProduct(p.id, { isBestseller: !p.isBestseller })}
                    className={`px-3 py-1 rounded-full font-label-micro text-[10px] uppercase ${
                      p.isBestseller
                        ? 'bg-secondary text-on-secondary'
                        : 'bg-surface-container text-on-surface-variant'
                    }`}
                  >
                    {p.isBestseller ? 'Bestseller' : 'Standard'}
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${p.name}`}
                    onClick={() => deleteProduct(p.id)}
                    className="w-8 h-8 rounded-full bg-error-container/60 text-error flex items-center justify-center hover:bg-error hover:text-on-error transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]">delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Storefront Theme & Fonts Tab */}
      {tab === 'theme' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
          <div className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-3">
            <h2 className="font-title-editorial text-title-editorial text-on-surface">
              Storefront Colour Palettes
            </h2>
            <div className="flex flex-col gap-2">
              {THEME_PALETTES.map((pal) => {
                const active = themePaletteId === pal.id;
                return (
                  <button
                    key={pal.id}
                    type="button"
                    onClick={() => {
                      setThemePaletteId(pal.id);
                      showToast(`Applied ${pal.name}`);
                    }}
                    className={`p-3 rounded-DEFAULT flex items-center justify-between transition-all ${
                      active
                        ? 'bg-surface-container-lowest ring-2 ring-primary shadow-sm'
                        : 'bg-surface-container/60 hover:bg-surface-container'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-1.5">
                        <span
                          className="w-6 h-6 rounded-full border border-white shadow-sm"
                          style={{ backgroundColor: pal.swatch }}
                        />
                        <span
                          className="w-6 h-6 rounded-full border border-white shadow-sm"
                          style={{ backgroundColor: pal.accentSwatch }}
                        />
                      </div>
                      <span className="font-body-md font-medium text-on-surface">{pal.name}</span>
                    </div>
                    {active && (
                      <span className="material-symbols-outlined text-primary text-[20px]">
                        check_circle
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-3">
            <h2 className="font-title-editorial text-title-editorial text-on-surface">
              Editorial Font Pairings
            </h2>
            <div className="flex flex-col gap-2">
              {FONT_PAIRINGS.map((fp) => {
                const active = fontPairingId === fp.id;
                return (
                  <button
                    key={fp.id}
                    type="button"
                    onClick={() => {
                      setFontPairingId(fp.id);
                      showToast(`Applied ${fp.name}`);
                    }}
                    className={`p-3.5 rounded-DEFAULT flex items-center justify-between text-left transition-all ${
                      active
                        ? 'bg-surface-container-lowest ring-2 ring-primary shadow-sm'
                        : 'bg-surface-container/60 hover:bg-surface-container'
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className="font-body-md font-semibold text-on-surface">{fp.name}</span>
                      <span className="font-label-micro text-[10px] uppercase text-primary">
                        {fp.tag}
                      </span>
                    </div>
                    {active && (
                      <span className="material-symbols-outlined text-primary text-[20px]">
                        check_circle
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Orders Tab */}
      {tab === 'orders' && (
        <div className="flex flex-col gap-3">
          {orders.map((o) => (
            <div
              key={o.id}
              className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-3"
            >
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <span className="font-title-editorial text-title-editorial text-on-surface">
                    {o.id} — {o.customerName || 'Patron'}
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {o.date} • {o.paymentMethod} • {o.address}
                  </p>
                </div>
                <span className="font-price-lg text-[20px] text-primary font-semibold">
                  {formatINR(o.total)}
                </span>
              </div>

              <div className="flex items-center justify-between flex-wrap gap-2 pt-2 border-t border-outline-variant/25">
                <span className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                  Fulfillment Status
                </span>
                <select
                  value={o.status}
                  onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                  className="px-3.5 py-2 rounded-full bg-surface-container-lowest text-body-sm text-on-surface font-medium focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  {ORDER_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Promos & Bespoke Tab */}
      {tab === 'promos' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
          <div className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-3">
            <h2 className="font-title-editorial text-title-editorial text-on-surface">
              Privilege Promo Codes
            </h2>
            <form onSubmit={handleCreatePromo} className="flex flex-col gap-2">
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  required
                  value={newPromo.code}
                  onChange={(e) => setNewPromo({ ...newPromo, code: e.target.value })}
                  placeholder="CODE"
                  className="px-3 py-2 rounded-DEFAULT bg-surface-container-lowest text-body-sm uppercase"
                />
                <select
                  value={newPromo.type}
                  onChange={(e) => setNewPromo({ ...newPromo, type: e.target.value })}
                  className="px-3 py-2 rounded-DEFAULT bg-surface-container-lowest text-body-sm"
                >
                  <option value="flat">Flat ₹</option>
                  <option value="percent">% Off</option>
                </select>
                <input
                  type="number"
                  min={1}
                  value={newPromo.value}
                  onChange={(e) => setNewPromo({ ...newPromo, value: e.target.value })}
                  className="px-3 py-2 rounded-DEFAULT bg-surface-container-lowest text-body-sm"
                />
              </div>
              <button
                type="submit"
                className="py-2.5 rounded-full bg-primary text-on-primary font-label-caps text-label-caps uppercase"
              >
                Create Privilege Code
              </button>
            </form>

            <div className="flex flex-col gap-2 pt-2">
              {promos.map((p) => (
                <div
                  key={p.code}
                  className="p-3 rounded-lg bg-surface flex items-center justify-between"
                >
                  <div>
                    <span className="font-title-editorial text-[16px] text-on-surface">
                      {p.code}
                    </span>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {p.type === 'flat' ? `${formatINR(p.value)} off` : `${p.value}% off`} •{' '}
                      {p.label}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => togglePromoActive(p.code)}
                    className={`px-3 py-1 rounded-full font-label-micro text-[10px] uppercase ${
                      p.active
                        ? 'bg-secondary text-on-secondary'
                        : 'bg-surface-container-high text-on-surface-variant'
                    }`}
                  >
                    {p.active ? 'Active' : 'Paused'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-3">
            <h2 className="font-title-editorial text-title-editorial text-on-surface">
              Bespoke Floral Commissions
            </h2>
            {bespokeRequests.map((b) => (
              <div key={b.id} className="p-3 rounded-lg bg-surface flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-body-md font-semibold text-on-surface">
                    {b.id} • {b.customerName}
                  </span>
                  <span className="font-label-micro text-on-surface-variant">
                    {b.createdAt}
                  </span>
                </div>
                <p className="font-body-sm text-on-surface-variant">{b.botanicalNotes}</p>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label-micro uppercase text-primary">
                    {b.jewelType} • {b.finish}
                  </span>
                  <select
                    value={b.status}
                    onChange={(e) => updateBespokeStatus(b.id, e.target.value)}
                    className="px-2.5 py-1 rounded-full bg-surface-container text-[11px] font-medium"
                  >
                    {BESPOKE_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
