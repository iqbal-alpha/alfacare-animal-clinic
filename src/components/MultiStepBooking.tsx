'use client';

import React, { useState, useEffect } from 'react';
import { Locale, Species, WeightClass, UrgencyLevel, AppointmentBooking } from '@/types';
import { DICTIONARY } from '@/data/translations';
import { CLINIC_SERVICES } from '@/data/mockData';
import { BookingSuccessModal } from './BookingSuccessModal';
import {
  Calendar,
  User,
  Heart,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  FileText,
  Cat,
  Dog,
  Rabbit,
  PawPrint,
  Loader2,
} from 'lucide-react';

interface MultiStepBookingProps {
  currentLocale: Locale;
  prefilledData: {
    species?: Species;
    weightClass?: WeightClass;
    serviceCode?: string;
    serviceName?: string;
    estimatedCostIdr?: number;
  } | null;
}

export const MultiStepBooking: React.FC<MultiStepBookingProps> = ({ currentLocale, prefilledData }) => {
  const t = DICTIONARY[currentLocale].booking;
  const isId = currentLocale === 'id';

  const [step, setStep] = useState<number>(1);
  const [successModalOpen, setSuccessModalOpen] = useState<boolean>(false);
  const [completedBooking, setCompletedBooking] = useState<AppointmentBooking | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Form Field State
  const [petName, setPetName] = useState<string>('');
  const [petSpecies, setPetSpecies] = useState<Species>('CAT');
  const [petBreed, setPetBreed] = useState<string>('');
  const [petAge, setPetAge] = useState<string>(isId ? '2 Tahun' : '2 Years');
  const [petWeight, setPetWeight] = useState<WeightClass>('FELINE_STANDARD');

  const [serviceCode, setServiceCode] = useState<string>('VAC-FEL-F3');
  const [serviceName, setServiceName] = useState<string>('Vaksin Kucing F3 (Tricat)');
  const [urgencyLevel, setUrgencyLevel] = useState<UrgencyLevel>('ROUTINE');

  const [appointmentDate, setAppointmentDate] = useState<string>('');
  const [timeSlot, setTimeSlot] = useState<string>('Pagi (09:00 - 12:00 WIB)');
  const [preferredDoctor, setPreferredDoctor] = useState<string>('Dokter Jaga Pertama yang Tersedia');

  const [ownerName, setOwnerName] = useState<string>('');
  const [ownerWhatsApp, setOwnerWhatsApp] = useState<string>('');
  const [ownerEmail, setOwnerEmail] = useState<string>('');
  const [symptomsNotes, setSymptomsNotes] = useState<string>('');
  const [dataConsent, setDataConsent] = useState<boolean>(true);

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    setAppointmentDate(`${yyyy}-${mm}-${dd}`);
  }, []);

  useEffect(() => {
    setPetAge((prev) => {
      if (isId && prev === '2 Years') return '2 Tahun';
      if (!isId && prev === '2 Tahun') return '2 Years';
      return prev;
    });
  }, [isId]);

  // Sync Prefilled Data from Pricing Estimator
  useEffect(() => {
    if (prefilledData) {
      if (prefilledData.species) setPetSpecies(prefilledData.species);
      if (prefilledData.weightClass) setPetWeight(prefilledData.weightClass);
      if (prefilledData.serviceCode) setServiceCode(prefilledData.serviceCode);
      if (prefilledData.serviceName) setServiceName(prefilledData.serviceName);
      setStep(3);
    }
  }, [prefilledData]);

  // Keep default service display name aligned when locale changes
  useEffect(() => {
    const matched = CLINIC_SERVICES.find((s) => s.code === serviceCode);
    if (matched) {
      setServiceName(isId ? matched.nameId : matched.nameEn);
    }
  }, [currentLocale, serviceCode, isId]);

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!petName || petName.trim().length < 2) {
        newErrors.petName = t.errors.petName;
      }
      if (!petAge || petAge.trim().length < 1) {
        newErrors.petAge = t.errors.age;
      }
    } else if (currentStep === 2) {
      if (!serviceCode) {
        newErrors.service = t.errors.service;
      }
    } else if (currentStep === 3) {
      if (!appointmentDate) {
        newErrors.date = t.errors.date;
      }
      if (!timeSlot) {
        newErrors.timeSlot = t.errors.timeSlot;
      }
    } else if (currentStep === 4) {
      if (!ownerName || ownerName.trim().length < 3) {
        newErrors.ownerName = t.errors.ownerName;
      }
      const phoneDigits = ownerWhatsApp.replace(/\D/g, '');
      if (!ownerWhatsApp || phoneDigits.length < 10) {
        newErrors.whatsapp = t.errors.whatsapp;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!ownerEmail || !emailRegex.test(ownerEmail)) {
        newErrors.email = t.errors.email;
      }
      if (!dataConsent) {
        newErrors.consent = t.errors.consent;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => Math.min(prev + 1, 4));
    }
  };

  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(4)) return;

    setSubmitError(null);
    setIsSubmitting(true);

    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const randomCode = Math.floor(100 + Math.random() * 900);
    const bookingCode = `ALFA-${dateStr}-${randomCode}`;

    const booking: AppointmentBooking = {
      bookingCode,
      pet: {
        name: petName,
        species: petSpecies,
        breed: petBreed || undefined,
        ageYears: petAge,
        weightClass: petWeight,
      },
      owner: {
        fullName: ownerName,
        phoneWhatsApp: ownerWhatsApp,
        email: ownerEmail,
        preferredLocale: currentLocale,
        dataConsentApproved: dataConsent,
      },
      serviceCategory: serviceName,
      serviceCode,
      urgencyLevel,
      appointmentDate,
      timeSlot,
      preferredDoctor,
      symptomsNotes,
      estimatedCostIdr: prefilledData?.estimatedCostIdr,
      status: 'PENDING_WHATSAPP',
      createdAt: new Date().toISOString(),
    };

    try {
      const response = await fetch('/api/booking/dispatch', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(booking),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message ||
            (isId
              ? 'Gagal memproses reservasi ke database. Silakan coba kembali.'
              : 'Failed to process booking. Please try again.')
        );
      }

      if (result.bookingCode) {
        booking.bookingCode = result.bookingCode;
      }
      if (result.id) {
        booking.id = result.id;
      }

      setCompletedBooking(booking);
      setSuccessModalOpen(true);
    } catch (err: unknown) {
      const errorMsg =
        err instanceof Error
          ? err.message
          : isId
          ? 'Terjadi kendala saat menyimpan reservasi. Silakan periksa koneksi Anda.'
          : 'An error occurred while saving the booking. Please check your connection.';
      setSubmitError(errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="booking"
      className="scroll-mt-24 py-14 sm:py-16 lg:py-20 bg-sanctuary-apricot border-b border-sanctuary-border"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-sanctuary-surface text-clay-600 border border-sanctuary-border text-xs font-semibold px-3.5 py-1.5 rounded-full mb-3 shadow-sm">
            <Calendar className="w-3.5 h-3.5 text-clay-600" />
            <span>{t.badge}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-sanctuary-espresso tracking-tight">
            {t.title}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-sanctuary-cocoa max-w-xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Step Progress Tracker */}
        <div className="mb-8">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-sanctuary-border -translate-y-1/2 z-0" />
            <div
              className="absolute top-1/2 left-0 h-1 bg-clay-600 -translate-y-1/2 z-0 transition-all duration-300"
              style={{ width: `${((step - 1) / 3) * 100}%` }}
            />

            {[
              { num: 1, label: t.step1 },
              { num: 2, label: t.step2 },
              { num: 3, label: t.step3 },
              { num: 4, label: t.step4 },
            ].map((s) => (
              <div key={s.num} className="relative z-10 flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => {
                    if (s.num < step) setStep(s.num);
                  }}
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-heading font-bold text-xs sm:text-sm border-2 transition-all ${
                    step === s.num
                      ? 'bg-clay-100 text-clay-800 border-clay-600 shadow-sm ring-4 ring-clay-50'
                      : s.num < step
                      ? 'bg-clay-600 text-white border-clay-600 cursor-pointer'
                      : 'bg-sanctuary-surface text-sanctuary-taupe border-sanctuary-border-strong'
                  }`}
                >
                  {s.num < step ? <CheckCircle2 className="w-5 h-5" /> : s.num}
                </button>
                <span
                  className={`text-[11px] font-semibold mt-1.5 hidden sm:inline ${
                    step === s.num
                      ? 'text-sanctuary-espresso'
                      : s.num < step
                      ? 'text-clay-600'
                      : 'text-sanctuary-taupe'
                  }`}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Card Form Container */}
        <div className="bg-sanctuary-surface rounded-3xl p-6 sm:p-10 border border-sanctuary-border shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* STEP 1: Profil Pasien Hewan */}
            {step === 1 && (
              <div className="space-y-5">
                <h3 className="font-heading font-bold text-lg text-sanctuary-espresso flex items-center gap-2 pb-3 border-b border-sanctuary-border">
                  <Heart className="w-5 h-5 text-clay-600" />
                  <span>{t.step1}</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Pet Name */}
                  <div>
                    <label className="block text-xs font-semibold text-sanctuary-espresso mb-1.5">
                      {t.petNameLabel}
                    </label>
                    <input
                      type="text"
                      value={petName}
                      onChange={(e) => setPetName(e.target.value)}
                      placeholder={t.petNamePlaceholder}
                      className="w-full text-sm px-4 py-3 rounded-xl border border-sanctuary-border-strong bg-sanctuary-canvas text-sanctuary-espresso placeholder:text-sanctuary-taupe focus:ring-2 focus:ring-clay-500 focus:border-clay-600 outline-none transition"
                    />
                    {errors.petName && (
                      <p className="text-xs text-coral-800 font-semibold mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.petName}
                      </p>
                    )}
                  </div>

                  {/* Species Selection */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-sanctuary-espresso mb-2">
                      {t.speciesLabel}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {[
                        { id: 'CAT' as Species, label: isId ? 'Kucing' : 'Cat', icon: Cat },
                        { id: 'DOG' as Species, label: isId ? 'Anjing' : 'Dog', icon: Dog },
                        { id: 'RABBIT' as Species, label: isId ? 'Kelinci' : 'Rabbit', icon: Rabbit },
                        { id: 'BIRD_EXOTIC' as Species, label: isId ? 'Eksotik' : 'Exotic', icon: PawPrint },
                      ].map((s) => {
                        const IconComp = s.icon;
                        const isSelected = petSpecies === s.id;
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => {
                              setPetSpecies(s.id);
                              if (s.id === 'CAT') setPetWeight('FELINE_STANDARD');
                              if (s.id === 'DOG') setPetWeight('CANINE_MEDIUM');
                            }}
                            className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer active:scale-[0.98] ${
                              isSelected
                                ? 'border-clay-600 bg-clay-50 text-clay-800 shadow-sm'
                                : 'border-sanctuary-border bg-sanctuary-canvas text-sanctuary-espresso hover:border-sanctuary-border-strong'
                            }`}
                          >
                            <div
                              className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                                isSelected
                                  ? 'bg-clay-600 text-white'
                                  : 'bg-sanctuary-surface text-sanctuary-cocoa border border-sanctuary-border'
                              }`}
                            >
                              <IconComp className="w-4 h-4" />
                            </div>
                            <span className="truncate">{s.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Breed */}
                  <div>
                    <label className="block text-xs font-semibold text-sanctuary-espresso mb-1.5">
                      {t.breedLabel}
                    </label>
                    <input
                      type="text"
                      value={petBreed}
                      onChange={(e) => setPetBreed(e.target.value)}
                      placeholder={t.breedPlaceholder}
                      className="w-full text-sm px-4 py-3 rounded-xl border border-sanctuary-border-strong bg-sanctuary-canvas text-sanctuary-espresso placeholder:text-sanctuary-taupe focus:ring-2 focus:ring-clay-500 focus:border-clay-600 outline-none transition"
                    />
                  </div>

                  {/* Age */}
                  <div>
                    <label className="block text-xs font-semibold text-sanctuary-espresso mb-1.5">
                      {t.ageLabel}
                    </label>
                    <input
                      type="text"
                      value={petAge}
                      onChange={(e) => setPetAge(e.target.value)}
                      placeholder={t.agePlaceholder}
                      className="w-full text-sm px-4 py-3 rounded-xl border border-sanctuary-border-strong bg-sanctuary-canvas text-sanctuary-espresso placeholder:text-sanctuary-taupe focus:ring-2 focus:ring-clay-500 focus:border-clay-600 outline-none transition"
                    />
                    {errors.petAge && (
                      <p className="text-xs text-coral-800 font-semibold mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.petAge}
                      </p>
                    )}
                  </div>
                </div>

                {/* Weight Category Selector */}
                <div>
                  <label className="block text-xs font-semibold text-sanctuary-espresso mb-2">
                    {t.weightCategoryLabel}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: 'FELINE_STANDARD' as WeightClass, label: isId ? 'Kucing / Mini (< 5 kg)' : 'Cat / Small (< 5 kg)' },
                      { id: 'CANINE_MEDIUM' as WeightClass, label: isId ? 'Sedang (5 - 15 kg)' : 'Medium (5 - 15 kg)' },
                      { id: 'CANINE_LARGE' as WeightClass, label: isId ? 'Besar (15 - 30 kg)' : 'Large (15 - 30 kg)' },
                      { id: 'CANINE_EXTRA_LARGE' as WeightClass, label: isId ? 'Ekstra Besar (> 30 kg)' : 'Extra Large (> 30 kg)' },
                    ].map((w) => (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => setPetWeight(w.id)}
                        className={`p-2.5 rounded-xl border text-xs font-semibold transition text-center ${
                          petWeight === w.id
                            ? 'border-clay-600 bg-clay-100 text-clay-800'
                            : 'border-sanctuary-border bg-sanctuary-canvas text-sanctuary-cocoa hover:border-sanctuary-border-strong'
                        }`}
                      >
                        {w.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Layanan Medis & Urgensi */}
            {step === 2 && (
              <div className="space-y-5">
                <h3 className="font-heading font-bold text-lg text-sanctuary-espresso flex items-center gap-2 pb-3 border-b border-sanctuary-border">
                  <FileText className="w-5 h-5 text-clay-600" />
                  <span>{t.step2}</span>
                </h3>

                {/* Urgency Selector */}
                <div>
                  <label className="block text-xs font-semibold text-sanctuary-espresso mb-2">
                    {t.urgencyLabel}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      { id: 'ROUTINE' as UrgencyLevel, label: t.urgencyRoutine },
                      { id: 'URGENT' as UrgencyLevel, label: t.urgencyUrgent },
                      { id: 'EMERGENCY' as UrgencyLevel, label: t.urgencyEmergency },
                    ].map((u) => (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => setUrgencyLevel(u.id)}
                        className={`p-3 rounded-xl border text-xs font-semibold transition flex items-center justify-center gap-2 ${
                          urgencyLevel === u.id
                            ? u.id === 'EMERGENCY'
                              ? 'border-coral-600 bg-coral-50 text-coral-800 ring-2 ring-coral-200'
                              : 'border-clay-600 bg-clay-100 text-clay-800 ring-2 ring-clay-200'
                            : 'border-sanctuary-border bg-sanctuary-canvas text-sanctuary-espresso hover:border-sanctuary-border-strong'
                        }`}
                      >
                        <span>{u.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Service Selection Grid */}
                <div>
                  <label className="block text-xs font-semibold text-sanctuary-espresso mb-2">
                    {t.serviceLabel}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pr-1">
                    {CLINIC_SERVICES.filter((s) => s.category !== 'ADDON').map((service) => {
                      const isSelected = serviceCode === service.code;
                      const title = isId ? service.nameId : service.nameEn;

                      return (
                        <button
                          key={service.code}
                          type="button"
                          onClick={() => {
                            setServiceCode(service.code);
                            setServiceName(title);
                          }}
                          className={`p-3.5 rounded-xl border cursor-pointer transition flex items-center justify-between gap-2 text-left ${
                            isSelected
                              ? 'border-clay-600 bg-clay-50 text-clay-800 font-semibold'
                              : 'border-sanctuary-border bg-sanctuary-surface text-sanctuary-espresso hover:bg-sanctuary-canvas'
                          }`}
                        >
                          <span className="text-xs">{title}</span>
                          {isSelected && <CheckCircle2 className="w-4 h-4 text-clay-600 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Jadwal Kunjungan & Preferensi Dokter */}
            {step === 3 && (
              <div className="space-y-5">
                <h3 className="font-heading font-bold text-lg text-sanctuary-espresso flex items-center gap-2 pb-3 border-b border-sanctuary-border">
                  <Calendar className="w-5 h-5 text-clay-600" />
                  <span>{t.step3}</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Appointment Date */}
                  <div>
                    <label className="block text-xs font-semibold text-sanctuary-espresso mb-1.5">
                      {t.dateLabel}
                    </label>
                    <input
                      type="date"
                      value={appointmentDate}
                      onChange={(e) => setAppointmentDate(e.target.value)}
                      className="w-full text-sm px-4 py-3 rounded-xl border border-sanctuary-border-strong bg-sanctuary-canvas text-sanctuary-espresso focus:ring-2 focus:ring-clay-500 focus:border-clay-600 outline-none transition"
                    />
                    {errors.date && (
                      <p className="text-xs text-coral-800 font-semibold mt-1">{errors.date}</p>
                    )}
                  </div>

                  {/* Doctor Preference */}
                  <div>
                    <label className="block text-xs font-semibold text-sanctuary-espresso mb-1.5">
                      {t.doctorLabel}
                    </label>
                    <select
                      value={preferredDoctor}
                      onChange={(e) => setPreferredDoctor(e.target.value)}
                      className="w-full text-sm px-4 py-3 rounded-xl border border-sanctuary-border-strong bg-sanctuary-canvas text-sanctuary-espresso focus:ring-2 focus:ring-clay-500 focus:border-clay-600 outline-none transition"
                    >
                      <option value="Dokter Jaga Pertama yang Tersedia">
                        {t.anyDoctor}
                      </option>
                      <option value="Drh. Albert Wijaya, Sp.MP (Bedah & Ortopedi)">
                        {isId ? 'Drh. Albert Wijaya, Sp.MP (Bedah & Ortopedi)' : 'Drh. Albert Wijaya, Sp.MP (Surgery & Orthopedics)'}
                      </option>
                      <option value="Drh. Sarah Amalia, M.Si (Dermatologi & Rawat Inap)">
                        {isId ? 'Drh. Sarah Amalia, M.Si (Dermatologi & Rawat Inap)' : 'Drh. Sarah Amalia, M.Si (Dermatology & ICU)'}
                      </option>
                      <option value="Drh. Reno Pratama (Dental & Umum)">
                        {isId ? 'Drh. Reno Pratama (Dental & Umum)' : 'Drh. Reno Pratama (Dental & General Care)'}
                      </option>
                    </select>
                  </div>
                </div>

                {/* Time Slot Selection */}
                <div>
                  <label className="block text-xs font-semibold text-sanctuary-espresso mb-2">
                    {t.timeSlotLabel}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      { value: 'Pagi (09:00 - 12:00 WIB)', labelEn: 'Morning (09:00 - 12:00)' },
                      { value: 'Siang (13:00 - 16:00 WIB)', labelEn: 'Afternoon (13:00 - 16:00)' },
                      { value: 'Sore/Malam (16:30 - 20:30 WIB)', labelEn: 'Evening (16:30 - 20:30)' },
                    ].map((slot) => (
                      <button
                        key={slot.value}
                        type="button"
                        onClick={() => setTimeSlot(slot.value)}
                        className={`p-3 rounded-xl border text-xs font-semibold transition text-center ${
                          timeSlot === slot.value
                            ? 'border-clay-600 bg-clay-100 text-clay-800'
                            : 'border-sanctuary-border bg-sanctuary-canvas text-sanctuary-espresso hover:border-sanctuary-border-strong'
                        }`}
                      >
                        {isId ? slot.value : slot.labelEn}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: Kontak Pemilik & Submit */}
            {step === 4 && (
              <div className="space-y-5">
                <h3 className="font-heading font-bold text-lg text-sanctuary-espresso flex items-center gap-2 pb-3 border-b border-sanctuary-border">
                  <User className="w-5 h-5 text-clay-600" />
                  <span>{t.step4}</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Owner Full Name */}
                  <div>
                    <label className="block text-xs font-semibold text-sanctuary-espresso mb-1.5">
                      {t.ownerNameLabel}
                    </label>
                    <input
                      type="text"
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      placeholder={t.ownerNamePlaceholder}
                      className="w-full text-sm px-4 py-3 rounded-xl border border-sanctuary-border-strong bg-sanctuary-canvas text-sanctuary-espresso placeholder:text-sanctuary-taupe focus:ring-2 focus:ring-clay-500 focus:border-clay-600 outline-none transition"
                    />
                    {errors.ownerName && (
                      <p className="text-xs text-coral-800 font-semibold mt-1">{errors.ownerName}</p>
                    )}
                  </div>

                  {/* Owner WhatsApp */}
                  <div>
                    <label className="block text-xs font-semibold text-sanctuary-espresso mb-1.5">
                      {t.whatsappLabel}
                    </label>
                    <input
                      type="tel"
                      value={ownerWhatsApp}
                      onChange={(e) => setOwnerWhatsApp(e.target.value)}
                      placeholder={t.whatsappPlaceholder}
                      className="w-full text-sm px-4 py-3 rounded-xl border border-sanctuary-border-strong bg-sanctuary-canvas text-sanctuary-espresso placeholder:text-sanctuary-taupe focus:ring-2 focus:ring-clay-500 focus:border-clay-600 outline-none transition"
                    />
                    {errors.whatsapp && (
                      <p className="text-xs text-coral-800 font-semibold mt-1">{errors.whatsapp}</p>
                    )}
                  </div>
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-xs font-semibold text-sanctuary-espresso mb-1.5">
                    {t.emailLabel}
                  </label>
                  <input
                    type="email"
                    value={ownerEmail}
                    onChange={(e) => setOwnerEmail(e.target.value)}
                    placeholder={t.emailPlaceholder}
                    className="w-full text-sm px-4 py-3 rounded-xl border border-sanctuary-border-strong bg-sanctuary-canvas text-sanctuary-espresso placeholder:text-sanctuary-taupe focus:ring-2 focus:ring-clay-500 focus:border-clay-600 outline-none transition"
                  />
                  {errors.email && (
                    <p className="text-xs text-coral-800 font-semibold mt-1">{errors.email}</p>
                  )}
                </div>

                {/* Symptoms / Notes */}
                <div>
                  <label className="block text-xs font-semibold text-sanctuary-espresso mb-1.5">
                    {t.notesLabel}
                  </label>
                  <textarea
                    rows={2}
                    value={symptomsNotes}
                    onChange={(e) => setSymptomsNotes(e.target.value)}
                    placeholder={t.notesPlaceholder}
                    className="w-full text-sm px-4 py-3 rounded-xl border border-sanctuary-border-strong bg-sanctuary-canvas text-sanctuary-espresso placeholder:text-sanctuary-taupe focus:ring-2 focus:ring-clay-500 focus:border-clay-600 outline-none transition"
                  />
                </div>

                {/* PDP Consent Checkbox */}
                <div className="pt-1">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={dataConsent}
                      onChange={(e) => setDataConsent(e.target.checked)}
                      className="w-4 h-4 mt-0.5 rounded text-clay-600 focus:ring-clay-500 accent-clay-600 cursor-pointer"
                    />
                    <span className="text-xs text-sanctuary-cocoa leading-relaxed">
                      {t.consentText}
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="text-xs text-coral-800 font-semibold mt-1">{errors.consent}</p>
                  )}
                </div>
              </div>
            )}

            {/* Error Feedback Banner */}
            {submitError && (
              <div className="mb-4 p-4 rounded-xl bg-coral-50 border border-coral-200 text-coral-800 text-xs sm:text-sm flex items-start gap-3">
                <AlertCircle className="w-5 h-5 flex-shrink-0 text-coral-600 mt-0.5" />
                <div className="flex-1">
                  <p className="font-bold">{isId ? 'Kendala Pengiriman' : 'Submission Issue'}</p>
                  <p className="mt-0.5">{submitError}</p>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-6 border-t border-sanctuary-border">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 text-sanctuary-espresso hover:bg-sanctuary-oat font-semibold text-xs sm:text-sm px-5 py-3 rounded-full border border-sanctuary-border-strong transition disabled:opacity-50 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{t.btnBack}</span>
                </button>
              ) : (
                <div />
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 bg-clay-600 hover:bg-clay-700 active:scale-[0.98] text-white font-semibold text-xs sm:text-sm px-8 py-3.5 rounded-full shadow-sm hover:shadow-md transition cursor-pointer"
                >
                  <span>{t.btnNext}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 bg-clay-600 hover:bg-clay-700 active:scale-[0.98] text-white font-semibold text-sm sm:text-base px-8 py-3.5 rounded-full shadow-sm hover:shadow-md transition disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>{isId ? 'Menyimpan ke Sistem...' : 'Saving Booking...'}</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      <span>{t.btnSubmit}</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Success Modal */}
      <BookingSuccessModal
        isOpen={successModalOpen}
        onClose={() => setSuccessModalOpen(false)}
        bookingData={completedBooking}
        currentLocale={currentLocale}
      />
    </section>
  );
};
