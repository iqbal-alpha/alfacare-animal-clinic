'use client';

import React from 'react';
import { AppointmentBooking, Locale } from '@/types';
import { DICTIONARY } from '@/data/translations';
import { CheckCircle2, MessageSquare, X } from 'lucide-react';

interface BookingSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingData: AppointmentBooking | null;
  currentLocale: Locale;
}

export const BookingSuccessModal: React.FC<BookingSuccessModalProps> = ({
  isOpen,
  onClose,
  bookingData,
  currentLocale,
}) => {
  if (!isOpen || !bookingData) return null;

  const t = DICTIONARY[currentLocale].modal;
  const isId = currentLocale === 'id';

  const buildWhatsAppUrl = () => {
    const adminPhone = '6281188997700';

    let message = '';
    if (isId) {
      message = `Halo Admin AlfaCare Animal Clinic Jakarta, saya ingin melakukan reservasi kunjungan:

[DETAIL PASIEN & HEWAN]
• Kode Tiket: ${bookingData.bookingCode}
• Nama Hewan: ${bookingData.pet.name}
• Spesies / Ras: ${bookingData.pet.species} (${bookingData.pet.breed || '-'})
• Kategori Berat: ${bookingData.pet.weightClass}
• Usia: ${bookingData.pet.ageYears}
• Gejala / Catatan: ${bookingData.symptomsNotes || 'Pemeriksaan rutin / checkup'}

[LAYANAN & JADWAL]
• Layanan: ${bookingData.serviceCategory}
• Tingkat Urgensi: ${bookingData.urgencyLevel}
• Rencana Tanggal: ${bookingData.appointmentDate}
• Sesi Waktu: ${bookingData.timeSlot}
• Dokter Preferensi: ${bookingData.preferredDoctor}
${bookingData.estimatedCostIdr ? `• Estimasi Biaya Web: Rp ${bookingData.estimatedCostIdr.toLocaleString('id-ID')}` : ''}

[KONTAK PEMILIK]
• Nama Pemilik: ${bookingData.owner.fullName}
• No. WhatsApp: ${bookingData.owner.phoneWhatsApp}
• Email: ${bookingData.owner.email}

Mohon konfirmasi ketersediaan slot ini. Terima kasih!`;
    } else {
      message = `Hello AlfaCare Animal Clinic Jakarta Admin, I would like to confirm an appointment booking:

[PATIENT & PET DETAILS]
• Booking Code: ${bookingData.bookingCode}
• Pet Name: ${bookingData.pet.name}
• Species / Breed: ${bookingData.pet.species} (${bookingData.pet.breed || '-'})
• Weight Class: ${bookingData.pet.weightClass}
• Age: ${bookingData.pet.ageYears}
• Symptoms / Notes: ${bookingData.symptomsNotes || 'Routine wellness visit'}

[SERVICE & SCHEDULE]
• Service: ${bookingData.serviceCategory}
• Urgency Level: ${bookingData.urgencyLevel}
• Scheduled Date: ${bookingData.appointmentDate}
• Time Slot: ${bookingData.timeSlot}
• Preferred Vet: ${bookingData.preferredDoctor}
${bookingData.estimatedCostIdr ? `• Estimated Baseline Fee: Rp ${bookingData.estimatedCostIdr.toLocaleString('id-ID')}` : ''}

[OWNER INFORMATION]
• Owner Name: ${bookingData.owner.fullName}
• WhatsApp: ${bookingData.owner.phoneWhatsApp}
• Email: ${bookingData.owner.email}

Please confirm the availability for this slot. Thank you!`;
    }

    return `https://wa.me/${adminPhone}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-sanctuary-espresso/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-xl bg-sanctuary-surface rounded-3xl shadow-xl border border-sanctuary-border overflow-hidden">
        {/* Soft Warm Header Ribbon */}
        <div className="bg-sanctuary-apricot border-b border-sanctuary-border text-sanctuary-espresso p-6 sm:p-7 text-center relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-sanctuary-cocoa hover:text-sanctuary-espresso rounded-full hover:bg-sanctuary-oat transition-colors"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-14 h-14 bg-clay-600 text-white rounded-2xl mx-auto flex items-center justify-center shadow-sm mb-3">
            <CheckCircle2 className="w-8 h-8 stroke-[2.2]" />
          </div>

          <h3 className="text-xl sm:text-2xl font-heading font-bold tracking-tight text-sanctuary-espresso">
            {t.bookingSuccessTitle}
          </h3>
          <p className="text-xs sm:text-sm text-sanctuary-cocoa mt-1">
            {t.bookingSuccessSubtitle}
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7 space-y-5">
          {/* Ticket Badge */}
          <div className="bg-clay-50 border border-sanctuary-border-strong p-4 rounded-2xl text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-clay-800 block">
              {t.ticketCode}
            </span>
            <span className="text-xl sm:text-2xl font-mono font-bold text-sanctuary-espresso tracking-wider tabular-nums">
              {bookingData.bookingCode}
            </span>
          </div>

          {/* Booking Summary Card */}
          <div className="bg-sanctuary-canvas p-4 rounded-2xl border border-sanctuary-border text-xs space-y-2.5">
            <div className="flex justify-between items-center pb-2 border-b border-sanctuary-border gap-3">
              <span className="text-sanctuary-cocoa font-medium">{t.patientLabel}</span>
              <span className="font-semibold text-sanctuary-espresso text-right">
                {bookingData.pet.name} ({bookingData.pet.species})
              </span>
            </div>
            <div className="flex justify-between items-center pb-2 border-b border-sanctuary-border gap-3">
              <span className="text-sanctuary-cocoa font-medium">{t.serviceLabel}</span>
              <span className="font-semibold text-clay-600 text-right">
                {bookingData.serviceCategory}
              </span>
            </div>
            <div className="flex justify-between items-center pb-2 border-b border-sanctuary-border gap-3">
              <span className="text-sanctuary-cocoa font-medium">{t.scheduleLabel}</span>
              <span className="font-semibold text-sanctuary-espresso text-right tabular-nums">
                {bookingData.appointmentDate} · {bookingData.timeSlot}
              </span>
            </div>
            {bookingData.estimatedCostIdr && (
              <div className="flex justify-between items-center pb-2 border-b border-sanctuary-border gap-3">
                <span className="text-sanctuary-cocoa font-medium">{t.estimateLabel}</span>
                <span className="font-bold text-clay-600 text-right tabular-nums">
                  Rp {bookingData.estimatedCostIdr.toLocaleString('id-ID')}
                </span>
              </div>
            )}
            <div className="flex justify-between items-center gap-3">
              <span className="text-sanctuary-cocoa font-medium">{t.ownerLabel}</span>
              <span className="font-semibold text-sanctuary-espresso text-right">
                {bookingData.owner.fullName} ({bookingData.owner.phoneWhatsApp})
              </span>
            </div>
          </div>

          {/* WhatsApp Direct Action */}
          <div className="text-center space-y-3">
            <p className="text-xs text-sanctuary-cocoa font-medium">
              {t.readyToSendWa}
            </p>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-clay-600 hover:bg-clay-700 text-white font-semibold text-sm py-3.5 px-6 rounded-full shadow-sm hover:shadow-md transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t.btnOpenWa}</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="text-xs text-sanctuary-cocoa hover:text-sanctuary-espresso font-semibold underline pt-1 block mx-auto"
            >
              {t.btnClose}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
