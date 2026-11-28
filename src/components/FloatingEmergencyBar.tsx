'use client';

import React from 'react';
import { Locale } from '@/types';
import { PhoneCall, Calendar } from 'lucide-react';

interface FloatingEmergencyBarProps {
  currentLocale: Locale;
}

export const FloatingEmergencyBar: React.FC<FloatingEmergencyBarProps> = ({ currentLocale }) => {
  const isId = currentLocale === 'id';

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-sanctuary-surface/95 backdrop-blur-md border-t border-sanctuary-border-strong px-3 py-2.5 shadow-lg flex items-center gap-2.5">
      {/* 1-Tap Urgent Voice Call (Deep Coral-Rose >= 5.1:1) */}
      <a
        href="tel:+622155550199"
        className="flex-1 min-h-[44px] bg-coral-600 hover:bg-coral-700 active:scale-[0.98] text-white font-semibold text-xs py-2.5 px-3 rounded-full shadow-sm flex items-center justify-center gap-1.5 transition"
      >
        <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{isId ? 'IGD Darurat 24 Jam' : '24/7 ER Hotline'}</span>
      </a>

      {/* Distinct Outlined Routine Booking Scroll */}
      <a
        href="#booking"
        className="flex-1 min-h-[44px] bg-sanctuary-surface hover:bg-clay-50 active:scale-[0.98] text-clay-800 border-2 border-clay-600 font-semibold text-xs py-2.5 px-3 rounded-full shadow-sm flex items-center justify-center gap-1.5 transition"
      >
        <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{isId ? 'Reservasi Jadwal' : 'Book Appointment'}</span>
      </a>
    </div>
  );
};
