import { Metadata } from 'next'
import Header from '@/components/Header'

export const metadata: Metadata = {
  title: 'Pharmacy College near Karur — Admission 2027-28 | JKKN',
  description: 'Pharmacy college near Karur: JKKN College of Pharmacy, 84 km from Karur. PCI approved, NAAC A, 78% placed (2024-25). B.Pharm, M.Pharm, Pharm.D. Enquire 2027-28.',
  keywords: [
    'pharmacy college near karur',
    'pharmacy college in karur',
    'b pharm colleges in karur',
    'pharm d college karur',
    'pharmacy college with hostel karur',
    'jkkn pharmacy karur',
    'pci approved pharmacy college near karur',
    'pharmacy admission karur 2027',
  ],
  alternates: {
    canonical: 'https://pharmacy.jkkn.ac.in/karur/',
  },
  openGraph: {
    title: 'Pharmacy College near Karur — Admission 2027-28 | JKKN',
    description: 'Pharmacy college near Karur: JKKN College of Pharmacy, 84 km from Karur. PCI approved, NAAC A, 78% placed (2024-25). B.Pharm, M.Pharm, Pharm.D. Enquire 2027-28.',
    url: 'https://pharmacy.jkkn.ac.in/karur/',
    siteName: 'JKKN College of Pharmacy',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/Pharmacy-Homepage-Hero-Banner-Image.webp',
        width: 1200,
        height: 630,
        alt: 'JKKN College of Pharmacy - Pharmacy College near Karur',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pharmacy College near Karur — Admission 2027-28 | JKKN',
    description: 'Pharmacy college near Karur: JKKN College of Pharmacy, 84 km from Karur. PCI approved, NAAC A, 78% placed (2024-25). B.Pharm, M.Pharm, Pharm.D. Enquire 2027-28.',
    images: ['/images/Pharmacy-Homepage-Hero-Banner-Image.webp'],
  },
}

export default function KarurLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <><Header />{children}</>
}
