'use client';

import React from 'react';
import { Locale } from '@/types';
import { DICTIONARY } from '@/data/translations';
import { Phone, Mail, MapPin, ShieldCheck, Clock } from 'lucide-react';

interface FooterProps {
  currentLocale: Locale;
}

export const Footer: React.FC<FooterProps> = ({ currentLocale }) => {
  const t = DICTIONARY[currentLocale].footer;
  const isId = currentLocale === 'id';

  const serviceChips = isId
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
              <img
                src="/logo.svg"
                alt="AlfaCare Animal Clinic Logo"
                className="w-8 h-8"
              />
              <div className="flex items-center gap-2">
                <span className="font-heading font-bold text-2xl text-sanctuary-espresso tracking-tight">
                  AlfaCare
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-clay-50 text-clay-800 border border-sanctuary-border px-2 py-0.5 rounded-md">
                  Clinic
                </span>
              </div>
            </div>

            <p className="text-sanctuary-cocoa text-xs sm:text-sm leading-relaxed max-w-sm">
              {t.about}
            </p>

            <div className="pt-2 text-sanctuary-cocoa text-xs sm:text-sm space-y-2.5">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-clay-600 shrink-0 mt-0.5" />
                <span>Jl. Senopati Raya No. 88, Kebayoran Baru, Jakarta Selatan 12190</span>
              </p>
              <p className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-clay-600 shrink-0" />
                <span className="font-bold text-sanctuary-espresso">(021) 5555-0199</span>
                <span className="text-sanctuary-taupe">/</span>
                <span>WhatsApp: 0811-8899-7700</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-clay-600 shrink-0" />
                <span>care@alfacare.co.id</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-bronze-700 shrink-0" />
                <span className="text-bronze-700 font-semibold">{t.hoursLine}</span>
              </p>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading font-bold text-sanctuary-espresso text-sm tracking-wide">
              {t.quickLinks}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a href="#services" className="text-sanctuary-cocoa hover:text-clay-600 transition-colors flex items-center gap-1.5 font-medium">
                  <span className="text-clay-600 font-bold">›</span>
                  <span>{isId ? 'Katalog Layanan Medis' : 'Medical Services Catalog'}</span>
                </a>
              </li>
              <li>
                <a href="#estimator" className="text-sanctuary-cocoa hover:text-clay-600 transition-colors flex items-center gap-1.5 font-medium">
                  <span className="text-clay-600 font-bold">›</span>
                  <span>{isId ? 'Kalkulator Estimasi Biaya' : 'Fee Estimator Calculator'}</span>
                </a>
              </li>
              <li>
                <a href="#booking" className="text-sanctuary-cocoa hover:text-clay-600 transition-colors flex items-center gap-1.5 font-medium">
                  <span className="text-clay-600 font-bold">›</span>
                  <span>{isId ? 'Reservasi Jadwal Dokter' : 'Doctor Appointment Booking'}</span>
                </a>
              </li>
              <li>
                <a href="#cases" className="text-sanctuary-cocoa hover:text-clay-600 transition-colors flex items-center gap-1.5 font-medium">
                  <span className="text-clay-600 font-bold">›</span>
                  <span>{isId ? 'Studi Kasus & Pemulihan' : 'Clinical Recovery Case Studies'}</span>
                </a>
              </li>
              <li>
                <a href="#location" className="text-sanctuary-cocoa hover:text-clay-600 transition-colors flex items-center gap-1.5 font-medium">
                  <span className="text-clay-600 font-bold">›</span>
                  <span>{isId ? 'Peta Lokasi & Akses Fasilitas' : 'Clinic Location & Directions'}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Medical Services Chips */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-heading font-bold text-sanctuary-espresso text-sm tracking-wide">
              {t.medicalServices}
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {serviceChips.map((chip) => (
                <span
                  key={chip}
                  className="p-2.5 rounded-xl bg-sanctuary-surface text-sanctuary-espresso border border-sanctuary-border font-semibold shadow-sm"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal & PDP Compliance */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sanctuary-cocoa text-xs">
          <p className="font-medium">{t.copyright}</p>
          <p className="flex items-center gap-2 font-medium">
            <ShieldCheck className="w-4 h-4 text-bronze-700 shrink-0" />
            <span>{t.pdpNotice}</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
