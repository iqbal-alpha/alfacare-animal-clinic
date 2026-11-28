'use client';

import React, { useState, useMemo } from 'react';
import { Locale, Species, WeightClass } from '@/types';
import { CLINIC_SERVICES } from '@/data/mockData';
import { DICTIONARY } from '@/data/translations';
import {
  Calculator,
  Check,
  ArrowRight,
  AlertTriangle,
  Sparkles,
  Cat,
  Dog,
  Rabbit,
} from 'lucide-react';

interface PricingEstimatorProps {
  currentLocale: Locale;
  onEstimateSelected: (params: {
    species: Species;
    weightClass: WeightClass;
    serviceCode: string;
    serviceName: string;
    estimatedCostIdr: number;
  }) => void;
}

export const PricingEstimator: React.FC<PricingEstimatorProps> = ({ currentLocale, onEstimateSelected }) => {
  const t = DICTIONARY[currentLocale].estimator;
  const isId = currentLocale === 'id';

  const [selectedSpecies, setSelectedSpecies] = useState<Species>('CAT');
  const [selectedWeight, setSelectedWeight] = useState<WeightClass>('FELINE_STANDARD');
  const [selectedServiceCode, setSelectedServiceCode] = useState<string>('VAC-FEL-F3');
  const [inpatientDays, setInpatientDays] = useState<number>(1);
  const [selectedAddonCodes, setSelectedAddonCodes] = useState<string[]>(['LAB-CBC']);
  const [emergencyActive, setEmergencyActive] = useState<boolean>(false);

  const availableServices = useMemo(() => {
    return CLINIC_SERVICES.filter((service) => {
      if (service.category === 'ADDON') return false;
      if (service.requiresSpecies && service.requiresSpecies !== selectedSpecies) return false;
      return true;
    });
  }, [selectedSpecies]);

  const availableAddons = useMemo(() => {
    return CLINIC_SERVICES.filter((s) => s.category === 'ADDON' || s.category === 'LAB');
  }, []);

  const weightMultiplier = useMemo(() => {
    if (selectedSpecies === 'CAT' || selectedSpecies === 'RABBIT' || selectedSpecies === 'BIRD_EXOTIC') {
      return 1.0;
    }
    switch (selectedWeight) {
      case 'CANINE_TOY_MINI':
        return 1.0;
      case 'CANINE_MEDIUM':
        return 1.25;
      case 'CANINE_LARGE':
        return 1.6;
      case 'CANINE_EXTRA_LARGE':
        return 2.0;
      default:
        return 1.0;
    }
  }, [selectedSpecies, selectedWeight]);

  const primaryService = useMemo(() => {
    const found = CLINIC_SERVICES.find((s) => s.code === selectedServiceCode);
    return found || availableServices[0] || CLINIC_SERVICES[0];
  }, [selectedServiceCode, availableServices]);

  const handleSpeciesChange = (species: Species) => {
    setSelectedSpecies(species);
    if (species === 'CAT') {
      setSelectedWeight('FELINE_STANDARD');
      setSelectedServiceCode('VAC-FEL-F3');
    } else if (species === 'DOG') {
      setSelectedWeight('CANINE_MEDIUM');
      setSelectedServiceCode('VAC-CAN-5');
    } else {
      setSelectedWeight('FELINE_STANDARD');
      setSelectedServiceCode('CONS-GEN');
    }
  };

  const toggleAddon = (code: string) => {
    setSelectedAddonCodes((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const calculation = useMemo(() => {
    const baseIdr = primaryService.basePriceIdr;
    const baseUsd = primaryService.basePriceUsd;

    let calcBaseIdr = baseIdr;
    let calcBaseUsd = baseUsd;
    if (primaryService.appliesWeightMultiplier) {
      calcBaseIdr = baseIdr * weightMultiplier;
      calcBaseUsd = baseUsd * weightMultiplier;
    }

    if (primaryService.category === 'INPATIENT') {
      calcBaseIdr = calcBaseIdr * inpatientDays;
      calcBaseUsd = calcBaseUsd * inpatientDays;
    }

    let addonsIdr = 0;
    let addonsUsd = 0;
    selectedAddonCodes.forEach((code) => {
      const addon = CLINIC_SERVICES.find((s) => s.code === code);
      if (addon) {
        addonsIdr += addon.basePriceIdr;
        addonsUsd += addon.basePriceUsd;
      }
    });

    const emergencyIdr = emergencyActive ? 250000 : 0;
    const emergencyUsd = emergencyActive ? 17 : 0;

    return {
      basePrice: isId ? baseIdr : baseUsd,
      addonsTotal: isId ? addonsIdr : addonsUsd,
      emergencySurcharge: isId ? emergencyIdr : emergencyUsd,
      totalDisplay: isId ? calcBaseIdr + addonsIdr + emergencyIdr : calcBaseUsd + addonsUsd + emergencyUsd,
      totalIdr: Math.round(calcBaseIdr + addonsIdr + emergencyIdr),
      weightMultiplier,
    };
  }, [primaryService, weightMultiplier, inpatientDays, selectedAddonCodes, emergencyActive, isId]);

  const formatCurrency = (val: number) => {
    if (isId) {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0,
      }).format(val);
    }
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleApplyToBooking = () => {
    const serviceName = isId ? primaryService.nameId : primaryService.nameEn;
    onEstimateSelected({
      species: selectedSpecies,
      weightClass: selectedWeight,
      serviceCode: primaryService.code,
      serviceName,
      estimatedCostIdr: calculation.totalIdr,
    });

    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="estimator"
      className="scroll-mt-24 py-14 sm:py-16 lg:py-20 bg-sanctuary-oat border-b border-sanctuary-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 bg-sanctuary-surface border border-sanctuary-border text-sanctuary-espresso text-xs font-semibold px-3.5 py-1.5 rounded-full mb-3 shadow-sm">
            <Calculator className="w-3.5 h-3.5 text-clay-600" />
            <span>{t.badge}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-sanctuary-espresso tracking-tight">
            {t.title}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-sanctuary-cocoa leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Interactive Estimator Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Column: Parameter Inputs (7 Cols) */}
          <div className="lg:col-span-7 space-y-6 bg-sanctuary-surface p-6 sm:p-8 rounded-3xl border border-sanctuary-border shadow-sm">
            {/* Step 1: Species Selector */}
            <div>
              <label className="block text-sm font-semibold text-sanctuary-espresso mb-3">
                {t.selectSpecies}
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'CAT' as Species, labelId: 'Kucing', labelEn: 'Cat', icon: Cat },
                  { id: 'DOG' as Species, labelId: 'Anjing', labelEn: 'Dog', icon: Dog },
                  { id: 'RABBIT' as Species, labelId: 'Eksotik', labelEn: 'Exotic', icon: Rabbit },
                ].map((item) => {
                  const IconComp = item.icon;
                  const isSelected = selectedSpecies === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSpeciesChange(item.id)}
                      className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all text-center active:scale-[0.98] cursor-pointer ${
                        isSelected
                          ? 'border-clay-600 bg-clay-100 text-clay-800 font-semibold shadow-sm ring-1 ring-clay-600'
                          : 'border-sanctuary-border bg-sanctuary-canvas text-sanctuary-espresso hover:border-sanctuary-border-strong'
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-xl mb-2 flex items-center justify-center transition-colors ${
                          isSelected
                            ? 'bg-sanctuary-surface text-clay-600 border border-sanctuary-border'
                            : 'bg-sanctuary-surface text-sanctuary-cocoa border border-sanctuary-border'
                        }`}
                      >
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-semibold">
                        {isId ? item.labelId : item.labelEn}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Weight Category */}
            {selectedSpecies === 'DOG' ? (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-semibold text-sanctuary-espresso">
                    {t.selectWeight}
                  </label>
                  <span className="text-xs text-clay-600 font-semibold tabular-nums">
                    Multiplier: {weightMultiplier}x
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { id: 'CANINE_TOY_MINI' as WeightClass, label: 'Mini (< 5 kg)', mult: '1.0x' },
                    { id: 'CANINE_MEDIUM' as WeightClass, label: isId ? 'Sedang (5-15 kg)' : 'Medium (5-15 kg)', mult: '1.25x' },
                    { id: 'CANINE_LARGE' as WeightClass, label: isId ? 'Besar (15-30 kg)' : 'Large (15-30 kg)', mult: '1.6x' },
                    { id: 'CANINE_EXTRA_LARGE' as WeightClass, label: isId ? 'Ekstra (> 30 kg)' : 'Giant (> 30 kg)', mult: '2.0x' },
                  ].map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setSelectedWeight(w.id)}
                      className={`p-3 rounded-xl border text-xs font-semibold transition-all text-center ${
                        selectedWeight === w.id
                          ? 'border-clay-600 bg-clay-100 text-clay-800 shadow-sm'
                          : 'border-sanctuary-border bg-sanctuary-canvas text-sanctuary-espresso hover:border-sanctuary-border-strong'
                      }`}
                    >
                      <div className="font-semibold">{w.label}</div>
                      <div className="text-sanctuary-cocoa text-[10px] mt-0.5 tabular-nums">
                        {isId ? 'Faktor:' : 'Factor:'} {w.mult}
                      </div>
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-sanctuary-cocoa mt-2">{t.weightNotice}</p>
              </div>
            ) : (
              <div className="p-3 bg-sanctuary-canvas rounded-xl border border-sanctuary-border text-xs text-sanctuary-cocoa flex items-center gap-2">
                <span className="font-semibold text-sanctuary-espresso">{t.flatRateLabel}</span>
                <span>{t.flatRateValue}</span>
              </div>
            )}

            {/* Step 3: Primary Medical Service Selector */}
            <div>
              <label className="block text-sm font-semibold text-sanctuary-espresso mb-2.5">
                {t.selectService}
              </label>
              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {availableServices.map((service) => {
                  const isSelected = selectedServiceCode === service.code;
                  const name = isId ? service.nameId : service.nameEn;
                  const desc = isId ? service.descriptionId : service.descriptionEn;
                  const basePriceFormatted = formatCurrency(
                    isId ? service.basePriceIdr : service.basePriceUsd
                  );

                  return (
                    <button
                      key={service.code}
                      type="button"
                      onClick={() => setSelectedServiceCode(service.code)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'border-sanctuary-border-strong bg-clay-50 shadow-sm ring-1 ring-clay-600/30'
                          : 'border-sanctuary-border bg-sanctuary-surface hover:border-sanctuary-border-strong'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-5 h-5 rounded-full mt-0.5 flex items-center justify-center shrink-0 border ${
                            isSelected
                              ? 'bg-clay-600 border-clay-600 text-white'
                              : 'border-sanctuary-border-strong bg-sanctuary-surface'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <div>
                          <p className="text-xs sm:text-sm font-semibold text-sanctuary-espresso">{name}</p>
                          <p className="text-[11px] text-sanctuary-cocoa mt-0.5 line-clamp-1">{desc}</p>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs sm:text-sm font-bold text-clay-600 font-heading tabular-nums">
                          {basePriceFormatted}
                        </span>
                        {service.appliesWeightMultiplier && selectedSpecies === 'DOG' && (
                          <span className="block text-[10px] text-bronze-700 font-semibold">
                            {t.weightBadge}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Inpatient Days Slider */}
              {primaryService.category === 'INPATIENT' && (
                <div className="mt-4 p-4 rounded-xl bg-sanctuary-canvas border border-sanctuary-border">
                  <div className="flex justify-between items-center text-xs font-semibold text-sanctuary-espresso mb-2">
                    <span>{t.inpatientDurationLabel}</span>
                    <span className="text-clay-600 text-sm font-bold tabular-nums">
                      {inpatientDays} {t.inpatientDayUnit}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="7"
                    step="1"
                    value={inpatientDays}
                    onChange={(e) => setInpatientDays(parseInt(e.target.value, 10))}
                    className="w-full accent-clay-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-sanctuary-cocoa mt-1">
                    <span>1 {t.inpatientDayUnit}</span>
                    <span>3 {t.inpatientDayUnit}</span>
                    <span>7 {t.inpatientDayUnit}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Step 4: Add-ons & Diagnostics */}
            <div>
              <label className="block text-sm font-semibold text-sanctuary-espresso mb-2.5">
                {t.selectAddons}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {availableAddons.map((addon) => {
                  const isChecked = selectedAddonCodes.includes(addon.code);
                  const name = isId ? addon.nameId : addon.nameEn;
                  const price = formatCurrency(isId ? addon.basePriceIdr : addon.basePriceUsd);

                  return (
                    <button
                      key={addon.code}
                      type="button"
                      onClick={() => toggleAddon(addon.code)}
                      className={`p-3 rounded-xl border text-xs cursor-pointer flex items-center justify-between gap-2 transition-all text-left ${
                        isChecked
                          ? 'border-sanctuary-border-strong bg-clay-50 font-semibold'
                          : 'border-sanctuary-border bg-sanctuary-surface text-sanctuary-cocoa hover:bg-sanctuary-canvas'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <div
                          className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                            isChecked
                              ? 'bg-clay-600 border-clay-600 text-white'
                              : 'border-sanctuary-border-strong bg-sanctuary-surface'
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span className="text-[11px] text-sanctuary-espresso truncate">{name}</span>
                      </div>
                      <span className="font-semibold text-clay-600 text-[11px] shrink-0 tabular-nums">
                        {price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Emergency Surcharge Toggle */}
            <div className="pt-2 border-t border-sanctuary-border">
              <label className="flex items-center justify-between p-3.5 rounded-2xl bg-coral-50 border border-coral-200 cursor-pointer gap-3">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={emergencyActive}
                    onChange={(e) => setEmergencyActive(e.target.checked)}
                    className="w-4 h-4 rounded text-coral-600 focus:ring-coral-600 accent-coral-600 cursor-pointer"
                  />
                  <div className="text-xs">
                    <span className="font-semibold text-coral-800 block">{t.emergencyToggle}</span>
                    <span className="text-[11px] text-coral-800/80">{t.emergencyHoursNote}</span>
                  </div>
                </div>
                <span className="text-xs font-bold text-coral-800 shrink-0 tabular-nums">
                  +{formatCurrency(isId ? 250000 : 17)}
                </span>
              </label>
            </div>
          </div>

          {/* Right Column: Live Calculation Summary Card (5 Cols Sticky, z-20) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 z-20">
            <div className="bg-sanctuary-surface text-sanctuary-espresso p-6 sm:p-7 rounded-3xl shadow-sm border border-sanctuary-border-strong space-y-6">
              <div className="flex items-center justify-between border-b border-sanctuary-border pb-4 gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-clay-50 text-clay-600 border border-sanctuary-border flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-sanctuary-espresso">{t.breakdownTitle}</h3>
                </div>
                <span className="text-[11px] font-semibold text-sanctuary-cocoa bg-sanctuary-oat border border-sanctuary-border px-2.5 py-1 rounded-full shrink-0">
                  AlfaCare Benchmark
                </span>
              </div>

              {/* Breakdown Items */}
              <div className="space-y-3.5 text-xs">
                <div className="flex justify-between items-start text-sanctuary-cocoa gap-3">
                  <div>
                    <span className="block font-semibold text-sanctuary-espresso">{t.baseFee}</span>
                    <span className="text-[11px] text-clay-600 font-medium">
                      {isId ? primaryService.nameId : primaryService.nameEn}
                    </span>
                  </div>
                  <span className="font-bold text-sanctuary-espresso font-heading text-sm tabular-nums shrink-0">
                    {formatCurrency(calculation.basePrice)}
                  </span>
                </div>

                {primaryService.appliesWeightMultiplier && selectedSpecies === 'DOG' && (
                  <div className="flex justify-between items-center text-sanctuary-cocoa">
                    <span className="font-medium">{t.weightMultiplierLabel}</span>
                    <span className="font-bold text-clay-600 tabular-nums">{weightMultiplier}x</span>
                  </div>
                )}

                {primaryService.category === 'INPATIENT' && (
                  <div className="flex justify-between items-center text-sanctuary-cocoa">
                    <span className="font-medium">{t.inpatientDurationLabel}</span>
                    <span className="font-bold text-clay-600 tabular-nums">
                      {inpatientDays} {t.inpatientDayUnit}
                    </span>
                  </div>
                )}

                <div className="flex justify-between items-center text-sanctuary-cocoa">
                  <span className="font-medium">{t.addonsFee}</span>
                  <span className="font-bold text-sanctuary-espresso font-heading text-sm tabular-nums">
                    {formatCurrency(calculation.addonsTotal)}
                  </span>
                </div>

                {emergencyActive && (
                  <div className="flex justify-between items-center text-coral-800">
                    <span className="font-medium">{t.emergencyFee}</span>
                    <span className="font-bold text-coral-800 font-heading text-sm tabular-nums">
                      +{formatCurrency(calculation.emergencySurcharge)}
                    </span>
                  </div>
                )}
              </div>

              {/* Total Highlight Box */}
              <div className="bg-sanctuary-apricot p-5 rounded-2xl border border-sanctuary-border text-center">
                <span className="text-xs text-sanctuary-cocoa font-semibold block mb-1">
                  {t.totalEstimate}
                </span>
                <div className="text-3xl sm:text-4xl font-heading font-extrabold text-sanctuary-espresso tracking-tight tabular-nums">
                  {formatCurrency(calculation.totalDisplay)}
                </div>
                <span className="text-[11px] text-sanctuary-cocoa mt-1.5 block">
                  {t.zeroHiddenNote}
                </span>
              </div>

              {/* Medical Notice Box */}
              <div className="p-3.5 bg-sanctuary-canvas rounded-xl border border-sanctuary-border text-sanctuary-cocoa text-[11px] leading-relaxed flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-bronze-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-sanctuary-espresso block mb-0.5">{t.disclaimerTitle}</span>
                  <p>{t.disclaimerText}</p>
                </div>
              </div>

              {/* Action Button Bridge */}
              <button
                type="button"
                onClick={handleApplyToBooking}
                className="w-full bg-clay-600 hover:bg-clay-700 active:scale-[0.99] text-white font-semibold text-sm py-4 px-6 rounded-full shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>{t.ctaLockEstimate}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
