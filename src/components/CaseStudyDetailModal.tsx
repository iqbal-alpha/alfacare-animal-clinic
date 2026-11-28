'use client';

import React, { useState } from 'react';
import { CaseStudyItem, Locale } from '@/types';
import { DICTIONARY } from '@/data/translations';
import { getCaseFallbackImage } from '@/data/mockData';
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
  if (!isOpen || !caseStudy) return null;

  const t = DICTIONARY[currentLocale].cases;
  const title = caseStudy.title[currentLocale];
  const summary = caseStudy.clinicalSummary[currentLocale];
  const review = caseStudy.ownerReviewQuote[currentLocale];
  const recovery = caseStudy.recoveryDuration[currentLocale];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-sanctuary-espresso/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl bg-sanctuary-surface rounded-3xl shadow-xl border border-sanctuary-border overflow-hidden">
        {/* Modal Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-sanctuary-espresso/75 hover:bg-sanctuary-espresso text-white flex items-center justify-center transition-colors"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Visual Before/After Presentation */}
        <div className="relative aspect-video bg-sanctuary-oat">
          <img
            key={`${caseStudy.id}-${activeTab}`}
            src={
              (activeTab === 'after' ? caseStudy.afterImageUrl : caseStudy.beforeImageUrl) ||
              getCaseFallbackImage(caseStudy.species, activeTab)
            }
            alt={title}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = getCaseFallbackImage(caseStudy.species, activeTab);
            }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-sanctuary-espresso/85 via-transparent to-sanctuary-espresso/25" />

          {/* Toggle Before/After Pill */}
          <div className="absolute top-4 left-4 flex items-center gap-1 bg-sanctuary-espresso/75 backdrop-blur-md p-1 rounded-full border border-white/20">
            <button
              type="button"
              onClick={() => setActiveTab('before')}
              className={`text-xs font-semibold px-3 py-1.5 rounded-full transition ${
                activeTab === 'before' ? 'bg-coral-600 text-white shadow-sm' : 'text-sanctuary-apricot hover:text-white'
              }`}
            >
              {t.beforeTab}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('after')}
              className={`text-xs font-semibold px-3 py-1.5 rounded-full transition ${
                activeTab === 'after' ? 'bg-clay-600 text-white shadow-sm' : 'text-sanctuary-apricot hover:text-white'
              }`}
            >
              {t.afterTab}
            </button>
          </div>

          {/* Patient Quick Info */}
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <span className="inline-block text-[11px] font-semibold bg-bronze-50 text-bronze-700 px-2.5 py-0.5 rounded-full">
              {recovery}
            </span>
            <h3 className="text-lg sm:text-xl font-heading font-bold mt-1.5 line-clamp-1">{title}</h3>
            <p className="text-xs text-sanctuary-apricot">
              {t.patientPrefix} {caseStudy.petName} ({caseStudy.breed}, {caseStudy.age})
            </p>
          </div>
        </div>

        {/* Modal Content Body */}
        <div className="p-6 sm:p-7 space-y-5 max-h-[60vh] overflow-y-auto">
          {/* Attending Vet */}
          <div className="p-3.5 bg-sanctuary-canvas rounded-2xl border border-sanctuary-border flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-clay-50 text-clay-600 border border-sanctuary-border flex items-center justify-center shrink-0">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] text-sanctuary-cocoa font-semibold">{t.vetInCharge}</p>
              <p className="text-xs sm:text-sm font-bold text-sanctuary-espresso">{caseStudy.veterinarianName}</p>
              <p className="text-[11px] text-sanctuary-cocoa">{caseStudy.veterinarianTitle}</p>
            </div>
          </div>

          {/* Clinical Procedure Notes */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-bold text-sanctuary-espresso uppercase tracking-wider">
              {t.clinicalSummaryTitle}
            </h4>
            <p className="text-xs sm:text-sm text-sanctuary-cocoa leading-relaxed bg-sanctuary-surface p-4 rounded-xl border border-sanctuary-border">
              {summary}
            </p>
          </div>

          {/* Verified Review Quote */}
          <div className="p-4 bg-sanctuary-apricot rounded-2xl border border-sanctuary-border space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-bronze-600">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="text-[11px] font-semibold text-bronze-700">{t.verifiedReviewBadge}</span>
            </div>
            <p className="text-xs sm:text-sm text-sanctuary-espresso italic leading-relaxed">
              {review}
            </p>
            <p className="text-[11px] font-bold text-sanctuary-espresso text-right">- {caseStudy.ownerName}</p>
          </div>

          {/* Action CTA */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => {
                onClose();
                onConsultSimilar();
              }}
              className="w-full bg-clay-600 hover:bg-clay-700 text-white font-semibold text-sm py-3.5 px-6 rounded-full shadow-sm hover:shadow-md transition flex items-center justify-center gap-2"
            >
              <span>{t.btnConsultSimilar}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
