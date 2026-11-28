import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const outfit = localFont({
  src: './fonts/outfit-latin.woff2',
  weight: '400 800',
  variable: '--font-outfit',
  display: 'swap',
});

const plusJakartaSans = localFont({
  src: './fonts/plus-jakarta-sans-latin.woff2',
  weight: '400 700',
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://alfacare.co.id'),
  title: 'AlfaCare Animal Clinic Jakarta | Modern Veterinary & Emergency Lead Engine',
  description:
    'Klinik hewan modern & IGD darurat 24 jam di Jakarta Selatan. Fasilitas bedah steril ISO, laboratorium darah on-site 20 menit, dan dokter berizin resmi SIPDH.',
  keywords: [
    'klinik hewan jakarta',
    'veterinary clinic jakarta',
    'dokter hewan jakarta selatan',
    'emergency vet jakarta 24 hours',
    'steril kucing jakarta',
    'scaling gigi anjing jakarta',
    'rawat inap hewan jakarta',
    'alfacare animal clinic',
  ],
  authors: [{ name: 'AlfaCare Animal Clinic' }],
  openGraph: {
    title: 'AlfaCare Animal Clinic Jakarta | Compassionate Care & Medical Precision',
    description:
      'Klinik hewan modern & IGD darurat 24 jam di Jakarta. Hitung estimasi biaya transparan dan reservasi jadwal dokter tanpa antre.',
    url: 'https://alfacare.co.id',
    siteName: 'AlfaCare Animal Clinic Jakarta',
    images: [
      {
        url: '/hero/clinic-building.jpg',
        width: 1200,
        height: 896,
        alt: 'AlfaCare Animal Clinic Jakarta',
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'VeterinaryCare',
    name: 'AlfaCare Animal Clinic',
    image: '/hero/clinic-building.jpg',
    '@id': 'https://alfacare.co.id',
    url: 'https://alfacare.co.id',
    telephone: '+62-21-5555-0199',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Jl. Senopati Raya No. 88, Kebayoran Baru',
      addressLocality: 'Jakarta Selatan',
      addressRegion: 'DKI Jakarta',
      postalCode: '12190',
      addressCountry: 'ID',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -6.230142,
      longitude: 106.812349,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '08:00',
        closes: '22:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00',
        closes: '23:59',
        description: '24/7 Emergency Veterinary Unit & Oxygen ICU Boarding',
      },
    ],
    medicalSpecialty: ['VeterinarySurgery', 'VeterinaryEmergencyMedicine', 'VeterinaryDentalCare'],
  };

  return (
    <html lang="id" className={`scroll-smooth ${outfit.variable} ${plusJakartaSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
