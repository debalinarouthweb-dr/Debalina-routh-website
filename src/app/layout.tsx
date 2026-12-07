import type { Metadata } from 'next';
import '../index.css';
import { CLINIC_LOCATIONS, PRACTICE_INFO } from '../data/practiceData';

export const metadata: Metadata = {
  title: `${PRACTICE_INFO.doctorName} | Consultant Psychiatrist in West Bengal`,
  description:
    'Evidence-based adult psychiatry, anxiety, depression, ADHD, and sleep disorder consultations in West Bengal (Salt Lake, Park Street, Ballygunge) and online across India.',
  keywords: [
    'Psychiatrist in West Bengal',
    'Psychiatrist in Kolkata',
    'Debalina Routh',
    'Adult Psychiatry Kolkata',
    'Anxiety and Depression Treatment Salt Lake',
    'ADHD Psychiatrist Park Street',
    'Telepsychiatry India',
  ],
  openGraph: {
    title: `${PRACTICE_INFO.doctorName} | Consultant Psychiatrist in West Bengal`,
    description:
      'Private psychiatric evaluations, medication management, and therapy in Salt Lake, Park Street, Ballygunge & online.',
    type: 'website',
    locale: 'en_IN',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Physician',
        name: PRACTICE_INFO.doctorName,
        medicalSpecialty: 'Psychiatric',
        description:
          'Consultant Psychiatrist (MBBS, MD) specializing in adult psychiatry, mood disorders, anxiety, ADHD, and sleep medicine in West Bengal.',
        telephone: '+91-98450-44210',
        email: PRACTICE_INFO.email,
        areaServed: ['West Bengal', 'Kolkata', 'India'],
      },
      ...CLINIC_LOCATIONS.map((clinic) => ({
        '@type': 'MedicalClinic',
        name: clinic.name,
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${clinic.addressLine1}, ${clinic.addressLine2}`,
          addressLocality: 'Kolkata',
          addressRegion: 'West Bengal',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: clinic.coordinates.lat,
          longitude: clinic.coordinates.lng,
        },
        openingHours: clinic.openDaysLabel,
      })),
    ],
  };

  return (
    <html lang="en">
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
