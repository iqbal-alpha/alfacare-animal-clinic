'use client';

import React from 'react';
import Image from 'next/image';
import { Locale } from '@/types';
import { DICTIONARY } from '@/data/translations';
import { Phone, Mail, MapPin, ShieldCheck, Clock } from 'lucide-react';

interface FooterProps {
  currentLocale: Locale;
}

export const Footer: React.FC<FooterProps> = ({ currentLocale }) => {
  const t = DICTIONARY[currentLocale].footer;
  const nav = DICTIONARY[currentLocale].nav;
  const isId = currentLocale === 'id';

  const serviceItems = isId
    ? [
        'Bedah & Ortopedi',
        'Rawat Inap Isolasi',
        'Steril Kucing & Anjing',
        'Dental Scaling Inhalasi',
        'USG Doppler Abdomen',
        'Rontgen Digital 2 Posisi',
        'Lab Darah CBC 20 Menit',
        'ICU Inkubator O2',
      ]
    : [
        'Surgery & Orthopedics',
        'Negative-Pressure ICU',
        'Feline & Canine Spay/Neuter',
        'Ultrasonic Dental Scaling',
        'Color Doppler Ultrasound',
        'Digital X-Ray (2 Views)',
        '20-Min CBC Blood Lab',
        '24/7 Oxygen Incubator',
      ];

  return (
    <footer className="bg-sanctuary-apricot text-sanctuary-cocoa pt-14 pb-28 md:pb-14 border-t border-sanctuary-border text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-sanctuary-border">
          {/* Col 1: Brand & Contact Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <Image src="/logo.svg" alt="AlfaCare Animal Clinic Logo" width={32} height={32} className="w-8 h-8" />
              <div className="flex items-center gap-2">
                <span className="font-heading font-bold text-2xl text-sanctuary-espresso tracking-tight">
                  AlfaCare
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider bg-clay-50 text-clay-800 border border-sanctuary-border px-2 py-0.5 rounded-md">
                  {nav.clinicBadge}
                </span>
              </div>
            </div>

            <p className="text-sanctuary-cocoa text-xs sm:text-sm leading-relaxed max-w-sm">{t.about}</p>

            <div className="pt-2 text-sanctuary-cocoa text-xs sm:text-sm space-y-2.5">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-clay-800 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.addressLine}</span>
              </p>
              <p className="flex items-center gap-2.5 tabular-nums flex-wrap">
                <Phone className="w-4 h-4 text-clay-800 shrink-0" aria-hidden="true" />
                <a href="tel:+622155550199" className="font-bold text-sanctuary-espresso hover:text-clay-800 py-1">
                  (021) 5555-0199
                </a>
                <span className="text-sanctuary-cocoa" aria-hidden="true">
                  /
                </span>
                <a
                  href="https://wa.me/6281188997700"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-clay-800 py-1"
                >
                  WhatsApp: 0811-8899-7700
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-clay-800 shrink-0" aria-hidden="true" />
                <a href="mailto:care@alfacare.co.id" className="hover:text-clay-800 py-1">
                  care@alfacare.co.id
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-bronze-700 shrink-0" aria-hidden="true" />
                <span className="text-bronze-700 font-semibold">{t.hoursLine}</span>
              </p>
            </div>
          </div>

          {/* Col 2: Navigation Links (Semantically sound heading & accessible spacing) */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-heading font-bold text-sanctuary-espresso text-sm tracking-wide">{t.quickLinks}</h2>
            <ul className="space-y-1 text-xs sm:text-sm">
              {[
                { href: '#services', id: 'Katalog Layanan Medis', en: 'Medical Services Catalog' },
                { href: '#estimator', id: 'Kalkulator Estimasi Biaya', en: 'Fee Estimator Calculator' },
                { href: '#booking', id: 'Reservasi Jadwal Dokter', en: 'Doctor Appointment Booking' },
                { href: '#cases', id: 'Studi Kasus & Pemulihan', en: 'Clinical Recovery Case Studies' },
                { href: '#emergency', id: 'Panduan Triase IGD 24 Jam', en: '24/7 Emergency Triage Guide' },
                { href: '#location', id: 'Peta Lokasi & Akses Fasilitas', en: 'Clinic Location & Directions' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="min-h-[40px] py-1.5 text-sanctuary-cocoa hover:text-clay-800 transition-colors flex items-center gap-2 font-medium"
                  >
                    <span className="text-clay-800 font-bold" aria-hidden="true">
                      ›
                    </span>
                    <span>{isId ? link.id : link.en}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Medical Capabilities List (Non-Button Flat Styling) */}
          <div className="lg:col-span-4 space-y-3">
            <h2 className="font-heading font-bold text-sanctuary-espresso text-sm tracking-wide">
              {t.medicalServices}
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-sanctuary-cocoa">
              {serviceItems.map((item) => (
                <li key={item} className="flex items-center gap-2 py-1 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-clay-600 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal & PDP Compliance */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sanctuary-cocoa text-xs">
          <p className="font-medium">{t.copyright}</p>
          <p className="flex items-center gap-2 font-medium">
            <ShieldCheck className="w-4 h-4 text-bronze-700 shrink-0" aria-hidden="true" />
            <span>{t.pdpNotice}</span>
          </p>
        </div>
        <div className="mt-3 flex justify-center sm:justify-end">
          <a
            href="https://alfa-studio.web.id"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] tracking-wide text-sanctuary-cocoa/35 hover:text-sanctuary-cocoa/70 transition-colors"
          >
            alfa-studio.web.id
          </a>
        </div>
      </div>
    </footer>
  );
};
