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
      {/* 1-Tap Emergency Call */}
      <a
        href="tel:+622155550199"
        className="flex-1 bg-coral-600 hover:bg-coral-700 active:scale-[0.98] text-white font-semibold text-xs py-3 px-3 rounded-full shadow-sm flex items-center justify-center gap-1.5 transition"
      >
        <PhoneCall className="w-4 h-4" />
        <span>{isId ? 'IGD Darurat 24 Jam' : '24/7 ER Hotline'}</span>
      </a>

      {/* 1-Tap Booking Scroll */}
      <a
        href="#booking"
        className="flex-1 bg-clay-600 hover:bg-clay-700 active:scale-[0.98] text-white font-semibold text-xs py-3 px-3 rounded-full shadow-sm flex items-center justify-center gap-1.5 transition"
      >
        <Calendar className="w-4 h-4" />
        <span>{isId ? 'Book Appointment' : 'Book Appointment'}</span>
      </a>
    </div>
  );
};
