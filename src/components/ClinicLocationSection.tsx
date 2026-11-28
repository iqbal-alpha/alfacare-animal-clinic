'use client';

import React from 'react';
import { Locale } from '@/types';
import { DICTIONARY } from '@/data/translations';
import { MapPin, Clock, Phone, Navigation, Car } from 'lucide-react';

interface ClinicLocationSectionProps {
  currentLocale: Locale;
}

export const ClinicLocationSection: React.FC<ClinicLocationSectionProps> = ({ currentLocale }) => {
  const t = DICTIONARY[currentLocale].location;

  return (
    <section
      id="location"
      className="scroll-mt-24 py-14 sm:py-16 lg:py-20 bg-sanctuary-oat border-b border-sanctuary-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 bg-sanctuary-surface text-sanctuary-espresso border border-sanctuary-border text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-sm">
              <MapPin className="w-3.5 h-3.5 text-clay-600" />
              <span>{t.badge}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-sanctuary-espresso tracking-tight">
              {t.title}
            </h2>

            <p className="text-sanctuary-cocoa text-sm sm:text-base leading-relaxed">
              {t.subtitle}
            </p>

            <div className="space-y-3.5 pt-1">
              <div className="p-4 bg-sanctuary-surface rounded-2xl border border-sanctuary-border shadow-sm flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-clay-50 text-clay-600 flex items-center justify-center shrink-0 border border-sanctuary-border">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-sanctuary-cocoa">{t.addressTitle}</h4>
                  <p className="text-sm font-bold text-sanctuary-espresso mt-0.5">{t.addressValue}</p>
                </div>
              </div>

              <div className="p-4 bg-sanctuary-surface rounded-2xl border border-sanctuary-border shadow-sm flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-bronze-50 text-bronze-700 flex items-center justify-center shrink-0 border border-sanctuary-border">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-sanctuary-cocoa">{t.hoursTitle}</h4>
                  <p className="text-sm font-bold text-sanctuary-espresso mt-0.5">{t.hoursValue}</p>
                </div>
              </div>

              <div className="p-4 bg-sanctuary-surface rounded-2xl border border-sanctuary-border shadow-sm flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-coral-50 text-coral-800 flex items-center justify-center shrink-0 border border-coral-200">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-sanctuary-cocoa">{t.phoneTitle}</h4>
                  <p className="text-sm font-bold text-sanctuary-espresso mt-0.5 tabular-nums">{t.phoneValue}</p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <a
                href="https://maps.google.com/?q=Jl.+Senopati+Raya+No.+88,+Kebayoran+Baru,+Jakarta+Selatan"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-clay-600 hover:bg-clay-700 active:scale-[0.99] text-white font-semibold text-sm px-8 py-3.5 rounded-full shadow-sm hover:shadow-md transition"
              >
                <Navigation className="w-4 h-4" />
                <span>{t.btnOpenMaps}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clinic Facade Presentation */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border-4 border-sanctuary-surface shadow-md aspect-[4/3] bg-sanctuary-apricot">
              <img
                src="/hero/clinic-building.jpg"
                alt="AlfaCare Animal Clinic Modern Medical Facility Entrance"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sanctuary-espresso/80 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 text-white p-4 rounded-2xl bg-sanctuary-espresso/85 backdrop-blur-md border border-white/15 shadow-lg">
                <div className="flex items-center gap-2 text-xs font-bold text-clay-100 mb-1">
                  <Car className="w-4 h-4 shrink-0 text-clay-200" />
                  <span>{t.parkingTitle}</span>
                </div>
                <p className="text-xs text-sanctuary-apricot font-normal leading-relaxed">
                  {t.parkingDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
