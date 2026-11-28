'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Locale, CaseStudyItem } from '@/types';
import { CASE_STUDIES, getCaseFallbackImage } from '@/data/mockData';
import { DICTIONARY } from '@/data/translations';
import { CaseStudyDetailModal } from './CaseStudyDetailModal';
import { Star, ChevronRight, Award, Check } from 'lucide-react';

interface CaseStudiesSectionProps {
  currentLocale: Locale;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({ currentLocale }) => {
  const t = DICTIONARY[currentLocale].cases;

  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedCase, setSelectedCase] = useState<CaseStudyItem | null>(null);
  const [cases, setCases] = useState<CaseStudyItem[]>(CASE_STUDIES);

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
      }
    }
    loadCases();
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredCases = useMemo(() => {
    if (activeFilter === 'all') return cases;
    if (activeFilter === 'cats') return cases.filter((c) => c.species === 'CAT');
    if (activeFilter === 'dogs') return cases.filter((c) => c.species === 'DOG');
    return cases.filter((c) => c.category === activeFilter);
  }, [activeFilter, cases]);

  const handleConsultSimilar = () => {
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="cases"
      className="scroll-mt-24 py-14 sm:py-16 lg:py-20 bg-sanctuary-oat border-b border-sanctuary-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-sanctuary-surface border border-sanctuary-border text-clay-600 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-3 shadow-sm">
            <Award className="w-3.5 h-3.5 text-clay-600" />
            <span>{t.badge}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-sanctuary-espresso tracking-tight">
            {t.title}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-sanctuary-cocoa leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {[
            { id: 'all', label: t.filterAll },
            { id: 'emergency', label: t.filterEmergency },
            { id: 'dermatology', label: t.filterDermatology },
            { id: 'dental', label: t.filterDental },
            { id: 'inpatient', label: t.filterInpatient },
            { id: 'cats', label: t.filterCats },
            { id: 'dogs', label: t.filterDogs },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id)}
              className={`text-xs font-semibold px-5 py-2.5 rounded-full transition whitespace-nowrap cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-clay-100 text-clay-800 border border-clay-600 shadow-sm'
                  : 'bg-sanctuary-surface text-sanctuary-espresso hover:border-sanctuary-border-strong border border-sanctuary-border'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredCases.map((item) => {
            const title = item.title[currentLocale];
            const recovery = item.recoveryDuration[currentLocale];

            return (
              <div
                key={item.id}
                onClick={() => setSelectedCase(item)}
                className="group bg-sanctuary-surface rounded-3xl border border-sanctuary-border overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 flex flex-col cursor-pointer hover:-translate-y-0.5 hover:border-sanctuary-border-strong"
              >
                {/* Photo Thumbnail */}
                <div className="relative aspect-[4/3] overflow-hidden bg-sanctuary-oat">
                  <img
                    src={item.afterImageUrl || getCaseFallbackImage(item.species, 'after')}
                    alt={title}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = getCaseFallbackImage(item.species, 'after');
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sanctuary-espresso/65 via-transparent to-transparent" />

                  {/* Warm Honey-Bronze Recovery Pill (Zero cool green) */}
                  <div className="absolute top-3 left-3 bg-bronze-50 border border-sanctuary-border px-2.5 py-1 rounded-full text-[10px] font-semibold text-bronze-700 shadow-sm flex items-center gap-1">
                    <Check className="w-3 h-3 text-bronze-700 stroke-[3]" />
                    <span>{recovery}</span>
                  </div>

                  {/* Pet Identity Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-xs font-bold block">{item.petName}</span>
                    <span className="text-[11px] text-sanctuary-apricot font-medium">{item.breed}</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center gap-1 text-bronze-600 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>

                    <h3 className="font-heading font-bold text-sm text-sanctuary-espresso group-hover:text-clay-600 transition-colors line-clamp-2 leading-snug">
                      {title}
                    </h3>
                  </div>

                  <div className="pt-3 border-t border-sanctuary-border flex items-center justify-between text-xs gap-2">
                    <span className="text-sanctuary-cocoa text-[11px] font-medium truncate">
                      {item.veterinarianName.split(',')[0]}
                    </span>
                    <span className="inline-flex items-center gap-0.5 font-semibold text-clay-600 group-hover:translate-x-0.5 transition-transform shrink-0">
                      <span>{t.btnViewDetail}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <CaseStudyDetailModal
        isOpen={!!selectedCase}
        onClose={() => setSelectedCase(null)}
        caseStudy={selectedCase}
        currentLocale={currentLocale}
        onConsultSimilar={handleConsultSimilar}
      />
    </section>
  );
};
