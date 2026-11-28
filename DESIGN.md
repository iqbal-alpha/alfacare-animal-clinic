# DESIGN.md — AlfaCare Animal Clinic Design System ("Warm Sanctuary")

> **Design Reference:** Official interface specification finalized in *Warm Sanctuary* theme (`AlfaCare Final Design` system).
> **Design Direction:** Hybrid **Layout & Typography** (*Framed Sanctuary Card* + Geometric Sans) × **Soft Warmth Color System** (*Almond Cream, Warm Oat, Soft Apricot, Muted Terracotta Clay & Warm Bronze — 100% free of heavy dark blocks and cool green pills*).

---

## 1. Layout Artboard Specifications

| Artboard | Size | Purpose |
| :--- | :--- | :--- |
| `01 Design Tokens & Anti-Overlap Spec` | `420 × 1159` | Swatch reference for 22 color tokens and anti-overlap rules |
| `02 Desktop 1440px` | `1440 × 4435` | 8-section desktop (`lg`–`xl`) layout specification |
| `03 Mobile 390px` | `390 × 1474` | Responsive mobile vertical stack + sticky bottom emergency bar (`< md`) |

---

## 2. System Color Tokens (`Warm Sanctuary`)

All tokens are defined centrally in [`tailwind.config.ts`](./tailwind.config.ts) and CSS custom properties in [`src/app/globals.css`](./src/app/globals.css). Avoid hardcoded off-token hex colors across components.

### 2.1 Tabel Lengkap 22 Token Warna & Kontras

| FigCraft Token | Kode HEX | Token Tailwind / CSS | Peran Semantik | Catatan Kontras (WCAG) |
| :--- | :--- | :--- | :--- | :--- |
| `bg/canvas` | `#FBF9F6` | `sanctuary-canvas` (`--bg-canvas`) | Latar utama halaman (*Almond Cream*) | Base terang untuk teks `#3D322C` (`11.82:1` AAA) |
| `bg/surface` | `#FFFFFF` | `sanctuary-surface` (`--bg-surface`) | Kartu elevasi, modal, & container formulir | Base bersih untuk `#6B5E56` (`6.25:1` AA+) |
| `bg/surface-alt` | `#F5EFE8` | `sanctuary-oat` (`--bg-surface-alt`) | Band selang-seling section & mat gambar hewan | Harmoni hangat tanpa memutus ritme baca |
| `bg/surface-warm` | `#FAF1E8` | `sanctuary-apricot` (`--bg-surface-warm`) | Latar Hero, Booking, Footer & Total Estimasi | Base lembut dengan border `#EAE0D6` |
| `ink/primary` | `#3D322C` | `sanctuary-espresso` (`--ink-primary`) | Seluruh heading, angka total, & teks utama | `#3D322C` di `#FBF9F6` (`11.82:1`) |
| `ink/secondary` | `#6B5E56` | `sanctuary-cocoa` (`--ink-secondary`) | Paragraf, subcopy, metadata terbaca, & caption | `#6B5E56` di `#FFFFFF` (`6.25:1`) |
| `ink/muted` | `#70635B` | `sanctuary-taupe` (`--ink-muted`) | Placeholder input & label langkah non-aktif | Kontras >= `5.21:1` WCAG AA di `#FAF1E8`, `#FBF9F6`, & `#FFFFFF` |
| `border/subtle` | `#EAE0D6` | `sanctuary-border` (`--border-subtle`) | Garis pemisah section & border kartu default | Pemisah halus antar-surface hangat |
| `border/strong` | `#D8C7B8` | `sanctuary-border-strong` (`--border-strong`) | Border input aktif, kartu fitur, & panel triase | Kontras tepi jelas untuk elemen interaktif |
| `action/primary` | `#A85D3E` | `clay-600` (`--action-primary`) | Primary CTA (*Book Appointment*, *Submit*, *Lock Estimate*) | Teks `#FFFFFF` di `#A85D3E` (`4.88:1` AA) |
| `action/primary-hover` | `#8F4D32` | `clay-700` (`--action-primary-hover`) | State hover/active Primary CTA | Teks `#FFFFFF` di `#8F4D32` (`6.41:1` AA+) |
| `action/soft` | `#F6E5DA` | `clay-100` (`--action-soft`) | Fill pill aktif (`EN`, tab spesies, filter kasus, step aktif) | Dipasangkan dengan `#7E432B` (`6.29:1` AA+) |
| `action/soft-ink` | `#7E432B` | `clay-800` (`--action-soft-ink`) | Teks di atas pill `action/soft` & `accent/clinical-soft` | Kontras tinggi tanpa blok gelap solid |
| `accent/clinical` | `#A85D3E` | `clay-600` (`--accent-clinical`) | Ikon medis, link layanan, angka metrik, & fokus input | Teks di `#FFFFFF` (`4.88:1` AA) |
| `accent/clinical-soft` | `#F7E8DF` | `clay-50` (`--accent-clinical-soft`) | Fill kartu layanan unggulan (*Surgery*, *ICU*) & tag `CLINIC` | Dipasangkan dengan border `#D8C7B8` |
| `accent/trust` | `#7C5621` | `bronze-700` (`--accent-trust`) | Indikator *live standby* & teks badge pemulihan kasus | `#7C5621` di `#F6EFE2` (`5.72:1` AA+) |
| `accent/trust-soft` | `#F6EFE2` | `bronze-50` (`--accent-trust-soft`) | Latar badge progres pemulihan (*21 Days Recovery*, dll.) | Bebas hijau dingin; menyatu di atas foto pasien |
| `urgent/primary` | `#B24942` | `coral-600` (`--urgent-primary`) | Tombol utama IGD 24 Jam & bar darurat mobile | Kontras `#FFFFFF` di `#B24942` (`5.11:1` AA), hover `#9A3B35` (`6.54:1`) |
| `urgent/soft` | `#FBECEB` | `coral-50` (`--urgent-soft`) | Pill hotline Navbar, badge IGD, & kotak surcharge | Dipasangkan dengan `#88342E` (`6.97:1` AAA/AA+) |
| `urgent/text` | `#88342E` | `coral-800` (`--urgent-text`) | Teks nomor darurat, badge prioritas triase, & alert IGD | Kontras aman di atas `#FBECEB` & `#FFFFFF` |
| `panel/status` | `#F6EBE2` | `sanctuary-status` (`--panel-status`) | Top utility bar & header kartu `24h ER & Vet Standby` | Menggantikan bar hitam/navy lama yang terlalu berat |
| `panel/command` | `#F3E8DE` | `sanctuary-command` (`--panel-command`) | Container *Emergency Triage Protocol* (Section 7) | Membingkai 4 kartu putih dengan tenang dan jelas |

---

## 3. Tipografi, Skala Spasi, Radius & Elevasi

### 3.1 Tipografi (Design System $\rightarrow$ Next.js)
* **Heading Font:** Geometric display sans $\rightarrow$ **`Outfit`** (`--font-outfit`, weight `600` / `700` / `800`) via Google Fonts di [`src/app/layout.tsx`](./src/app/layout.tsx).
* **Body & UI Font:** Neutral UI sans $\rightarrow$ **`Plus Jakarta Sans`** (`--font-plus-jakarta`, weight `400` / `500` / `600` / `700`).
* **Tabular Numbers:** Seluruh angka estimasi harga, tarif, dan kode tiket wajib memakai `tabular-nums`.

| Elemen | Mobile (`390px`) | Desktop (`1440px`) | Line Height / Tracking |
| :--- | :--- | :--- | :--- |
| Hero `H1` | `30px` (`text-3xl`) | `52px–54px` (`lg:text-[54px]`) | `leading-[1.1] tracking-tight font-extrabold` |
| Section `H2` | `24px` (`text-2xl`) | `34px–36px` (`lg:text-4xl`) | `leading-tight tracking-tight font-bold` |
| Card `H3` | `16px` (`text-base`) | `17px–18px` (`text-lg`) | `leading-snug font-bold` |
| Body / Subcopy | `13px–14px` | `14px–16px` | `leading-relaxed` (`1.55`–`1.6`) |
| Pill / Eyebrow / Badge | `10px–11px` | `11px–12px` | `font-semibold tracking-wide` |

### 3.2 Border Radius & Shadow Elevation
* **Section Containers & Hero Sanctuary Card:** `rounded-3xl` (`24px`–`28px`).
* **Service / Case Study / Form Cards:** `rounded-2xl` (`16px`–`20px`).
* **Input Fields & Sub-tiles:** `rounded-xl` (`12px`–`14px`).
* **Buttons & Filter/Status Pills:** `rounded-full`.
* **Shadow:** Ringan dan hangat (tanpa shadow pekat): `shadow-sm` untuk kartu, `shadow-md` untuk CTA/sticky card, `shadow-xl` hanya untuk Modal. *(Dilarang memakai `shadow-xs` / `shadow-2xs` karena bukan utility standar Tailwind CSS v3.4).*

---

## 4. Kontrak Anti-Overlap, Scroll Anchor & Z-Index

### 4.1 Aturan Penataan Aset Hero (`HeroSection.tsx`)
1. **Hapus Total Negative Margin (`-mb-[16.02%]`) & Floating `24h` Overlap:**
   - Pada layout lama, cutout `pets-giant-perfect.png` menjorok keluar batas hero ke section bawah dan bertabrakan dengan kartu floating `24h`.
   - **Layout Baru (`Framed Sanctuary Card`):**
     - **Kolom Kiri (`lg:col-span-7`):** Eyebrow akreditasi (`bg-white border border-sanctuary-border text-clay-600`), `H1` 2 baris bersih (tanpa menyisipkan pill gambar di tengah baris kata yang memecah alur baca pada layar sempit), subcopy ringkas, dual CTA (`Book Appointment` + `Estimate Treatment Cost`), dan **Facility Tour & Proof Dock** (`vet-video-thumb.jpg` + judul tur + badge `480+ Healed` dalam `#F6E5DA`).
     - **Kolom Kanan (`lg:col-span-5`):** **Framed Sanctuary Hero Card** (`bg-white border border-sanctuary-border rounded-3xl p-4 sm:p-5 overflow-hidden`) berisi 2 blok vertikal terpisah (`gap-4`):
       1. **Sanctuary Status Bar (`bg-sanctuary-status` `#F6EBE2`, `rounded-2xl`):** Titik status `●` (`#7C5621`) + label `24h ER & Vet Standby Active` di kiri, serta pill `24h Support` (`bg-clay-100 text-clay-800`) di kanan — **terpisah secara fisik di atas gambar hewan**.
       2. **Pet Stage (`bg-sanctuary-oat` `#F5EFE8`, `rounded-2xl overflow-hidden`):** Cutout `pets-giant-perfect.png` (`880×610`) ditempatkan di kotak `aspect-[880/610]` dengan `object-contain object-bottom w-full h-full`, duduk tepat di tepi bawah frame tanpa bocor ke section lain.
     - **Accreditation Trust Strip:** Grid 4 kolom (`grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4`) di bagian bawah Hero Section untuk 4 kartu akreditasi (`SIPDH`, `ISO Sterile Surgery`, `20-Min On-Site Lab`, `24/7 Oxygen ICU`).

### 4.2 Matriks Breakpoint & Anti-Overlap
| Breakpoint | Hero Layout | Sticky & Fixed Guard |
| :--- | :--- | :--- |
| `390px` (Mobile) | Stack vertikal: Copy + CTA utama $\rightarrow$ `Framed Sanctuary Card` (`Mob24hBar` di atas `pets-giant-perfect.png` `aspect-[880/610]`) $\rightarrow$ `2×2` Trust Badges | Body bawah memberi `pb-24` agar `FloatingEmergencyBar` (`h ~ 64px`, `z-40`) tidak menutupi `Footer` |
| `768px` (Tablet) | Stack 1 kolom lega atau transisi grid; Trust Strip `2×2` | Mobile drawer menutup bersih di `z-50`; tidak ada horizontal overflow |
| `1280px`–`1440px` (Desktop) | Grid 12 kolom (`7:5`) di Hero; Sticky summary `PricingEstimator` di `lg:top-24` (`z-20`) | Semua anchor `#services`, `#estimator`, `#booking`, `#cases`, `#emergency`, `#location` memakai `scroll-mt-24` agar judul section tidak tertimpa sticky `Navbar` (`~96px`) |

### 4.3 Skala `z-index` Baku
* `z-0`: Section & background surfaces
* `z-10`: Hover cards, image gradient overlays, modal close buttons
* `z-20`: Sticky Cost Breakdown card (`PricingEstimator`)
* `z-30`: Sticky Header / Top Utility Bar (`Navbar`)
* `z-40`: Sticky Mobile Bottom Bar (`FloatingEmergencyBar`)
* `z-50`: Modal backdrops & Mobile Menu Drawer (`Video Tour Modal`, `BookingSuccessModal`, `CaseStudyDetailModal`)

### 4.4 Kepatuhan Tailwind CSS v3.4.17
Utility non-v3.4 pada codebase lama wajib diganti ke class valid:
* `w-13 h-13` $\rightarrow$ `w-14 h-14`
* `h-18` $\rightarrow$ `h-16` / `h-20`
* `w-8.5 h-8.5` $\rightarrow$ `w-9 h-9`
* `shadow-xs` / `shadow-2xs` $\rightarrow$ `shadow-sm` / `shadow`

---

## 5. Mapping Komponen UI ke File Implementasi

| Section / Area | File Target | Catatan Implementasi |
| :--- | :--- | :--- |
| Token Palette & Fonts | [`tailwind.config.ts`](./tailwind.config.ts), [`src/app/globals.css`](./src/app/globals.css), [`src/app/layout.tsx`](./src/app/layout.tsx) | Daftarkan seluruh 22 token `sanctuary` / `clay` / `bronze` / `coral` dan CSS vars; pertahankan JSON-LD & metadata SEO |
| Brand Mark & Favicon | [`public/logo.svg`](./public/logo.svg), [`src/app/icon.svg`](./src/app/icon.svg) | Selaraskan SVG ke warna hangat terracotta (`#A85D3E` / `#8F4D32`) |
| Section 1: Navbar | [`src/components/Navbar.tsx`](./src/components/Navbar.tsx) | Top bar `#F6EBE2`, `EN/ID` toggle soft `#F6E5DA`, CTA terracotta `#A85D3E`, hotline soft `#FBECEB` |
| Section 2: Hero | [`src/components/HeroSection.tsx`](./src/components/HeroSection.tsx) | Refactor total ke *Framed Sanctuary Card*, hapus `-mb-[16.02%]`, tambah dock Virtual Tour & 4 Trust Badges |
| Section 3: Services | [`src/app/page.tsx`](./src/app/page.tsx) | `scroll-mt-24`, card neutral `#FBF9F6` & featured tint `#F7E8DF` (`#D8C7B8` border), tag kategori klinis |
| Section 4: Cost Estimator | [`src/components/PricingEstimator.tsx`](./src/components/PricingEstimator.tsx) | `scroll-mt-24`, active tabs `action/soft`, total highlight `#FAF1E8`, handover IDR/USD akurat ke booking |
| Section 5: Booking Funnel & Modal | [`src/components/MultiStepBooking.tsx`](./src/components/MultiStepBooking.tsx), [`src/components/BookingSuccessModal.tsx`](./src/components/BookingSuccessModal.tsx) | `scroll-mt-24`, stepper soft `#F6E5DA`, submit & header modal hangat `#A85D3E`, jaga integrasi `/api/booking/dispatch` & WA 1-klik |
| Section 6: Case Studies & Modal | [`src/components/CaseStudiesSection.tsx`](./src/components/CaseStudiesSection.tsx), [`src/components/CaseStudyDetailModal.tsx`](./src/components/CaseStudyDetailModal.tsx) | `scroll-mt-24`, recovery pills `#F6EFE2` / `#7C5621`, filter aktif `#F6E5DA`, jaga fetch `/api/cases` |
| Section 7: Emergency Triage | [`src/components/EmergencyTriageGuide.tsx`](./src/components/EmergencyTriageGuide.tsx) | `scroll-mt-24`, ganti slab hitam `#111827` menjadi panel lembut `#F3E8DE` + 4 kartu putih + tombol coral-rose `#BF5B54` |
| Section 8: Location, Mobile Bar & Footer | [`src/components/ClinicLocationSection.tsx`](./src/components/ClinicLocationSection.tsx), [`src/components/FloatingEmergencyBar.tsx`](./src/components/FloatingEmergencyBar.tsx), [`src/components/Footer.tsx`](./src/components/Footer.tsx) | `scroll-mt-24`, selaraskan warna peta, bar sticky mobile `z-40`, footer `#FAF1E8`, lengkapi translasi ID/EN |
| Kontrak Data & Backend | [`src/data/mockData.ts`](./src/data/mockData.ts), [`src/data/translations.ts`](./src/data/translations.ts), [`src/lib/emailNotifier.ts`](./src/lib/emailNotifier.ts) | Perbaiki typo tarif `ADD-WORM`, sinkronkan alamat footer email (`Jl. Senopati Raya No. 88`), lengkapi kamus ID/EN |
