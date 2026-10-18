# AlfaCare Animal Clinic

Modern veterinary healthcare platform and clinical reservation system built with Next.js 15, TypeScript, Tailwind CSS, and Supabase PostgreSQL.

[![Live Demo](https://img.shields.io/badge/Demo-Live_Website-10B981?style=for-the-badge&logo=vercel&logoColor=white)](https://alfacare-animal-clinic.vercel.app/)
[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/iqbal-alpha/alfacare-animal-clinic)

[![Next.js](https://img.shields.io/badge/Next.js-15.2-black?style=flat&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=flat&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL_15-3ECF8E?style=flat&logo=supabase)](https://supabase.com/)

Live URL: [https://alfacare-animal-clinic.vercel.app/](https://alfacare-animal-clinic.vercel.app/)

---

## Overview

AlfaCare Animal Clinic is a production-grade veterinary hospital web application designed for a premier animal medical center in South Jakarta. The platform integrates an interactive treatment tariff estimator, a four-step patient booking funnel, relational database persistence with Row-Level Security, real-time veterinary on-duty telemetry, verified clinical case studies, and automated emergency triage dispatch.

---

## Visual Showcase

### Hero Showcase and Duty Telemetry
Editorial layout featuring live doctor-on-duty status, official SIPDH accreditation credentials, quick reservation pathways, and facility tour triggers.
![Hero Showcase](./docs/screenshots/01-hero-showcase.png)

<div align="center">
  <img src="./docs/screenshots/01-hero-mobile.png" alt="Mobile Experience" width="32%" />
  &nbsp;&nbsp;
  <img src="./docs/screenshots/01-hero-english.png" alt="Bilingual English Mode" width="64%" />
</div>

---

### Veterinary Clinical Services
Comprehensive medical service directory detailing internal medicine, vaccinations, ISO-standard sterile surgery, ICU oxygen wards, on-site diagnostics, and dental scaling.
![Clinical Services Showcase](./docs/screenshots/02-services-showcase.png)

---

### Interactive Treatment Tariff Estimator
Dynamic tariff calculator calibrated to Jakarta clinical benchmark rates. Computes pricing across species, patient weight classes, diagnostic add-ons, and emergency surcharges with instant booking transfer.
![Pricing Estimator](./docs/screenshots/03-pricing-estimator.png)

---

### 4-Step Patient Booking Funnel
Structured appointment booking flow covering patient profiling, medical service and clinical urgency level, veterinarian selection, and owner contact verification with data privacy consent.
![Booking Funnel](./docs/screenshots/04-booking-funnel.png)

---

### Verified Clinical Recovery Case Studies
Filterable medical record gallery powered by Supabase PostgreSQL, showcasing before-and-after recovery outcomes and attending veterinarian clinical notes.
![Clinical Case Studies](./docs/screenshots/05-clinical-case-studies.png)

---

### 24/7 Emergency Triage Protocols
Step-by-step first-aid protocols for acute animal trauma, respiratory distress, toxic ingestion, and seizures, paired with direct emergency hotline dialing.
![Emergency Triage Guide](./docs/screenshots/06-emergency-triage-guide.png)

---

### Clinic Location and Modern Facilities
Facility overview highlighting dedicated cat and dog waiting areas, parking facilities, operating hours, and direct GPS navigation.
![Clinic Location](./docs/screenshots/07-clinic-location.png)

---

### Accreditations and Compliance Footer
Clinical footer detailing operational schedules, emergency contacts, medical licenses, and Indonesian Personal Data Protection (UU PDP No. 27/2022) compliance.
![Clinical Footer](./docs/screenshots/08-footer.png)

---

## Core Technical Features

### 1. Dynamic Treatment Cost Estimator
- Species-specific base rates for feline, canine, and exotic patients.
- Weight multiplier tiers applied to procedural and anesthesia fees.
- Real-time aggregation of lab tests, inpatient ICU stays, and after-hours emergency surcharges.
- State handover mechanism to populate the appointment booking wizard.

### 2. Multi-Step Reservation Funnel
- Step 1: Patient details (name, species, breed, age, weight classification).
- Step 2: Clinical service selection and triage urgency rating (Routine, Urgent, Emergency).
- Step 3: Scheduling calendar, preferred time slots, and attending veterinarian selection.
- Step 4: Owner contact, symptom descriptions, and explicit UU PDP data privacy consent.
- Automated generation of standardized appointment codes (ALFA-YYYYMMDD-XXX).

### 3. Relational Database with Supabase
- Structured relational schema across `owners`, `pets`, `bookings`, and `case_studies`.
- Custom PostgreSQL ENUM types for medical species, weight tiers, and triage urgency.
- Row-Level Security (RLS) policies enforcing authenticated administrative access while allowing public booking submissions.
- Indexed foreign keys and lookup queries for low-latency retrieval.

### 4. Bilingual Support (ID / EN)
- Client-side dictionary architecture supporting Indonesian and English.
- Persistent language preference saved via browser localStorage.
- Full parity across service titles, medical descriptions, triage instructions, and badges.

### 5. Emergency Routing and Notifications
- Formatted WhatsApp message dispatcher pre-populating booking vouchers and triage details.
- Transactional booking confirmation notifications powered by Resend.
- Prominent one-tap emergency call triggers on desktop and mobile viewports.

---

## Tech Stack

- Framework: Next.js 15 (App Router, Server Components, Route Handlers)
- Frontend: React 19, TypeScript
- Styling: Tailwind CSS
- Database: Supabase (PostgreSQL 15, Row-Level Security)
- Transactional Notifications: Resend
- Icons: Lucide React
- Quality & Automation: Puppeteer for regression and visual documentation captures
- Deployment: Vercel

---

## Project Structure

```text
alfacare-animal-clinic/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── booking/dispatch/route.ts  # Booking submission and notification API
│   │   │   └── cases/route.ts             # Clinical case studies query API
│   │   ├── globals.css                    # Design tokens and base styles
│   │   ├── layout.tsx                     # Metadata, SEO tags, and JSON-LD schema
│   │   └── page.tsx                       # Main landing application
│   ├── components/
│   │   ├── Navbar.tsx                     # Header, duty status, and emergency hotline
│   │   ├── HeroSection.tsx                # Hero presentation and credentials
│   │   ├── PricingEstimator.tsx           # Dynamic pricing calculator
│   │   ├── MultiStepBooking.tsx           # 4-step reservation wizard
│   │   ├── BookingSuccessModal.tsx        # Booking voucher and WhatsApp bridge
│   │   ├── CaseStudiesSection.tsx         # Clinical recovery case gallery
│   │   ├── CaseStudyDetailModal.tsx       # Case study detail modal
│   │   ├── EmergencyTriageGuide.tsx       # 24/7 first-aid protocols
│   │   ├── ClinicLocationSection.tsx      # Clinic facilities and maps
│   │   ├── FloatingEmergencyBar.tsx       # Mobile sticky emergency bar
│   │   └── Footer.tsx                     # Legal accreditations and schedule
│   ├── data/
│   │   ├── mockData.ts                    # Services catalog and fallback records
│   │   └── translations.ts                # Bilingual dictionary (ID / EN)
│   ├── lib/
│   │   ├── supabaseClient.ts              # Client-side Supabase client
│   │   ├── supabaseServer.ts              # Server-side Supabase service client
│   │   └── emailNotifier.ts               # Transactional email service
│   └── types/
│       └── index.ts                       # TypeScript domain models
├── supabase/
│   ├── migrations/
│   │   └── 20261011_init_schema.sql       # PostgreSQL schema and RLS policies
│   ├── seed.sql                           # Seed data for case studies
│   └── README-SETUP.md                    # Database configuration instructions
├── docs/
│   └── screenshots/                       # Section-specific visual documentation
├── scripts/
│   └── capture-screenshots.js             # Automated screenshot capture script
├── .env.example                           # Environment configuration template
└── tailwind.config.ts                     # Tailwind theme and custom palette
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
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

NEXT_PUBLIC_CLINIC_WHATSAPP=628123456789
NEXT_PUBLIC_CLINIC_PHONE=+622123456789
NEXT_PUBLIC_CLINIC_EMAIL=care@alfacare.co.id
```

### 3. Database Migration (Supabase)
1. Open the Supabase project dashboard and navigate to the SQL Editor.
2. Execute the schema migration script in `supabase/migrations/20261011_init_schema.sql`.
3. Optionally execute `supabase/seed.sql` to populate sample recovery case records.

### 4. Run Development Server
```bash
npm run dev
```

The application will be accessible at [http://localhost:3000](http://localhost:3000).

### 5. Production Build
```bash
npm run build
npm run start
```

---

## License

This project is licensed under the MIT License.
