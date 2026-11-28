'use client';

import React from 'react';
import { AppointmentBooking, Locale, Species, UrgencyLevel } from '@/types';
import { DICTIONARY } from '@/data/translations';
import { ModalShell } from './ModalShell';
import { CheckCircle2, MessageSquare, X } from 'lucide-react';

interface BookingSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingData: AppointmentBooking | null;
  currentLocale: Locale;
}

const SPECIES_LABELS: Record<Species, { id: string; en: string }> = {
  CAT: { id: 'Kucing', en: 'Cat' },
  DOG: { id: 'Anjing', en: 'Dog' },
  RABBIT: { id: 'Kelinci', en: 'Rabbit' },
  BIRD_EXOTIC: { id: 'Eksotik', en: 'Exotic' },
};

const URGENCY_LABELS: Record<UrgencyLevel, { id: string; en: string }> = {
  ROUTINE: { id: 'Rutin (Terencana)', en: 'Routine Appointment' },
  URGENT: { id: 'Mendesak (Dalam 24 Jam)', en: 'Urgent (Within 24 Hours)' },
  EMERGENCY: { id: 'Gawat Darurat (Segera)', en: 'Critical Emergency (Immediate)' },
};

export const BookingSuccessModal: React.FC<BookingSuccessModalProps> = ({
  isOpen,
  onClose,
  bookingData,
  currentLocale,
}) => {
  if (!bookingData) return null;

  const t = DICTIONARY[currentLocale].modal;
  const isId = currentLocale === 'id';

  const speciesDisplay = SPECIES_LABELS[bookingData.pet.species]?.[currentLocale] || bookingData.pet.species;
  const urgencyDisplay = URGENCY_LABELS[bookingData.urgencyLevel]?.[currentLocale] || bookingData.urgencyLevel;

  const formattedEstimate = bookingData.estimatedCostIdr
    ? isId
      ? `Rp ${bookingData.estimatedCostIdr.toLocaleString('id-ID')}`
      : `$${Math.round(bookingData.estimatedCostIdr / 15000).toLocaleString('en-US')} (~Rp ${bookingData.estimatedCostIdr.toLocaleString('id-ID')})`
    : null;

  const buildWhatsAppUrl = () => {
    const adminPhone = '6281188997700';

    const message = isId
      ? `Halo Admin AlfaCare Animal Clinic Jakarta, saya ingin melakukan reservasi kunjungan:

[DETAIL PASIEN & HEWAN]
• Kode Tiket: ${bookingData.bookingCode}
• Nama Hewan: ${bookingData.pet.name}
• Spesies / Ras: ${speciesDisplay} (${bookingData.pet.breed || '-'})
• Usia: ${bookingData.pet.ageYears}
• Gejala / Catatan: ${bookingData.symptomsNotes || 'Pemeriksaan rutin / checkup'}

[LAYANAN & JADWAL]
• Layanan: ${bookingData.serviceCategory}
• Tingkat Urgensi: ${urgencyDisplay}
• Rencana Tanggal: ${bookingData.appointmentDate}
• Sesi Waktu: ${bookingData.timeSlot}
• Dokter Preferensi: ${bookingData.preferredDoctor}
${formattedEstimate ? `• Estimasi Biaya Web: ${formattedEstimate}\n` : ''}
[KONTAK PEMILIK]
• Nama Pemilik: ${bookingData.owner.fullName}
• No. WhatsApp: ${bookingData.owner.phoneWhatsApp}
• Email: ${bookingData.owner.email}

Mohon konfirmasi ketersediaan slot ini. Terima kasih!`
      : `Hello AlfaCare Animal Clinic Jakarta Admin, I would like to confirm an appointment booking:

[PATIENT & PET DETAILS]
• Booking Code: ${bookingData.bookingCode}
• Pet Name: ${bookingData.pet.name}
• Species / Breed: ${speciesDisplay} (${bookingData.pet.breed || '-'})
• Age: ${bookingData.pet.ageYears}
• Symptoms / Notes: ${bookingData.symptomsNotes || 'Routine wellness visit'}

[SERVICE & SCHEDULE]
• Service: ${bookingData.serviceCategory}
• Urgency Level: ${urgencyDisplay}
• Scheduled Date: ${bookingData.appointmentDate}
• Time Slot: ${bookingData.timeSlot}
• Preferred Vet: ${bookingData.preferredDoctor}
${formattedEstimate ? `• Estimated Baseline Fee: ${formattedEstimate}\n` : ''}
[OWNER INFORMATION]
• Owner Name: ${bookingData.owner.fullName}
• WhatsApp: ${bookingData.owner.phoneWhatsApp}
• Email: ${bookingData.owner.email}

Please confirm the availability for this slot. Thank you!`;

    return `https://wa.me/${adminPhone}?text=${encodeURIComponent(message)}`;
  };

  return (
    <ModalShell isOpen={isOpen} onClose={onClose} labelledBy="booking-success-title" maxWidthClass="max-w-xl">
      {/* Soft Warm Header Ribbon */}
      <div className="bg-sanctuary-apricot border-b border-sanctuary-border text-sanctuary-espresso p-6 sm:p-7 text-center relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 min-w-[44px] min-h-[44px] text-sanctuary-cocoa hover:text-sanctuary-espresso rounded-full hover:bg-sanctuary-oat transition-colors flex items-center justify-center"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-14 h-14 bg-clay-600 text-white rounded-2xl mx-auto flex items-center justify-center shadow-sm mb-3">
          <CheckCircle2 className="w-8 h-8 stroke-[2.2]" aria-hidden="true" />
        </div>

        <h3 id="booking-success-title" className="text-xl sm:text-2xl font-heading font-bold tracking-tight text-sanctuary-espresso">
          {t.bookingSuccessTitle}
        </h3>
        <p className="text-xs sm:text-sm text-sanctuary-cocoa mt-1">{t.bookingSuccessSubtitle}</p>
      </div>

      {/* Modal Body */}
      <div className="p-6 sm:p-7 space-y-5">
        <div className="bg-clay-50 border border-sanctuary-border-strong p-4 rounded-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-clay-800 block">{t.ticketCode}</span>
          <span className="text-xl sm:text-2xl font-mono font-bold text-sanctuary-espresso tracking-wider tabular-nums">
            {bookingData.bookingCode}
          </span>
        </div>

        <div className="bg-sanctuary-canvas p-4 rounded-2xl border border-sanctuary-border text-xs space-y-2.5">
          <div className="flex justify-between items-center pb-2 border-b border-sanctuary-border gap-3">
            <span className="text-sanctuary-cocoa font-medium">{t.patientLabel}</span>
            <span className="font-semibold text-sanctuary-espresso text-right">
              {bookingData.pet.name} ({speciesDisplay})
            </span>
          </div>
          <div className="flex justify-between items-center pb-2 border-b border-sanctuary-border gap-3">
            <span className="text-sanctuary-cocoa font-medium">{t.serviceLabel}</span>
            <span className="font-semibold text-clay-800 text-right">{bookingData.serviceCategory}</span>
          </div>
          <div className="flex justify-between items-center pb-2 border-b border-sanctuary-border gap-3">
            <span className="text-sanctuary-cocoa font-medium">{t.urgencyLabel}</span>
            <span className="font-semibold text-sanctuary-espresso text-right">{urgencyDisplay}</span>
          </div>
          <div className="flex justify-between items-center pb-2 border-b border-sanctuary-border gap-3">
            <span className="text-sanctuary-cocoa font-medium">{t.scheduleLabel}</span>
            <span className="font-semibold text-sanctuary-espresso text-right tabular-nums">
              {bookingData.appointmentDate} · {bookingData.timeSlot}
            </span>
          </div>
          <div className="flex justify-between items-center pb-2 border-b border-sanctuary-border gap-3">
            <span className="text-sanctuary-cocoa font-medium">{t.doctorLabel}</span>
            <span className="font-semibold text-sanctuary-espresso text-right">{bookingData.preferredDoctor}</span>
          </div>
          {formattedEstimate && (
            <div className="flex justify-between items-center pb-2 border-b border-sanctuary-border gap-3">
              <span className="text-sanctuary-cocoa font-medium">{t.estimateLabel}</span>
              <span className="font-bold text-clay-800 text-right tabular-nums">{formattedEstimate}</span>
            </div>
          )}
          <div className="flex justify-between items-center gap-3">
            <span className="text-sanctuary-cocoa font-medium">{t.ownerLabel}</span>
            <span className="font-semibold text-sanctuary-espresso text-right">
              {bookingData.owner.fullName} ({bookingData.owner.phoneWhatsApp})
            </span>
          </div>
        </div>

        <div className="text-center space-y-3">
          <p className="text-xs text-sanctuary-cocoa font-medium">{t.readyToSendWa}</p>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-clay-600 hover:bg-clay-700 text-white font-semibold text-sm py-3.5 px-6 rounded-full shadow-sm hover:shadow-md transition-all"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            <span>{t.btnOpenWa}</span>
          </a>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] text-xs text-sanctuary-cocoa hover:text-sanctuary-espresso font-semibold underline px-4 py-2 block mx-auto"
          >
            {t.btnClose}
          </button>
        </div>
      </div>
    </ModalShell>
  );
};
