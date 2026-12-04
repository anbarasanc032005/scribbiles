import React, { useEffect, useState } from 'react';
import {
  CUSTOM_DESIGN_STYLES,
  CUSTOM_ENGRAVING_FONTS,
  FONT_PAIRINGS,
  formatINR,
  THEME_PALETTES,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import Jewel3DViewer from '../components/Jewel3DViewer';

const SILHOUETTES = [
  { id: 'pendant', label: 'Celestial Pendant', icon: 'water_drop', matchId: 'petal-dewdrop-pendant' },
  { id: 'necklace', label: 'Waterfall Collar', icon: 'diamond', matchId: 'dewdrop-illusion-web-necklace' },
  { id: 'earrings', label: 'Halo Chandeliers', icon: 'sparkles', matchId: 'ethereal-dewdrop-dangler' },
  { id: 'bangle', label: 'Mobius Resin Cuff', icon: 'panorama_fish_eye', matchId: 'meadow-whisper-bangle' },
  { id: 'ring-cathedral', label: 'Ring 1: Cathedral Dome', icon: 'radio_button_unchecked', matchId: 'solaris-dried-flora-ring' },
  { id: 'ring-halo', label: 'Ring 2: Milgrain Halo', icon: 'circle', matchId: 'forget-me-not-halo-ring' },
  { id: 'ring-fern', label: 'Ring 3: Oval Cathedral', icon: 'spa', matchId: 'emerald-fern-cathedral-ring' },
  { id: 'ring-signet', label: 'Ring 4: Cushion Signet', icon: 'crop_square', matchId: 'amethyst-rose-signet-ring' },
  { id: 'ring-bypass', label: 'Ring 5: Twin Bypass', icon: 'all_inclusive', matchId: 'moonstone-dewdrop-bypass-ring' },
  { id: 'ring-hex', label: 'Ring 6: Hex Faceted', icon: 'hexagon', matchId: 'amber-honey-hex-ring' },
];

const FINISHES = [
  { id: '18K Gold Plated', label: '18K Gold', swatch: 'bg-[#e6bf67]' },
  { id: 'Rose Gold', label: 'Rose Bronze', swatch: 'bg-[#d99b84]' },
  { id: 'Sterling Silver 925', label: 'Platinum 925', swatch: 'bg-[#e4e8ec]' },
  { id: 'Black Rhodium', label: 'Black Rhodium', swatch: 'bg-[#3b4148]' },
];

const BOTANICALS = [
  { id: 'forget-me-not', label: 'Sapphire Forget-Me-Nots', dot: 'bg-[#6b9fd4]' },
  { id: 'calendula-gold', label: 'Calendula & 24K Amber', dot: 'bg-[#eb9f35]' },
  { id: 'hydrangea-azure', label: 'Amethyst Hydrangea', dot: 'bg-[#a288c9]' },
  { id: 'wild-fern', label: 'Emerald Wild Fern', dot: 'bg-[#3f785c]' },
  { id: 'babys-breath', label: "Moonstone Baby's Breath", dot: 'bg-[#faf7f2]' },
];

export default function Studio3DPage() {
  const {
    route,
    products,
    addToBag,
    navigate,
    themePaletteId,
    setThemePaletteId,
    fontPairingId,
    setFontPairingId,
  } = useStore();
  const [modelType, setModelType] = useState('pendant');
  const [finish, setFinish] = useState('18K Gold Plated');
  const [botanicalTheme, setBotanicalTheme] = useState('forget-me-not');
  const [designStyle, setDesignStyle] = useState(CUSTOM_DESIGN_STYLES[0]);
  const [engravingFont, setEngravingFont] = useState(CUSTOM_ENGRAVING_FONTS[0]);
  const [monogram, setMonogram] = useState('');

  useEffect(() => {
    if (route.param && SILHOUETTES.some((s) => s.id === route.param)) {
      setModelType(route.param);
    }
  }, [route.param]);

  const activeSilhouette = SILHOUETTES.find((s) => s.id === modelType) || SILHOUETTES[0];
  const matchedProduct =
    products.find((p) => p.id === activeSilhouette.matchId) ||
    products.find((p) => p.modelType === modelType) ||
    products[0];

  return (
    <div className="max-w-5xl mx-auto px-margin-mobile pt-space-md pb-space-lg flex flex-col gap-space-md">
      <section className="flex flex-col gap-1">
        <div className="flex items-center gap-space-xs text-primary">
          <span className="material-symbols-outlined text-[16px]">view_in_ar</span>
          <span className="font-label-caps text-label-caps uppercase tracking-[0.2em]">
            Nocturnal 3D Atelier
          </span>
        </div>
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
          3D Jewellery Studio
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
          Explore 6 unique sculpted silhouettes with iridescent resin refractions, rare Black Rhodium &amp; 18K Gold metals, and preserved wildflowers.
        </p>
      </section>

      <div className="md:grid md:grid-cols-12 md:gap-space-lg flex flex-col gap-space-md">
        <div className="md:col-span-7 flex flex-col gap-3">
          <Jewel3DViewer
            modelType={modelType}
            finish={finish}
            botanicalTheme={botanicalTheme}
            heightClass="h-[360px] sm:h-[460px]"
          />
          <div className="p-3 rounded-lg bg-surface-container flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={matchedProduct.images[0]}
                alt={matchedProduct.name}
                className="w-12 h-12 rounded-lg object-cover shrink-0"
              />
              <div className="flex flex-col min-w-0">
                <span className="font-label-micro text-label-micro uppercase text-primary tracking-wider">
                  Atelier Signature Match
                </span>
                <span className="font-title-editorial text-[16px] text-on-surface truncate">
                  {matchedProduct.name}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('product', matchedProduct.id)}
              className="px-4 py-2 rounded-full bg-surface-container-highest text-on-surface font-label-caps text-[10px] uppercase tracking-wider shrink-0 hover:bg-primary hover:text-on-primary transition-colors"
            >
              View Piece
            </button>
          </div>
        </div>

        <div className="md:col-span-5 flex flex-col gap-space-md p-space-md rounded-xl bg-surface-container-low shadow-sm">
          <div className="flex flex-col gap-2">
            <span className="font-label-caps text-label-caps uppercase text-on-surface tracking-wider font-semibold">
              1. Unique 3D Silhouette
            </span>
            <div className="grid grid-cols-2 gap-2">
              {SILHOUETTES.map((s) => {
                const active = modelType === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setModelType(s.id)}
                    className={`p-2.5 rounded-DEFAULT flex items-center gap-2 text-left transition-all ${
                      active
                        ? 'bg-inverse-surface text-inverse-on-surface shadow-sm'
                        : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">{s.icon}</span>
                    <span className="font-body-sm text-body-sm font-medium">{s.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-label-caps text-label-caps uppercase text-on-surface tracking-wider font-semibold">
              2. Metal Hardware Finish
            </span>
            <div className="grid grid-cols-2 gap-2">
              {FINISHES.map((f) => {
                const active = finish === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFinish(f.id)}
                    className={`py-2 px-3 rounded-DEFAULT flex items-center gap-2 transition-all ${
                      active
                        ? 'bg-surface-container-lowest ring-1 ring-primary text-on-surface font-medium shadow-sm'
                        : 'bg-surface-container text-on-surface-variant'
                    }`}
                  >
                    <span className={`w-4 h-4 rounded-full ${f.swatch} shadow-inner shrink-0`} />
                    <span className="font-body-sm text-[12px]">{f.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-label-caps text-label-caps uppercase text-on-surface tracking-wider font-semibold">
              3. Preserved Botanical Inclusion
            </span>
            <div className="flex flex-wrap gap-2">
              {BOTANICALS.map((b) => {
                const active = botanicalTheme === b.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBotanicalTheme(b.id)}
                    className={`px-3 py-1.5 rounded-full flex items-center gap-1.5 font-body-sm text-[12px] transition-all ${
                      active
                        ? 'bg-primary text-on-primary shadow-sm'
                        : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${b.dot} border border-black/10`} />
                    <span>{b.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-label-caps text-label-caps uppercase text-on-surface tracking-wider font-semibold">
              4. Design Style &amp; Tag Font
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {CUSTOM_DESIGN_STYLES.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setDesignStyle(st)}
                  className={`px-2.5 py-1.5 rounded text-[11px] text-left transition-all ${
                    designStyle === st
                      ? 'bg-inverse-surface text-inverse-on-surface'
                      : 'bg-surface-container text-on-surface-variant'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {CUSTOM_ENGRAVING_FONTS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setEngravingFont(f)}
                  style={{ fontFamily: f.cssFamily, fontStyle: f.italic ? 'italic' : 'normal' }}
                  className={`px-2.5 py-1 rounded-full text-[13px] ${
                    engravingFont.id === f.id
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container text-on-surface-variant'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <input
              type="text"
              maxLength={22}
              value={monogram}
              onChange={(e) => setMonogram(e.target.value)}
              placeholder="Optional monogram / name tag..."
              className="px-3 py-2 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="p-3 rounded-DEFAULT bg-surface-container/60 flex flex-col gap-2">
            <span className="font-label-micro text-[10px] uppercase text-primary font-semibold">
              Atelier Theme &amp; Font Mood
            </span>
            <div className="flex items-center gap-2 flex-wrap">
              {THEME_PALETTES.map((pal) => (
                <button
                  key={pal.id}
                  type="button"
                  title={pal.name}
                  onClick={() => setThemePaletteId(pal.id)}
                  className={`w-6 h-6 rounded-full border-2 transition-transform ${
                    themePaletteId === pal.id ? 'border-on-surface scale-110' : 'border-white'
                  }`}
                  style={{ backgroundColor: pal.swatch }}
                />
              ))}
              <div className="h-4 w-px bg-outline-variant mx-1" />
              {FONT_PAIRINGS.map((fp) => (
                <button
                  key={fp.id}
                  type="button"
                  onClick={() => setFontPairingId(fp.id)}
                  className={`px-2 py-0.5 rounded-full text-[10px] uppercase font-label-micro ${
                    fontPairingId === fp.id
                      ? 'bg-inverse-surface text-inverse-on-surface'
                      : 'bg-surface text-on-surface-variant'
                  }`}
                >
                  {fp.tag}
                </button>
              ))}
            </div>
          </div>

          <div className="h-px bg-surface-container-high my-1" />

          <div className="flex items-baseline justify-between">
            <div className="flex flex-col">
              <span className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                Estimated Atelier Price
              </span>
              <span className="font-price-lg text-price-lg text-on-surface font-semibold">
                {formatINR(matchedProduct.price)}
              </span>
            </div>
            <span className="font-label-micro text-label-micro text-secondary font-semibold uppercase">
              72h UV Curing
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() =>
                addToBag(matchedProduct.id, {
                  finish,
                  length: matchedProduct.lengths[0]?.fullLabel || 'Standard',
                  designStyle,
                  customColour:
                    BOTANICALS.find((b) => b.id === botanicalTheme)?.label || 'Sapphire Dew',
                  engravingFont: engravingFont.label,
                  monogram: monogram.trim(),
                })
              }
              className="py-3 px-4 rounded-full bg-inverse-surface text-inverse-on-surface font-label-caps text-label-caps uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-sm hover:bg-primary transition-all"
            >
              <span className="material-symbols-outlined text-[16px]">shopping_bag</span>
              <span>Add to Bag</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('bespoke')}
              className="py-3 px-4 rounded-full bg-surface-container-high text-on-surface font-label-caps text-label-caps uppercase tracking-wider flex items-center justify-center gap-1.5 hover:bg-primary-container transition-all"
            >
              <span className="material-symbols-outlined text-[16px] text-primary">spa</span>
              <span>Bespoke Order</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
