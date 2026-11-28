'use client';

import React, { useState } from 'react';
import { Locale } from '@/types';
import { DICTIONARY } from '@/data/translations';
import {
  ArrowRight,
  Play,
  X,
  ShieldCheck,
  CheckCircle2,
  Stethoscope,
  HeartPulse,
} from 'lucide-react';

interface HeroSectionProps {
  currentLocale: Locale;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ currentLocale }) => {
  const t = DICTIONARY[currentLocale].hero;
  const isId = currentLocale === 'id';
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  return (
    <section className="relative overflow-hidden bg-sanctuary-apricot border-b border-sanctuary-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14">
        {/* 2-Column Hero Grid (Option A Layout: Framed Sanctuary Card, Zero Overlap) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column (7 Cols): Eyebrow, Clean 2-Line H1, Subcopy, Dual CTAs, Facility Tour Dock */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-left">
            <div className="inline-flex items-center gap-2 bg-sanctuary-surface border border-sanctuary-border text-clay-600 text-[11px] font-semibold tracking-wide px-3.5 py-1.5 rounded-full shadow-sm">
              <span>{t.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-heading font-extrabold text-sanctuary-espresso tracking-tight leading-[1.1]">
              <span className="block">{t.titleLine1}</span>
              <span className="block">{t.titleLine2}</span>
            </h1>

            <p className="text-sm sm:text-base text-sanctuary-cocoa leading-relaxed max-w-xl font-normal">
              {t.subtitle}
            </p>

            {/* Dual Action CTAs */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
              <a
                href="#booking"
                className="inline-flex items-center justify-center gap-2 bg-clay-600 hover:bg-clay-700 active:scale-[0.99] text-white font-semibold text-sm px-7 py-3.5 rounded-full shadow-sm hover:shadow-md transition-all whitespace-nowrap"
              >
                <span>{t.ctaBooking}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#estimator"
                className="inline-flex items-center justify-center bg-sanctuary-surface hover:bg-sanctuary-oat text-sanctuary-espresso border border-sanctuary-border-strong font-semibold text-sm px-6 py-3.5 rounded-full shadow-sm transition-all whitespace-nowrap"
              >
                <span>{t.ctaEstimator}</span>
              </a>
            </div>

            {/* Docked Virtual Facility Tour + Social Proof Card */}
            <div className="bg-sanctuary-surface border border-sanctuary-border rounded-2xl p-3 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 max-w-xl">
              <button
                type="button"
                onClick={() => setVideoModalOpen(true)}
                className="flex items-center gap-3.5 text-left group cursor-pointer min-w-0 flex-1"
              >
                <div className="relative w-24 h-16 rounded-xl overflow-hidden bg-sanctuary-oat shrink-0 border border-sanctuary-border">
                  <img
                    src="/hero/vet-video-thumb.jpg"
                    alt="AlfaCare Facility Tour"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-sanctuary-espresso/15 group-hover:bg-sanctuary-espresso/10 transition-colors">
                    <span className="w-7 h-7 rounded-full bg-sanctuary-surface/95 text-sanctuary-espresso shadow-sm flex items-center justify-center">
                      <Play className="w-3 h-3 fill-current ml-0.5" />
                    </span>
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="font-heading font-bold text-sm text-sanctuary-espresso group-hover:text-clay-600 transition-colors truncate">
                    {t.videoTourTitle}
                  </p>
                  <p className="text-xs text-sanctuary-cocoa line-clamp-2 mt-0.5">
                    {t.videoTourDesc}
                  </p>
                </div>
              </button>

              <a
                href="#cases"
                className="inline-flex items-center justify-center bg-clay-100 hover:bg-clay-200/60 text-clay-800 border border-sanctuary-border text-xs font-semibold px-3.5 py-2 rounded-full whitespace-nowrap shrink-0 transition-colors"
              >
                {t.seeStoriesCount}
              </a>
            </div>
          </div>

          {/* Right Column (5 Cols): Framed Sanctuary Hero Card — ZERO Overhang, ZERO Badge Collision */}
          <div className="lg:col-span-5">
            <div className="bg-sanctuary-surface border border-sanctuary-border rounded-3xl p-4 sm:p-5 shadow-sm overflow-hidden flex flex-col gap-4">
              {/* Dedicated Top Status Strip (Separated above pets image) */}
              <div className="bg-sanctuary-status border border-sanctuary-border rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-bronze-700 shrink-0" />
                  <span className="text-xs font-semibold text-sanctuary-espresso truncate">
                    {t.statusActive}
                  </span>
                </div>
                <span className="bg-clay-100 text-clay-800 border border-sanctuary-border-strong text-[11px] font-semibold px-3 py-1 rounded-full shrink-0">
                  {t.callSupport24h}
                </span>
              </div>

              {/* Dedicated Pet Cutout Stage matching 880:610 natural aspect ratio */}
              <div className="w-full aspect-[880/610] bg-sanctuary-oat rounded-2xl overflow-hidden flex items-end justify-center">
                <img
                  src="/hero/pets-giant-perfect.png"
                  alt="Happy Corgi and Orange Cat at AlfaCare Animal Clinic"
                  className="w-full h-full object-contain object-bottom block"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Accreditation Trust Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-8 lg:mt-10">
          {[
            { icon: ShieldCheck, title: t.trustBadges.sipdh, desc: t.trustBadges.sipdhDesc },
            { icon: CheckCircle2, title: t.trustBadges.sterile, desc: t.trustBadges.sterileDesc },
            { icon: Stethoscope, title: t.trustBadges.lab, desc: t.trustBadges.labDesc },
            { icon: HeartPulse, title: t.trustBadges.icu, desc: t.trustBadges.icuDesc },
          ].map((badge, idx) => {
            const IconComp = badge.icon;
            return (
              <div
                key={idx}
                className="flex items-start gap-3 p-3.5 sm:p-4 rounded-2xl bg-sanctuary-surface border border-sanctuary-border shadow-sm"
              >
                <div className="w-8 h-8 rounded-xl bg-clay-50 text-clay-600 border border-sanctuary-border flex items-center justify-center shrink-0">
                  <IconComp className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs sm:text-sm font-heading font-bold text-sanctuary-espresso block truncate">
                    {badge.title}
                  </span>
                  <span className="text-[11px] text-sanctuary-cocoa hidden sm:block truncate mt-0.5">
                    {badge.desc}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Video Tour Modal (z-50) */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-sanctuary-espresso/60 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl bg-sanctuary-surface rounded-3xl overflow-hidden shadow-xl border border-sanctuary-border">
            <div className="flex items-center justify-between p-4 sm:px-6 border-b border-sanctuary-border bg-sanctuary-apricot">
              <h4 className="font-heading font-bold text-sm sm:text-base text-sanctuary-espresso">
                {isId ? 'Tur Virtual Fasilitas AlfaCare' : 'AlfaCare Virtual Facility Tour'}
              </h4>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                className="w-8 h-8 rounded-full bg-sanctuary-surface hover:bg-sanctuary-oat text-sanctuary-espresso border border-sanctuary-border flex items-center justify-center transition"
                aria-label="Close Video Tour"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="relative aspect-video bg-sanctuary-oat flex flex-col items-center justify-center p-6 text-center">
              <img
                src="/hero/vet-video-thumb.jpg"
                alt="Clinic Tour"
                className="absolute inset-0 w-full h-full object-cover opacity-25"
              />
              <div className="relative z-10 space-y-3 max-w-md bg-sanctuary-surface/95 p-6 rounded-2xl border border-sanctuary-border shadow-md">
                <div className="w-12 h-12 rounded-full bg-clay-600 text-white flex items-center justify-center mx-auto shadow-sm">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </div>
                <h5 className="font-heading font-bold text-lg text-sanctuary-espresso">
                  {isId ? 'Ruang Bedah Steril ISO & Laboratorium Darah 20 Menit' : 'ISO Sterile Theaters & 20-Min Blood Lab'}
                </h5>
                <p className="text-xs sm:text-sm text-sanctuary-cocoa leading-relaxed">
                  {isId
                    ? 'Didukung peralatan modern, ruang rawat inap isolasi berfilter udara, dan tim dokter bedah berizin SIPDH.'
                    : 'Equipped with modern veterinary telemetry, negative pressure isolation wards, and licensed surgeons.'}
                </p>
                <a
                  href="#services"
                  onClick={() => setVideoModalOpen(false)}
                  className="inline-block bg-clay-600 hover:bg-clay-700 text-white text-xs font-semibold px-5 py-2.5 rounded-full transition"
                >
                  {isId ? 'Lihat Semua Layanan' : 'Explore All Services'}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
