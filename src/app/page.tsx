'use client';

import React, { useState, useEffect } from 'react';
import { Locale } from '@/types';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { PricingEstimator } from '@/components/PricingEstimator';
import { MultiStepBooking, PrefilledBookingData } from '@/components/MultiStepBooking';
import { CaseStudiesSection } from '@/components/CaseStudiesSection';
import { EmergencyTriageGuide } from '@/components/EmergencyTriageGuide';
import { ClinicLocationSection } from '@/components/ClinicLocationSection';
import { FloatingEmergencyBar } from '@/components/FloatingEmergencyBar';
import { Footer } from '@/components/Footer';
import { scrollToSection } from '@/lib/scroll';
import {
  Sparkles,
  Stethoscope,
  ArrowRight,
  Syringe,
  Scissors,
  Microscope,
  HeartPulse,
} from 'lucide-react';

export default function Home() {
  const [currentLocale, setCurrentLocale] = useState<Locale>('id');
  const [prefilledBooking, setPrefilledBooking] = useState<PrefilledBookingData | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('alfacare_locale') as Locale | null;
    if (saved && (saved === 'id' || saved === 'en')) {
      setCurrentLocale(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = currentLocale;
  }, [currentLocale]);

  const handleLocaleChange = (locale: Locale) => {
    setCurrentLocale(locale);
    localStorage.setItem('alfacare_locale', locale);
  };

  const handleEstimateSelected = (params: PrefilledBookingData) => {
    setPrefilledBooking({ ...params, lockNonce: Date.now() });
  };

  const handleServiceCardConsult = (serviceCode: string, serviceNameId: string, serviceNameEn: string) => {
    setPrefilledBooking({
      serviceCode,
      serviceName: currentLocale === 'id' ? serviceNameId : serviceNameEn,
      lockNonce: Date.now(),
    });
    scrollToSection('booking');
  };

  const isId = currentLocale === 'id';

  return (
    <div className="min-h-screen flex flex-col bg-sanctuary-canvas text-sanctuary-espresso selection:bg-clay-600 selection:text-white pb-24 md:pb-0">
      {/* 1. Header & Navigation */}
      <Navbar currentLocale={currentLocale} onLocaleChange={handleLocaleChange} />

      {/* Main Content Landmark */}
      <main className="flex-1">
        {/* 2. Framed Sanctuary Hero Section */}
        <HeroSection currentLocale={currentLocale} />

        {/* 3. Core Clinical Services Showcase */}
        <section
          id="services"
          className="scroll-mt-24 py-14 sm:py-16 lg:py-20 bg-sanctuary-surface border-b border-sanctuary-border"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-sanctuary-espresso tracking-tight">
                {isId ? 'Layanan Klinis Unggulan AlfaCare' : 'Core Clinical Services at AlfaCare'}
              </h2>
              <p className="text-sm text-sanctuary-cocoa mt-2.5 max-w-lg mx-auto leading-relaxed">
                {isId
                  ? 'Didukung peralatan modern, ruang bedah steril standar rumah sakit manusia, dan tim dokter berizin resmi.'
                  : 'Backed by modern medical equipment, ISO human-grade sterile surgical theaters, and licensed veterinary surgeons.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  code: 'CONS-GEN',
                  icon: Stethoscope,
                  tagId: 'PENYAKIT DALAM',
                  tagEn: 'WELLNESS',
                  titleId: 'Pemeriksaan Umum & Penyakit Dalam',
                  titleEn: 'Internal Medicine & Wellness',
                  descId: 'Pemeriksaan fisik menyeluruh, manajemen penyakit kronis ginjal/hati, dan penanganan demam/infeksi.',
                  descEn: 'Thorough physical diagnosis, chronic disease management, and infectious fever therapeutics.',
                  featured: false,
                },
                {
                  code: 'VAC-FEL-F3',
                  icon: Syringe,
                  tagId: 'IMUNISASI',
                  tagEn: 'IMMUNIZATION',
                  titleId: 'Vaksinasi Lengkap & Imunisasi',
                  titleEn: 'Comprehensive Vaccination',
                  descId: 'Vaksin F3/F4 Kucing, DHPPiL Anjing, dan Rabies resmi dengan sertifikat rekam medis digital.',
                  descEn: 'F3/F4 Feline, DHPPiL Canine, and certified Rabies immunizations with digital logs.',
                  featured: false,
                },
                {
                  code: 'STER-FEL-F',
                  icon: Scissors,
                  tagId: 'BEDAH STERIL',
                  tagEn: 'SURGERY',
                  titleId: 'Bedah Sterilisasi & Jaringan Lunak',
                  titleEn: 'Spay/Neuter & Soft Tissue Surgery',
                  descId: 'Kastrasi, ovariohisterektomi, pengangkatan tumor/batu kandung kemih dengan anestesi inhalasi isoflurane aman.',
                  descEn: 'Neuter, spay, cystotomy, and mass removals under monitored gas isoflurane anesthesia.',
                  featured: true,
                  badgeId: 'Ruang Bedah ISO',
                  badgeEn: 'ISO Sterile Theater',
                },
                {
                  code: 'DENT-FEL',
                  icon: Sparkles,
                  tagId: 'PERAWATAN GIGI',
                  tagEn: 'DENTAL CARE',
                  titleId: 'Dental Ultrasonic Scaling & Polishing',
                  titleEn: 'Ultrasonic Dental Scaling',
                  descId: 'Pembersihan karang gigi subgingival mendalam, pengobatan radang gusi (gingivitis), dan ekstraksi gigi berlubang.',
                  descEn: 'Deep subgingival plaque removal, gingivitis therapy, and diseased tooth extractions.',
                  featured: false,
                },
                {
                  code: 'INP-ICU-O2',
                  icon: HeartPulse,
                  tagId: 'RUANG ICU',
                  tagEn: 'ICU WARD',
                  titleId: 'Rawat Inap Isolasi & ICU Oksigen 24 Jam',
                  titleEn: 'Inpatient Ward & 24/7 Oxygen ICU',
                  descId: 'Ruang rawat steril dengan ruang isolasi berfilter terpisah khusus penyakit virus dan inkubator oksigen kontinyu.',
                  descEn: 'Negative-pressure isolation chambers for viral recovery and continuous oxygen incubators.',
                  featured: true,
                  badgeId: 'Siaga 24 Jam',
                  badgeEn: '24/7 Standby',
                },
                {
                  code: 'DIAG-USG-ABD',
                  icon: Microscope,
                  tagId: 'DIAGNOSTIK',
                  tagEn: 'DIAGNOSTICS',
                  titleId: 'Laboratorium & USG Doppler On-Site',
                  titleEn: 'On-Site Diagnostics & Ultrasound',
                  descId: 'Hasil tes darah CBC lengkap 20 menit, tes biokimia darah, rontgen digital, dan USG abdomen organ dalam.',
                  descEn: 'Rapid 20-minute CBC hematology, chemistry panels, digital X-Ray, and color Doppler scans.',
                  featured: false,
                },
              ].map((srv) => {
                const IconComp = srv.icon;
                return (
                  <div
                    key={srv.code}
                    className={`p-6 rounded-2xl border transition-all duration-200 flex flex-col justify-between group ${
                      srv.featured
                        ? 'bg-clay-50 border-sanctuary-border-strong shadow-sm hover:shadow-md hover:border-clay-500'
                        : 'bg-sanctuary-canvas hover:bg-sanctuary-surface border-sanctuary-border shadow-sm hover:shadow-md hover:border-sanctuary-border-strong'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="inline-flex items-center gap-2">
                          <div className="w-9 h-9 rounded-xl bg-sanctuary-surface border border-sanctuary-border text-clay-800 flex items-center justify-center shrink-0">
                            <IconComp className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <span className="text-[11px] font-bold uppercase tracking-wider bg-sanctuary-surface text-clay-800 px-2.5 py-1 rounded-lg border border-sanctuary-border">
                            {isId ? srv.tagId : srv.tagEn}
                          </span>
                        </div>

                        {srv.featured && (
                          <span className="text-[11px] font-bold uppercase tracking-wider bg-sanctuary-surface text-clay-800 px-2.5 py-1 rounded-full border border-sanctuary-border-strong">
                            {isId ? srv.badgeId : srv.badgeEn}
                          </span>
                        )}
                      </div>

                      <h3 className="font-heading font-bold text-base sm:text-lg text-sanctuary-espresso group-hover:text-clay-800 transition-colors">
                        {isId ? srv.titleId : srv.titleEn}
                      </h3>
                      <p className="text-xs sm:text-sm text-sanctuary-cocoa mt-2 leading-relaxed">
                        {isId ? srv.descId : srv.descEn}
                      </p>
                    </div>

                    <div className="pt-3 mt-4 border-t border-sanctuary-border flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => handleServiceCardConsult(srv.code, srv.titleId, srv.titleEn)}
                        className="min-h-[40px] py-2 text-xs font-semibold text-clay-800 hover:text-clay-700 inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform cursor-pointer"
                      >
                        <span>{isId ? 'Konsultasi Layanan' : 'Consult Service'}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Interactive Pricing Estimator */}
        <PricingEstimator currentLocale={currentLocale} onEstimateSelected={handleEstimateSelected} />

        {/* 5. Interactive Multi-Step Booking Funnel */}
        <MultiStepBooking currentLocale={currentLocale} prefilledData={prefilledBooking} />

        {/* 6. Medical Case Studies & Recovery Showcase */}
        <CaseStudiesSection currentLocale={currentLocale} />

        {/* 7. Emergency Triage Protocol Guide */}
        <EmergencyTriageGuide currentLocale={currentLocale} />

        {/* 8. Clinic Location & Access */}
        <ClinicLocationSection currentLocale={currentLocale} />
      </main>

      {/* 9. Persistent Mobile Bottom Emergency Bar */}
      <FloatingEmergencyBar currentLocale={currentLocale} />

      {/* 10. Footer */}
      <Footer currentLocale={currentLocale} />
    </div>
  );
}
