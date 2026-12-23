import { Metadata } from 'next'
import Header from '@/components/Header'

export const metadata: Metadata = {
  title: 'Pharmacy College near Mettur — Admission 2027-28 | JKKN',
  description: 'Pharmacy college near Mettur: JKKN College of Pharmacy, 46 km from Mettur. PCI approved, NAAC A, 78% placed (2024-25). B.Pharm, M.Pharm, Pharm.D. Enquire 2027-28.',
  keywords: [
    'pharmacy college near mettur',
    'pharmacy college in mettur',
    'b pharm college near mettur',
    'pharm d college mettur',
    'pharmacy colleges in salem district',
    'jkkn pharmacy mettur',
    'pci approved pharmacy college salem',
    'pharmacy admission mettur 2027',
  ],
  alternates: {
    canonical: 'https://pharmacy.jkkn.ac.in/mettur/',
  },
  openGraph: {
    title: 'Pharmacy College near Mettur — Admission 2027-28 | JKKN',
    description: 'Pharmacy college near Mettur: JKKN College of Pharmacy, 46 km from Mettur. PCI approved, NAAC A, 78% placed (2024-25). B.Pharm, M.Pharm, Pharm.D. Enquire 2027-28.',
    url: 'https://pharmacy.jkkn.ac.in/mettur/',
    siteName: 'JKKN College of Pharmacy',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/Pharmacy-Homepage-Hero-Banner-Image.webp',
        width: 1200,
        height: 630,
        alt: 'JKKN College of Pharmacy - Pharmacy College near Mettur',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pharmacy College near Mettur — Admission 2027-28 | JKKN',
    description: 'Pharmacy college near Mettur: JKKN College of Pharmacy, 46 km from Mettur. PCI approved, NAAC A, 78% placed (2024-25). B.Pharm, M.Pharm, Pharm.D. Enquire 2027-28.',
    images: ['/images/Pharmacy-Homepage-Hero-Banner-Image.webp'],
  },
}

export default function MetturLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <><Header />{children}</>
}
