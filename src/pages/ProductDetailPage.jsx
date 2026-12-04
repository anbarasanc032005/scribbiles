import React, { useEffect, useState } from 'react';
import {
  CUSTOM_COLOUR_SWATCHES,
  CUSTOM_DESIGN_STYLES,
  CUSTOM_ENGRAVING_FONTS,
  formatINR,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import Jewel3DViewer from '../components/Jewel3DViewer';

export default function ProductDetailPage() {
  const { products, route, navigate, addToBag, wishlist, toggleWishlist } = useStore();

  const product =
    products.find((p) => p.id === route.param) ||
    products.find((p) => p.id === 'dewdrop-illusion-web-necklace') ||
    products[0];

  const [viewType, setViewType] = useState('photo');
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState(product.finishes[0]);
  const [selectedLength, setSelectedLength] = useState(
    product.lengths[1] || product.lengths[0]
  );
  const [selectedStyle, setSelectedStyle] = useState(
    product.designStyle || CUSTOM_DESIGN_STYLES[0]
  );
  const [selectedColour, setSelectedColour] = useState(
    CUSTOM_COLOUR_SWATCHES.find((c) => c.id === product.botanicalTheme) ||
      CUSTOM_COLOUR_SWATCHES[0]
  );
  const [selectedFont, setSelectedFont] = useState(CUSTOM_ENGRAVING_FONTS[0]);
  const [monogram, setMonogram] = useState('');
  const [qty, setQty] = useState(1);
  const [pincode, setPincode] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState({
    type: 'default',
    text: 'Estimated delivery: 5–7 business days across metro cities',
  });
  const [openAccordions, setOpenAccordions] = useState({ materials: true });

  useEffect(() => {
    setSelectedImageIdx(0);
    setSelectedFinish(product.finishes[0]);
    setSelectedLength(product.lengths[1] || product.lengths[0]);
    setSelectedStyle(product.designStyle || CUSTOM_DESIGN_STYLES[0]);
    setSelectedColour(
      CUSTOM_COLOUR_SWATCHES.find((c) => c.id === product.botanicalTheme) ||
        CUSTOM_COLOUR_SWATCHES[0]
    );
    setQty(1);
  }, [product]);

  const wishlisted = wishlist.includes(product.id);
  const discountPct =
    product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;
  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  const toggleAccordion = (key) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const checkPincode = () => {
    const cleaned = pincode.trim();
    if (/^\d{6}$/.test(cleaned)) {
      setPincodeStatus({
        type: 'verified',
        text: `Verified for ${cleaned}! Insured Express arrival in 3–5 business days.`,
      });
    } else {
      setPincodeStatus({
        type: 'error',
        text: 'Please enter a valid 6-digit Indian postal code.',
      });
    }
  };

  const getCustomOptions = () => ({
    finish: selectedFinish.fullLabel,
    length: selectedLength.fullLabel,
    designStyle: selectedStyle,
    customColour: selectedColour.label,
    engravingFont: selectedFont.label,
    monogram: monogram.trim(),
    qty,
  });

  const handleAddToBag = () => {
    addToBag(product.id, getCustomOptions());
  };

  const handleBuyNow = () => {
    addToBag(product.id, { ...getCustomOptions(), silent: true });
    navigate('checkout');
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col w-full pb-28">
      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className="px-margin-mobile py-space-sm flex items-center gap-space-xs text-body-sm font-body-sm text-outline"
      >
        <button
          type="button"
          onClick={() => navigate('shop')}
          className="hover:text-primary transition-colors"
        >
          Shop
        </button>
        <span className="material-symbols-outlined text-[14px]">chevron_right</span>
        <button
          type="button"
          onClick={() => navigate('shop', product.category)}
          className="hover:text-primary transition-colors"
        >
          {product.shortCategory}
        </button>
        <span className="material-symbols-outlined text-[14px]">chevron_right</span>
        <span className="text-on-surface truncate">{product.name}</span>
      </nav>

      {/* Main Split */}
      <div className="md:grid md:grid-cols-12 md:gap-space-lg md:px-margin-mobile">
        {/* Photo Gallery / 3D Model Viewer */}
        <section className="relative px-margin-mobile md:px-0 md:col-span-6 flex flex-col gap-space-sm">
          <div className="flex items-center justify-between">
            <div className="inline-flex p-1 rounded-full bg-surface-container-high">
              <button
                type="button"
                onClick={() => setViewType('photo')}
                className={`px-3.5 py-1.5 rounded-full font-label-micro text-[10px] uppercase tracking-wider flex items-center gap-1 transition-all ${
                  viewType === 'photo'
                    ? 'bg-surface text-on-surface shadow-sm font-semibold'
                    : 'text-on-surface-variant'
                }`}
              >
                <span className="material-symbols-outlined text-[14px]">photo_library</span>
                <span>Gallery</span>
              </button>
              <button
                type="button"
                onClick={() => setViewType('3d')}
                className={`px-3.5 py-1.5 rounded-full font-label-micro text-[10px] uppercase tracking-wider flex items-center gap-1 transition-all ${
                  viewType === '3d'
                    ? 'bg-primary text-on-primary shadow-sm font-semibold'
                    : 'text-on-surface-variant'
                }`}
              >
                <span className="material-symbols-outlined text-[14px]">view_in_ar</span>
                <span>3D Model</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => navigate('size-guide')}
              className="font-label-micro text-label-micro text-primary uppercase tracking-wider flex items-center gap-1 hover:underline"
            >
              <span className="material-symbols-outlined text-[14px]">straighten</span>
              <span>Size Guide</span>
            </button>
          </div>

          {viewType === '3d' ? (
            <Jewel3DViewer
              modelType={product.modelType || 'pendant'}
              finish={selectedFinish.fullLabel}
              botanicalTheme={selectedColour.id}
              heightClass="h-[340px] sm:h-[420px]"
            />
          ) : (
            <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-surface-container shadow-md">
              <img
                src={product.images[selectedImageIdx] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover transition-opacity duration-300"
              />
              <div className="absolute top-space-md left-space-md bg-secondary text-on-secondary px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm backdrop-blur-md bg-opacity-95">
                <span className="material-symbols-outlined text-[16px] text-tertiary-fixed">
                  eco
                </span>
                <span className="font-label-caps text-label-caps tracking-widest uppercase">
                  100% CRYSTALLINE RESIN
                </span>
              </div>
              <button
                aria-label="Save to Wishlist"
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`absolute top-space-md right-space-md w-10 h-10 rounded-full backdrop-blur-md shadow-sm flex items-center justify-center transition-transform active:scale-95 ${
                  wishlisted
                    ? 'bg-error-container text-error'
                    : 'bg-surface/85 text-on-surface hover:text-primary'
                }`}
              >
                <span className={`material-symbols-outlined text-[20px] ${wishlisted ? 'filled' : ''}`}>
                  favorite
                </span>
              </button>
              <div className="absolute bottom-space-md left-space-md bg-surface-container-highest/90 backdrop-blur-md text-on-surface px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse" />
                <span className="font-label-micro text-label-micro text-on-surface-variant font-medium">
                  {product.batchLabel}
                </span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-4 gap-gutter-mobile">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setViewType('photo');
                  setSelectedImageIdx(idx);
                }}
                className={`aspect-square rounded bg-surface-container-high overflow-hidden shadow-sm transition-all ${
                  selectedImageIdx === idx && viewType === 'photo'
                    ? 'ring-2 ring-primary opacity-100'
                    : 'opacity-75 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  alt={`${product.name} view ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </section>

        {/* Product Info & User Customizer */}
        <div className="md:col-span-6 flex flex-col">
          <section className="px-margin-mobile md:px-0 pt-space-lg md:pt-0 flex flex-col gap-space-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[18px] text-tertiary filled">
                  star
                </span>
                <span className="font-label-caps text-label-caps font-semibold text-on-surface">
                  {product.rating.toFixed(1)}
                </span>
                <span className="font-body-sm text-body-sm text-outline">
                  ({product.reviewsCount} verified reviews)
                </span>
              </div>
              <span className="font-label-caps text-label-caps text-secondary font-medium tracking-wider uppercase">
                Artisan Handcrafted
              </span>
            </div>

            <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-normal leading-tight">
              {product.name}
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              {product.description}
            </p>

            <div className="flex items-baseline gap-space-sm pt-space-xs">
              <span className="font-price-lg text-price-lg text-on-surface font-semibold">
                {formatINR(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <span className="font-body-md text-body-md text-outline line-through">
                  {formatINR(product.originalPrice)}
                </span>
              )}
              {discountPct > 0 && (
                <span className="font-label-caps text-label-caps text-tertiary font-bold px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed">
                  Save {discountPct}%
                </span>
              )}
            </div>
            <span className="font-body-sm text-body-sm text-outline">
              Inclusive of all taxes &amp; complimentary insured shipping
            </span>
          </section>

          {/* User Customization Controls: Design Style, Colour, Font & Finish */}
          <section className="px-margin-mobile md:px-0 pt-space-lg flex flex-col gap-space-md">
            {/* Design Style */}
            <div className="flex flex-col gap-space-xs">
              <div className="flex justify-between items-center">
                <span className="font-label-caps text-label-caps text-on-surface uppercase tracking-wider font-semibold">
                  Design Style
                </span>
                <span className="font-body-sm text-body-sm text-primary font-medium">
                  {selectedStyle}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-space-xs">
                {CUSTOM_DESIGN_STYLES.map((st) => {
                  const active = selectedStyle === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setSelectedStyle(st)}
                      className={`py-2 px-3 rounded bg-surface-container-low font-body-sm text-body-sm text-left transition-all ${
                        active
                          ? 'ring-1 ring-primary font-medium text-on-surface bg-surface-container-lowest'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {st}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Resin & Botanical Colour */}
            <div className="flex flex-col gap-space-xs">
              <div className="flex justify-between items-center">
                <span className="font-label-caps text-label-caps text-on-surface uppercase tracking-wider font-semibold">
                  Botanical Colour
                </span>
                <span className="font-body-sm text-body-sm text-primary font-medium">
                  {selectedColour.label}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {CUSTOM_COLOUR_SWATCHES.map((col) => {
                  const active = selectedColour.id === col.id;
                  return (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() => {
                        setSelectedColour(col);
                        setViewType('3d');
                      }}
                      className={`px-3 py-1.5 rounded-full flex items-center gap-1.5 font-body-sm text-[12px] transition-all ${
                        active
                          ? 'bg-primary text-on-primary shadow-sm'
                          : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-black/15"
                        style={{ backgroundColor: col.hex }}
                      />
                      <span>{col.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Engraving / Tag Font & Monogram */}
            <div className="p-3.5 rounded-xl bg-surface-container-low flex flex-col gap-2.5">
              <div className="flex justify-between items-center">
                <span className="font-label-caps text-label-caps text-on-surface uppercase tracking-wider font-semibold">
                  Customize Font &amp; Engraving Tag
                </span>
                <span className="font-body-sm text-[11px] text-primary font-medium">
                  {selectedFont.label}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {CUSTOM_ENGRAVING_FONTS.map((f) => {
                  const active = selectedFont.id === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSelectedFont(f)}
                      style={{
                        fontFamily: f.cssFamily,
                        fontStyle: f.italic ? 'italic' : 'normal',
                      }}
                      className={`px-3 py-1.5 rounded-full text-[14px] transition-all ${
                        active
                          ? 'bg-inverse-surface text-inverse-on-surface shadow-sm'
                          : 'bg-surface text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
              <input
                type="text"
                maxLength={24}
                value={monogram}
                onChange={(e) => setMonogram(e.target.value)}
                placeholder="Optional: Add name or initials for brass charm tag..."
                className="px-3.5 py-2 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
              />
              {monogram.trim() && (
                <div className="p-2.5 rounded-DEFAULT bg-surface flex items-center justify-between border border-outline-variant/40">
                  <span className="font-label-micro text-[10px] uppercase text-on-surface-variant">
                    Live Font Preview
                  </span>
                  <span
                    className="text-[22px] text-primary"
                    style={{
                      fontFamily: selectedFont.cssFamily,
                      fontStyle: selectedFont.italic ? 'italic' : 'normal',
                    }}
                  >
                    {monogram}
                  </span>
                </div>
              )}
            </div>

            {/* Chain Finish */}
            <div className="flex flex-col gap-space-xs">
              <div className="flex justify-between items-center">
                <span className="font-label-caps text-label-caps text-on-surface uppercase tracking-wider font-semibold">
                  Hardware Finish
                </span>
                <span className="font-body-sm text-body-sm text-primary font-medium">
                  {selectedFinish.fullLabel}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-xs">
                {product.finishes.map((fin) => {
                  const active = selectedFinish.id === fin.id;
                  return (
                    <button
                      key={fin.id}
                      type="button"
                      onClick={() => setSelectedFinish(fin)}
                      className={`flex flex-col items-center justify-center py-2.5 px-2 rounded bg-surface-container-low transition-all ${
                        active
                          ? 'ring-1 ring-primary text-on-surface font-medium'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      <span className={`w-3.5 h-3.5 rounded-full ${fin.swatchClass} shadow-inner mb-1`} />
                      <span className="font-body-sm text-[11px] font-medium">{fin.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Length Guide */}
            <div className="flex flex-col gap-space-xs">
              <div className="flex justify-between items-center">
                <span className="font-label-caps text-label-caps text-on-surface uppercase tracking-wider font-semibold">
                  Size &amp; Length Guide
                </span>
                <span className="font-body-sm text-body-sm text-primary font-medium">
                  {selectedLength.shortLabel}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-space-xs">
                {product.lengths.map((len) => {
                  const active = selectedLength.id === len.id;
                  return (
                    <button
                      key={len.id}
                      type="button"
                      onClick={() => setSelectedLength(len)}
                      className={`py-2 px-1 rounded bg-surface-container-low font-body-sm text-body-sm text-center transition-all ${
                        active
                          ? 'ring-1 ring-primary font-medium text-on-surface'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {len.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Bag Actions */}
            <div className="flex flex-col gap-space-sm pt-space-xs">
              <div className="flex items-center justify-between bg-surface-container-low p-2 rounded-lg">
                <span className="font-label-caps text-label-caps uppercase text-on-surface-variant px-2">
                  Quantity
                </span>
                <div className="flex items-center gap-space-md bg-surface-container px-3 py-1.5 rounded-full shadow-inner">
                  <button
                    aria-label="Decrease quantity"
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-7 h-7 flex items-center justify-center text-on-surface font-semibold hover:text-primary transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">remove</span>
                  </button>
                  <span className="font-body-md text-body-md font-semibold text-on-surface min-w-[16px] text-center">
                    {qty}
                  </span>
                  <button
                    aria-label="Increase quantity"
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    className="w-7 h-7 flex items-center justify-center text-on-surface font-semibold hover:text-primary transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">add</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-space-xs pt-space-xs">
                <button
                  type="button"
                  onClick={handleAddToBag}
                  className="w-full py-3.5 px-4 rounded-full bg-surface-container-highest text-on-surface font-body-md text-body-md font-medium text-center shadow-sm active:scale-95 transition-all flex items-center justify-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[18px]">local_mall</span>
                  <span>Add to Bag</span>
                </button>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="w-full py-3.5 px-4 rounded-full bg-inverse-surface text-inverse-on-surface font-body-md text-body-md font-semibold text-center shadow-md active:scale-95 transition-all flex items-center justify-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[18px] text-tertiary-fixed">
                    lock
                  </span>
                  <span>Buy Now</span>
                </button>
              </div>
            </div>
          </section>

          {/* Pincode & Dispatch Assurance */}
          <section className="px-margin-mobile md:px-0 pt-space-lg">
            <div className="bg-surface-container p-space-md rounded-lg flex flex-col gap-space-md">
              <div className="flex flex-col gap-space-xs">
                <div className="flex items-center gap-2 text-on-surface">
                  <span className="material-symbols-outlined text-primary text-[20px]">
                    local_shipping
                  </span>
                  <span className="font-title-editorial text-title-editorial font-medium">
                    PAN India Delivery &amp; Dispatch
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Enter your 6-digit delivery pincode to check instant arrival estimates:
                </p>
              </div>

              <div className="flex items-center gap-space-xs bg-surface-container-lowest rounded-full px-3 py-1.5 shadow-sm">
                <span className="material-symbols-outlined text-outline text-[18px]">pin_drop</span>
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                  placeholder="e.g. 560001"
                  className="w-full bg-transparent border-0 focus:outline-none font-body-sm text-body-sm text-on-surface placeholder:text-outline-variant"
                />
                <button
                  type="button"
                  onClick={checkPincode}
                  className="bg-primary text-on-primary font-label-caps text-label-caps px-3.5 py-1.5 rounded-full hover:bg-on-primary-container transition-colors"
                >
                  Check
                </button>
              </div>

              <div
                className={`font-body-sm text-body-sm flex items-center gap-1.5 ${
                  pincodeStatus.type === 'error'
                    ? 'text-error font-medium'
                    : pincodeStatus.type === 'verified'
                    ? 'text-primary font-medium'
                    : 'text-secondary'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">
                  {pincodeStatus.type === 'error' ? 'info' : 'verified'}
                </span>
                <span>{pincodeStatus.text}</span>
              </div>

              <div className="bg-surface-container-high p-3 rounded flex items-start gap-2.5">
                <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">
                  featured_seasonal_and_gifts
                </span>
                <div className="flex flex-col">
                  <span className="font-label-caps text-label-caps uppercase font-bold text-on-surface">
                    Bespoke Atelier Packaging
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Complimentary luxury gift box packaging &amp; signed authenticity certificate included.
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Accordions */}
          <section className="px-margin-mobile md:px-0 pt-space-lg flex flex-col gap-space-xs">
            <div className="bg-surface-container-low rounded-lg overflow-hidden">
              <button
                type="button"
                aria-expanded={!!openAccordions.materials}
                onClick={() => toggleAccordion('materials')}
                className="w-full p-space-md flex items-center justify-between text-left focus:outline-none"
              >
                <div className="flex items-center gap-2 text-on-surface">
                  <span className="material-symbols-outlined text-[20px] text-primary">diamond</span>
                  <span className="font-title-editorial text-title-editorial font-medium">
                    Material &amp; Design Details
                  </span>
                </div>
                <span
                  className={`material-symbols-outlined text-outline transition-transform duration-200 ${
                    openAccordions.materials ? 'rotate-180' : ''
                  }`}
                >
                  expand_more
                </span>
              </button>
              {openAccordions.materials && (
                <div className="px-space-md pb-space-md pt-0 text-body-sm font-body-sm text-on-surface-variant flex flex-col gap-2">
                  <p>• High-grade optical UV-stable crystal resin (non-yellowing clarity guarantee).</p>
                  <p>• Selected style: {selectedStyle} • Colour tone: {selectedColour.label}.</p>
                  <p>• Suspended 24K pure gold leaf flecks for subtle shimmer under sunlight.</p>
                  <p>• Hypoallergenic, nickel-free, cadmium-free {selectedFinish.fullLabel} core hardware.</p>
                </div>
              )}
            </div>

            <div className="bg-surface-container-low rounded-lg overflow-hidden">
              <button
                type="button"
                aria-expanded={!!openAccordions.care}
                onClick={() => toggleAccordion('care')}
                className="w-full p-space-md flex items-center justify-between text-left focus:outline-none"
              >
                <div className="flex items-center gap-2 text-on-surface">
                  <span className="material-symbols-outlined text-[20px] text-primary">spa</span>
                  <span className="font-title-editorial text-title-editorial font-medium">
                    Product Care Instructions
                  </span>
                </div>
                <span
                  className={`material-symbols-outlined text-outline transition-transform duration-200 ${
                    openAccordions.care ? 'rotate-180' : ''
                  }`}
                >
                  expand_more
                </span>
              </button>
              {openAccordions.care && (
                <div className="px-space-md pb-space-md pt-0 text-body-sm font-body-sm text-on-surface-variant flex flex-col gap-2">
                  <p>• Avoid exposure to perfumes, strong alcohol-based hand sanitizers, and pool chlorine.</p>
                  <p>• Gently wipe clean using the complimentary microfibre polishing cloth provided.</p>
                  <p>• Store in your soft linen-lined jewel pouch away from continuous high-heat direct sunlight.</p>
                </div>
              )}
            </div>

            <div className="bg-surface-container-low rounded-lg overflow-hidden">
              <button
                type="button"
                aria-expanded={!!openAccordions.shipping}
                onClick={() => toggleAccordion('shipping')}
                className="w-full p-space-md flex items-center justify-between text-left focus:outline-none"
              >
                <div className="flex items-center gap-2 text-on-surface">
                  <span className="material-symbols-outlined text-[20px] text-primary">
                    inventory_2
                  </span>
                  <span className="font-title-editorial text-title-editorial font-medium">
                    Shipping &amp; PAN India Policy
                  </span>
                </div>
                <span
                  className={`material-symbols-outlined text-outline transition-transform duration-200 ${
                    openAccordions.shipping ? 'rotate-180' : ''
                  }`}
                >
                  expand_more
                </span>
              </button>
              {openAccordions.shipping && (
                <div className="px-space-md pb-space-md pt-0 text-body-sm font-body-sm text-on-surface-variant flex flex-col gap-2">
                  <p>• Handcrafted and carefully cured: dispatched within 48 hours from our Mumbai studio.</p>
                  <p>• 100% insured transit across 19,000+ pin codes in India.</p>
                  <p>• Dedicated doorstep tracking link shared via WhatsApp and email on dispatch.</p>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Related Nature-Inspired Products */}
      <section className="pt-space-xl flex flex-col gap-space-md">
        <div className="px-margin-mobile flex items-end justify-between">
          <div>
            <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">
              Complete The Curation
            </span>
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Related Botanical Pieces
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="font-label-caps text-label-caps text-primary hover:underline flex items-center gap-0.5"
          >
            Explore All <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
          </button>
        </div>

        <div className="flex gap-space-md overflow-x-auto px-margin-mobile scroll-smooth no-scrollbar pb-2">
          {related.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate('product', item.id)}
              className="flex-none w-56 flex flex-col gap-space-xs bg-surface-container-low p-space-xs rounded-lg shadow-sm cursor-pointer"
            >
              <div className="relative w-full aspect-square rounded overflow-hidden bg-surface-container">
                <img
                  src={item.images[0]}
                  alt={item.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                {item.badge && (
                  <span className="absolute top-2 left-2 bg-secondary text-on-secondary font-label-micro text-label-micro px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </div>
              <div className="flex flex-col px-1 pt-1">
                <h3 className="font-title-editorial text-title-editorial text-on-surface truncate">
                  {item.name}
                </h3>
                <span className="font-body-sm text-body-sm text-outline truncate">
                  {item.shortDesc}
                </span>
                <div className="flex items-center justify-between pt-2">
                  <span className="font-body-md text-body-md font-semibold text-on-surface">
                    {formatINR(item.price)}
                  </span>
                  <button
                    type="button"
                    aria-label={`Add ${item.name}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      addToBag(item.id);
                    }}
                    className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface hover:bg-primary hover:text-on-primary transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]">add</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sticky Bottom Quick Cart Bar */}
      <div className="fixed bottom-3 left-margin-mobile right-margin-mobile max-w-xl mx-auto z-40 bg-surface/90 backdrop-blur-xl p-2.5 rounded-full shadow-xl flex items-center justify-between ring-1 ring-primary/20">
        <div className="flex flex-col pl-3">
          <span className="font-body-sm text-body-sm text-outline leading-tight">
            Total ({qty} {qty === 1 ? 'piece' : 'pieces'})
          </span>
          <span className="font-price-lg text-price-lg text-on-surface font-semibold">
            {formatINR(product.price * qty)}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate('bag')}
            className="px-4 py-2.5 rounded-full bg-surface-container-high text-on-surface font-label-caps text-label-caps uppercase tracking-wider font-semibold"
          >
            View Bag
          </button>
          <button
            type="button"
            onClick={handleAddToBag}
            className="bg-primary hover:bg-on-primary-container text-on-primary px-5 py-2.5 rounded-full font-label-caps text-label-caps uppercase tracking-wider font-semibold flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
            <span>Add to Bag</span>
          </button>
        </div>
      </div>
    </div>
  );
}
