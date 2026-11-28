'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Locale } from '@/types';
import { DICTIONARY } from '@/data/translations';
import { PhoneCall, Menu, X } from 'lucide-react';

interface NavbarProps {
  currentLocale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentLocale, onLocaleChange }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const t = DICTIONARY[currentLocale].nav;

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const firstLink = drawerRef.current?.querySelector<HTMLElement>('a[href], button');
    firstLink?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);

  const closeDrawer = () => setMobileMenuOpen(false);

  return (
    <>
      <header className="sticky top-0 z-30 w-full border-b border-sanctuary-border bg-sanctuary-surface/95 backdrop-blur-md shadow-sm transition-all">
        {/* Top Status Utility Bar */}
        <div className="bg-sanctuary-status text-sanctuary-cocoa px-4 sm:px-6 lg:px-8 py-1.5 text-xs font-medium border-b border-sanctuary-border">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-bronze-600 opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-bronze-700" />
              </span>
              <span className="text-sanctuary-espresso font-semibold truncate">{t.doctorOnDuty}</span>
              <span className="text-sanctuary-taupe hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="text-sanctuary-cocoa hidden sm:inline truncate">{t.clinicLocationBar}</span>
            </div>

            <div className="flex items-center shrink-0">
              <a
                href="tel:+622155550199"
                className="flex items-center gap-1.5 text-coral-800 hover:text-coral-600 font-semibold transition-colors whitespace-nowrap py-1"
              >
                <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="sm:hidden">{t.callErShort}</span>
                <span className="hidden sm:inline">{t.callErDirect}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-4">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2.5 group shrink-0">
            <Image
              src="/logo.svg"
              alt="AlfaCare Animal Clinic Logo"
              width={36}
              height={36}
              className="w-9 h-9 group-hover:scale-105 transition-transform"
              priority
            />
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-heading font-bold text-lg sm:text-xl text-sanctuary-espresso tracking-tight">
                  AlfaCare
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider bg-clay-50 text-clay-800 border border-sanctuary-border px-2 py-0.5 rounded">
                  {t.clinicBadge}
                </span>
              </div>
              <span className="hidden xl:block text-[11px] font-medium text-sanctuary-cocoa -mt-0.5 tracking-wide">
                {t.brandSub}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links (5 top-level items) */}
          <nav
            aria-label={currentLocale === 'id' ? 'Navigasi Utama' : 'Primary Navigation'}
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] xl:text-sm font-semibold text-sanctuary-espresso"
          >
            <a href="#services" className="py-2 hover:text-clay-600 transition-colors whitespace-nowrap">
              {t.services}
            </a>
            <a href="#estimator" className="py-2 hover:text-clay-600 transition-colors whitespace-nowrap">
              {t.estimator}
            </a>
            <a href="#cases" className="py-2 hover:text-clay-600 transition-colors whitespace-nowrap">
              {t.cases}
            </a>
            <a href="#emergency" className="py-2 hover:text-coral-800 transition-colors whitespace-nowrap">
              {t.triage}
            </a>
            <a href="#location" className="py-2 hover:text-clay-600 transition-colors whitespace-nowrap">
              {t.location}
            </a>
          </nav>

          {/* Right CTA Actions (Desktop) */}
          <div className="hidden lg:flex items-center gap-2.5 xl:gap-3 shrink-0">
            <div
              role="group"
              aria-label={currentLocale === 'id' ? 'Pilihan Bahasa' : 'Language Switcher'}
              className="inline-flex items-center gap-1 rounded-full bg-sanctuary-oat p-1 border border-sanctuary-border"
            >
              <button
                type="button"
                onClick={() => onLocaleChange('id')}
                aria-pressed={currentLocale === 'id'}
                className={`min-w-[36px] min-h-[32px] px-2.5 text-xs font-semibold rounded-full transition-all ${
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
                aria-pressed={currentLocale === 'en'}
                className={`min-w-[36px] min-h-[32px] px-2.5 text-xs font-semibold rounded-full transition-all ${
                  currentLocale === 'en'
                    ? 'bg-clay-100 text-clay-800 border border-sanctuary-border-strong shadow-sm'
                    : 'text-sanctuary-cocoa hover:text-sanctuary-espresso border border-transparent'
                }`}
                title="English"
              >
                EN
              </button>
            </div>

            <a
              href="#booking"
              className="min-h-[40px] bg-clay-600 hover:bg-clay-700 text-white text-xs xl:text-sm font-semibold px-5 xl:px-6 py-2 rounded-full shadow-sm hover:shadow transition-all flex items-center justify-center whitespace-nowrap shrink-0"
            >
              <span>{t.booking}</span>
            </a>

            <a
              href="tel:+622155550199"
              className="min-h-[40px] bg-coral-50 hover:bg-coral-200/40 text-coral-800 border border-coral-600 text-xs xl:text-sm font-semibold px-3.5 xl:px-4 py-2 rounded-full transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <PhoneCall className="w-3.5 h-3.5 text-coral-600" aria-hidden="true" />
              <span>{t.emergencyHotline}</span>
            </a>
          </div>

          {/* Mobile & Tablet Actions (< lg) */}
          <div className="flex lg:hidden items-center gap-2">
            <div
              role="group"
              aria-label={currentLocale === 'id' ? 'Pilihan Bahasa' : 'Language Switcher'}
              className="inline-flex items-center gap-1 rounded-full bg-sanctuary-oat p-1 border border-sanctuary-border"
            >
              <button
                type="button"
                onClick={() => onLocaleChange('id')}
                aria-pressed={currentLocale === 'id'}
                className={`min-w-[36px] min-h-[34px] px-2.5 text-xs font-semibold rounded-full transition-all ${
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
                aria-pressed={currentLocale === 'en'}
                className={`min-w-[36px] min-h-[34px] px-2.5 text-xs font-semibold rounded-full transition-all ${
                  currentLocale === 'en'
                    ? 'bg-clay-100 text-clay-800 border border-sanctuary-border-strong'
                    : 'text-sanctuary-cocoa hover:text-sanctuary-espresso border border-transparent'
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="tel:+622155550199"
              className="hidden sm:inline-flex min-h-[40px] items-center gap-1.5 bg-coral-50 hover:bg-coral-200/40 text-coral-800 border border-coral-600 text-xs font-semibold px-3.5 py-2 rounded-full"
            >
              <PhoneCall className="w-3.5 h-3.5 text-coral-600" aria-hidden="true" />
              <span>{t.emergencyHotline}</span>
            </a>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-sanctuary-espresso hover:bg-sanctuary-oat rounded-xl border border-sanctuary-border transition-colors"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Drawer Hoisted at z-50 (Strictly Above z-40 FloatingEmergencyBar) */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={currentLocale === 'id' ? 'Menu Navigasi' : 'Navigation Menu'}
          className="fixed inset-0 z-50 lg:hidden bg-sanctuary-espresso/55 backdrop-blur-sm flex flex-col justify-start"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeDrawer();
          }}
        >
          <div
            ref={drawerRef}
            className="bg-sanctuary-surface border-b border-sanctuary-border px-5 pt-4 pb-7 shadow-xl space-y-2 max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-sanctuary-border">
              <span className="font-heading font-bold text-base text-sanctuary-espresso">
                AlfaCare {t.clinicBadge}
              </span>
              <button
                type="button"
                onClick={closeDrawer}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border border-sanctuary-border text-sanctuary-espresso hover:bg-sanctuary-oat"
                aria-label="Close Menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col">
              <a
                href="#services"
                onClick={closeDrawer}
                className="min-h-[44px] flex items-center text-base font-semibold text-sanctuary-espresso border-b border-sanctuary-border hover:text-clay-600 transition-colors"
              >
                {t.services}
              </a>
              <a
                href="#estimator"
                onClick={closeDrawer}
                className="min-h-[44px] flex items-center text-base font-semibold text-sanctuary-espresso border-b border-sanctuary-border hover:text-clay-600 transition-colors"
              >
                {t.estimator}
              </a>
              <a
                href="#cases"
                onClick={closeDrawer}
                className="min-h-[44px] flex items-center text-base font-semibold text-sanctuary-espresso border-b border-sanctuary-border hover:text-clay-600 transition-colors"
              >
                {t.cases}
              </a>
              <a
                href="#emergency"
                onClick={closeDrawer}
                className="min-h-[44px] flex items-center text-base font-semibold text-coral-800 border-b border-sanctuary-border hover:text-coral-600 transition-colors"
              >
                {t.triage}
              </a>
              <a
                href="#location"
                onClick={closeDrawer}
                className="min-h-[44px] flex items-center text-base font-semibold text-sanctuary-espresso border-b border-sanctuary-border hover:text-clay-600 transition-colors"
              >
                {t.location}
              </a>
            </nav>

            <div className="pt-3 flex flex-col gap-3">
              <a
                href="#booking"
                onClick={closeDrawer}
                className="w-full min-h-[44px] flex items-center justify-center bg-clay-600 hover:bg-clay-700 text-white font-semibold py-3 rounded-full shadow-sm transition-all"
              >
                {t.booking}
              </a>
              <a
                href="tel:+622155550199"
                onClick={closeDrawer}
                className="w-full min-h-[44px] bg-coral-600 hover:bg-coral-700 text-white font-semibold py-3 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <PhoneCall className="w-4 h-4" aria-hidden="true" />
                <span>{currentLocale === 'id' ? 'Hubungi Dokter IGD (24 Jam)' : 'Call 24/7 Emergency Vet'}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
