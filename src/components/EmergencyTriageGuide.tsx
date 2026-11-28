'use client';

import React from 'react';
import { Locale } from '@/types';
import { ShieldAlert, PhoneCall } from 'lucide-react';

interface EmergencyTriageGuideProps {
  currentLocale: Locale;
}

export const EmergencyTriageGuide: React.FC<EmergencyTriageGuideProps> = ({ currentLocale }) => {
  const isId = currentLocale === 'id';

  const triageTips = isId
    ? [
        {
          title: 'Trauma & Pendarahan Aktif',
          desc: 'Tekan lembut area luka dengan kain bersih steril. Jangan pasang tourniquet ketat. Jaga pasien tetap hangat saat perjalanan ke klinik.',
          badge: 'Gawat Darurat',
        },
        {
          title: 'Sesak Napas / Tersedak',
          desc: 'Periksa mulut dari benda asing hanya jika aman tanpa risiko digigit. Pastikan leher lurus dan hindari tekanan pada dada.',
          badge: 'Prioritas Merah',
        },
        {
          title: 'Dugaan Keracunan',
          desc: 'Jangan paksa memuntahkan tanpa instruksi dokter. Bawa sampel atau foto kemasan racun/zat yang tertelan untuk identifikasi antidot cepat.',
          badge: 'Penanganan Instan',
        },
        {
          title: 'Kejang / Tidak Sadar',
          desc: 'Jauhkan dari benda tajam, redupkan lampu, dan jangan masukkan tangan ke dalam mulut hewan. Catat durasi kejang dengan stopwatch.',
          badge: 'Observasi Kritis',
        },
      ]
    : [
        {
          title: 'Trauma & Active Hemorrhage',
          desc: 'Apply direct gentle pressure with a clean sterile cloth. Keep the patient warm and minimize movement during transport.',
          badge: 'Critical Trauma',
        },
        {
          title: 'Respiratory Distress / Choking',
          desc: 'Gently inspect airway for foreign objects only if safe. Keep the neck elongated and avoid pressure on the chest wall.',
          badge: 'Priority Red',
        },
        {
          title: 'Poisoning / Toxin Ingestion',
          desc: 'Do not induce vomiting unless advised by the vet. Bring the container or a photo of the ingested substance to the clinic.',
          badge: 'Immediate Triage',
        },
        {
          title: 'Seizures / Collapse',
          desc: 'Clear the area of hazards, dim lights, and do not place fingers inside the mouth. Time the duration of the seizure episode.',
          badge: 'Critical Observation',
        },
      ];

  return (
    <section
      id="emergency"
      className="scroll-mt-24 py-14 sm:py-16 lg:py-20 bg-sanctuary-surface border-b border-sanctuary-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sanctuary-command rounded-3xl p-7 sm:p-10 border border-sanctuary-border-strong shadow-sm">
          {/* Header Row — Direct H2 + Emergency Voice Dispatch CTA */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-6 border-b border-sanctuary-border-strong">
            <div>
              <div className="inline-flex items-center gap-2 text-coral-800 text-xs font-bold mb-2">
                <ShieldAlert className="w-4 h-4 text-coral-600" aria-hidden="true" />
                <span>{isId ? 'Panduan Pertolongan Pertama Medis (24/7)' : '24/7 Veterinary First-Aid Protocol'}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold tracking-tight text-sanctuary-espresso">
                {isId ? 'Triase Darurat Sebelum Tiba di AlfaCare' : 'Emergency Triage Protocol En Route'}
              </h2>
              <p className="text-sm text-sanctuary-cocoa mt-2 max-w-xl leading-relaxed">
                {isId
                  ? 'Langkah pertolongan pertama yang tepat membantu meningkatkan peluang keselamatan pasien sebelum tiba di ruang IGD kami.'
                  : 'Proper initial first aid en route dramatically increases clinical survival rates before reaching our emergency unit.'}
              </p>
            </div>

            <a
              href="tel:+622155550199"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 bg-coral-600 hover:bg-coral-700 text-white font-semibold text-sm px-7 py-3 rounded-full shadow-sm hover:shadow-md transition shrink-0 active:scale-[0.99]"
            >
              <PhoneCall className="w-4 h-4" aria-hidden="true" />
              <span>{isId ? 'Hubungi IGD (021) 5555-0199' : 'Call Emergency Hotline (021) 5555-0199'}</span>
            </a>
          </div>

          {/* 4 Priority Triage Cards (Clean Semantic Hierarchy without Redundant Sequence Numbers) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {triageTips.map((tip, idx) => (
              <div
                key={idx}
                className="bg-sanctuary-surface rounded-2xl p-5 border border-sanctuary-border hover:border-sanctuary-border-strong transition space-y-3 shadow-sm"
              >
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider bg-coral-50 text-coral-800 border border-coral-200 px-3 py-1 rounded-full">
                  {tip.badge}
                </span>
                <h3 className="font-heading font-bold text-base text-sanctuary-espresso">{tip.title}</h3>
                <p className="text-xs sm:text-sm text-sanctuary-cocoa leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
