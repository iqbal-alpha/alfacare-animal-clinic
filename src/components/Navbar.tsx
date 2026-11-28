'use client';

import React, { useState } from 'react';
import { Locale } from '@/types';
import { DICTIONARY } from '@/data/translations';
import { PhoneCall, Menu, X } from 'lucide-react';

interface NavbarProps {
  currentLocale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentLocale, onLocaleChange }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = DICTIONARY[currentLocale].nav;

  return (
    <header className="sticky top-0 z-30 w-full border-b border-sanctuary-border bg-sanctuary-surface/95 backdrop-blur-md shadow-sm transition-all">
      {/* Top Status Utility Bar — Soft Warm Tint (panel/status #F6EBE2) */}
      <div className="bg-sanctuary-status text-sanctuary-cocoa px-4 sm:px-6 lg:px-8 py-1.5 text-[11px] font-medium border-b border-sanctuary-border">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-bronze-600 opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-bronze-700" />
            </span>
            <span className="text-sanctuary-espresso font-semibold truncate">{t.doctorOnDuty}</span>
            <span className="text-sanctuary-taupe hidden sm:inline">·</span>
            <span className="text-sanctuary-cocoa hidden sm:inline truncate">
              Jl. Senopati Raya No. 88, South Jakarta
            </span>
          </div>

          <div className="flex items-center shrink-0">
            <a
              href="tel:+622155550199"
              className="flex items-center gap-1.5 text-coral-800 hover:text-coral-600 font-semibold transition-colors whitespace-nowrap"
            >
              <PhoneCall className="w-3 h-3" />
              <span className="sm:hidden">{currentLocale === 'id' ? 'IGD 24 Jam' : '24/7 ER'}</span>
              <span className="hidden sm:inline">
                {currentLocale === 'id' ? 'IGD 24 Jam: (021) 5555-0199' : '24/7 ER Direct: (021) 5555-0199'}
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-4">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2.5 group shrink-0">
          <img
            src="/logo.svg"
            alt="AlfaCare Animal Clinic Logo"
            className="w-9 h-9 group-hover:scale-105 transition-transform"
          />
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-heading font-bold text-lg sm:text-xl text-sanctuary-espresso tracking-tight">
                AlfaCare
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-clay-50 text-clay-800 border border-sanctuary-border px-1.5 py-0.5 rounded">
                Clinic
              </span>
            </div>
            <span className="hidden xl:block text-[10px] font-medium text-sanctuary-taupe -mt-0.5 tracking-wide">
              Animal Medical Center Jakarta
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-[13px] xl:text-sm font-semibold text-sanctuary-espresso">
          <a href="#services" className="hover:text-clay-600 transition-colors whitespace-nowrap">
            {t.services}
          </a>
          <a href="#estimator" className="hover:text-clay-600 transition-colors whitespace-nowrap">
            {t.estimator}
          </a>
          <a href="#cases" className="hover:text-clay-600 transition-colors whitespace-nowrap">
            {t.cases}
          </a>
          <a href="#location" className="hover:text-clay-600 transition-colors whitespace-nowrap">
            {t.location}
          </a>
        </nav>

        {/* Right CTA Actions (Desktop) */}
        <div className="hidden lg:flex items-center gap-2.5 xl:gap-3 shrink-0">
          {/* Segmented Language Selector */}
          <div className="inline-flex items-center rounded-full bg-sanctuary-oat p-0.5 border border-sanctuary-border">
            <button
              type="button"
              onClick={() => onLocaleChange('id')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-full transition-all ${
                currentLocale === 'id'
                  ? 'bg-clay-100 text-clay-800 border border-sanctuary-border-strong shadow-sm'
                  : 'text-sanctuary-cocoa hover:text-sanctuary-espresso border border-transparent'
              }`}
              title="Bahasa Indonesia"
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => onLocaleChange('en')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-full transition-all ${
                currentLocale === 'en'
                  ? 'bg-clay-100 text-clay-800 border border-sanctuary-border-strong shadow-sm'
                  : 'text-sanctuary-cocoa hover:text-sanctuary-espresso border border-transparent'
              }`}
              title="English"
            >
              EN
            </button>
          </div>

          {/* Primary CTA */}
          <a
            href="#booking"
            className="bg-clay-600 hover:bg-clay-700 text-white text-xs xl:text-sm font-semibold px-5 xl:px-6 py-2 rounded-full shadow-sm hover:shadow transition-all flex items-center justify-center whitespace-nowrap shrink-0"
          >
            <span>{t.booking}</span>
          </a>

          {/* Soft-Tinted Emergency Hotline Pill */}
          <a
            href="https://wa.me/6281188997700?text=Halo%20Dokter%20Darurat%20AlfaCare%20Jakarta,%20saya%20membutuhkan%20bantuan%20segera%20untuk%20hewan%20saya"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-coral-50 hover:bg-coral-200/40 text-coral-800 border border-coral-600 text-xs xl:text-sm font-semibold px-3.5 xl:px-4 py-2 rounded-full transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <PhoneCall className="w-3.5 h-3.5 text-coral-600" />
            <span>{t.emergencyHotline}</span>
          </a>
        </div>

        {/* Mobile & Tablet Actions (< lg) */}
        <div className="flex lg:hidden items-center gap-2 sm:gap-2.5">
          <div className="inline-flex items-center rounded-full bg-sanctuary-oat p-0.5 border border-sanctuary-border">
            <button
              type="button"
              onClick={() => onLocaleChange('id')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-full transition-all ${
                currentLocale === 'id'
                  ? 'bg-clay-100 text-clay-800 border border-sanctuary-border-strong'
                  : 'text-sanctuary-cocoa hover:text-sanctuary-espresso border border-transparent'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => onLocaleChange('en')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-full transition-all ${
                currentLocale === 'en'
                  ? 'bg-clay-100 text-clay-800 border border-sanctuary-border-strong'
                  : 'text-sanctuary-cocoa hover:text-sanctuary-espresso border border-transparent'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="https://wa.me/6281188997700?text=Halo%20Dokter%20Darurat%20AlfaCare%20Jakarta,%20saya%20membutuhkan%20bantuan%20segera%20untuk%20hewan%20saya"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 bg-coral-50 hover:bg-coral-200/40 text-coral-800 border border-coral-600 text-xs font-semibold px-3 py-1.5 rounded-full"
          >
            <PhoneCall className="w-3.5 h-3.5 text-coral-600" />
            <span>{t.emergencyHotline}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-sanctuary-espresso hover:bg-sanctuary-oat rounded-lg border border-sanctuary-border transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer (< lg, z-50) */}
      {mobileMenuOpen && (
        <div className="lg:hidden relative z-50 border-t border-sanctuary-border bg-sanctuary-surface px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <a
            href="#services"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-semibold text-sanctuary-espresso py-2.5 border-b border-sanctuary-border hover:text-clay-600 transition-colors"
          >
            {t.services}
          </a>
          <a
            href="#estimator"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-semibold text-sanctuary-espresso py-2.5 border-b border-sanctuary-border hover:text-clay-600 transition-colors"
          >
            {t.estimator}
          </a>
          <a
            href="#cases"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-semibold text-sanctuary-espresso py-2.5 border-b border-sanctuary-border hover:text-clay-600 transition-colors"
          >
            {t.cases}
          </a>
          <a
            href="#location"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-semibold text-sanctuary-espresso py-2.5 border-b border-sanctuary-border hover:text-clay-600 transition-colors"
          >
            {t.location}
          </a>
          <div className="pt-3 flex flex-col gap-2.5">
            <a
              href="#booking"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center bg-clay-600 hover:bg-clay-700 text-white font-semibold py-3 rounded-full shadow-sm transition-all"
            >
              {t.booking}
            </a>
            <a
              href="tel:+622155550199"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center bg-coral-600 hover:bg-coral-700 text-white font-semibold py-3 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{currentLocale === 'id' ? 'Hubungi Dokter IGD (24 Jam)' : 'Call 24/7 Emergency Vet'}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
