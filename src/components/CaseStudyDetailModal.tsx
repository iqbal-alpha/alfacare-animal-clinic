'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { CaseStudyItem, Locale } from '@/types';
import { DICTIONARY } from '@/data/translations';
import { getCaseFallbackImage } from '@/data/mockData';
import { ModalShell } from './ModalShell';
import { X, Star, Stethoscope, ArrowRight } from 'lucide-react';

interface CaseStudyDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  caseStudy: CaseStudyItem | null;
  currentLocale: Locale;
  onConsultSimilar: () => void;
}

export const CaseStudyDetailModal: React.FC<CaseStudyDetailModalProps> = ({
  isOpen,
  onClose,
  caseStudy,
  currentLocale,
  onConsultSimilar,
}) => {
  const [activeTab, setActiveTab] = useState<'after' | 'before'>('after');
  const [imgErrorKey, setImgErrorKey] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab('after');
    setImgErrorKey(null);
  }, [caseStudy?.id]);

  if (!caseStudy) return null;

  const t = DICTIONARY[currentLocale].cases;
  const title = caseStudy.title[currentLocale];
  const summary = caseStudy.clinicalSummary[currentLocale];
  const review = caseStudy.ownerReviewQuote[currentLocale];
  const recovery = caseStudy.recoveryDuration[currentLocale];

  const ageDisplay = caseStudy.age.includes('/')
    ? currentLocale === 'id'
      ? caseStudy.age.split('/')[0].trim()
      : caseStudy.age.split('/')[1].trim()
    : caseStudy.age;

  const currentKey = `${caseStudy.id}-${activeTab}`;
  const rawImg = activeTab === 'after' ? caseStudy.afterImageUrl : caseStudy.beforeImageUrl;
  const displaySrc =
    imgErrorKey === currentKey || !rawImg ? getCaseFallbackImage(caseStudy.species, activeTab) : rawImg;

  return (
    <ModalShell isOpen={isOpen} onClose={onClose} labelledBy="case-study-modal-title">
      {/* Accessible Modal Close Button */}
      <button
        type="button"
        onClick={onClose}
        className="absolute top-3 right-3 z-20 min-w-[44px] min-h-[44px] rounded-full bg-sanctuary-espresso/85 hover:bg-sanctuary-espresso text-white flex items-center justify-center transition-colors shadow-md"
        aria-label="Close Modal"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Visual Before/After Presentation */}
      <div className="relative aspect-video bg-sanctuary-oat">
        <Image
          key={currentKey}
          src={displaySrc}
          alt={`${caseStudy.petName} - ${activeTab === 'after' ? t.afterTab : t.beforeTab}`}
          fill
          sizes="(max-width: 768px) 100vw, 672px"
          onError={() => setImgErrorKey(currentKey)}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sanctuary-espresso/90 via-sanctuary-espresso/20 to-sanctuary-espresso/30" />

        {/* Toggle Before/After Pill */}
        <div className="absolute top-4 left-4 flex items-center gap-1 bg-sanctuary-surface/95 p-1 rounded-full border border-sanctuary-border shadow-md">
          <button
            type="button"
            onClick={() => setActiveTab('before')}
            className={`min-h-[36px] text-xs font-semibold px-3.5 py-1.5 rounded-full transition ${
              activeTab === 'before'
                ? 'bg-coral-600 text-white shadow-sm'
                : 'text-sanctuary-espresso hover:bg-sanctuary-oat'
            }`}
          >
            {t.beforeTab}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('after')}
            className={`min-h-[36px] text-xs font-semibold px-3.5 py-1.5 rounded-full transition ${
              activeTab === 'after'
                ? 'bg-clay-600 text-white shadow-sm'
                : 'text-sanctuary-espresso hover:bg-sanctuary-oat'
            }`}
          >
            {t.afterTab}
          </button>
        </div>

        {/* Patient Quick Info */}
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <span className="inline-block text-xs font-semibold bg-bronze-50 text-bronze-700 px-2.5 py-0.5 rounded-full">
            {recovery}
          </span>
          <h3 id="case-study-modal-title" className="text-lg sm:text-xl font-heading font-bold mt-1.5 line-clamp-1">
            {title}
          </h3>
          <p className="text-xs text-white/95">
            {t.patientPrefix} {caseStudy.petName} ({caseStudy.breed}, {ageDisplay})
          </p>
        </div>
      </div>

      {/* Modal Content Body */}
      <div className="p-6 sm:p-7 space-y-5 max-h-[60vh] overflow-y-auto">
        <div className="p-3.5 bg-sanctuary-canvas rounded-2xl border border-sanctuary-border flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-clay-50 text-clay-800 border border-sanctuary-border flex items-center justify-center shrink-0">
            <Stethoscope className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs text-sanctuary-cocoa font-semibold">{t.vetInCharge}</p>
            <p className="text-xs sm:text-sm font-bold text-sanctuary-espresso">{caseStudy.veterinarianName}</p>
            <p className="text-xs text-sanctuary-cocoa">{caseStudy.veterinarianTitle}</p>
          </div>
        </div>

        <div className="space-y-1.5">
          <h4 className="text-xs font-bold text-sanctuary-espresso uppercase tracking-wider">
            {t.clinicalSummaryTitle}
          </h4>
          <p className="text-xs sm:text-sm text-sanctuary-cocoa leading-relaxed bg-sanctuary-surface p-4 rounded-xl border border-sanctuary-border">
            {summary}
          </p>
        </div>

        <div className="p-4 bg-sanctuary-apricot rounded-2xl border border-sanctuary-border space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-bronze-600" aria-label="5 out of 5 stars">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              ))}
            </div>
            <span className="text-xs font-semibold text-bronze-700">{t.verifiedReviewBadge}</span>
          </div>
          <p className="text-xs sm:text-sm text-sanctuary-espresso italic leading-relaxed">{review}</p>
          <p className="text-xs font-bold text-sanctuary-espresso text-right">- {caseStudy.ownerName}</p>
        </div>

        <div className="pt-1">
          <button
            type="button"
            onClick={() => {
              onClose();
              onConsultSimilar();
            }}
            className="w-full min-h-[44px] bg-clay-600 hover:bg-clay-700 text-white font-semibold text-sm py-3.5 px-6 rounded-full shadow-sm hover:shadow-md transition flex items-center justify-center gap-2"
          >
            <span>{t.btnConsultSimilar}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </ModalShell>
  );
};
