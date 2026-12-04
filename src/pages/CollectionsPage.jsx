import React, { useState } from 'react';
import { COLLECTIONS, formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import Jewel3DViewer from '../components/Jewel3DViewer';

export default function CollectionsPage() {
  const { products, navigate, addToBag } = useStore();
  const [active3DSlug, setActive3DSlug] = useState(null);

  return (
    <div className="max-w-5xl mx-auto px-margin-mobile pt-space-md pb-space-lg flex flex-col gap-space-lg">
      {/* Intro */}
      <section className="flex flex-col gap-1">
        <div className="flex items-center gap-space-xs text-primary">
          <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
          <span className="font-label-caps text-label-caps uppercase tracking-[0.2em]">
            Curated Botanical Chapters
          </span>
        </div>
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
          The Atelier Collections
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-xl leading-relaxed">
          Explore our four signature botanical chapters—each available with interactive 3D inspection before you choose your piece.
        </p>
      </section>

      {/* Collection Cards */}
      <section className="flex flex-col gap-space-lg">
        {COLLECTIONS.map((col, idx) => {
          const collectionProducts = products.filter(
            (p) => p.collectionSlug === col.slug
          );
          const showing3D = active3DSlug === col.slug;

          return (
            <article
              key={col.slug}
              className="rounded-xl overflow-hidden bg-surface-container-low shadow-[0_6px_24px_rgba(42,37,33,0.05)] flex flex-col"
            >
              <div className="md:grid md:grid-cols-12">
                <div className="md:col-span-6 relative bg-surface-container">
                  {showing3D ? (
                    <Jewel3DViewer
                      modelType={col.modelType}
                      botanicalTheme={col.botanicalTheme}
                      heightClass="h-[320px] md:h-[380px]"
                    />
                  ) : (
                    <div className="relative w-full h-[300px] md:h-[380px] overflow-hidden">
                      <img
                        src={col.image}
                        alt={col.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/75 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-surface/90 backdrop-blur-md font-label-micro text-label-micro uppercase tracking-widest text-on-surface font-semibold">
                        Chapter 0{idx + 1} • {collectionProducts.length} Creations
                      </span>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      setActive3DSlug(showing3D ? null : col.slug)
                    }
                    className="absolute top-3 right-3 z-10 px-3 py-1.5 rounded-full bg-inverse-surface/90 text-inverse-on-surface font-label-micro text-label-micro uppercase tracking-wider flex items-center gap-1.5 shadow-md hover:bg-primary transition-colors"
                  >
                    <span className="material-symbols-outlined text-[15px]">
                      {showing3D ? 'photo_library' : 'view_in_ar'}
                    </span>
                    <span>{showing3D ? 'View Photo' : 'Inspect in 3D'}</span>
                  </button>
                </div>

                <div className="md:col-span-6 p-space-lg flex flex-col justify-between gap-space-md">
                  <div className="flex flex-col gap-2">
                    <span className="font-label-caps text-label-caps text-primary uppercase tracking-[0.2em]">
                      {col.season}
                    </span>
                    <h2 className="font-headline-md text-headline-md text-on-surface">
                      {col.title}
                    </h2>
                    <p className="font-title-editorial text-title-editorial italic text-on-surface-variant">
                      {col.tagline}
                    </p>
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed pt-1">
                      {col.story}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => navigate('shop', col.filterCategory)}
                      className="px-6 py-3 rounded-full bg-inverse-surface text-inverse-on-surface font-label-caps text-label-caps uppercase tracking-widest flex items-center gap-1.5 shadow-sm hover:bg-on-primary-container transition-all"
                    >
                      <span>Shop {col.title}</span>
                      <span className="material-symbols-outlined text-[16px]">
                        arrow_forward
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('studio3d', col.modelType)}
                      className="px-5 py-3 rounded-full bg-surface-container-high text-on-surface font-label-caps text-label-caps uppercase tracking-widest flex items-center gap-1.5 hover:bg-primary-container/25 transition-all"
                    >
                      <span className="material-symbols-outlined text-[16px] text-primary">
                        3d_rotation
                      </span>
                      <span>Customize in 3D</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Collection Mini Strip */}
              {collectionProducts.length > 0 && (
                <div className="px-space-md pb-space-md pt-2 border-t border-outline-variant/25">
                  <div className="flex gap-3 overflow-x-auto no-scrollbar pt-2">
                    {collectionProducts.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => navigate('product', item.id)}
                        className="flex-none w-52 p-2.5 rounded-lg bg-surface flex items-center gap-2.5 cursor-pointer hover:shadow-sm transition-shadow"
                      >
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="w-12 h-14 rounded object-cover shrink-0 bg-surface-container"
                        />
                        <div className="flex flex-col min-w-0 flex-grow">
                          <span className="font-title-editorial text-[14px] text-on-surface truncate">
                            {item.name}
                          </span>
                          <span className="font-body-sm text-body-sm text-primary font-semibold">
                            {formatINR(item.price)}
                          </span>
                        </div>
                        <button
                          type="button"
                          aria-label={`Quick add ${item.name}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            addToBag(item.id);
                          }}
                          className="w-7 h-7 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface hover:bg-primary hover:text-on-primary shrink-0"
                        >
                          <span className="material-symbols-outlined text-[15px]">add</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </section>
    </div>
  );
}
