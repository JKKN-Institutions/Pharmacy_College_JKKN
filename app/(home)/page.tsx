'use client'

import PciMPharmSource from '@/components/PciMPharmSource'
import Header from '@/components/Header'
import { FaqSchema, SpeakableWebPageSchema, BreadcrumbListSchema, CourseSchema, ItemListSchema, HowToSchema } from '@/components/SchemaOrg'
import VideoSection from '@/components/VideoSection'
import Link from 'next/link'
import Image from 'next/image'
import { BarChart, BookOpen, Briefcase, ClipboardList, Factory, FileText, FlaskConical, GraduationCap, Hospital, Landmark, Laptop, Leaf, Microscope, Pill, Search, Star, TestTube, User } from 'lucide-react'
import React, { useEffect } from 'react'
import EventsSection from '@/components/EventsSection'
import HomepagePopup from '@/components/HomepagePopup'
import EnquiryButton from '@/components/lead/EnquiryButton'
import PharmacyEnquiryForm from '@/components/lead/PharmacyEnquiryForm'
import HomeCoursePicker from '@/components/HomeCoursePicker'
import { NEXT_YEAR_FEE_NOTE } from '@/lib/admission-year';

export default function Home() {
  useEffect(() => {
    const target = sessionStorage.getItem('scrollTo');
    if (target) {
      sessionStorage.removeItem('scrollTo');
      setTimeout(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  }, []);

  const homepageFaqs = [
    {
      question: "What pharmacy courses are offered at JKKN Pharmacy College?",
      answer: "JKKN College of Pharmacy offers B.Pharm (4 years), M.Pharm (2 years) with six specialisations including Pharmaceutics, Pharmacology, Pharmaceutical Chemistry, Pharmaceutical Analysis, Pharmacy Practice, and Pharmaceutical Regulatory Affairs, Pharm.D (6 years), and Ph.D in Pharmaceutical Sciences."
    },
    {
      question: "Is JKKN Pharmacy College PCI approved?",
      answer: "JKKN College of Pharmacy is approved by the Pharmacy Council of India (PCI) and accredited by NAAC with A Grade. The college is affiliated with The Tamil Nadu Dr. M.G.R. Medical University for B.Pharm, M.Pharm, and Pharm.D programmes."
    },
    {
      question: "What is the admission process for B.Pharm/Pharm.D?",
      answer: "B.Pharm and Pharm.D admission at JKKN College of Pharmacy requires +2 with Physics, Chemistry, and Biology or Mathematics - a pass is enough: the PCI regulations and the Tamil Nadu 2026-27 prospectus set no minimum percentage. Admission is through TN Selection Committee counselling or management quota. Applications open May-June annually."
    },
    {
      question: "What is the placement record at JKKN Pharmacy College?",
      answer: "JKKN Pharmacy College placed 78% of its 2024-25 graduates who sought placement - 97 of 124, as filed in the NIRF 2026 submission. Median salary of placed graduates: Rs 4,40,000 for B.Pharm, Rs 6,75,000 for M.Pharm and Rs 4,42,000 for Pharm.D."
    },
    {
      question: "What career opportunities are available after pharmacy?",
      answer: "Pharmacy graduates pursue careers in pharmaceutical manufacturing, quality control, research and development, clinical research, hospital pharmacy, drug regulatory affairs, pharmacovigilance, and pharmaceutical marketing. Higher studies include M.Pharm, Pharm.D, or Ph.D. The median salary of JKKN's placed graduates in 2024-25 was Rs 4,40,000 for B.Pharm and Rs 6,75,000 for M.Pharm (NIRF 2026 submission)."
    },
    {
      question: "Does JKKN offer Pharm.D programme?",
      answer: "JKKN College of Pharmacy offers PCI-approved Pharm.D (Doctor of Pharmacy), a 6-year programme with 5 years of academics and 1 year of clinical internship. The programme has 30 seats and focuses on clinical pharmacy and patient care. Graduates work in hospitals or pursue US licensure."
    },
    {
      question: "What M.Pharm specialisations are available?",
      answer: "JKKN College of Pharmacy offers 2-year M.Pharm in six specialisations: Pharmaceutics, Pharmacology, Pharmaceutical Chemistry, Pharmaceutical Analysis, Pharmacy Practice, and Pharmaceutical Regulatory Affairs. Each has 15 seats, for a total intake of 90. Eligibility requires B.Pharm with 55% marks (50% SC/ST) and GPAT score (preferred)."
    },
    {
      question: "Is hostel accommodation available?",
      answer: "JKKN College of Pharmacy provides separate hostel facilities for men and women on the Komarapalayam campus. Hostels include furnished rooms, 24/7 security, mess facilities, Wi-Fi, recreation areas, and medical facilities. Hostel and mess are billed separately from tuition: room ₹27,500 to ₹72,500 a year by room type, mess ₹42,500 or ₹62,500 a year."
    },
    {
      question: "What is the fee structure for B.Pharm at JKKN Pharmacy College?",
      answer: "B.Pharm fee at JKKN College of Pharmacy is As Per Government Norm for government quota seats and management quota rates for management seats. The published fee is tuition only. Hostel, mess, transport, examination and caution-deposit charges are additional. Scholarships are available for merit learners and economically weaker sections. Contact the admission office at +91 9345855001 for the latest fee details."
    },
    {
      question: "Is JKKN Pharmacy College NAAC accredited?",
      answer: "Yes, JKKN College of Pharmacy is accredited by NAAC with A Grade. The college is also approved by the Pharmacy Council of India (PCI) and affiliated to The Tamil Nadu Dr. M.G.R. Medical University. These accreditations ensure quality education standards and national recognition of degrees."
    },
    {
      question: "Where is JKKN College of Pharmacy located?",
      answer: "JKKN College of Pharmacy is located at Natarajapuram, NH-544 (Salem-Coimbatore National Highway), Komarapalayam, Namakkal District, Tamil Nadu 638183. The campus is on NH-544 about 18 km from Erode Bus Stand, 26 km from Tiruchengode, 57 km from Salem bus stand and 65 km from Namakkal town."
    },
    {
      question: "Is JKKN among the best pharmacy colleges in Tamil Nadu?",
      answer: "JKKN College of Pharmacy is accredited NAAC A Grade, approved by the Pharmacy Council of India, affiliated to The Tamil Nadu Dr. M.G.R. Medical University and has taught pharmacy since 1985. It is a participating institution in the NIRF Pharmacy framework, and in 2024-25 it placed 97 of 124 placement-seeking graduates (78%, NIRF 2026 submission). No body awards a “best college” title - compare each college’s published approval, accreditation, intake and placement figures before you decide. JKKN offers B.Pharm, M.Pharm with six specialisations, Pharm.D and Ph.D programmes."
    }
  ];

  return (
    <main className="overflow-x-hidden w-full">
      <HomepagePopup />
      <FaqSchema faqs={homepageFaqs} />
      <BreadcrumbListSchema items={[{ name: 'Home', url: 'https://pharmacy.jkkn.ac.in/' }]} />
      <SpeakableWebPageSchema
        name="JKKN College of Pharmacy, Tamil Nadu — PCI Approved &amp; NAAC A Grade"
        description="JKKN College of Pharmacy is a PCI-approved, NAAC A grade pharmacy institution in Komarapalayam, Tamil Nadu, offering B.Pharm, M.Pharm, and Pharm.D programmes since 1985."
        url="https://pharmacy.jkkn.ac.in/"
        dateModified="2026-03-24"
      />
      <ItemListSchema
        name="Pharmacy Programmes at JKKN College of Pharmacy"
        description="Complete list of PCI-approved pharmacy programmes offered at JKKN College of Pharmacy, Komarapalayam, Tamil Nadu."
        items={[
          { name: "Bachelor of Pharmacy (B.Pharm)", url: "https://pharmacy.jkkn.ac.in/b-pharmacy/", description: "4-year undergraduate pharmacy programme with 100 seats, PCI approved and affiliated to The Tamil Nadu Dr. M.G.R. Medical University." },
          { name: "Bachelor of Pharmacy — Lateral Entry", url: "https://pharmacy.jkkn.ac.in/b-pharmacy-lateral-entry/", description: "3-year accelerated B.Pharm programme for Diploma in Pharmacy holders with direct entry into 2nd year. 10 seats available." },
          { name: "Doctor of Pharmacy (Pharm.D)", url: "https://pharmacy.jkkn.ac.in/pharm-d/", description: "6-year doctoral programme (5 years academics + 1 year internship) focusing on clinical pharmacy and patient care. 30 seats." },
          { name: "Pharm.D (Post Baccalaureate)", url: "https://pharmacy.jkkn.ac.in/pharm-d/", description: "3-year clinical pharmacy programme for B.Pharm graduates focusing on patient care and hospital pharmacy. 10 seats." },
          { name: "Master of Pharmacy (M.Pharm)", url: "https://pharmacy.jkkn.ac.in/m-pharmacy/", description: "2-year postgraduate programme with 6 specialisations: Pharmaceutics, Pharmacology, Pharmaceutical Chemistry, Pharmaceutical Analysis, Pharmacy Practice and Pharmaceutical Regulatory Affairs. 15 seats each, 90 in total." },
          { name: "Doctor of Philosophy (Ph.D) in Pharmaceutical Sciences", url: "https://pharmacy.jkkn.ac.in/phd/", description: "Doctoral research programme in pharmaceutical sciences of minimum 3 years (maximum 6), for advanced research and academic careers." }
        ]}
      />
      <CourseSchema
        name="Bachelor of Pharmacy (B.Pharm)"
        description="4-year PCI-approved undergraduate pharmacy programme at JKKN College of Pharmacy, Komarapalayam, Tamil Nadu. Covers pharmaceutical chemistry, pharmacology, pharmacognosy, and pharmacy practice with hands-on laboratory training."
        duration="P4Y"
        provider="JKKN College of Pharmacy"
        url="https://pharmacy.jkkn.ac.in/b-pharmacy/"
        educationalLevel="Undergraduate"
      />
      <CourseSchema
        name="Doctor of Pharmacy (Pharm.D)"
        description="6-year PCI-approved doctoral programme at JKKN College of Pharmacy with 5 years of academics and 1 year of clinical internship. Focuses on clinical pharmacy, patient care, and therapeutic drug monitoring."
        duration="P6Y"
        provider="JKKN College of Pharmacy"
        url="https://pharmacy.jkkn.ac.in/pharm-d/"
        educationalLevel="Doctoral"
      />
      <CourseSchema
        name="Master of Pharmacy (M.Pharm)"
        description="2-year postgraduate pharmacy programme at JKKN College of Pharmacy with 6 specialisations: Pharmaceutics, Pharmacology, Pharmaceutical Chemistry, Pharmaceutical Analysis, Pharmacy Practice and Pharmaceutical Regulatory Affairs - 15 seats each, 90 in total."
        duration="P2Y"
        provider="JKKN College of Pharmacy"
        url="https://pharmacy.jkkn.ac.in/m-pharmacy/"
        educationalLevel="Postgraduate"
      />
      <HowToSchema
        name="How to Apply to JKKN College of Pharmacy, Tamil Nadu"
        description="Step-by-step admission process for B.Pharm, Pharm.D, M.Pharm, and Ph.D programmes at JKKN College of Pharmacy, Komarapalayam, Namakkal District, Tamil Nadu."
        steps={[
          { name: "Check Eligibility", text: "Verify academic requirements for your chosen programme. B.Pharm and Pharm.D require 10+2 with Physics, Chemistry, and Biology or Mathematics (a pass; no minimum percentage under the PCI regulations). M.Pharm requires B.Pharm with 55% marks (50% for SC/ST)." },
          { name: "Apply Online", text: "Submit your application via the TN Selection Committee counselling portal or the JKKN admissions website at jkkn.ai/apply/jkkn-admission-2026. Applications open May-June annually for the academic year starting in July." },
          { name: "Counselling or Selection", text: "Participate in TN Selection Committee or GPAT counselling for government quota seats, or apply through management quota for direct admission to JKKN College of Pharmacy." },
          { name: "Document Verification", text: "Submit original documents including 10+2 mark sheets, transfer certificate, community certificate, and identity proof for verification at the JKKN College of Pharmacy admission office." },
          { name: "Fee Payment and Enrollment", text: "Complete fee payment: As Per Government Norm for government quota, or management quota rates. Secure your admission and receive your enrollment confirmation from JKKN College of Pharmacy." }
        ]}
      />
      <Header />

      {/* Hero Section */}
      <section className="bg-[#0b6d41] text-white py-12 sm:py-16 md:py-20">
        <div className="max-w-[1400px] mx-auto px-4 xs:px-5 sm:px-6 md:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-[#FBFBEE]/10 backdrop-blur-sm rounded-full px-3 xs:px-4 sm:px-5 py-1.5 xs:py-2 mb-4 sm:mb-6">
                <Star className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 text-yellow-300" />
                <span className="text-[8px] xs:text-[10px] sm:text-sm font-semibold">PCI Approved | NAAC Accredited (A)</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 leading-tight">
                JKKN College of Pharmacy, Tamil Nadu —{' '}
                <span className="text-[#ffde59]">PCI Approved &amp; NAAC A Grade</span>
              </h1>

              {/* Course cards right under the heading (2026-12-26, lib/home-courses.ts) */}
              <div className="mb-6">
                <HomeCoursePicker />
              </div>

              {/* Phones: the call button sits right under the heading, inside the first screen (2026-10-16).
                  Renamed "Get a Call Back" -> "Call Counsellor" 2026-11-04: it is now a call gate,
                  form then dialer in the same tap (lib/call-gate.ts), as on the Dental site. */}
              <div className="lg:hidden mb-5">
                <p className="text-sm text-gray-200 mb-3">Fill 3 details, then talk to our admission counsellor right away.</p>
                <EnquiryButton
                  sourcePage="call-gate-home-hero"
                  intent="call"
                  fallbackHref="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=pharmacy.jkkn.ac.in&utm_campaign=home"
                  fallbackLabel="Start Your Application →"
                  className="w-full bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] font-semibold px-6 py-3 rounded-full transition-all duration-300 flex items-center justify-center gap-2 text-base min-h-[44px]"
                >
                  Call Counsellor
                </EnquiryButton>
              </div>

              {/* Description */}
              <p className="snippet-answer text-sm sm:text-base md:text-lg text-gray-200 leading-relaxed">
                JKKN College of Pharmacy (JKK Nattraja College of Pharmacy), Komarapalayam, is a PCI-approved, NAAC A Grade pharmacy college in Tamil Nadu established in 1985. Affiliated to The Tamil Nadu Dr. M.G.R. Medical University, the college offers B.Pharm, M.Pharm with six specialisations, Pharm.D, and Ph.D programmes with 78% of placement-seeking graduates placed in 2024-25 (97 of 124, NIRF 2026 submission).
              </p>
            </div>

            {/* Right Image + Stats + Buttons */}
            <div className="flex flex-col gap-6 mt-6 lg:mt-0">
              {/* lg and up: the 3-box enquiry card takes the photo's place (2026-10-16) */}
              {/* White card, mockup #7 (user's pick 2026-10-22): the form's own 3-step strip replaces the
                  old sub-line, so the heading sits straight above it. */}
              <div className="hidden lg:block rounded-[20px] bg-white shadow-[0_18px_40px_rgba(3,40,22,0.35)] p-6 lg:p-7">
                <h2 className="mb-4 text-xl lg:text-2xl font-bold text-[#032816] leading-snug">Get pharmacy course fee and admission details</h2>
                <PharmacyEnquiryForm sourcePage="home-hero" compact bare />
              </div>
              <div className="lg:hidden relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/Pharmacy photos/IMG_6923.webp"
                  alt="JKKN College of Pharmacy Campus, Komarapalayam"
                  width={1920}
                  height={1080}
                  className="w-full h-auto object-cover"
                  quality={85}
                  sizes="100vw"
                />

                {/* Badges on Image */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex flex-col gap-2">
                  <div className="bg-white/95 backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2 shadow-lg">
                    <span className="text-[8px] xs:text-[10px] sm:text-sm font-bold text-[#0b6d41]">PCI Approved</span>
                  </div>
                  <div className="bg-white/95 backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2 shadow-lg">
                    <span className="text-[8px] xs:text-[10px] sm:text-sm font-bold text-[#0b6d41]">NAAC Accredited (A)</span>
                  </div>
                </div>

                <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4">
                  <div className="bg-[#0f8f56]/95 backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2 shadow-lg">
                    <span className="text-[8px] xs:text-[10px] sm:text-sm font-bold text-white">Excellence in Education</span>
                  </div>
                </div>
              </div>

              {/* Statistics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                <div className="text-center">
                  <div className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold text-[#ffde59]">650</div>
                  <div className="text-xs sm:text-sm text-gray-200 uppercase mt-1">Learners (2024-25)</div>
                </div>
                <div className="text-center">
                  <div className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold text-[#ffde59]">78%</div>
                  <div className="text-xs sm:text-sm text-gray-200 uppercase mt-1">Placement (2024-25)</div>
                </div>
                <div className="text-center">
                  <div className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold text-[#ffde59]">31 of 40</div>
                  <div className="text-xs sm:text-sm text-gray-200 uppercase mt-1">M.Pharm Placed (2024-25)</div>
                </div>
                <div className="text-center">
                  <div className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold text-[#ffde59]">6</div>
                  <div className="text-xs sm:text-sm text-gray-200 uppercase mt-1">Programmes</div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col xs:flex-row flex-wrap gap-3 sm:gap-4">
                <button
                  onClick={() => document.getElementById('programmes-section')?.scrollIntoView({ behavior: 'smooth' })}
                  className="border-2 border-white hover:bg-[#FBFBEE] hover:text-[#0b6d41] text-white font-semibold px-5 xs:px-6 sm:px-8 py-3 sm:py-4 rounded-full transition-all duration-300 text-sm sm:text-base md:text-lg"
                >
                  Explore Programmes
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recognition Section */}
      <section className="bg-[#FBFBEE] py-6 sm:py-8 md:py-10">
        <div className="max-w-[1400px] mx-auto text-center px-4 xs:px-5 sm:px-6 md:px-8 lg:px-12 xl:px-16">
          <h3 className="text-xs xs:text-sm sm:text-base font-semibold text-gray-500 uppercase tracking-wider mb-4 sm:mb-6">
            Recognised & Approved By
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-8">
            <div className="text-center w-20 xs:w-24 sm:w-auto">
              <div className="w-12 h-12 xs:w-14 xs:h-14 sm:w-16 sm:h-16 bg-[#d4f1e4] rounded-full flex items-center justify-center mx-auto mb-1.5 sm:mb-2">
                <Pill className="w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10" />
              </div>
              <p className="text-[10px] xs:text-xs sm:text-sm font-medium text-gray-700">PCI</p>
            </div>

            <div className="text-center w-20 xs:w-24 sm:w-auto">
              <div className="w-12 h-12 xs:w-14 xs:h-14 sm:w-16 sm:h-16 bg-[#d4f1e4] rounded-full flex items-center justify-center mx-auto mb-1.5 sm:mb-2">
                <BookOpen className="w-7 h-7 xs:w-8 xs:h-8 sm:w-9 sm:h-9" />
              </div>
              <p className="text-[10px] xs:text-xs sm:text-sm font-medium text-gray-700 max-w-[100px] sm:max-w-none mx-auto">TNMGRMU</p>
            </div>
            <div className="text-center w-20 xs:w-24 sm:w-auto">
              <div className="w-12 h-12 xs:w-14 xs:h-14 sm:w-16 sm:h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-1.5 sm:mb-2">
                <Star className="w-7 h-7 xs:w-8 xs:h-8 sm:w-9 sm:h-9" />
              </div>
              <p className="text-[10px] xs:text-xs sm:text-sm font-medium text-gray-700">NAAC</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="max-w-[1400px] mx-auto px-4 xs:px-5 sm:px-6 md:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Left Content */}
            <div className="order-1 lg:order-1">
              <p className="text-xs sm:text-sm md:text-base font-bold text-[#0b6d41] uppercase tracking-wider mb-3 sm:mb-4">
                About JKKN College of Pharmacy
              </p>
              <h2 className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold text-[#0b6d41] mb-4 sm:mb-6 leading-tight">
                Pharmacy Education in Tamil Nadu — 41 Years Since 1985
              </h2>
              <p className="speakable-summary text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 leading-relaxed">
                JKKN College of Pharmacy is a PCI-approved, NAAC A Grade pharmaceutical institution established in 1985 at Komarapalayam, Namakkal District, Tamil Nadu. Affiliated to The Tamil Nadu Dr. M.G.R. Medical University, the college offers B.Pharm, M.Pharm (6 specialisations), Pharm.D, and Ph.D programmes with 78% of placement-seeking graduates placed in 2024-25 (97 of 124, NIRF 2026 submission).
              </p>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Located in Komarapalayam, Namakkal District, Tamil Nadu, JKKN College of Pharmacy offers an ideal
                environment for focused pharmaceutical learning. Approved by the Pharmacy Council of India (PCI) and accredited NAAC A Grade, the college produces competent
                pharmacists ready to serve the healthcare industry. Read the detailed comparison of{' '}
                <Link href="/blog/best-pharmacy-colleges-tamil-nadu" className="text-[#0b6d41] font-semibold hover:underline">
                  best pharmacy colleges in Tamil Nadu
                </Link>.
              </p>
            </div>

            {/* Right Image + Features */}
            <div className="order-2 lg:order-2">
              <div className="relative">
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl relative">
                  <Image
                    src="/images/Pharmacy photos/IMG_6912.webp"
                    alt="JKKN College of Pharmacy campus in Komarapalayam, Tamil Nadu"
                    width={800}
                    height={600}
                    className="w-full h-auto"
                  />
                  {/* 41 Years Badge */}
                  <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 bg-[#ffde59] text-[#032816] rounded-xl sm:rounded-full w-28 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 flex flex-col items-center justify-center shadow-xl px-2 py-1 sm:px-3 sm:py-2">
                    <div className="text-xl xs:text-2xl sm:text-3xl md:text-4xl font-bold leading-none">41</div>
                    <div className="text-[8px] xs:text-[9px] sm:text-[10px] md:text-xs font-semibold uppercase text-center leading-tight">
                      <div>YEARS</div>
                      <div>SINCE 1985</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4 mt-6 sm:mt-8 mb-6 sm:mb-8">
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className="text-[#0b6d41] text-base sm:text-xl flex-shrink-0">✓</span>
                  <span className="text-gray-700 font-medium text-sm sm:text-base">PCI Approved & NAAC Accredited (A)</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className="text-[#0b6d41] text-base sm:text-xl flex-shrink-0">✓</span>
                  <span className="text-gray-700 font-medium text-sm sm:text-base">University Affiliated</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className="text-[#0b6d41] text-base sm:text-xl flex-shrink-0">✓</span>
                  <span className="text-gray-700 font-medium text-sm sm:text-base">Modern Pharma Learning Labs</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className="text-[#0b6d41] text-base sm:text-xl flex-shrink-0">✓</span>
                  <span className="text-gray-700 font-medium text-sm sm:text-base">Hospital Training</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className="text-[#0b6d41] text-base sm:text-xl flex-shrink-0">✓</span>
                  <span className="text-gray-700 font-medium text-sm sm:text-base">6 M.Pharm Specialisations</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className="text-[#0b6d41] text-base sm:text-xl flex-shrink-0">✓</span>
                  <span className="text-gray-700 font-medium text-sm sm:text-base">78% Placement Record 2024-25</span>
                </div>
              </div>

              {/* Button */}
              <button
                onClick={() => document.getElementById('programmes-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full xs:w-auto bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-full transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                Explore Programmes →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Programmes Section */}
      <section id="programmes-section" className="bg-[#FBFBEE] py-12 sm:py-16 md:py-20">
        <div className="max-w-[1400px] mx-auto px-4 xs:px-5 sm:px-6 md:px-8 lg:px-12 xl:px-16">
          <div className="text-center mb-8 sm:mb-12">
            <p className="text-[10px] sm:text-xs md:text-sm font-bold text-[#0b6d41] uppercase tracking-wider mb-2 sm:mb-3">
              Academic Programmes
            </p>
            <h2 className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold text-[#0b6d41] mb-2 sm:mb-3">
              Comprehensive Pharmaceutical Education Programmes
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-3xl mx-auto px-2">
              JKKN College of Pharmacy offers PCI-approved undergraduate, postgraduate, and doctoral programmes designed
              to shape competent pharmaceutical professionals.
            </p>
          </div>

          {/* Programmes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 md:gap-6 lg:gap-8">

            {/* Bachelor of Pharmacy */}
            <div className="bg-[#FBFBEE] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="bg-gradient-to-br from-[#0b6d41] to-[#0f8f56] p-3 sm:p-4">
                <div className="flex flex-col xs:flex-row items-start xs:items-center gap-2 xs:gap-3 mb-2 sm:mb-3">
                  <div className="w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 bg-[#FBFBEE]/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-7 h-7 xs:w-8 xs:h-8" />
                  </div>
                  <div>
                    <h3 className="text-base xs:text-lg sm:text-xl font-bold text-white">Bachelor of Pharmacy (B.Pharm)</h3>
                    <p className="text-gray-300 text-xs sm:text-sm">4 Years | Full-Time</p>
                  </div>
                </div>
              </div>
              <div className="p-3 sm:p-4">
                <p className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3">
                  Comprehensive undergraduate programme covering all aspects of pharmaceutical sciences for
                  diverse career paths.
                </p>
                <ul className="space-y-1 sm:space-y-1.5 mb-3 sm:mb-4">
                  <li className="flex items-start gap-2">
                    <span className="text-[#0b6d41] mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-gray-700 text-xs sm:text-sm">Pharmaceutics, Pharmacology & Chemistry</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0b6d41] mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-gray-700 text-xs sm:text-sm">Drug formulation & quality control</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0b6d41] mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-gray-700 text-xs sm:text-sm">Industrial training & research projects</span>
                  </li>
                </ul>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-lg xs:text-xl sm:text-2xl font-bold text-[#0b6d41]">100</span>
                    <span className="text-gray-600 ml-1 text-xs sm:text-sm">Seats</span>
                  </div>
                  <Link href="/b-pharmacy" className="text-[#0b6d41] hover:text-[#0b6d41] font-semibold flex items-center gap-2 text-xs sm:text-sm">
                    Learn More →
                  </Link>
                </div>
              </div>
            </div>

              {/* B.Pharmacy Lateral Entry */}
              <div className="bg-[#FBFBEE] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="bg-gradient-to-br from-[#0b6d41] to-[#0f8f56] p-3 sm:p-4">
                <div className="flex flex-col xs:flex-row items-start xs:items-center gap-2 xs:gap-3 mb-2 sm:mb-3">
                  <div className="w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 bg-[#FBFBEE]/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Pill className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-base xs:text-lg sm:text-xl font-bold text-white">Bachelor of Pharmacy (Lateral Entry)</h3>
                    <p className="text-gray-300 text-xs sm:text-sm">3 Years | Full-Time</p>
                  </div>
                </div>
              </div>
              <div className="p-3 sm:p-4">
                <p className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3">
                Comprehensive undergraduate programme offering an accelerated pathway for Diploma holders into pharmaceutical sciences with direct entry into the second year.
                </p>
                <ul className="space-y-1 sm:space-y-1.5 mb-3 sm:mb-4">
                  <li className="flex items-start gap-2">
                    <span className="text-[#0b6d41] mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-gray-700 text-xs sm:text-sm">Advanced entry into 2nd year for Diploma in Pharmacy graduates</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0b6d41] mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-gray-700 text-xs sm:text-sm">Focus on pharmaceutical chemistry, formulation & clinical applications</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0b6d41] mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-gray-700 text-xs sm:text-sm">Hands-on training in learning labs and industry-oriented projects</span>
                  </li>
                </ul>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-lg xs:text-xl font-bold text-[#0b6d41]">10</span>
                    <span className="text-gray-600 ml-1 text-xs sm:text-sm">Seats</span>
                  </div>
                  <Link href="/b-pharmacy-lateral-entry" className="text-[#0b6d41] hover:text-[#0b6d41] font-semibold flex items-center gap-2 text-xs sm:text-sm">
                    Learn More →
                  </Link>
                </div>
              </div>
            </div>

               {/* Doctor of Pharmacy */}
            <div className="bg-[#FBFBEE] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="bg-gradient-to-br from-[#0b6d41] to-[#0f8f56] p-3 sm:p-4">
                <div className="flex flex-col xs:flex-row items-start xs:items-center gap-2 xs:gap-3 mb-2 sm:mb-3">
                  <div className="w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 bg-[#FBFBEE]/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-6 h-6 xs:w-7 xs:h-7 sm:w-8 sm:h-8" />
                  </div>
                  <div>
                    <h3 className="text-base xs:text-lg sm:text-xl font-bold text-white">Doctor of Pharmacy (Pharm.D)</h3>
                    <p className="text-gray-300 text-xs sm:text-sm">6 Years (5+1 Internship)</p>
                  </div>
                </div>
              </div>
              <div className="p-3 sm:p-4">
                <p className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3">
                Six-year professional doctorate in clinical pharmacy - five academic years plus a one-year hospital internship - focused on patient care, pharmacotherapy and therapeutic drug monitoring.
                </p>
                <ul className="space-y-1 sm:space-y-1.5 mb-3 sm:mb-4">
                  <li className="flex items-start gap-2">
                    <span className="text-[#0b6d41] mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-gray-700 text-xs sm:text-sm">Clinical pharmacy & patient counselling</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0b6d41] mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-gray-700 text-xs sm:text-sm">Hospital rotations & internship</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0b6d41] mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-gray-700 text-xs sm:text-sm">Therapeutic drug monitoring</span>
                  </li>
                </ul>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-lg xs:text-xl sm:text-2xl font-bold text-[#0b6d41]">30</span>
                    <span className="text-gray-600 ml-1 text-xs sm:text-sm">Seats</span>
                  </div>
                  <Link href="/pharm-d" className="text-[#0b6d41] hover:text-[#0b6d41] font-semibold flex items-center gap-2 text-xs sm:text-sm">
                    Learn More →
                  </Link>
                </div>
              </div>
            </div>

                {/* Pharm.D (PB)*/}
                <div className="bg-[#FBFBEE] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="bg-gradient-to-br from-[#0b6d41] to-[#0f8f56] p-3 sm:p-4">
                <div className="flex flex-col xs:flex-row items-start xs:items-center gap-2 xs:gap-3 mb-2 sm:mb-3">
                  <div className="w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 bg-[#FBFBEE]/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Microscope className="w-7 h-7 xs:w-8 xs:h-8" />
                  </div>
                  <div>
                    <h3 className="text-base xs:text-lg sm:text-xl font-bold text-white">Pharm.D (Post Baccalaureate)</h3>
                    <p className="text-gray-300 text-xs sm:text-sm">3 Years | Full-Time</p>
                  </div>
                </div>
              </div>
              <div className="p-3 sm:p-4">
                <p className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3">
                Accelerated clinical pharmacy programme for B.Pharm graduates, focusing on patient care, clinical therapeutics, and hospital pharmacy practice.
                </p>
                <ul className="space-y-1 sm:space-y-1.5 mb-3 sm:mb-4">
                  <li className="flex items-start gap-2">
                    <span className="text-[#0b6d41] mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-gray-700 text-xs sm:text-sm">Must have completed B.Pharm</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0b6d41] mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-gray-700 text-xs sm:text-sm">Research-oriented learning framework</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0b6d41] mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-gray-700 text-xs sm:text-sm">Industry & academic career paths</span>
                  </li>
                </ul>
                <div className="flex items-center justify-between">
                <div>
                    <span className="text-lg xs:text-xl font-bold text-[#0b6d41]">10</span>
                    <span className="text-gray-600 ml-1 text-xs sm:text-sm">Seats</span>
                  </div>
                  <Link href="/pharm-d" className="text-[#0b6d41] hover:text-[#0b6d41] font-semibold flex items-center gap-2 text-xs sm:text-sm">
                    Learn More →
                  </Link>
                </div>
              </div>
            </div>

            {/* Master of Pharmacy */}
            <div className="bg-[#FBFBEE] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="bg-gradient-to-br from-[#0b6d41] to-[#0f8f56] p-3 sm:p-4">
                <div className="flex flex-col xs:flex-row items-start xs:items-center gap-2 xs:gap-3 mb-2 sm:mb-3">
                  <div className="w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 bg-[#FBFBEE]/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Microscope className="w-7 h-7 xs:w-8 xs:h-8" />
                  </div>
                  <div>
                    <h3 className="text-base xs:text-lg sm:text-xl font-bold text-white">Master of Pharmacy (M.Pharm)</h3>
                    <p className="text-gray-300 text-xs sm:text-sm">2 Years | Full-Time</p>
                  </div>
                </div>
              </div>
              <div className="p-3 sm:p-4">
                <p className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3">
                  Advanced specialisation programmes for research, academia, and senior industry positions.
                </p>
                <ul className="space-y-1 sm:space-y-1.5 mb-3 sm:mb-4">
                  <li className="flex items-start gap-2">
                    <span className="text-[#0b6d41] mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-gray-700 text-xs sm:text-sm">6 specialisations available</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0b6d41] mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-gray-700 text-xs sm:text-sm">Research-oriented learning framework</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0b6d41] mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-gray-700 text-xs sm:text-sm">Industry & academic career paths</span>
                  </li>
                </ul>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-lg xs:text-xl sm:text-2xl font-bold text-[#0b6d41]">90</span>
                    <span className="text-gray-600 ml-1 text-xs sm:text-sm">Seats</span>
                  </div>
                  <Link href="/m-pharmacy" className="text-[#0b6d41] hover:text-[#0b6d41] font-semibold flex items-center gap-2 text-xs sm:text-sm">
                    Learn More →
                  </Link>
                </div>
              </div>
            </div>

            {/* Phd*/}
            <div className="bg-[#FBFBEE] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="bg-gradient-to-br from-[#0b6d41] to-[#0f8f56] p-3 sm:p-4">
                <div className="flex flex-col xs:flex-row items-start xs:items-center gap-2 xs:gap-3 mb-2 sm:mb-3">
                  <div className="w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 bg-[#FBFBEE]/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-6 h-6 xs:w-7 xs:h-7 sm:w-8 sm:h-8" />
                  </div>
                  <div>
                    <h3 className="text-base xs:text-lg sm:text-xl font-bold text-white">Doctor of Philosophy (PhD)</h3>
                    <p className="text-gray-300 text-xs sm:text-sm">3-5 Years (Min 3, Max 6)</p>
                  </div>
                </div>
              </div>
              <div className="p-3 sm:p-4">
                <p className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3">
                  Doctoral research programme in pharmaceutical sciences, built on original contributions to
                  knowledge through independent, supervised research and a thesis.
                </p>
                <ul className="space-y-1 sm:space-y-1.5 mb-3 sm:mb-4">
                  <li className="flex items-start gap-2">
                    <span className="text-[#0b6d41] mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-gray-700 text-xs sm:text-sm">Original research & thesis</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0b6d41] mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-gray-700 text-xs sm:text-sm">Supervised by senior faculty</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0b6d41] mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-gray-700 text-xs sm:text-sm">GPAT / NET / GATE entry route</span>
                  </li>
                </ul>
                <div className="flex items-center justify-between">
                  <Link href="/phd" className="text-[#0b6d41] hover:text-[#0b6d41] font-semibold flex items-center gap-2 text-xs sm:text-sm">
                    Learn More →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* M.Pharm Specialisations Section */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="max-w-[1400px] mx-auto px-4 xs:px-5 sm:px-6 md:px-8 lg:px-12 xl:px-16">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0b6d41] mb-3 sm:mb-4">
              M.Pharm Specialisations Offered
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
            {/* Pharmaceutics */}
            <Link href="/pharmaceutics" className="bg-[#FBFBEE] rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
              <div className="w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 bg-[#d4f1e4] rounded-full flex items-center justify-center mb-2 sm:mb-3">
                <Pill className="w-8 h-8" />
              </div>
              <h3 className="text-base xs:text-lg sm:text-xl font-bold text-[#0b6d41] mb-1.5 sm:mb-2">Pharmaceutics</h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Drug delivery systems, formulation development, novel drug delivery
              </p>
            </Link>

            {/* Pharmacology */}
            <Link href="/pharmacology" className="bg-[#FBFBEE] rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
              <div className="w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 bg-[#d4f1e4] rounded-full flex items-center justify-center mb-2 sm:mb-3">
                <TestTube className="w-7 h-7" />
              </div>
              <h3 className="text-base xs:text-lg sm:text-xl font-bold text-[#0b6d41] mb-1.5 sm:mb-2">Pharmacology</h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Drug action mechanisms, toxicology, experimental pharmacology
              </p>
            </Link>

            {/* Pharmaceutical Chemistry */}
            <Link href="/pharmaceutical-chemistry" className="bg-[#FBFBEE] rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
              <div className="w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 bg-[#d4f1e4] rounded-full flex items-center justify-center mb-2 sm:mb-3">
                <FlaskConical className="w-7 h-7" />
              </div>
              <h3 className="text-base xs:text-lg sm:text-xl font-bold text-[#0b6d41] mb-1.5 sm:mb-2">Pharmaceutical Chemistry</h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Drug synthesis, medicinal chemistry, computational drug design
              </p>
            </Link>

               {/* Pharmaceutical Practice */}
               <Link href="/pharmacy-practice" className="bg-[#FBFBEE] rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
              <div className="w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 bg-[#d4f1e4] rounded-full flex items-center justify-center mb-2 sm:mb-3">
                <FlaskConical className="w-7 h-7" />
              </div>
              <h3 className="text-base xs:text-lg sm:text-xl font-bold text-[#0b6d41] mb-1.5 sm:mb-2">Pharmaceutical Practice</h3>
              <p className="text-xs sm:text-sm text-gray-600">
              Clinical pharmacy, patient care, medication management, hospital & community pharmacy practice
              </p>
            </Link>

                  {/* Pharmaceutical Analysis */}
                  <Link href="/pharmaceutical-analysis" className="bg-[#FBFBEE] rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
              <div className="w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 bg-[#d4f1e4] rounded-full flex items-center justify-center mb-2 sm:mb-3">
                <FlaskConical className="w-7 h-7" />
              </div>
              <h3 className="text-base xs:text-lg sm:text-xl font-bold text-[#0b6d41] mb-1.5 sm:mb-2">Pharmaceutical Analysis</h3>
              <p className="text-xs sm:text-sm text-gray-600">
              Drug testing, quality assurance, analytical techniques, validation & regulatory standards
              </p>
            </Link>

            {/* Pharmaceutical Regulatory Affairs - the sixth specialisation, new for 2026-27 (15 seats, college
                office 2026-09-22; listed in the TN Selection Committee 2026-27 M.Pharm vacancy list). It had its own
                page from 2026-08-25 but no card here or in the top menu until 2026-11-25. Copy = /m-pharmacy/ card. */}
            <Link href="/pharmaceutical-regulatory-affairs/" className="bg-[#FBFBEE] rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
              <div className="w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 bg-[#d4f1e4] rounded-full flex items-center justify-center mb-2 sm:mb-3">
                <ClipboardList className="w-7 h-7" />
              </div>
              <h3 className="text-base xs:text-lg sm:text-xl font-bold text-[#0b6d41] mb-1.5 sm:mb-2">Pharmaceutical Regulatory Affairs</h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Drug approval, dossier preparation, regulatory compliance
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Career Opportunities Section */}
      <section className="bg-[#FBFBEE] py-12 sm:py-16 md:py-20">
        <div className="max-w-[1400px] mx-auto px-4 xs:px-5 sm:px-6 md:px-8 lg:px-12 xl:px-16">
          <div className="text-center mb-8 sm:mb-12">
            <p className="text-[10px] sm:text-xs md:text-sm font-bold text-[#0b6d41] uppercase tracking-wider mb-2 sm:mb-3">
              Career Opportunities
            </p>
            <h2 className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold text-[#0b6d41] mb-2 sm:mb-3">
              Diverse Career Paths After Pharmacy
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-3xl mx-auto px-2">
              A pharmacy degree opens doors to numerous career opportunities in the pharmaceutical and
              healthcare industry.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            {/* Pharma Industry */}
            <div className="bg-[#FBFBEE] rounded-xl sm:rounded-2xl p-2 xs:p-3 sm:p-4 text-center shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 bg-[#ffde59] rounded-full flex items-center justify-center mx-auto mb-1.5 sm:mb-2 text-[#032816]">
                <Factory className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
              </div>
              <h3 className="text-sm xs:text-base sm:text-lg font-bold text-[#0b6d41] mb-1 sm:mb-2 leading-tight">Pharma<br className="xs:hidden" /> Industry</h3>
              <p className="text-gray-600 text-xs sm:text-sm hidden xs:block">
                Manufacturing, production, quality control & assurance
              </p>
            </div>

            {/* Research & Development */}
            <div className="bg-[#FBFBEE] rounded-xl sm:rounded-2xl p-2 xs:p-3 sm:p-4 text-center shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 bg-[#ffde59] rounded-full flex items-center justify-center mx-auto mb-1.5 sm:mb-2 text-[#032816]">
                <Microscope className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
              </div>
              <h3 className="text-sm xs:text-base sm:text-lg font-bold text-[#0b6d41] mb-1 sm:mb-2 leading-tight">Research &<br className="xs:hidden" /> Development</h3>
              <p className="text-gray-600 text-xs sm:text-sm hidden xs:block">
                Drug discovery, formulation R&D, clinical trials
              </p>
            </div>

            {/* Hospital Pharmacy */}
            <div className="bg-[#FBFBEE] rounded-xl sm:rounded-2xl p-2 xs:p-3 sm:p-4 text-center shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 bg-[#ffde59] rounded-full flex items-center justify-center mx-auto mb-1.5 sm:mb-2 text-[#032816]">
                <Hospital className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
              </div>
              <h3 className="text-sm xs:text-base sm:text-lg font-bold text-[#0b6d41] mb-1 sm:mb-2 leading-tight">Hospital<br className="xs:hidden" /> Pharmacy</h3>
              <p className="text-gray-600 text-xs sm:text-sm hidden xs:block">
                Clinical pharmacist, drug information, patient care
              </p>
            </div>

            {/* Community Pharmacy */}
            <div className="bg-[#FBFBEE] rounded-xl sm:rounded-2xl p-2 xs:p-3 sm:p-4 text-center shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 bg-[#ffde59] rounded-full flex items-center justify-center mx-auto mb-1.5 sm:mb-2 text-[#032816]">
                <Briefcase className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
              </div>
              <h3 className="text-sm xs:text-base sm:text-lg font-bold text-[#0b6d41] mb-1 sm:mb-2 leading-tight">Community<br className="xs:hidden" /> Pharmacy</h3>
              <p className="text-gray-600 text-xs sm:text-sm hidden xs:block">
                Retail pharmacy, own pharmacy business
              </p>
            </div>

            {/* Regulatory Affairs */}
            <div className="bg-[#FBFBEE] rounded-xl sm:rounded-2xl p-2 xs:p-3 sm:p-4 text-center shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 bg-[#ffde59] rounded-full flex items-center justify-center mx-auto mb-1.5 sm:mb-2 text-[#032816]">
                <ClipboardList className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
              </div>
              <h3 className="text-sm xs:text-base sm:text-lg font-bold text-[#0b6d41] mb-1 sm:mb-2 leading-tight">Regulatory<br className="xs:hidden" /> Affairs</h3>
              <p className="text-gray-600 text-xs sm:text-sm hidden xs:block">
                Drug registration, compliance, documentation
              </p>
            </div>

            {/* Pharmacovigilance */}
            <div className="bg-[#FBFBEE] rounded-xl sm:rounded-2xl p-2 xs:p-3 sm:p-4 text-center shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 bg-[#ffde59] rounded-full flex items-center justify-center mx-auto mb-1.5 sm:mb-2 text-[#032816]">
                <Search className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
              </div>
              <h3 className="text-sm xs:text-base sm:text-lg font-bold text-[#0b6d41] mb-1 sm:mb-2 leading-tight">Pharmacovigilance</h3>
              <p className="text-gray-600 text-xs sm:text-sm hidden xs:block">
                Drug safety monitoring, adverse event reporting
              </p>
            </div>

            {/* Medical Writing */}
            <div className="bg-[#FBFBEE] rounded-xl sm:rounded-2xl p-2 xs:p-3 sm:p-4 text-center shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 bg-[#ffde59] rounded-full flex items-center justify-center mx-auto mb-1.5 sm:mb-2 text-[#032816]">
                <FileText className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
              </div>
              <h3 className="text-sm xs:text-base sm:text-lg font-bold text-[#0b6d41] mb-1 sm:mb-2 leading-tight">Medical<br className="xs:hidden" /> Writing</h3>
              <p className="text-gray-600 text-xs sm:text-sm hidden xs:block">
                Clinical documentation, regulatory writing
              </p>
            </div>

            {/* Pharma Marketing */}
            <div className="bg-[#FBFBEE] rounded-xl sm:rounded-2xl p-2 xs:p-3 sm:p-4 text-center shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 bg-[#ffde59] rounded-full flex items-center justify-center mx-auto mb-1.5 sm:mb-2 text-[#032816]">
                <BarChart className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
              </div>
              <h3 className="text-sm xs:text-base sm:text-lg font-bold text-[#0b6d41] mb-1 sm:mb-2 leading-tight">Pharma<br className="xs:hidden" /> Marketing</h3>
              <p className="text-gray-600 text-xs sm:text-sm hidden xs:block">
                Medical representative, product management
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Training & Placements Section */}
      <section className="bg-gradient-to-br from-[#0b6d41] via-[#0f8f56] to-[#032816] text-white py-12 sm:py-16 md:py-20">
        <div className="max-w-[1400px] mx-auto px-4 xs:px-5 sm:px-6 md:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Left Content */}
            <div>
              <p className="text-[10px] sm:text-xs md:text-sm font-bold text-white uppercase tracking-wider mb-2 sm:mb-3">
                Training & Placements
              </p>
              <h2 className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4 leading-tight">
                Launching Careers in Pharmaceutical Industry
              </h2>
              <p className="text-xs sm:text-sm text-gray-200 mb-3 sm:mb-4 leading-relaxed">
                The dedicated Training & Placement Cell at JKKN College of Pharmacy connects learners with leading
                pharmaceutical companies, hospitals, and research organisations.
              </p>
              <p className="text-xs sm:text-sm text-gray-200 mb-4 sm:mb-6 leading-relaxed">
                From aptitude training to industry visits, interview preparation to soft skills development —
                the placement programme prepares learners comprehensively for rewarding careers.
              </p>

              {/* Statistics */}
              <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-4 lg:gap-6">
                <div className="bg-[#FBFBEE]/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-2 xs:p-3 sm:p-4 text-center">
                  <div className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold text-white">78%</div>
                  <div className="text-[10px] sm:text-xs text-gray-300 mt-1">Placement Rate</div>
                </div>
                <div className="bg-[#FBFBEE]/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-2 xs:p-3 sm:p-4 text-center">
                  <div className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold text-white">Rs 4.4 L</div>
                  <div className="text-[10px] sm:text-xs text-gray-300 mt-1">Median Salary B.Pharm 2024-25</div>
                </div>
                <div className="bg-[#FBFBEE]/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-2 xs:p-3 sm:p-4 text-center">
                  <div className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold text-white">Rs 6.75 L</div>
                  <div className="text-[10px] sm:text-xs text-gray-300 mt-1">Median Salary M.Pharm 2024-25</div>
                </div>
                <div className="bg-[#FBFBEE]/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-2 xs:p-3 sm:p-4 text-center">
                  <div className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold text-white">97 / 124</div>
                  <div className="text-[10px] sm:text-xs text-gray-300 mt-1">Placed of those who sought, 2024-25</div>
                </div>
              </div>
            </div>

            {/* The "Top Recruiters" grid (10 company names) was removed on 2026-09-18: no filed document names a recruiter. */}
          </div>
        </div>
      </section>

      {/* Infrastructure Section */}
      <section className="py-8 sm:py-12 md:py-16">
        <div className="max-w-[1400px] mx-auto px-4 xs:px-5 sm:px-6 md:px-10 lg:px-16 xl:px-20">
          <div className="text-center mb-6 sm:mb-8">
            <p className="text-[10px] xs:text-xs sm:text-sm font-bold text-[#0b6d41] uppercase tracking-wider mb-2 sm:mb-3">
              Infrastructure
            </p>
            <h2 className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold text-[#0b6d41] mb-2 sm:mb-3">
              Advanced Pharmaceutical Facilities
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-3xl mx-auto px-2">
              Experience pharmaceutical education with modern learning labs and comprehensive campus infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-3 md:gap-4 lg:gap-5">
            {/* Pharmaceutics Lab */}
            <div className="bg-[#FBFBEE] rounded-lg sm:rounded-xl p-2 xs:p-3 sm:p-4 md:p-5 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-[#d4f1e4] rounded-full flex items-center justify-center mb-1.5 sm:mb-3">
                <Pill className="w-10 h-10" />
              </div>
              <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#0b6d41] mb-1 sm:mb-2 leading-tight">Pharmaceutics<br className="xs:hidden" /> Learning Lab</h3>
              <p className="text-gray-600 text-[10px] xs:text-xs sm:text-sm hidden xs:block">
                Tablet press, coating machines, formulation equipment
              </p>
            </div>

            {/* Chemistry Lab */}
            <div className="bg-[#FBFBEE] rounded-lg sm:rounded-xl p-2 xs:p-3 sm:p-4 md:p-5 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-[#d4f1e4] rounded-full flex items-center justify-center mb-1.5 sm:mb-3">
                <FlaskConical className="w-10 h-10" />
              </div>
              <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#0b6d41] mb-1 sm:mb-2 leading-tight">Chemistry<br className="xs:hidden" /> Learning Lab</h3>
              <p className="text-gray-600 text-[10px] xs:text-xs sm:text-sm hidden xs:block">
                HPLC, UV-Vis spectrophotometer, analytical instruments
              </p>
            </div>

            {/* Pharmacology Lab */}
            <div className="bg-[#FBFBEE] rounded-lg sm:rounded-xl p-2 xs:p-3 sm:p-4 md:p-5 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-[#d4f1e4] rounded-full flex items-center justify-center mb-1.5 sm:mb-3">
                <TestTube className="w-10 h-10" />
              </div>
              <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#0b6d41] mb-1 sm:mb-2 leading-tight">Pharmacology<br className="xs:hidden" /> Learning Lab</h3>
              <p className="text-gray-600 text-[10px] xs:text-xs sm:text-sm hidden xs:block">
                Animal house, organ bath, experimental pharmacology
              </p>
            </div>

            {/* Medicinal Garden */}
            <div className="bg-[#FBFBEE] rounded-lg sm:rounded-xl p-2 xs:p-3 sm:p-4 md:p-5 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-[#d4f1e4] rounded-full flex items-center justify-center mb-1.5 sm:mb-3">
                <Leaf className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
              </div>
              <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#0b6d41] mb-1 sm:mb-2 leading-tight">Medicinal<br className="xs:hidden" /> Garden</h3>
              <p className="text-gray-600 text-[10px] xs:text-xs sm:text-sm hidden xs:block">
                300+ medicinal plants for hands-on learning
              </p>
            </div>

            {/* Drug Museum */}
            <div className="bg-[#FBFBEE] rounded-lg sm:rounded-xl p-2 xs:p-3 sm:p-4 md:p-5 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-gray-200 rounded-full flex items-center justify-center mb-1.5 sm:mb-3">
                <Landmark className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
              </div>
              <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#0b6d41] mb-1 sm:mb-2 leading-tight">Drug<br className="xs:hidden" /> Museum</h3>
              <p className="text-gray-600 text-[10px] xs:text-xs sm:text-sm hidden xs:block">
                500+ drug specimens, crude drugs collection
              </p>
            </div>

            {/* Computer Lab */}
            <div className="bg-[#FBFBEE] rounded-lg sm:rounded-xl p-2 xs:p-3 sm:p-4 md:p-5 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-[#d4f1e4] rounded-full flex items-center justify-center mb-1.5 sm:mb-3">
                <Laptop className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
              </div>
              <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#0b6d41] mb-1 sm:mb-2 leading-tight">Digital<br className="xs:hidden" /> Learning Lab</h3>
              <p className="text-gray-600 text-[10px] xs:text-xs sm:text-sm hidden xs:block">
                Drug design software, molecular modeling tools
              </p>
            </div>

            {/* Digital Library */}
            <div className="bg-[#FBFBEE] rounded-lg sm:rounded-xl p-2 xs:p-3 sm:p-4 md:p-5 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-[#d4f1e4] rounded-full flex items-center justify-center mb-1.5 sm:mb-3">
                <BookOpen className="w-10 h-10" />
              </div>
              <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#0b6d41] mb-1 sm:mb-2 leading-tight">Digital<br className="xs:hidden" /> Library</h3>
              <p className="text-gray-600 text-[10px] xs:text-xs sm:text-sm hidden xs:block">
                Journals, e-books, research databases
              </p>
            </div>

            {/* Hospital Pharmacy */}
            <div className="bg-[#FBFBEE] rounded-lg sm:rounded-xl p-2 xs:p-3 sm:p-4 md:p-5 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-[#d4f1e4] rounded-full flex items-center justify-center mb-1.5 sm:mb-3">
                <Hospital className="w-10 h-10" />
              </div>
              <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#0b6d41] mb-1 sm:mb-2 leading-tight">Hospital<br className="xs:hidden" /> Pharmacy</h3>
              <p className="text-gray-600 text-[10px] xs:text-xs sm:text-sm hidden xs:block">
                Clinical training, patient counselling practice
              </p>
            </div>
          </div>
        </div>
      </section>

      <EventsSection />

      {/* Admissions Section */}
      <section className="bg-[#FBFBEE] py-8 sm:py-12 md:py-16">
        <div className="max-w-[1400px] mx-auto px-4 xs:px-5 sm:px-6 md:px-10 lg:px-16 xl:px-20">
          {/* Hero Section */}
          <div className="text-center mb-6 sm:mb-8">
            <p className="text-[10px] xs:text-xs sm:text-sm font-bold text-[#0b6d41] uppercase tracking-wider mb-2 sm:mb-3">
              Admissions 2027-28
            </p>
            <h2 className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold text-[#0b6d41] mb-3 sm:mb-4 leading-tight">
              Begin Your Pharmaceutical Journey at JKKN
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Take the first step towards a rewarding career in the pharmaceutical industry. Join JKKN College of Pharmacy.
            </p>
          </div>

          {/* Eligibility Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
            {/* B.Pharm Eligibility */}
            <div className="bg-white rounded-lg sm:rounded-xl p-3 xs:p-4 sm:p-5 shadow-sm">
              <h3 className="text-base xs:text-lg sm:text-xl font-bold text-[#0b6d41] mb-2 sm:mb-3">B.Pharm Eligibility</h3>
              <ul className="space-y-1.5 sm:space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-0.5 sm:mt-1 flex-shrink-0">✓</span>
                  <span className="text-gray-700 text-xs sm:text-sm">10+2 with Physics, Chemistry & Biology/Mathematics</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-0.5 sm:mt-1 flex-shrink-0">✓</span>
                  <span className="text-gray-700 text-xs sm:text-sm">A pass - no minimum percentage (PCI)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-0.5 sm:mt-1 flex-shrink-0">✓</span>
                  <span className="text-gray-700 text-xs sm:text-sm">Counselling or Management quota</span>
                </li>
              </ul>
            </div>

            {/* B.Pharm Lateral Entry */}
            <div className="bg-white rounded-lg sm:rounded-xl p-3 xs:p-4 sm:p-5 shadow-sm">
              <h3 className="text-base xs:text-lg sm:text-xl font-bold text-[#0b6d41] mb-2 sm:mb-3">B.Pharm (Lateral Entry) Eligibility</h3>
              <ul className="space-y-1.5 sm:space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-0.5 sm:mt-1 flex-shrink-0">✓</span>
                  <span className="text-gray-700 text-xs sm:text-sm">Diploma in Pharmacy</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-0.5 sm:mt-1 flex-shrink-0">✓</span>
                  <span className="text-gray-700 text-xs sm:text-sm">Minimum pass marks</span>
                </li>
              </ul>
            </div>

            {/* M.Pharm  Eligibility */}
            <div className="bg-white rounded-lg sm:rounded-xl p-3 xs:p-4 sm:p-5 shadow-sm">
              <h3 className="text-base xs:text-lg sm:text-xl font-bold text-[#0b6d41] mb-2 sm:mb-3">M.Pharm Eligibility</h3>
              <ul className="space-y-1.5 sm:space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-0.5 sm:mt-1 flex-shrink-0">✓</span>
                  <span className="text-gray-700 text-xs sm:text-sm">B.Pharm from PCI-recognised institution</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-0.5 sm:mt-1 flex-shrink-0">✓</span>
                  <span className="text-gray-700 text-xs sm:text-sm">Minimum 55% aggregate marks (50% for SC/ST, and with 5+ years professional experience)</span>
                </li>
              </ul>
              <PciMPharmSource className="mt-2" />
            </div>

            {/*  Pharm.D Eligibility */}
            <div className="bg-white rounded-lg sm:rounded-xl p-3 xs:p-4 sm:p-5 shadow-sm">
              <h3 className="text-base xs:text-lg sm:text-xl font-bold text-[#0b6d41] mb-2 sm:mb-3">Pharm.D Eligibility</h3>
              <ul className="space-y-1.5 sm:space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-0.5 sm:mt-1 flex-shrink-0">✓</span>
                  <span className="text-gray-700 text-xs sm:text-sm">10+2 with Physics, Chemistry & Biology/Mathematics</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-0.5 sm:mt-1 flex-shrink-0">✓</span>
                  <span className="text-gray-700 text-xs sm:text-sm">A pass - no minimum percentage (PCI)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-0.5 sm:mt-1 flex-shrink-0">✓</span>
                  <span className="text-gray-700 text-xs sm:text-sm">Counselling or Management quota</span>
                </li>
              </ul>
            </div>

            {/* Pharm.D PB Eligibility */}
            <div className="bg-white rounded-lg sm:rounded-xl p-3 xs:p-4 sm:p-5 shadow-sm">
              <h3 className="text-base xs:text-lg sm:text-xl font-bold text-[#0b6d41] mb-2 sm:mb-3">Pharm.D (Post Baccalaureate) Eligibility</h3>
              <ul className="space-y-1.5 sm:space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-0.5 sm:mt-1 flex-shrink-0">✓</span>
                  <span className="text-gray-700 text-xs sm:text-sm">B.Pharm from PCI-recognised institution</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-0.5 sm:mt-1 flex-shrink-0">✓</span>
                  <span className="text-gray-700 text-xs sm:text-sm">A pass in B.Pharm - no minimum percentage (PCI)</span>
                </li>
              </ul>
            </div>

            {/* PhD Eligibility */}
            <div className="bg-white rounded-lg sm:rounded-xl p-3 xs:p-4 sm:p-5 shadow-sm">
              <h3 className="text-base xs:text-lg sm:text-xl font-bold text-[#0b6d41] mb-2 sm:mb-3">Ph.D Eligibility</h3>
              <ul className="space-y-1.5 sm:space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-0.5 sm:mt-1 flex-shrink-0">✓</span>
                  <span className="text-gray-700 text-xs sm:text-sm">M.Pharm and Pharm.D from PCI-recognised institution</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-0.5 sm:mt-1 flex-shrink-0">✓</span>
                  <span className="text-gray-700 text-xs sm:text-sm">Minimum 50% aggregate marks</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Admission Process - Full Width */}
          <div className="bg-white rounded-xl sm:rounded-2xl p-4 xs:p-5 sm:p-6 md:p-8 shadow-xl mb-6 sm:mb-8">
            <h3 className="text-base xs:text-lg sm:text-xl md:text-2xl font-bold text-[#0b6d41] mb-4 sm:mb-6 text-center">Admission Process</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
              <div className="flex flex-col items-center text-center">
                <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-[#ffde59] text-[#032816] rounded-full flex items-center justify-center font-bold text-base sm:text-lg mb-2 sm:mb-3">
                  1
                </div>
                <h4 className="font-bold text-[#0b6d41] mb-1.5 sm:mb-2 text-xs xs:text-sm">Check Eligibility</h4>
                <p className="text-gray-600 text-[10px] xs:text-xs sm:text-sm leading-snug">
                  Verify academic requirements for your chosen programme
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-[#ffde59] text-[#032816] rounded-full flex items-center justify-center font-bold text-base sm:text-lg mb-2 sm:mb-3">
                  2
                </div>
                <h4 className="font-bold text-[#0b6d41] mb-1.5 sm:mb-2 text-xs xs:text-sm">Apply Online</h4>
                <p className="text-gray-600 text-[10px] xs:text-xs sm:text-sm leading-snug">
                  Submit application via counselling portal or JKKN website
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-[#ffde59] text-[#032816] rounded-full flex items-center justify-center font-bold text-base sm:text-lg mb-2 sm:mb-3">
                  3
                </div>
                <h4 className="font-bold text-[#0b6d41] mb-1.5 sm:mb-2 text-xs xs:text-sm">Counselling / Selection</h4>
                <p className="text-gray-600 text-[10px] xs:text-xs sm:text-sm leading-snug">
                  Participate in TN Selection Committee/GPAT counselling or direct admission
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-[#ffde59] text-[#032816] rounded-full flex items-center justify-center font-bold text-base sm:text-lg mb-2 sm:mb-3">
                  4
                </div>
                <h4 className="font-bold text-[#0b6d41] mb-1.5 sm:mb-2 text-xs xs:text-sm">Document Verification</h4>
                <p className="text-gray-600 text-[10px] xs:text-xs sm:text-sm leading-snug">
                  Submit original documents for verification
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-[#ffde59] text-[#032816] rounded-full flex items-center justify-center font-bold text-base sm:text-lg mb-2 sm:mb-3">
                  5
                </div>
                <h4 className="font-bold text-[#0b6d41] mb-1.5 sm:mb-2 text-xs xs:text-sm">Fee Payment & Enrollment</h4>
                <p className="text-gray-600 text-[10px] xs:text-xs sm:text-sm leading-snug">
                  Complete payment and secure your admission
                </p>
              </div>
            </div>
          </div>

          {/* The 3-box form where eligibility is read (2026-10-16) */}
          {/* The form is its own white card now (mockup #7, 2026-10-22) and its 3-step strip says
              what the old sub-line said; the green box stays as the frame on this section. */}
          <div className="max-w-xl mx-auto bg-[#0b6d41] rounded-xl sm:rounded-2xl p-3 min-[640px]:p-6 mb-6 sm:mb-8">
            <h3 className="mb-3 px-1 min-[640px]:px-0 min-[640px]:mb-4 text-xl sm:text-2xl font-bold text-white leading-snug">Check your eligibility with our admission team</h3>
            <PharmacyEnquiryForm sourcePage="home-admissions" compact />
          </div>

          {/* Buttons */}
          <div className="flex flex-col xs:flex-row flex-wrap justify-center gap-3 sm:gap-4">
            <a href="tel:9345855001" className="w-full xs:w-auto bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] font-semibold px-5 sm:px-8 py-3 sm:py-4 rounded-full transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base">
              Talk to Admissions
            </a>
            <a href="mailto:pharmacy@jkkn.ac.in" className="w-full xs:w-auto border-2 border-[#0b6d41] hover:bg-[#0b6d41] hover:text-white text-[#0b6d41] font-semibold px-5 sm:px-8 py-3 sm:py-4 rounded-full transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base">
              Email Us
            </a>
          </div>
        </div>
      </section>

      {/* Video Section with VideoObject schema */}
      <VideoSection />

      {/* Program Overview Table - for AI/SEO extraction */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20 bg-white" aria-label="Pharmacy Programs Overview">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0b6d41] mb-2">Pharmacy Programmes at JKKN College of Pharmacy</h2>
          <p className="text-sm sm:text-base text-gray-600 mb-6">Overview of all PCI-approved pharmacy programmes offered at JKKN College of Pharmacy, Komarapalayam, Tamil Nadu.</p>
          <div style={{ overflowX: 'auto' }}>
            <table className="w-full border-collapse text-sm sm:text-base" style={{ minWidth: '600px' }}>
              <caption className="text-left text-xs text-gray-500 mb-2 caption-bottom mt-2">Table 1: Overview of B.Pharm, Pharm.D, M.Pharm, and Ph.D programs at JKKN College of Pharmacy</caption>
              <thead>
                <tr className="bg-[#0b6d41] text-white">
                  <th scope="col" className="text-left px-4 py-3 font-semibold">Program</th>
                  <th scope="col" className="text-left px-4 py-3 font-semibold">Duration</th>
                  <th scope="col" className="text-left px-4 py-3 font-semibold">Eligibility</th>
                  <th scope="col" className="text-left px-4 py-3 font-semibold">Intake</th>
                  <th scope="col" className="text-left px-4 py-3 font-semibold">Affiliating University</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'B.Pharm', fullName: 'Bachelor of Pharmacy', duration: '4 Years', eligibility: '10+2 pass with PCB/PCM', intake: '100 Seats', university: 'Tamil Nadu Dr. M.G.R. Medical University' },
                  { name: 'Pharm.D', fullName: 'Doctor of Pharmacy', duration: '6 Years (5+1 Internship)', eligibility: '10+2 pass with PCB or PCM', intake: '30 Seats', university: 'Tamil Nadu Dr. M.G.R. Medical University' },
                  { name: 'M.Pharm', fullName: 'Master of Pharmacy', duration: '2 Years', eligibility: 'B.Pharm (55%; 50% SC/ST)', intake: '15 Seats per specialisation, 90 total', university: 'Tamil Nadu Dr. M.G.R. Medical University' },
                  { name: 'Ph.D', fullName: 'Doctor of Philosophy (Pharmaceutical Sciences)', duration: '3–5 Years', eligibility: 'M.Pharm', intake: 'Limited', university: 'Tamil Nadu Dr. M.G.R. Medical University' },
                ].map((p, i) => (
                  <tr key={p.name} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-4 py-3"><strong>{p.name}</strong><br /><span className="text-xs text-gray-500">{p.fullName}</span></td>
                    <td className="px-4 py-3">{p.duration}</td>
                    <td className="px-4 py-3">{p.eligibility}</td>
                    <td className="px-4 py-3">{p.intake}</td>
                    <td className="px-4 py-3 text-xs">{p.university}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Placement Statistics Table - for AI/SEO extraction */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20 bg-[#f9fafb]" aria-label="Placement Statistics">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0b6d41] mb-2">Placement Statistics — JKKN College of Pharmacy</h2>
          <p className="text-sm sm:text-base text-gray-600 mb-6">Year-wise placement data for pharmacy graduates from JKKN College of Pharmacy, Komarapalayam.</p>
          <div style={{ overflowX: 'auto' }}>
            <table className="w-full border-collapse text-sm sm:text-base" style={{ minWidth: '600px' }}>
              <caption className="text-left text-xs text-gray-500 mb-2 caption-bottom mt-2">Table 2: Year-wise placement statistics from the NIRF 2026 submission (graduates, placed, higher studies, median salary of placed graduates)</caption>
              <thead>
                <tr className="bg-[#0b6d41] text-white">
                  <th scope="col" className="text-left px-4 py-3 font-semibold">Year</th>
                  <th scope="col" className="text-left px-4 py-3 font-semibold">Graduates</th>
                  <th scope="col" className="text-left px-4 py-3 font-semibold">Placed</th>
                  <th scope="col" className="text-left px-4 py-3 font-semibold">Higher studies</th>
                  <th scope="col" className="text-left px-4 py-3 font-semibold">Placed % (of seekers)</th>
                  <th scope="col" className="text-left px-4 py-3 font-semibold">Median salary B.Pharm / M.Pharm / Pharm.D</th>
                </tr>
              </thead>
              <tbody>
                {[
                  // Source: NIRF 2026 submission, "Placement & Higher Studies" tables, all four
                  // programmes summed (B.Pharm, M.Pharm, Pharm.D, Pharm.D PB). Placed % is of
                  // graduates who sought placement, i.e. graduates minus higher studies.
                  { year: '2024–25', graduates: '155', placed: '97', higher: '31', rate: '78%', median: 'Rs 4.40 L / Rs 6.75 L / Rs 4.42 L' },
                  { year: '2023–24', graduates: '172', placed: '116', higher: '29', rate: '81%', median: 'Rs 3.95 L / Rs 6.23 L / Rs 4.23 L' },
                  { year: '2022–23', graduates: '160', placed: '117', higher: '19', rate: '83%', median: 'Rs 3.90 L / Rs 6.15 L / Rs 4.15 L' },
                ].map((row, i) => (
                  <tr key={row.year} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-4 py-3 font-medium">{row.year}</td>
                    <td className="px-4 py-3">{row.graduates}</td>
                    <td className="px-4 py-3">{row.placed}</td>
                    <td className="px-4 py-3">{row.higher}</td>
                    <td className="px-4 py-3">{row.rate}</td>
                    <td className="px-4 py-3 text-xs">{row.median}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Fee Structure Table - for AI/SEO extraction */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20 bg-white" aria-label="Fee Structure">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0b6d41] mb-2">Fee Structure — JKKN College of Pharmacy 2026–27</h2>
          <p className="text-sm sm:text-base text-gray-600 mb-6">Annual and total fee details for all pharmacy programs at JKKN College of Pharmacy, Komarapalayam, Tamil Nadu. {NEXT_YEAR_FEE_NOTE}</p>
          <div style={{ overflowX: 'auto' }}>
            <table className="w-full border-collapse text-sm sm:text-base" style={{ minWidth: '500px' }}>
              <caption className="text-left text-xs text-gray-500 mb-2 caption-bottom mt-2">Table 3: Fee structure for B.Pharm, Pharm.D, and M.Pharm programs at JKKN College of Pharmacy</caption>
              <thead>
                <tr className="bg-[#0b6d41] text-white">
                  <th scope="col" className="text-left px-4 py-3 font-semibold">Programme</th>
                  <th scope="col" className="text-left px-4 py-3 font-semibold">GQ</th>
                  <th scope="col" className="text-left px-4 py-3 font-semibold">MQ</th>
                  <th scope="col" className="text-left px-4 py-3 font-semibold">Remarks</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { program: 'B.Pharm', gq: 'As Per Government Norm', mq: '₹1,40,000', remarks: '' },
                  { program: 'Pharm.D', gq: 'As Per Government Norm', mq: '₹2,75,000 (Day) / ₹3,25,000 (Hostel)', remarks: '' },
                  { program: 'M.Pharm', gq: 'As Per Government Norm', mq: '₹75,000', remarks: 'All Specialisations' },
                  { program: 'Ph.D', gq: 'As Per Government Norm', mq: 'As per University', remarks: '' },
                ].map((row, i) => (
                  <tr key={row.program} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-4 py-3 font-medium">{row.program}</td>
                    <td className="px-4 py-3">{row.gq}</td>
                    <td className="px-4 py-3">{row.mq}</td>
                    <td className="px-4 py-3">{row.remarks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="bg-[#FBFBEE] py-8 sm:py-12 md:py-16">
        <div className="max-w-[1000px] mx-auto px-4 xs:px-5 sm:px-6 md:px-10 lg:px-16 xl:px-20">
          <div className="text-center mb-6 sm:mb-8">
            <p className="text-[10px] xs:text-xs sm:text-sm font-bold text-[#0b6d41] uppercase tracking-wider mb-2 sm:mb-3">
              FAQS
            </p>
            <h2 className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold text-[#0b6d41] mb-2 sm:mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-3xl mx-auto px-2">
              Find answers to common questions about admissions, programmes, and campus life.
            </p>
          </div>

          {/* FAQ Items */}
          <div className="space-y-2 sm:space-y-3">
            {/* Rendered from homepageFaqs (the same array that feeds the FAQPage JSON-LD), since
                2026-09-18. Until then this list was hand-written HTML and had drifted from the
                schema on 5 of 12 answers. */}
            {homepageFaqs.map((faq) => (
              <details key={faq.question} className="bg-white rounded-lg sm:rounded-xl p-3 xs:p-4 sm:p-5 shadow-md group">
                <summary className="font-bold text-[#0b6d41] text-xs xs:text-sm sm:text-base cursor-pointer flex items-center justify-between gap-2">
                  <span>{faq.question}</span>
                  <span className="text-[#0b6d41] text-lg sm:text-xl group-open:rotate-45 transition-transform flex-shrink-0">+</span>
                </summary>
                <p className="voice-answer text-gray-600 mt-2 sm:mt-3 leading-relaxed text-xs sm:text-sm">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Locations / City Pages Section */}
      <section className="py-8 sm:py-12 md:py-16" aria-label="Pharmacy College Near Your City">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0b6d41] mb-2">
            Pharmacy College Near Your City
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto">
            JKKN College of Pharmacy in Komarapalayam is easily accessible from major cities across western Tamil Nadu via NH-544.
            The nearest city is Erode — 18 km from Erode Bus Stand, about 30 minutes by car — and the{' '}
            <Link href="/erode/" className="text-[#0b6d41] font-semibold underline">pharmacy college near Erode</Link>{' '}
            page covers bus routes, travel time and hostel options for students from Erode.
            The college is in Namakkal district — Namakkal town is 65 km away — and the{' '}
            <Link href="/namakkal/" className="text-[#0b6d41] font-semibold underline">pharmacy and B.Pharm colleges in Namakkal district</Link>{' '}
            page compares every pharmacy college in the district.
            Salem bus stand is 57 km away (about an hour by car) — the{' '}
            <Link href="/salem/" className="text-[#0b6d41] font-semibold underline">pharmacy college near Salem</Link>{' '}
            page lists every pharmacy college in Salem district alongside JKKN, with road distances from each taluk.
            Looking at the whole state? The{' '}
            <Link href="/blog/best-pharmacy-colleges-tamil-nadu/" className="text-[#0b6d41] font-semibold underline">top pharmacy colleges in Tamil Nadu (tamilnadu)</Link>{' '}
            guide lists every Tamil Nadu institution NIRF 2025 ranks, with NAAC grade, seats and fees.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            {[
              { city: 'Salem', label: 'Pharmacy Colleges in Salem', distance: '57 km', href: '/salem/' },
              { city: 'Namakkal', label: 'Pharmacy Colleges in Namakkal', distance: '65 km', href: '/namakkal/' },
              { city: 'Erode', label: 'Pharmacy College near Erode', distance: '18 km', href: '/erode/' },
              { city: 'Tiruppur', label: 'Pharmacy College near Tiruppur', distance: '65 km', href: '/tiruppur/' },
              { city: 'Coimbatore', label: 'Pharmacy College near Coimbatore', distance: '112 km', href: '/coimbatore/' },
            ].map((item) => (
              <Link
                key={item.city}
                href={item.href}
                className="bg-white border border-gray-100 rounded-xl p-3.5 sm:p-4 shadow-sm hover:border-[#0f8f56] transition-colors duration-200 text-left"
              >
                <p className="text-sm sm:text-base font-bold text-gray-900">{item.city}</p>
                <p className="text-[11px] sm:text-xs text-[#0b6d41] mt-0.5">{item.label}</p>
                <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5">{item.distance} from campus</p>
              </Link>
            ))}
          </div>
          <p className="text-xs sm:text-sm text-gray-600 mt-5 sm:mt-6 leading-relaxed">
            Also serving learners from{' '}
            {[
              { city: 'Bhavani', href: '/bhavani/' },
              { city: 'Sankagiri', href: '/sankagiri/' },
              { city: 'Tiruchengode', href: '/tiruchengode/' },
              { city: 'Perundurai', href: '/perundurai/' },
              { city: 'Gobichettipalayam', href: '/gobichettipalayam/' },
              { city: 'Mettur', href: '/mettur/' },
              { city: 'Rasipuram', href: '/rasipuram/' },
              { city: 'Attur', href: '/attur/' },
              { city: 'Karur', href: '/karur/' },
              { city: 'Dharmapuri', href: '/dharmapuri/' },
              { city: 'Trichy', href: '/trichy/' },
            ].map((item, i, arr) => (
              <React.Fragment key={item.city}>
                <Link href={item.href} className="text-[#0b6d41] font-semibold hover:underline">
                  {item.city}
                </Link>
                {i < arr.length - 2 ? ', ' : i === arr.length - 2 ? ' and ' : '.'}
              </React.Fragment>
            ))}
          </p>
        </div>
      </section>
    </main>
  )
}
