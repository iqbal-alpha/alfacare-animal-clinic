'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import { Locale, CaseStudyItem } from '@/types';
import { CASE_STUDIES, getCaseFallbackImage } from '@/data/mockData';
import { DICTIONARY } from '@/data/translations';
import { CaseStudyDetailModal } from './CaseStudyDetailModal';
import { scrollToSection } from '@/lib/scroll';
import { Star, ChevronRight, Check } from 'lucide-react';

interface CaseStudiesSectionProps {
  currentLocale: Locale;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({ currentLocale }) => {
  const t = DICTIONARY[currentLocale].cases;

  const [speciesFilter, setSpeciesFilter] = useState<'all' | 'CAT' | 'DOG'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [selectedCase, setSelectedCase] = useState<CaseStudyItem | null>(null);
  const [cases, setCases] = useState<CaseStudyItem[]>(CASE_STUDIES);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let isMounted = true;
    async function loadCases() {
      try {
        const res = await fetch('/api/cases');
        if (!res.ok) return;
        const json = await res.json();
        if (isMounted && json.data && Array.isArray(json.data) && json.data.length > 0) {
          setCases(json.data);
        }
      } catch (err) {
        console.warn('Failed to load dynamic case studies from API, keeping local fallback:', err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }
    loadCases();
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredCases = useMemo(() => {
    return cases.filter((c) => {
      if (speciesFilter !== 'all' && c.species !== speciesFilter) return false;
      if (categoryFilter !== 'all' && c.category !== categoryFilter) return false;
      return true;
    });
  }, [speciesFilter, categoryFilter, cases]);

  const handleResetFilters = () => {
    setSpeciesFilter('all');
    setCategoryFilter('all');
  };

  return (
    <section
      id="cases"
      className="scroll-mt-24 py-14 sm:py-16 lg:py-20 bg-sanctuary-oat border-b border-sanctuary-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Direct Heading Hierarchy Without Eyebrow Clutter */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-sanctuary-espresso tracking-tight">
            {t.title}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-sanctuary-cocoa leading-relaxed">{t.subtitle}</p>
        </div>

        {/* Dual Compact Filter Controls (Wraps Cleanly Across 390px, 768px Tablet, & 1440px Desktop) */}
        <div className="flex flex-col items-center gap-3 mb-8">
          {/* Row 1: Species Selector (<= 3 options) */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              { id: 'all' as const, label: t.speciesAll },
              { id: 'CAT' as const, label: t.filterCats },
              { id: 'DOG' as const, label: t.filterDogs },
            ].map((sp) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => setSpeciesFilter(sp.id)}
                className={`min-h-[44px] text-xs font-semibold px-4 py-2 rounded-full transition whitespace-nowrap cursor-pointer ${
                  speciesFilter === sp.id
                    ? 'bg-clay-100 text-clay-800 border border-clay-600 shadow-sm'
                    : 'bg-sanctuary-surface text-sanctuary-espresso hover:border-sanctuary-border-strong border border-sanctuary-border'
                }`}
              >
                {sp.label}
              </button>
            ))}
          </div>

          {/* Row 2: Clinical Specialty Selector (5 options wrapped cleanly, zero clipping) */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              { id: 'all', label: t.filterAll },
              { id: 'emergency', label: t.filterEmergency },
              { id: 'dermatology', label: t.filterDermatology },
              { id: 'dental', label: t.filterDental },
              { id: 'inpatient', label: t.filterInpatient },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id)}
                className={`min-h-[44px] text-xs font-semibold px-4 py-2 rounded-full transition whitespace-nowrap cursor-pointer ${
                  categoryFilter === tab.id
                    ? 'bg-clay-100 text-clay-800 border border-clay-600 shadow-sm'
                    : 'bg-sanctuary-surface text-sanctuary-espresso hover:border-sanctuary-border-strong border border-sanctuary-border'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Loading Subtle Feedback */}
        {isLoading && (
          <p className="text-center text-xs text-sanctuary-cocoa mb-4" aria-live="polite">
            {currentLocale === 'id' ? 'Menyinkronkan rekam medis klinis...' : 'Syncing clinical case records...'}
          </p>
        )}

        {/* Empty State */}
        {filteredCases.length === 0 ? (
          <div className="bg-sanctuary-surface rounded-3xl border border-sanctuary-border p-10 text-center max-w-lg mx-auto space-y-4 shadow-sm">
            <p className="text-sm font-semibold text-sanctuary-espresso">{t.emptyTitle}</p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="min-h-[44px] inline-flex items-center justify-center bg-clay-600 hover:bg-clay-700 text-white text-xs font-semibold px-6 py-2.5 rounded-full transition"
            >
              {t.emptyReset}
            </button>
          </div>
        ) : (
          /* Case Studies Grid — Semantic Keyboard-Accessible Card Buttons */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredCases.map((item) => {
              const title = item.title[currentLocale];
              const recovery = item.recoveryDuration[currentLocale];
              const imgSrc =
                failedImages[item.id] || !item.afterImageUrl
                  ? getCaseFallbackImage(item.species, 'after')
                  : item.afterImageUrl;

              return (
                <article
                  key={item.id}
                  className="bg-sanctuary-surface rounded-3xl border border-sanctuary-border overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:border-sanctuary-border-strong transition-all duration-200"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedCase(item)}
                    className="group w-full h-full text-left flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-600 focus-visible:ring-inset rounded-3xl"
                  >
                    {/* Photo Thumbnail */}
                    <div className="relative w-full aspect-[4/3] overflow-hidden bg-sanctuary-oat">
                      <Image
                        src={imgSrc}
                        alt={`${item.petName} (${item.breed}) - ${title}`}
                        fill
                        sizes="(max-width: 768px) 92vw, (max-width: 1024px) 45vw, 23vw"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [item.id]: true,
                          }))
                        }
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-sanctuary-espresso/90 via-sanctuary-espresso/30 to-transparent" />

                      {/* Warm Honey-Bronze Recovery Pill (>= 11px) */}
                      <div className="absolute top-3 left-3 bg-bronze-50 border border-sanctuary-border px-2.5 py-1 rounded-full text-[11px] font-semibold text-bronze-700 shadow-sm flex items-center gap-1">
                        <Check className="w-3 h-3 text-bronze-700 stroke-[3]" aria-hidden="true" />
                        <span>{recovery}</span>
                      </div>

                      {/* Pet Identity Overlay (High-Contrast Text Over Scrim) */}
                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <span className="text-xs font-bold block">{item.petName}</span>
                        <span className="text-xs text-white/95 font-medium">{item.breed}</span>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-5 flex-1 w-full flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex items-center gap-1 text-bronze-600 mb-2" aria-label="5 out of 5 stars">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                          ))}
                        </div>

                        <h3 className="font-heading font-bold text-sm text-sanctuary-espresso group-hover:text-clay-800 transition-colors line-clamp-2 leading-snug">
                          {title}
                        </h3>
                      </div>

                      <div className="pt-3 border-t border-sanctuary-border flex items-center justify-between text-xs gap-2">
                        <span className="text-sanctuary-cocoa text-xs font-medium truncate">
                          {item.veterinarianName.split(',')[0]}
                        </span>
                        <span className="inline-flex items-center gap-0.5 font-semibold text-clay-800 group-hover:translate-x-0.5 transition-transform shrink-0">
                          <span>{t.btnViewDetail}</span>
                          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <CaseStudyDetailModal
        isOpen={!!selectedCase}
        onClose={() => setSelectedCase(null)}
        caseStudy={selectedCase}
        currentLocale={currentLocale}
        onConsultSimilar={() => scrollToSection('booking')}
      />
    </section>
  );
};
