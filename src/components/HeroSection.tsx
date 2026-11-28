'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Locale } from '@/types';
import { DICTIONARY } from '@/data/translations';
import { ModalShell } from './ModalShell';
import {
  ArrowRight,
  Building2,
  X,
  ShieldCheck,
  CheckCircle2,
  Stethoscope,
  HeartPulse,
  PhoneCall,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface HeroSectionProps {
  currentLocale: Locale;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ currentLocale }) => {
  const t = DICTIONARY[currentLocale].hero;
  const isId = currentLocale === 'id';
  const [walkthroughOpen, setWalkthroughOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  const facilityRooms = [
    {
      image: '/hero/facility-surgery.jpg',
      titleId: 'Ruang Bedah Steril Standar ISO',
      titleEn: 'ISO Sterile Operating Theater',
      descId:
        'Dilengkapi mesin anestesi gas isoflurane aman, pemantauan EKG kontinyu, dan kaca observasi steril untuk kasus ortopedi & jaringan lunak.',
      descEn:
        'Equipped with isoflurane gas anesthesia, continuous multiparameter ECG telemetry, and HEPA filtration for soft-tissue and orthopedic surgery.',
    },
    {
      image: '/hero/vet-video-thumb.jpg',
      titleId: 'Laboratorium Darah Instan 20 Menit & Pemeriksaan',
      titleEn: '20-Min On-Site Blood Lab & Exam Suite',
      descId:
        'Hasil hematologi CBC lengkap, profil kimia ginjal/hati, dan diagnosa cepat dalam satu kali kunjungan tanpa menunggu berhari-hari.',
      descEn:
        'Automated CBC hematology, kidney/liver chemistry panels, and ultrasound screening delivered within 20 minutes on-site.',
    },
    {
      image: '/hero/facility-icu.jpg',
      titleId: 'Ruang Rawat Inap Isolasi & ICU Inkubator Oksigen 24/7',
      titleEn: '24/7 Heated Oxygen ICU Recovery Chambers',
      descId:
        'Inkubator oksigen bertekanan stabil dengan pemantauan dokter dan perawat jaga 24 jam serta pemisahan ruang infeksius.',
      descEn:
        'Temperature-controlled oxygen incubators under continuous 24/7 critical care telemetry and separate infectious isolation units.',
    },
  ];

  const currentRoom = facilityRooms[activeSlide];

  return (
    <section className="relative overflow-hidden bg-sanctuary-apricot border-b border-sanctuary-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-12 lg:py-14">
        {/* 2-Column Hero Grid (Framed Sanctuary Card, Zero Overlap) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column (7 Cols): Clean H1 Directly Leads, Subcopy, Dual CTAs, Facility Walkthrough */}
          <div className="lg:col-span-7 space-y-5 text-left">
            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-heading font-extrabold text-sanctuary-espresso tracking-tight leading-[1.1]">
              <span className="block">{t.titleLine1}</span>
              <span className="block">{t.titleLine2}</span>
            </h1>

            <p className="text-sm sm:text-base text-sanctuary-cocoa leading-relaxed max-w-xl font-normal">
              {t.subtitle}
            </p>

            {/* Primary & Secondary Action CTAs */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
              <a
                href="#booking"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 bg-clay-600 hover:bg-clay-700 active:scale-[0.99] text-white font-semibold text-sm px-7 py-3 rounded-full shadow-sm hover:shadow-md transition-all whitespace-nowrap"
              >
                <span>{t.ctaBooking}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#estimator"
                className="min-h-[44px] inline-flex items-center justify-center bg-sanctuary-surface hover:bg-sanctuary-oat text-sanctuary-espresso border border-sanctuary-border-strong font-semibold text-sm px-6 py-3 rounded-full shadow-sm transition-all whitespace-nowrap"
              >
                <span>{t.ctaEstimator}</span>
              </a>
            </div>

            {/* Honest Facility Walkthrough & Recovery Proof Dock */}
            <div className="bg-sanctuary-surface border border-sanctuary-border rounded-2xl p-3 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 max-w-xl">
              <button
                type="button"
                onClick={() => {
                  setActiveSlide(0);
                  setWalkthroughOpen(true);
                }}
                className="flex items-center gap-3.5 text-left group cursor-pointer min-w-0 flex-1 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-600"
              >
                <div className="relative w-24 h-16 rounded-xl overflow-hidden bg-sanctuary-oat shrink-0 border border-sanctuary-border">
                  <Image
                    src="/hero/vet-video-thumb.jpg"
                    alt={t.videoTourTitle}
                    width={96}
                    height={64}
                    sizes="96px"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-sanctuary-espresso/15 group-hover:bg-sanctuary-espresso/5 transition-colors">
                    <span className="w-7 h-7 rounded-full bg-sanctuary-surface/95 text-sanctuary-espresso shadow-sm flex items-center justify-center">
                      <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="font-heading font-bold text-sm text-sanctuary-espresso group-hover:text-clay-600 transition-colors truncate">
                    {t.videoTourTitle}
                  </p>
                  <p className="text-xs text-sanctuary-cocoa line-clamp-2 mt-0.5">{t.videoTourDesc}</p>
                </div>
              </button>

              <a
                href="#cases"
                className="min-h-[40px] inline-flex items-center justify-center bg-clay-100 hover:bg-clay-200/60 text-clay-800 border border-sanctuary-border-strong text-xs font-semibold px-4 py-2 rounded-full whitespace-nowrap shrink-0 transition-colors"
              >
                {t.seeStoriesCount}
              </a>
            </div>
          </div>

          {/* Right Column (5 Cols): Framed Sanctuary Hero Card */}
          <div className="lg:col-span-5">
            <div className="bg-sanctuary-surface border border-sanctuary-border rounded-3xl p-4 sm:p-5 shadow-sm overflow-hidden flex flex-col gap-3.5">
              {/* Interactive Top Status & Immediate ER Triage Link */}
              <div className="bg-sanctuary-status border border-sanctuary-border rounded-2xl px-3.5 py-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-bronze-700 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold text-sanctuary-espresso truncate">{t.statusActive}</span>
                </div>
                <a
                  href="#emergency"
                  className="min-h-[34px] inline-flex items-center gap-1.5 bg-coral-50 hover:bg-coral-200/40 text-coral-800 border border-coral-600 text-xs font-semibold px-3 py-1 rounded-full shrink-0 transition-colors"
                >
                  <PhoneCall className="w-3 h-3 text-coral-600" aria-hidden="true" />
                  <span>{t.callSupport24h}</span>
                </a>
              </div>

              {/* Pet Stage Container */}
              <div className="w-full aspect-[880/610] bg-gradient-to-b from-sanctuary-oat via-sanctuary-canvas to-sanctuary-surface rounded-2xl overflow-hidden flex items-end justify-center border border-sanctuary-border">
                <Image
                  src="/hero/pets-giant-perfect.png"
                  alt="Happy Corgi and Orange Cat at AlfaCare Animal Clinic"
                  width={880}
                  height={610}
                  sizes="(max-width: 1024px) 92vw, 480px"
                  className="w-full h-full object-contain object-bottom block"
                  priority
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
                <div className="w-8 h-8 rounded-xl bg-clay-50 text-clay-800 border border-sanctuary-border flex items-center justify-center shrink-0">
                  <IconComp className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-heading font-bold text-sanctuary-espresso truncate">
                    {badge.title}
                  </p>
                  <p className="text-xs text-sanctuary-cocoa hidden sm:block truncate mt-0.5">{badge.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Facility Walkthrough Modal (Accessible ModalShell) */}
      <ModalShell
        isOpen={walkthroughOpen}
        onClose={() => setWalkthroughOpen(false)}
        labelledBy="facility-tour-title"
      >
        <div className="flex items-center justify-between p-4 sm:px-6 border-b border-sanctuary-border bg-sanctuary-apricot">
          <h2 id="facility-tour-title" className="font-heading font-bold text-base sm:text-lg text-sanctuary-espresso">
            {t.videoTourTitle}
          </h2>
          <button
            type="button"
            onClick={() => setWalkthroughOpen(false)}
            className="min-w-[44px] min-h-[44px] rounded-full bg-sanctuary-surface hover:bg-sanctuary-oat text-sanctuary-espresso border border-sanctuary-border flex items-center justify-center transition"
            aria-label={isId ? 'Tutup Tur Fasilitas' : 'Close Facility Tour'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Facility Image Showcase Carousel */}
        <div className="relative aspect-video bg-sanctuary-oat">
          <Image
            key={currentRoom.image}
            src={currentRoom.image}
            alt={isId ? currentRoom.titleId : currentRoom.titleEn}
            fill
            sizes="(max-width: 768px) 100vw, 672px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-sanctuary-espresso/85 via-transparent to-transparent" />

          <div className="absolute bottom-4 left-4 right-4 text-white flex items-end justify-between gap-4">
            <div>
              <span className="inline-block text-xs font-semibold bg-clay-600 text-white px-2.5 py-0.5 rounded-full mb-1.5 tabular-nums">
                {activeSlide + 1} / {facilityRooms.length}
              </span>
              <h3 className="font-heading font-bold text-base sm:text-lg">
                {isId ? currentRoom.titleId : currentRoom.titleEn}
              </h3>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setActiveSlide((prev) => (prev - 1 + facilityRooms.length) % facilityRooms.length)}
                className="min-w-[40px] min-h-[40px] rounded-full bg-sanctuary-surface/95 text-sanctuary-espresso hover:bg-sanctuary-surface flex items-center justify-center shadow-sm transition"
                aria-label={isId ? 'Fasilitas Sebelumnya' : 'Previous Facility'}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveSlide((prev) => (prev + 1) % facilityRooms.length)}
                className="min-w-[40px] min-h-[40px] rounded-full bg-sanctuary-surface/95 text-sanctuary-espresso hover:bg-sanctuary-surface flex items-center justify-center shadow-sm transition"
                aria-label={isId ? 'Fasilitas Berikutnya' : 'Next Facility'}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Facility Room Details & Quick Tabs */}
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap gap-2">
            {facilityRooms.map((room, idx) => (
              <button
                key={room.image}
                type="button"
                onClick={() => setActiveSlide(idx)}
                className={`min-h-[36px] text-xs font-semibold px-3.5 py-1.5 rounded-full border transition ${
                  activeSlide === idx
                    ? 'bg-clay-100 text-clay-800 border-clay-600'
                    : 'bg-sanctuary-canvas text-sanctuary-cocoa border-sanctuary-border hover:border-sanctuary-border-strong'
                }`}
              >
                {idx === 0 ? (isId ? 'Bedah ISO' : 'ISO Surgery') : idx === 1 ? (isId ? 'Lab 20 Menit' : '20-Min Lab') : 'Oxygen ICU'}
              </button>
            ))}
          </div>

          <p className="text-sm text-sanctuary-cocoa leading-relaxed">
            {isId ? currentRoom.descId : currentRoom.descEn}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-sanctuary-border">
            <a
              href="#booking"
              onClick={() => setWalkthroughOpen(false)}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 bg-clay-600 hover:bg-clay-700 text-white text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-full transition"
            >
              <span>{t.ctaBooking}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#services"
              onClick={() => setWalkthroughOpen(false)}
              className="min-h-[40px] inline-flex items-center text-xs sm:text-sm font-semibold text-clay-800 hover:text-clay-600 px-3 py-2"
            >
              {isId ? 'Lihat Semua Layanan →' : 'Explore All Services →'}
            </a>
          </div>
        </div>
      </ModalShell>
    </section>
  );
};
