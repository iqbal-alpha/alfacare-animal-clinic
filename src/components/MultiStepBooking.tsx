'use client';

import React, { useState, useEffect, useMemo } from 'react';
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
  PhoneCall,
} from 'lucide-react';

export interface PrefilledBookingData {
  species?: Species;
  weightClass?: WeightClass;
  serviceCode?: string;
  serviceName?: string;
  addonCodes?: string[];
  inpatientDays?: number;
  emergencyActive?: boolean;
  estimatedCostIdr?: number;
  lockNonce?: number;
}

interface MultiStepBookingProps {
  currentLocale: Locale;
  prefilledData: PrefilledBookingData | null;
}

type BookingServiceCategoryTab = 'ALL' | 'CONSULT' | 'CARE' | 'SURGERY';

function getTodayIso(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function getTomorrowIso(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const yyyy = tomorrow.getFullYear();
  const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
  const dd = String(tomorrow.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

const TIME_SLOTS = [
  { id: 'IMMEDIATE', labelId: 'Segera (Kedatangan IGD Hari Ini)', labelEn: 'Immediate (Today ER Arrival)', urgentOnly: true },
  { id: 'MORNING', labelId: 'Pagi (09:00 - 12:00 WIB)', labelEn: 'Morning (09:00 - 12:00)', urgentOnly: false },
  { id: 'AFTERNOON', labelId: 'Siang (13:00 - 16:00 WIB)', labelEn: 'Afternoon (13:00 - 16:00)', urgentOnly: false },
  { id: 'EVENING', labelId: 'Sore/Malam (16:30 - 20:30 WIB)', labelEn: 'Evening (16:30 - 20:30)', urgentOnly: false },
];

const DOCTORS = [
  { id: 'any', labelId: 'Dokter Jaga Pertama yang Tersedia (Tercepat)', labelEn: 'First Available On-Duty Vet (Fastest)' },
  { id: 'albert', labelId: 'Drh. Albert Wijaya, Sp.MP (Bedah & Ortopedi)', labelEn: 'Drh. Albert Wijaya, Sp.MP (Surgery & Orthopedics)' },
  { id: 'sarah', labelId: 'Drh. Sarah Amalia, M.Si (Dermatologi & Rawat Inap)', labelEn: 'Drh. Sarah Amalia, M.Si (Dermatology & ICU)' },
  { id: 'reno', labelId: 'Drh. Reno Pratama (Dental & Umum)', labelEn: 'Drh. Reno Pratama (Dental & General Care)' },
];

export const MultiStepBooking: React.FC<MultiStepBookingProps> = ({ currentLocale, prefilledData }) => {
  const t = DICTIONARY[currentLocale].booking;
  const estT = DICTIONARY[currentLocale].estimator;
  const isId = currentLocale === 'id';

  const [step, setStep] = useState<number>(1);
  const [successModalOpen, setSuccessModalOpen] = useState<boolean>(false);
  const [completedBooking, setCompletedBooking] = useState<AppointmentBooking | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Patient Profile
  const [petName, setPetName] = useState<string>('');
  const [petSpecies, setPetSpecies] = useState<Species>('CAT');
  const [petBreed, setPetBreed] = useState<string>('');
  const [petAge, setPetAge] = useState<string>('');
  const [petWeight, setPetWeight] = useState<WeightClass>('FELINE_STANDARD');

  // Service & Urgency
  const [serviceTab, setServiceTab] = useState<BookingServiceCategoryTab>('ALL');
  const [serviceCode, setServiceCode] = useState<string>('VAC-FEL-F3');
  const [serviceName, setServiceName] = useState<string>('Vaksin Kucing F3 (Tricat)');
  const [urgencyLevel, setUrgencyLevel] = useState<UrgencyLevel>('ROUTINE');

  // Locked Estimate Sync
  const [lockedEstimateIdr, setLockedEstimateIdr] = useState<number | undefined>(undefined);
  const [estimateClearedNotice, setEstimateClearedNotice] = useState<boolean>(false);

  // Schedule & Vet
  const [todayIso, setTodayIso] = useState<string>('');
  const [appointmentDate, setAppointmentDate] = useState<string>('');
  const [timeSlotId, setTimeSlotId] = useState<string>('MORNING');
  const [doctorId, setDoctorId] = useState<string>('any');

  // Owner Contact
  const [ownerName, setOwnerName] = useState<string>('');
  const [ownerWhatsApp, setOwnerWhatsApp] = useState<string>('');
  const [ownerEmail, setOwnerEmail] = useState<string>('');
  const [symptomsNotes, setSymptomsNotes] = useState<string>('');
  const [dataConsent, setDataConsent] = useState<boolean>(true);

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setTodayIso(getTodayIso());
    setAppointmentDate(getTomorrowIso());
  }, []);

  // Sync Prefilled Data from Pricing Estimator or Services Card without bypassing incomplete Step 1
  useEffect(() => {
    if (!prefilledData) return;

    if (prefilledData.species) setPetSpecies(prefilledData.species);
    if (prefilledData.weightClass) setPetWeight(prefilledData.weightClass);
    if (prefilledData.serviceCode) setServiceCode(prefilledData.serviceCode);
    if (prefilledData.serviceName) setServiceName(prefilledData.serviceName);
    if (prefilledData.emergencyActive) {
      setUrgencyLevel('EMERGENCY');
      setAppointmentDate(getTodayIso());
      setTimeSlotId('IMMEDIATE');
    } else if (prefilledData.estimatedCostIdr !== undefined) {
      setUrgencyLevel('ROUTINE');
    }
    setLockedEstimateIdr(prefilledData.estimatedCostIdr);
    setEstimateClearedNotice(false);
    setServiceTab('ALL');
    setErrors({});

    // Only advance to Step 3 when Step 1 patient profile is already filled
    if (petName.trim().length >= 2 && petAge.trim().length >= 1) {
      setStep(3);
    } else {
      setStep(1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefilledData]);

  // Keep selected service display name aligned when locale changes
  useEffect(() => {
    const matched = CLINIC_SERVICES.find((s) => s.code === serviceCode);
    if (matched) {
      setServiceName(isId ? matched.nameId : matched.nameEn);
    }
  }, [currentLocale, serviceCode, isId]);

  const filteredServices = useMemo(() => {
    return CLINIC_SERVICES.filter((service) => {
      if (service.category === 'ADDON') return false;
      if (service.requiresSpecies && service.requiresSpecies !== petSpecies) return false;

      if (serviceTab === 'CONSULT') {
        return service.category === 'CONSULTATION' || service.category === 'LAB' || service.category === 'DIAGNOSTIC';
      }
      if (serviceTab === 'CARE') {
        return service.category === 'VACCINE' || service.category === 'DENTAL';
      }
      if (serviceTab === 'SURGERY') {
        return service.category === 'STERILIZATION' || service.category === 'INPATIENT';
      }
      return true;
    });
  }, [petSpecies, serviceTab]);

  const selectedTimeSlotText = useMemo(() => {
    const found = TIME_SLOTS.find((s) => s.id === timeSlotId) || TIME_SLOTS[1];
    return isId ? found.labelId : found.labelEn;
  }, [timeSlotId, isId]);

  const selectedDoctorText = useMemo(() => {
    const found = DOCTORS.find((d) => d.id === doctorId) || DOCTORS[0];
    return isId ? found.labelId : found.labelEn;
  }, [doctorId, isId]);

  const formatLockedAmount = (idr: number) => {
    return isId
      ? `Rp ${idr.toLocaleString('id-ID')}`
      : `$${Math.round(idr / 15000).toLocaleString('en-US')} (~Rp ${idr.toLocaleString('id-ID')})`;
  };

  const invalidateLockedEstimate = () => {
    if (lockedEstimateIdr !== undefined) {
      setLockedEstimateIdr(undefined);
      setEstimateClearedNotice(true);
    }
  };

  const handleSpeciesChange = (species: Species) => {
    if (species !== petSpecies) invalidateLockedEstimate();
    setPetSpecies(species);
    setServiceTab('ALL');
    if (species === 'DOG') {
      setPetWeight('CANINE_MEDIUM');
      const dogDefault = CLINIC_SERVICES.find((s) => s.code === 'VAC-CAN-5');
      if (dogDefault) {
        setServiceCode(dogDefault.code);
        setServiceName(isId ? dogDefault.nameId : dogDefault.nameEn);
      }
    } else {
      setPetWeight('FELINE_STANDARD');
      const fallbackCode = species === 'CAT' ? 'VAC-FEL-F3' : 'CONS-GEN';
      const nextSrv = CLINIC_SERVICES.find((s) => s.code === fallbackCode);
      if (nextSrv) {
        setServiceCode(nextSrv.code);
        setServiceName(isId ? nextSrv.nameId : nextSrv.nameEn);
      }
    }
  };

  const handleUrgencyChange = (level: UrgencyLevel) => {
    if (level !== urgencyLevel) invalidateLockedEstimate();
    setUrgencyLevel(level);
    if (level === 'EMERGENCY') {
      setAppointmentDate(getTodayIso());
      setTimeSlotId('IMMEDIATE');
    } else if (timeSlotId === 'IMMEDIATE') {
      setTimeSlotId('MORNING');
    }
  };

  const getStepErrors = (targetStep: number): Record<string, string> => {
    const stepErrors: Record<string, string> = {};

    if (targetStep === 1) {
      if (!petName || petName.trim().length < 2) {
        stepErrors.petName = t.errors.petName;
      }
      if (!petAge || petAge.trim().length < 1) {
        stepErrors.petAge = t.errors.age;
      }
    } else if (targetStep === 2) {
      if (!serviceCode) {
        stepErrors.service = t.errors.service;
      }
    } else if (targetStep === 3) {
      if (!appointmentDate || (todayIso && appointmentDate < todayIso)) {
        stepErrors.date = t.errors.date;
      }
      if (!timeSlotId) {
        stepErrors.timeSlot = t.errors.timeSlot;
      }
    } else if (targetStep === 4) {
      if (!ownerName || ownerName.trim().length < 3) {
        stepErrors.ownerName = t.errors.ownerName;
      }
      const phoneDigits = ownerWhatsApp.replace(/\D/g, '');
      if (!ownerWhatsApp || phoneDigits.length < 10) {
        stepErrors.whatsapp = t.errors.whatsapp;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!ownerEmail || !emailRegex.test(ownerEmail)) {
        stepErrors.email = t.errors.email;
      }
      if (!dataConsent) {
        stepErrors.consent = t.errors.consent;
      }
    }

    return stepErrors;
  };

  const validateStep = (currentStep: number): boolean => {
    const newErrors = getStepErrors(currentStep);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => Math.min(prev + 1, 4));
    }
  };

  const handleBack = () => {
    setErrors({});
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate Steps 1..4 to guarantee zero incomplete submissions regardless of entry path
    for (const s of [1, 2, 3, 4]) {
      const stepErrs = getStepErrors(s);
      if (Object.keys(stepErrs).length > 0) {
        setErrors(stepErrs);
        setStep(s);
        return;
      }
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const randomCode = Math.floor(100 + Math.random() * 900);
    const bookingCode = `ALFA-${dateStr}-${randomCode}`;

    const booking: AppointmentBooking = {
      bookingCode,
      pet: {
        name: petName.trim(),
        species: petSpecies,
        breed: petBreed.trim() || undefined,
        ageYears: petAge.trim(),
        weightClass: petWeight,
      },
      owner: {
        fullName: ownerName.trim(),
        phoneWhatsApp: ownerWhatsApp.trim(),
        email: ownerEmail.trim(),
        preferredLocale: currentLocale,
        dataConsentApproved: dataConsent,
      },
      serviceCategory: serviceName,
      serviceCode,
      urgencyLevel,
      appointmentDate,
      timeSlot: selectedTimeSlotText,
      preferredDoctor: selectedDoctorText,
      symptomsNotes: symptomsNotes.trim() || undefined,
      estimatedCostIdr: lockedEstimateIdr,
      status: 'PENDING_WHATSAPP',
      createdAt: new Date().toISOString(),
    };

    try {
      const response = await fetch('/api/booking/dispatch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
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

      if (result.bookingCode) booking.bookingCode = result.bookingCode;
      if (result.id) booking.id = result.id;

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

  const visibleTimeSlots = TIME_SLOTS.filter((slot) => (slot.urgentOnly ? urgencyLevel === 'EMERGENCY' : true));

  return (
    <section
      id="booking"
      className="scroll-mt-24 py-14 sm:py-16 lg:py-20 bg-sanctuary-apricot border-b border-sanctuary-border"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Direct Heading */}
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-sanctuary-espresso tracking-tight">
            {t.title}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-sanctuary-cocoa max-w-xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Step Progress Tracker (>= 44px Accessible Targets + AA Contrast) */}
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
                  disabled={s.num >= step}
                  aria-current={step === s.num ? 'step' : undefined}
                  aria-label={`Step ${s.num}: ${s.label}`}
                  onClick={() => {
                    if (s.num < step) setStep(s.num);
                  }}
                  className={`w-11 h-11 rounded-full flex items-center justify-center font-heading font-bold text-xs sm:text-sm border-2 transition-all ${
                    step === s.num
                      ? 'bg-clay-100 text-clay-800 border-clay-600 shadow-sm ring-4 ring-clay-50'
                      : s.num < step
                      ? 'bg-clay-600 text-white border-clay-600 cursor-pointer'
                      : 'bg-sanctuary-surface text-sanctuary-taupe border-sanctuary-border-strong'
                  }`}
                >
                  {s.num < step ? <CheckCircle2 className="w-5 h-5" aria-hidden="true" /> : s.num}
                </button>
                <span
                  className={`text-xs font-semibold mt-1.5 hidden sm:inline ${
                    step === s.num
                      ? 'text-sanctuary-espresso'
                      : s.num < step
                      ? 'text-clay-800'
                      : 'text-sanctuary-taupe'
                  }`}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>
          <p className="sm:hidden text-center text-xs font-semibold text-sanctuary-espresso mt-3">
            Step {step}/4:{' '}
            {[t.step1, t.step2, t.step3, t.step4][step - 1]}
          </p>
        </div>

        {/* Card Form Container */}
        <div className="bg-sanctuary-surface rounded-3xl p-6 sm:p-10 border border-sanctuary-border shadow-sm space-y-6">
          {/* Visible Locked Estimate Context Banner (Zero Working-Memory Gap) */}
          {lockedEstimateIdr !== undefined && (
            <div
              className="p-3.5 rounded-2xl bg-clay-50 border border-sanctuary-border-strong flex flex-wrap items-center justify-between gap-2 text-xs"
              aria-live="polite"
            >
              <div className="flex items-center gap-2 text-clay-800 font-semibold">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {t.lockedEstimatePrefix} {serviceName} ·{' '}
                  <strong className="tabular-nums">{formatLockedAmount(lockedEstimateIdr)}</strong>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLockedEstimateIdr(undefined)}
                className="text-xs font-semibold text-clay-800 hover:underline px-2 py-1"
              >
                {t.clearLockedBtn}
              </button>
            </div>
          )}

          {estimateClearedNotice && lockedEstimateIdr === undefined && (
            <p className="text-xs text-sanctuary-cocoa bg-sanctuary-canvas px-3.5 py-2.5 rounded-xl border border-sanctuary-border">
              {t.estimateResetNote}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            {/* STEP 1: Patient Profile */}
            {step === 1 && (
              <div className="space-y-5">
                <h3 className="font-heading font-bold text-lg text-sanctuary-espresso flex items-center gap-2 pb-3 border-b border-sanctuary-border">
                  <Heart className="w-5 h-5 text-clay-800" aria-hidden="true" />
                  <span>{t.step1}</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Pet Name */}
                  <div>
                    <label htmlFor="booking-pet-name" className="block text-xs font-semibold text-sanctuary-espresso mb-1.5">
                      {t.petNameLabel}
                    </label>
                    <input
                      id="booking-pet-name"
                      type="text"
                      value={petName}
                      onChange={(e) => setPetName(e.target.value)}
                      placeholder={t.petNamePlaceholder}
                      aria-invalid={!!errors.petName}
                      aria-describedby={errors.petName ? 'err-pet-name' : undefined}
                      className="w-full text-sm px-4 py-3 rounded-xl border border-sanctuary-border-strong bg-sanctuary-canvas text-sanctuary-espresso placeholder:text-sanctuary-taupe focus:ring-2 focus:ring-clay-500 focus:border-clay-600 outline-none transition"
                    />
                    {errors.petName && (
                      <p id="err-pet-name" role="alert" className="text-xs text-coral-800 font-semibold mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.petName}
                      </p>
                    )}
                  </div>

                  {/* Age */}
                  <div>
                    <label htmlFor="booking-pet-age" className="block text-xs font-semibold text-sanctuary-espresso mb-1.5">
                      {t.ageLabel}
                    </label>
                    <input
                      id="booking-pet-age"
                      type="text"
                      value={petAge}
                      onChange={(e) => setPetAge(e.target.value)}
                      placeholder={t.agePlaceholder}
                      aria-invalid={!!errors.petAge}
                      aria-describedby={errors.petAge ? 'err-pet-age' : undefined}
                      className="w-full text-sm px-4 py-3 rounded-xl border border-sanctuary-border-strong bg-sanctuary-canvas text-sanctuary-espresso placeholder:text-sanctuary-taupe focus:ring-2 focus:ring-clay-500 focus:border-clay-600 outline-none transition"
                    />
                    {errors.petAge && (
                      <p id="err-pet-age" role="alert" className="text-xs text-coral-800 font-semibold mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.petAge}
                      </p>
                    )}
                  </div>

                  {/* Species Selection */}
                  <div className="sm:col-span-2">
                    <span className="block text-xs font-semibold text-sanctuary-espresso mb-2">{t.speciesLabel}</span>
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
                            onClick={() => handleSpeciesChange(s.id)}
                            className={`min-h-[48px] flex items-center gap-2.5 p-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer active:scale-[0.98] ${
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
                              <IconComp className="w-4 h-4" aria-hidden="true" />
                            </div>
                            <span className="truncate">{s.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Breed */}
                  <div className="sm:col-span-2">
                    <label htmlFor="booking-pet-breed" className="block text-xs font-semibold text-sanctuary-espresso mb-1.5">
                      {t.breedLabel}
                    </label>
                    <input
                      id="booking-pet-breed"
                      type="text"
                      value={petBreed}
                      onChange={(e) => setPetBreed(e.target.value)}
                      placeholder={t.breedPlaceholder}
                      className="w-full text-sm px-4 py-3 rounded-xl border border-sanctuary-border-strong bg-sanctuary-canvas text-sanctuary-espresso placeholder:text-sanctuary-taupe focus:ring-2 focus:ring-clay-500 focus:border-clay-600 outline-none transition"
                    />
                  </div>
                </div>

                {/* Weight Category (Show Canine Tiers Only for Dogs, Flat Rate Notice Otherwise) */}
                {petSpecies === 'DOG' ? (
                  <div>
                    <span className="block text-xs font-semibold text-sanctuary-espresso mb-2">
                      {t.weightCategoryLabel}
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { id: 'CANINE_TOY_MINI' as WeightClass, label: 'Mini (< 5 kg)' },
                        { id: 'CANINE_MEDIUM' as WeightClass, label: isId ? 'Sedang (5 - 15 kg)' : 'Medium (5 - 15 kg)' },
                        { id: 'CANINE_LARGE' as WeightClass, label: isId ? 'Besar (15 - 30 kg)' : 'Large (15 - 30 kg)' },
                        { id: 'CANINE_EXTRA_LARGE' as WeightClass, label: isId ? 'Ekstra (> 30 kg)' : 'Extra Large (> 30 kg)' },
                      ].map((w) => (
                        <button
                          key={w.id}
                          type="button"
                          onClick={() => {
                            if (w.id !== petWeight) invalidateLockedEstimate();
                            setPetWeight(w.id);
                          }}
                          className={`min-h-[44px] p-2.5 rounded-xl border text-xs font-semibold transition text-center ${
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
                ) : (
                  <div className="p-3 bg-sanctuary-canvas rounded-xl text-xs text-sanctuary-cocoa">
                    <strong className="text-sanctuary-espresso">{estT.flatRateLabel}</strong> {estT.flatRateValue}
                  </div>
                )}
              </div>
            )}

            {/* STEP 2: Medical Service & Urgency */}
            {step === 2 && (
              <div className="space-y-5">
                <h3 className="font-heading font-bold text-lg text-sanctuary-espresso flex items-center gap-2 pb-3 border-b border-sanctuary-border">
                  <FileText className="w-5 h-5 text-clay-800" aria-hidden="true" />
                  <span>{t.step2}</span>
                </h3>

                {/* Urgency Selector */}
                <div>
                  <span className="block text-xs font-semibold text-sanctuary-espresso mb-2">{t.urgencyLabel}</span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      { id: 'ROUTINE' as UrgencyLevel, label: t.urgencyRoutine },
                      { id: 'URGENT' as UrgencyLevel, label: t.urgencyUrgent },
                      { id: 'EMERGENCY' as UrgencyLevel, label: t.urgencyEmergency },
                    ].map((u) => (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => handleUrgencyChange(u.id)}
                        className={`min-h-[44px] p-3 rounded-xl border text-xs font-semibold transition flex items-center justify-center gap-2 ${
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

                {/* Critical Emergency Immediate Fast-Track Banner */}
                {urgencyLevel === 'EMERGENCY' && (
                  <div className="p-4 rounded-2xl bg-coral-50 border border-coral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-xs">
                      <p className="font-bold text-coral-800">{t.emergencyBannerTitle}</p>
                      <p className="text-coral-800 mt-0.5 leading-relaxed">{t.emergencyBannerDesc}</p>
                    </div>
                    <a
                      href="tel:+622155550199"
                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 bg-coral-600 hover:bg-coral-700 text-white text-xs font-semibold px-4 py-2.5 rounded-full shrink-0 shadow-sm transition"
                    >
                      <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.emergencyCallCta}</span>
                    </a>
                  </div>
                )}

                {/* Species-Filtered & Categorized Service Selection */}
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2.5">
                    <span className="block text-xs font-semibold text-sanctuary-espresso">{t.serviceLabel}</span>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { id: 'ALL' as BookingServiceCategoryTab, label: estT.categoryAll },
                        { id: 'CONSULT' as BookingServiceCategoryTab, label: estT.categoryConsult },
                        { id: 'CARE' as BookingServiceCategoryTab, label: estT.categoryCare },
                        { id: 'SURGERY' as BookingServiceCategoryTab, label: estT.categorySurgery },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setServiceTab(tab.id)}
                          className={`min-h-[34px] text-[11px] font-semibold px-3 py-1 rounded-full border transition ${
                            serviceTab === tab.id
                              ? 'bg-clay-100 text-clay-800 border-clay-600'
                              : 'bg-sanctuary-canvas text-sanctuary-cocoa border-sanctuary-border hover:border-sanctuary-border-strong'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pr-1">
                    {filteredServices.map((service) => {
                      const isSelected = serviceCode === service.code;
                      const title = isId ? service.nameId : service.nameEn;
                      const price = isId
                        ? `Rp ${service.basePriceIdr.toLocaleString('id-ID')}`
                        : `$${service.basePriceUsd}`;

                      return (
                        <button
                          key={service.code}
                          type="button"
                          onClick={() => {
                            if (service.code !== serviceCode) invalidateLockedEstimate();
                            setServiceCode(service.code);
                            setServiceName(title);
                          }}
                          className={`min-h-[52px] p-3.5 rounded-xl border cursor-pointer transition flex items-center justify-between gap-2 text-left ${
                            isSelected
                              ? 'border-clay-600 bg-clay-50 text-clay-800 font-semibold'
                              : 'border-sanctuary-border bg-sanctuary-surface text-sanctuary-espresso hover:bg-sanctuary-canvas'
                          }`}
                        >
                          <span className="text-xs">{title}</span>
                          <span className="flex items-center gap-1.5 shrink-0">
                            <span className="text-xs font-bold text-clay-800 tabular-nums">{price}</span>
                            {isSelected && <CheckCircle2 className="w-4 h-4 text-clay-800 shrink-0" aria-hidden="true" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {errors.service && (
                    <p role="alert" className="text-xs text-coral-800 font-semibold mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {errors.service}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* STEP 3: Schedule & Doctor */}
            {step === 3 && (
              <div className="space-y-5">
                <h3 className="font-heading font-bold text-lg text-sanctuary-espresso flex items-center gap-2 pb-3 border-b border-sanctuary-border">
                  <Calendar className="w-5 h-5 text-clay-800" aria-hidden="true" />
                  <span>{t.step3}</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Appointment Date (min=todayIso) */}
                  <div>
                    <label htmlFor="booking-date" className="block text-xs font-semibold text-sanctuary-espresso mb-1.5">
                      {t.dateLabel}
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      min={todayIso}
                      value={appointmentDate}
                      onChange={(e) => setAppointmentDate(e.target.value)}
                      aria-invalid={!!errors.date}
                      aria-describedby={errors.date ? 'err-booking-date' : undefined}
                      className="w-full text-sm px-4 py-3 rounded-xl border border-sanctuary-border-strong bg-sanctuary-canvas text-sanctuary-espresso focus:ring-2 focus:ring-clay-500 focus:border-clay-600 outline-none transition"
                    />
                    {errors.date && (
                      <p id="err-booking-date" role="alert" className="text-xs text-coral-800 font-semibold mt-1">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  {/* Doctor Preference */}
                  <div>
                    <label htmlFor="booking-doctor" className="block text-xs font-semibold text-sanctuary-espresso mb-1.5">
                      {t.doctorLabel}
                    </label>
                    <select
                      id="booking-doctor"
                      value={doctorId}
                      onChange={(e) => setDoctorId(e.target.value)}
                      className="w-full text-sm px-4 py-3 rounded-xl border border-sanctuary-border-strong bg-sanctuary-canvas text-sanctuary-espresso focus:ring-2 focus:ring-clay-500 focus:border-clay-600 outline-none transition"
                    >
                      {DOCTORS.map((doc) => (
                        <option key={doc.id} value={doc.id}>
                          {isId ? doc.labelId : doc.labelEn}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Time Slot Selection */}
                <div>
                  <span className="block text-xs font-semibold text-sanctuary-espresso mb-2">{t.timeSlotLabel}</span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {visibleTimeSlots.map((slot) => (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setTimeSlotId(slot.id)}
                        className={`min-h-[44px] p-3 rounded-xl border text-xs font-semibold transition text-center ${
                          timeSlotId === slot.id
                            ? slot.urgentOnly
                              ? 'border-coral-600 bg-coral-50 text-coral-800'
                              : 'border-clay-600 bg-clay-100 text-clay-800'
                            : 'border-sanctuary-border bg-sanctuary-canvas text-sanctuary-espresso hover:border-sanctuary-border-strong'
                        }`}
                      >
                        {isId ? slot.labelId : slot.labelEn}
                      </button>
                    ))}
                  </div>
                  {errors.timeSlot && (
                    <p role="alert" className="text-xs text-coral-800 font-semibold mt-1.5">
                      {errors.timeSlot}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* STEP 4: Owner Contact + Cross-Step Review Summary */}
            {step === 4 && (
              <div className="space-y-5">
                <h3 className="font-heading font-bold text-lg text-sanctuary-espresso flex items-center gap-2 pb-3 border-b border-sanctuary-border">
                  <User className="w-5 h-5 text-clay-800" aria-hidden="true" />
                  <span>{t.step4}</span>
                </h3>

                {/* Context Recap Strip Eliminating Memory Bridge */}
                <div className="p-4 rounded-2xl bg-sanctuary-canvas border border-sanctuary-border text-xs space-y-1">
                  <p className="font-bold text-sanctuary-espresso">{t.reviewTitle}</p>
                  <p className="text-sanctuary-cocoa">
                    <strong className="text-sanctuary-espresso">{petName || '-'}</strong> ({petSpecies}, {petAge || '-'}) ·{' '}
                    <strong className="text-clay-800">{serviceName}</strong> · {appointmentDate} ({selectedTimeSlotText})
                    {lockedEstimateIdr ? ` · ${formatLockedAmount(lockedEstimateIdr)}` : ''}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-owner-name" className="block text-xs font-semibold text-sanctuary-espresso mb-1.5">
                      {t.ownerNameLabel}
                    </label>
                    <input
                      id="booking-owner-name"
                      type="text"
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      placeholder={t.ownerNamePlaceholder}
                      aria-invalid={!!errors.ownerName}
                      aria-describedby={errors.ownerName ? 'err-owner-name' : undefined}
                      className="w-full text-sm px-4 py-3 rounded-xl border border-sanctuary-border-strong bg-sanctuary-canvas text-sanctuary-espresso placeholder:text-sanctuary-taupe focus:ring-2 focus:ring-clay-500 focus:border-clay-600 outline-none transition"
                    />
                    {errors.ownerName && (
                      <p id="err-owner-name" role="alert" className="text-xs text-coral-800 font-semibold mt-1">
                        {errors.ownerName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="booking-whatsapp" className="block text-xs font-semibold text-sanctuary-espresso mb-1.5">
                      {t.whatsappLabel}
                    </label>
                    <input
                      id="booking-whatsapp"
                      type="tel"
                      value={ownerWhatsApp}
                      onChange={(e) => setOwnerWhatsApp(e.target.value)}
                      placeholder={t.whatsappPlaceholder}
                      aria-invalid={!!errors.whatsapp}
                      aria-describedby={errors.whatsapp ? 'err-whatsapp' : undefined}
                      className="w-full text-sm px-4 py-3 rounded-xl border border-sanctuary-border-strong bg-sanctuary-canvas text-sanctuary-espresso placeholder:text-sanctuary-taupe focus:ring-2 focus:ring-clay-500 focus:border-clay-600 outline-none transition"
                    />
                    {errors.whatsapp && (
                      <p id="err-whatsapp" role="alert" className="text-xs text-coral-800 font-semibold mt-1">
                        {errors.whatsapp}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="booking-email" className="block text-xs font-semibold text-sanctuary-espresso mb-1.5">
                    {t.emailLabel}
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    value={ownerEmail}
                    onChange={(e) => setOwnerEmail(e.target.value)}
                    placeholder={t.emailPlaceholder}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                    className="w-full text-sm px-4 py-3 rounded-xl border border-sanctuary-border-strong bg-sanctuary-canvas text-sanctuary-espresso placeholder:text-sanctuary-taupe focus:ring-2 focus:ring-clay-500 focus:border-clay-600 outline-none transition"
                  />
                  {errors.email && (
                    <p id="err-email" role="alert" className="text-xs text-coral-800 font-semibold mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="booking-notes" className="block text-xs font-semibold text-sanctuary-espresso mb-1.5">
                    {t.notesLabel}
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={2}
                    value={symptomsNotes}
                    onChange={(e) => setSymptomsNotes(e.target.value)}
                    placeholder={t.notesPlaceholder}
                    className="w-full text-sm px-4 py-3 rounded-xl border border-sanctuary-border-strong bg-sanctuary-canvas text-sanctuary-espresso placeholder:text-sanctuary-taupe focus:ring-2 focus:ring-clay-500 focus:border-clay-600 outline-none transition"
                  />
                </div>

                <div className="pt-1">
                  <label htmlFor="booking-consent" className="flex items-start gap-3 cursor-pointer py-2">
                    <input
                      id="booking-consent"
                      type="checkbox"
                      checked={dataConsent}
                      onChange={(e) => setDataConsent(e.target.checked)}
                      className="w-5 h-5 mt-0.5 rounded text-clay-600 focus:ring-clay-500 accent-clay-600 cursor-pointer shrink-0"
                    />
                    <span className="text-xs text-sanctuary-cocoa leading-relaxed">{t.consentText}</span>
                  </label>
                  {errors.consent && (
                    <p role="alert" className="text-xs text-coral-800 font-semibold mt-1">
                      {errors.consent}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Submission Error Alert */}
            {submitError && (
              <div
                role="alert"
                aria-live="assertive"
                className="mb-4 p-4 rounded-xl bg-coral-50 border border-coral-200 text-coral-800 text-xs sm:text-sm flex items-start gap-3"
              >
                <AlertCircle className="w-5 h-5 flex-shrink-0 text-coral-600 mt-0.5" aria-hidden="true" />
                <div className="flex-1">
                  <p className="font-bold">{isId ? 'Kendala Pengiriman' : 'Submission Issue'}</p>
                  <p className="mt-0.5">{submitError}</p>
                </div>
              </div>
            )}

            {/* Navigation Buttons (>= 44px Targets) */}
            <div className="flex items-center justify-between pt-6 border-t border-sanctuary-border">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={isSubmitting}
                  className="min-h-[44px] inline-flex items-center gap-2 text-sanctuary-espresso hover:bg-sanctuary-oat font-semibold text-xs sm:text-sm px-5 py-3 rounded-full border border-sanctuary-border-strong transition disabled:opacity-50 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>{t.btnBack}</span>
                </button>
              ) : (
                <div />
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="min-h-[44px] inline-flex items-center gap-2 bg-clay-600 hover:bg-clay-700 active:scale-[0.98] text-white font-semibold text-xs sm:text-sm px-8 py-3 rounded-full shadow-sm hover:shadow-md transition cursor-pointer"
                >
                  <span>{t.btnNext}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-h-[44px] inline-flex items-center gap-2 bg-clay-600 hover:bg-clay-700 active:scale-[0.98] text-white font-semibold text-sm sm:text-base px-8 py-3 rounded-full shadow-sm hover:shadow-md transition disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                      <span>{isId ? 'Menyimpan ke Sistem...' : 'Saving Booking...'}</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                      <span>{t.btnSubmit}</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      <BookingSuccessModal
        isOpen={successModalOpen}
        onClose={() => setSuccessModalOpen(false)}
        bookingData={completedBooking}
        currentLocale={currentLocale}
      />
    </section>
  );
};
