# AlfaCare Animal Clinic

Modern veterinary healthcare platform and clinical reservation system built with Next.js 15, React 19, TypeScript, Tailwind CSS v3.4, and Supabase PostgreSQL.

[![Live Demo](https://img.shields.io/badge/Demo-Live_Website-A85D3E?style=for-the-badge&logo=vercel&logoColor=white)](https://alfacare-animal-clinic.vercel.app/)
[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-3D322C?style=for-the-badge&logo=github)](https://github.com/iqbal-alpha/alfacare-animal-clinic)

[![Next.js](https://img.shields.io/badge/Next.js-15.5-black?style=flat&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=flat&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL_15-3ECF8E?style=flat&logo=supabase)](https://supabase.com/)

Live URL: [https://alfacare-animal-clinic.vercel.app/](https://alfacare-animal-clinic.vercel.app/)

---

## Overview

AlfaCare Animal Clinic is a production-grade veterinary hospital web application designed for a 24-hour animal medical center in South Jakarta. Built around the **Warm Sanctuary** design system ([DESIGN.md](./DESIGN.md)), the interface pairs calm, accessible clinical surfaces with a framed anti-overlap hero architecture, transparent interactive fee estimation, a four-step booking funnel backed by Supabase Row-Level Security, verified case study documentation, and automated WhatsApp/email triage notifications.

---

## Visual Showcase

### Hero Showcase and Duty Telemetry
Framed Sanctuary layout pairing live doctor-on-duty status, PDHI/SIPDH accreditation credentials, direct booking CTAs, virtual facility tour trigger, and isolated pet stage imagery across desktop and mobile viewports.

![Hero Showcase](./docs/screenshots/01-hero-showcase.png)

<div align="center">
  <img src="./docs/screenshots/01-hero-mobile.png" alt="Mobile Hero Showcase" width="320" />
</div>

---

### Veterinary Clinical Services
Comprehensive medical service directory detailing internal medicine, vaccinations, ISO-standard sterile surgery, 24/7 oxygen ICU wards, on-site diagnostics, and ultrasonic dental scaling.
![Clinical Services Showcase](./docs/screenshots/02-services-showcase.png)

---

### Interactive Treatment Tariff Estimator
Dynamic tariff calculator calibrated to Jakarta clinical benchmark rates. Computes pricing across species, patient weight classes, diagnostic add-ons, and after-hours surcharges with synced IDR/USD display and one-click booking transfer.
![Pricing Estimator](./docs/screenshots/03-pricing-estimator.png)

---

### 4-Step Patient Booking Funnel
Structured appointment reservation wizard covering patient profile, medical service and clinical urgency rating, veterinarian schedule selection, and owner verification with Indonesian UU PDP data privacy consent.
![Booking Funnel](./docs/screenshots/04-booking-funnel.png)

---

### Verified Clinical Recovery Case Studies
Filterable medical outcome gallery powered by Supabase PostgreSQL (with automatic local fallback), featuring before-and-after clinical photography modal toggles and attending veterinarian notes.
![Clinical Case Studies](./docs/screenshots/05-clinical-case-studies.png)

---

### 24/7 Emergency Triage Protocols
Step-by-step en-route stabilization protocols for acute animal trauma, respiratory distress, toxic ingestion, and seizures, paired with direct emergency hotline dialing and sticky mobile ER access.
![Emergency Triage Guide](./docs/screenshots/06-emergency-triage-guide.png)

---

### Clinic Location and Modern Facilities
Facility overview at Jl. Senopati Raya No. 88 highlighting separate cat and dog fear-free waiting lounges, operating schedules, dedicated parking, and direct GPS navigation.
![Clinic Location](./docs/screenshots/07-clinic-location.png)

---

### Accreditations and Compliance Footer
Clinical footer detailing 24/7 emergency standby info, clinical capability tags, medical licenses, and Indonesian Personal Data Protection (UU PDP No. 27/2022) compliance.
![Clinical Footer](./docs/screenshots/08-footer.png)

---

## Core Technical Features

### 1. Warm Sanctuary Design System
- Centralized 22 semantic design tokens across Tailwind CSS (`sanctuary`, `clay`, `bronze`, `coral`) and CSS custom properties ([DESIGN.md](./DESIGN.md)).
- WCAG AA-verified contrast pairs, `Outfit` display headings + `Plus Jakarta Sans` UI body with `tabular-nums`, and strict `z-index` layering (`0` to `50`).
- Anchor scroll protection (`scroll-mt-24`) across every section and anti-overlap hero framing across `390px` mobile and `1440px` desktop viewports.

### 2. Dynamic Treatment Cost Estimator
- Species-specific baseline rates for feline, canine, and exotic patients.
- Weight multiplier tiers applied to procedural, surgical, and anesthesia tariffs.
- Real-time aggregation of on-site labs, inpatient isolation ICU days, and emergency surcharges.
- Seamless handover of normalized IDR baseline cost directly into Step 3 of the reservation wizard.

### 3. Multi-Step Reservation Funnel
- Step 1: Patient profile (pet name, species, breed, age, weight tier).
- Step 2: Primary clinical service and urgency classification (Routine, Urgent, Emergency).
- Step 3: Appointment date picker, clinic slot, and attending veterinarian selection.
- Step 4: Owner contact details, clinical symptom notes, and UU PDP consent checkbox.
- Automated generation of structured ticket codes (`ALFA-YYYYMMDD-XXX`) and 1-click WhatsApp confirmation bridge.

### 4. Relational Database with Supabase and Fallback Resilience
- Relational schema across `owners`, `pets`, `bookings`, and `case_studies` with PostgreSQL ENUM types and Row-Level Security (RLS).
- Server-side Route Handlers (`POST /api/booking/dispatch` and `GET /api/cases`) using Supabase service role credentials with automatic local fallback when credentials are unconfigured.

### 5. Bilingual Localization (ID / EN) and Notifications
- Full Indonesian and English UI dictionary (`src/data/translations.ts`) with persistent browser preference and synced IDR/USD tariff conversion.
- Transactional HTML booking notification emails via Resend (`src/lib/emailNotifier.ts`) and formatted WhatsApp arrival tickets.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router, Route Handlers, Static & Dynamic Rendering)
- **Frontend:** React 19, TypeScript 5.8
- **Styling:** Tailwind CSS 3.4, CSS Custom Properties
- **Database:** Supabase (PostgreSQL 15, Row-Level Security)
- **Notifications:** Resend Transactional Email API & WhatsApp Dispatch Bridge
- **Icons:** Lucide React
- **Automation:** Puppeteer screenshot regression capture (`scripts/capture-screenshots.js`)
- **Deployment:** Vercel

---

## Project Structure

```text
alfacare-animal-clinic/
├── public/
│   ├── hero/                              # Hero cutout, facility tour, & fallback imagery
│   └── logo.svg                           # AlfaCare vector clinic brand mark
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── booking/dispatch/route.ts  # Booking submission & notification Route Handler
│   │   │   └── cases/route.ts             # Clinical case studies query Route Handler
│   │   ├── globals.css                    # Warm Sanctuary CSS custom properties & utilities
│   │   ├── icon.svg                       # SVG application favicon
│   │   ├── layout.tsx                     # Google Fonts, SEO metadata, & JSON-LD schema
│   │   └── page.tsx                       # Main responsive landing page & state bridge
│   ├── components/
│   │   ├── Navbar.tsx                     # Sticky header, standby status, & ID/EN switch
│   │   ├── HeroSection.tsx                # Framed Sanctuary hero card & trust badges
│   │   ├── PricingEstimator.tsx           # Interactive tariff breakdown calculator
│   │   ├── MultiStepBooking.tsx           # 4-step clinical appointment wizard
│   │   ├── BookingSuccessModal.tsx        # Reservation voucher & 1-click WhatsApp trigger
│   │   ├── CaseStudiesSection.tsx         # Filterable recovery gallery
│   │   ├── CaseStudyDetailModal.tsx       # Before/after visual inspection modal
│   │   ├── EmergencyTriageGuide.tsx       # 24/7 emergency en-route stabilization guide
│   │   ├── ClinicLocationSection.tsx      # Clinic address, hours, & GPS links
│   │   ├── FloatingEmergencyBar.tsx       # Sticky mobile emergency CTA bar
│   │   └── Footer.tsx                     # Accreditations, contacts, & UU PDP compliance
│   ├── data/
│   │   ├── mockData.ts                    # Clinical tariff matrix, vets, & fallback cases
│   │   └── translations.ts                # Full Indonesian / English localization dictionary
│   ├── lib/
│   │   ├── emailNotifier.ts               # Resend HTML email dispatch service
│   │   ├── supabaseClient.ts              # Public browser Supabase client
│   │   └── supabaseServer.ts              # Privileged server-side Supabase client
│   └── types/
│       └── index.ts                       # Shared domain TypeScript interfaces
├── supabase/
│   ├── migrations/
│   │   └── 20261011_init_schema.sql       # PostgreSQL ENUMs, tables, indexes, & RLS
│   ├── seed.sql                           # Seed clinical recovery records
│   └── README-SETUP.md                    # Database setup instructions
├── docs/
│   └── screenshots/                       # Section & mobile visual documentation captures
├── scripts/
│   └── capture-screenshots.js             # Automated Puppeteer screenshot generator
├── DESIGN.md                              # Warm Sanctuary design token & layout brief
├── PRD-AlfaCare-Animal-Clinic.md          # Product requirements & architecture overview
├── tasklist.md                            # Development milestone checklist
├── .env.example                           # Environment variable template
└── tailwind.config.ts                     # Tailwind theme & custom semantic palette
```

---

## Getting Started

### Prerequisites
- Node.js 18.18+ or 20+
- npm, yarn, or pnpm

### 1. Clone Repository and Install Dependencies
```bash
git clone https://github.com/iqbal-alpha/alfacare-animal-clinic.git
cd alfacare-animal-clinic
npm install
```

### 2. Configure Environment Variables
Create a local environment file from the example:
```bash
cp .env.example .env.local
```

Populate the required credentials in `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-secret-key-here

NEXT_PUBLIC_CLINIC_WHATSAPP=6281188997700
NEXT_PUBLIC_CLINIC_PHONE=+622155550199
NEXT_PUBLIC_CLINIC_EMAIL=care@alfacare.co.id
RESEND_API_KEY=
```

### 3. Database Migration (Supabase)
1. Open the Supabase project dashboard and navigate to the **SQL Editor**.
2. Execute `supabase/migrations/20261011_init_schema.sql`.
3. Optionally execute `supabase/seed.sql` to populate sample recovery case records.

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Production Build & Screenshot Capture
```bash
npx tsc --noEmit
npm run build
npm run start
```

To refresh the documentation screenshots against a running server on `http://localhost:3005` (or custom `APP_URL`):
```bash
APP_URL=http://localhost:3000 node scripts/capture-screenshots.js
```

---

## License

This project is licensed under the MIT License.

<p align="right"><sub><sub><a href="https://alfa-studio.web.id">alfa-studio.web.id</a></sub></sub></p>
