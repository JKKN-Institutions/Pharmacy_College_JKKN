import { Metadata } from 'next'
import { HowToSchema, SpeakableWebPageSchema, CourseSchema } from '@/components/SchemaOrg'

export const metadata: Metadata = {
  title: 'M.Pharm Admission 2027-28 | All Specializations | JKKN',
  description: 'M.Pharm admission 2027-28 at JKKN: six specialisations incl. Regulatory Affairs, 15 seats each. TN government quota via the Selection Committee entrance exam.',
  alternates: {
    canonical: 'https://pharmacy.jkkn.ac.in/admissions/m.pharm',
  },
  openGraph: {
    type: 'website',
    siteName: 'JKKN College of Pharmacy',
    locale: 'en_IN',
    url: 'https://pharmacy.jkkn.ac.in/admissions/m.pharm',
    title: 'M.Pharm Admission 2027-28 | All Specializations | JKKN',
    description: 'M.Pharm admission 2027-28 at JKKN — six PCI-approved specialisations across 2 years.',
    images: [
      {
        url: '/images/Pharmacy-Homepage-Hero-Banner-Image.webp',
        width: 1920,
        height: 1080,
        alt: 'M.Pharm Admission 2027-28 — JKKN College of Pharmacy, Tamil Nadu',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'M.Pharm Admission 2027-28 | JKKN College of Pharmacy',
    description: 'M.Pharm admission 2027-28 at JKKN — six PCI-approved specialisations.',
    images: ['/images/Pharmacy-Homepage-Hero-Banner-Image.webp'],
  },
}

export default function MPharmAdmissionLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <CourseSchema
        name="Master of Pharmacy (M.Pharm)"
        description="2-year postgraduate degree at JKKN College of Pharmacy across 6 specialisations — Pharmaceutics, Pharmacology, Pharmaceutical Chemistry, Pharmaceutical Analysis, Pharmacy Practice and Pharmaceutical Regulatory Affairs."
        duration="P2Y"
        provider="JKKN College of Pharmacy"
        url="https://pharmacy.jkkn.ac.in/admissions/m.pharm"
        educationalLevel="Postgraduate"
        courseMode="onsite"
        teaches={['Advanced Pharmaceutics', 'Advanced Pharmacology', 'Medicinal Chemistry', 'Modern Pharmaceutical Analysis', 'Clinical Pharmacy']}
        offersUrl="https://www.jkkn.ai/apply/jkkn-admission-2026"
      />
      <HowToSchema
        name="How to Apply for M.Pharm Admission at JKKN 2027-28"
        description="Step-by-step admission process for the 2-year M.Pharm programme at JKKN College of Pharmacy across all six specialisations."
        steps={[
          { name: 'Check Eligibility', text: 'B.Pharm (4-year degree under 10+2+4 pattern) from a PCI-approved institution with minimum 55% aggregate (50% for SC, SCA and ST). Government quota needs the Tamil Nadu Selection Committee entrance examination; GPAT is not used.' },
          { name: 'Submit Application', text: 'Fill the online application at jkkn.ai/apply/jkkn-admission-2026. Application fee ₹1,000. Government-quota applications go to the Selection Committee on tnmedicalselection.net (2026-27: 12.08.2026 to 17.08.2026).' },
          { name: 'Upload Documents', text: 'B.Pharm mark sheets, degree certificate, State Pharmacy Council registration, and other documents.' },
          { name: 'Attend Counselling', text: 'Government Quota: Selection Committee online counselling, ranked on the entrance examination. Management Quota: college counselling on B.Pharm marks.' },
          { name: 'Confirm Admission', text: 'Pay admission fee within 7 days of seat allotment. Submit original documents and report to campus.' },
        ]}
      />
      <SpeakableWebPageSchema
        name="M.Pharm Admission 2027-28 — JKKN College of Pharmacy"
        description="M.Pharm admission process at JKKN for all six specialisations. Eligibility, fees, important dates, documents, and FAQs."
        url="https://pharmacy.jkkn.ac.in/admissions/m.pharm"
        dateModified="2026-05-16"
      />
      {children}
    </>
  )
}
