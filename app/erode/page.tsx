'use client';

import EnquirySection from '@/components/lead/EnquirySection'
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronDown, MapPin, Rocket, Check, ShieldCheck, Microscope, FlaskConical, Factory, Briefcase, Bus, GraduationCap, Stethoscope, Navigation, Train, Plane, Building2, BookOpen, Activity, Wifi } from 'lucide-react';
import { FaqSchema, BreadcrumbListSchema, ItemListSchema, SpeakableWebPageSchema } from '@/components/SchemaOrg';
import { districtPharmacyColleges, programmeLine } from '@/lib/district-pharmacy-colleges';
import { TNMGRMU_BPHARM_LIST_URL } from '@/lib/bpharm-colleges-tn';
import { TNMGRMU_PHARMD_LIST_URL } from '@/lib/pharmd-colleges-tn';
import { TNMGRMU_MPHARM_LIST_URL } from '@/lib/mpharm-colleges-tn';

const PHONE = '+919345855001';

// Erode-district colleges on the university's B.Pharm 2026-27 list (6) - programmes and seats come from the
// three university lists, the town from the address printed in the B.Pharm list (read 2026-12-10).
const ERODE_COLLEGES = districtPharmacyColleges('Erode');
const ERODE_TOWN: Record<string, string> = {
  'JKK Munirajah Institute of Health Sciences, College of Pharmacy': 'Thookanaickenpalayam, Erode district',
  'Nandha College of Pharmacy': 'Pitchandampalayam, Erode',
  'S.S.M. College of Pharmacy': 'Jambai, Erode district',
  'Shree Venkateshwara College of Paramedical Sciences': 'Othakuthirai, Gobichettipalayam',
  'The Erode College of Pharmacy': 'Veppampalayam, Erode',
  'Vellalar College of Pharmacy': 'Thindal, Erode',
};
const PHONE_DISPLAY = '+91-9345855001';

export default function ErodePage() {
  const router = useRouter();
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(0);
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    city: 'Erode',
    programme: '',
    question: '',
  });

  const toggleFAQ = (index: number) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hi, I'm from ${form.city} and interested in ${form.programme || 'a pharmacy programme'} at JKKN Pharmacy.\nName: ${form.name}\nMobile: ${form.mobile}${form.question ? `\nQuestion: ${form.question}` : ''}`
    );
    window.open('https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=pharmacy.jkkn.ac.in&utm_campaign=erode', '_blank');
  };

  // Every distance below is one measured number, not a template value:
  // Erode Bus Stand -> campus 18.4 km / 28 min by car, Google Maps directions read by the
  // user on 2026-09-22 (via NH-544 and NH-544H). Erode Junction 21 km is the named-landmark
  // routing of 2026-09-12 that the contact page and llms.txt already carry.
  const faqs = [
    {
      question: 'When was JKKN College of Pharmacy founded?',
      answer:
        'JKKN College of Pharmacy was founded in 1985 at Komarapalayam, Namakkal district, 18 km from Erode Bus Stand on NH-544. It is approved by the Pharmacy Council of India, affiliated to The Tamil Nadu Dr. M.G.R. Medical University and NAAC Accredited with an A grade (CGPA 3.09) in its first cycle.',
    },
    {
      question: 'Is JKKN College of Pharmacy in Erode?',
      answer:
        'No. JKKN College of Pharmacy is in Komarapalayam, Namakkal district, 18 km from Erode Bus Stand on NH-544 (Salem-Coimbatore highway) - about 30 minutes by car. Students from Erode either commute daily by bus or stay in the on-campus hostel.',
    },
    // B.Pharm near Erode (added 2026-09-30). The searches "b pharm college in erode" and
    // "b pharm colleges in erode" had 0 GSC impressions in 90 days because no page here
    // paired B.Pharm with Erode for JKKN. By the user's decision these answers name no
    // other college; the comparison table above carries the rivals.
    // Sources: fees = facts-master (MQ Rs 1,40,000/yr, same on /fee-structure/);
    // cut-off method, eligibility and the government college list = DME Selection
    // Committee, Prospectus for Paramedical Degree Courses 2025-26 (G.O.(D) No.618,
    // 12.06.2025): marks scaled to 200 (sec. 11), minimum marks (sec. 6), Annexure III
    // (government B.Pharm seats: Madras Medical College 60, Madurai Medical College 60),
    // self-financing list entry 24 "J.K.K. Nattraja College of Pharmacy".
    // https://tnmedicalselection.net/archives/22052026023111432.pdf
    {
      question: 'Is there a B.Pharm college near Erode with hostel?',
      answer:
        'Yes. JKKN College of Pharmacy in Komarapalayam is 18 km from Erode Bus Stand on NH-544 and offers a four-year B.Pharm with 100 seats, approved by the Pharmacy Council of India (PCI) and affiliated to The Tamil Nadu Dr. M.G.R. Medical University. Separate hostels for male and female students are on campus, and day scholars commute from Erode by bus.',
    },
    {
      question: 'How do I choose a B.Pharm college near Erode?',
      answer:
        'Check five things. 1. PCI approval - JKKN College of Pharmacy is PCI approved. 2. University affiliation - JKKN is affiliated to The Tamil Nadu Dr. M.G.R. Medical University. 3. NAAC accreditation - JKKN is NAAC Accredited (A), CGPA 3.09. 4. Published placement data - 78% of JKKN graduates who sought placement in 2024-25 were placed (97 of 124). 5. Travel and hostel - JKKN is 18 km from Erode Bus Stand with hostels on campus.',
    },
    {
      question: 'What is the B.Pharm fee at JKKN College of Pharmacy?',
      answer:
        'B.Pharm tuition for management-quota seats is Rs 1,40,000 per year. Government-quota fees are As Per Government Norm. Tuition is the same for day scholars from Erode and hostel students; hostel, mess, transport and exam charges are extra. The full table is on the fee structure page.',
    },
    {
      question: 'What is the B.Pharm cut-off in Tamil Nadu?',
      answer:
        'There is no fixed B.Pharm cut-off. For government-quota seats the Tamil Nadu Selection Committee (Directorate of Medical Education and Research) ranks applicants on Class 12 marks scaled to 200 - Physics and Chemistry together plus Biology or Mathematics - and allots seats by rank and reservation in online counselling, so the closing mark changes every year. The minimum is a 40% aggregate for OC, BC and MBC candidates and a pass for SC/ST candidates (2025-26 prospectus).',
    },
    {
      question: 'Is there a government B.Pharm college in Erode?',
      answer:
        'No. The Tamil Nadu Selection Committee’s 2025-26 prospectus lists only two government colleges for B.Pharm - Madras Medical College, Chennai and Madurai Medical College, Madurai - with 60 seats each. Government-quota B.Pharm seats are also filled in self-financing colleges through the same counselling, and JKKN College of Pharmacy is on that list.',
    },
    {
      question: 'Which colleges offer Pharm.D in Erode district?',
      answer:
        'Six colleges in Erode district are on The Tamil Nadu Dr. M.G.R. Medical University\u2019s Pharm.D affiliation list for 2025-26, each with 30 sanctioned seats \u2014 180 in all: The Erode College of Pharmacy (Perundurai Main Road), Nandha College of Pharmacy, Vellalar College of Pharmacy (Thindal), JKK Munirajah Institute (Thookanaickenpalayam), S.S.M. College of Pharmacy (Jambai) and Shree Venkateshwara College of Paramedical Sciences (Gobichettipalayam). JKKN College of Pharmacy is not in Erode district \u2014 it is 18 km away in Komarapalayam, Namakkal district, and also offers Pharm.D with 30 seats. There are no government Pharm.D colleges in Tamil Nadu: the university\u2019s list has no government section and all 52 affiliated Pharm.D colleges are self-financing.',
    },
    {
      question: 'Which pharmacy colleges are in or near Erode?',
      answer:
        'JKKN College of Pharmacy is 18 km from Erode, in Komarapalayam, Namakkal district, on NH-544. Six colleges with an Erode-district address are on The Tamil Nadu Dr. M.G.R. Medical University’s B.Pharm list for 2026-27: JKK Munirajah Institute of Health Sciences (Thookanaickenpalayam), Nandha College of Pharmacy, S.S.M. College of Pharmacy (Jambai), Shree Venkateshwara College of Paramedical Sciences (Gobichettipalayam), The Erode College of Pharmacy (Veppampalayam) and Vellalar College of Pharmacy (Thindal). All six are also on its 2025-26 Pharm.D list.',
    },
    {
      question: 'How do students from Erode reach JKKN College of Pharmacy?',
      answer:
        'Government and private buses run from Erode Central Bus Stand to Komarapalayam through the day; the campus is on NH-544. By car it is 18 km and about 30 minutes. Erode Junction, the nearest major railway station, is 21 km by road. College transport also connects Erode and nearby towns.',
    },
    {
      question: 'What does JKKN College of Pharmacy offer?',
      answer:
        'B.Pharm (4 years, 100 seats), M.Pharm (2 years, six specialisations, 90 seats) and Pharm.D (6 years, 30 seats). All three are approved by the Pharmacy Council of India (PCI) and affiliated to The Tamil Nadu Dr. M.G.R. Medical University, Chennai.',
    },
    {
      question: 'What were the placements at JKKN College of Pharmacy in 2024-25?',
      answer:
        '97 of 124 eligible students were placed in 2024-25, which is 78%. The NIRF 2026 median salary is Rs 4,40,000 for B.Pharm, Rs 6,75,000 for M.Pharm and Rs 4,42,000 for Pharm.D.',
    },
    {
      question: 'Is JKKN College of Pharmacy PCI approved?',
      answer:
        'JKKN College of Pharmacy is approved by the Pharmacy Council of India (PCI) for all programmes. All degrees awarded are recognised nationally, and graduates are eligible for pharmacist registration across India.',
    },
    {
      question: 'Does JKKN College of Pharmacy provide hostel for students from Erode?',
      answer:
        'Yes. Separate hostels for male and female students are on campus. Students from Erode can also commute daily - the campus is about 30 minutes away via NH-544 - and college transport connects Erode and surrounding areas.',
    },
    {
      question: 'How can a student from Erode apply to JKKN College of Pharmacy?',
      answer:
        'Apply online at jkkn.ai/apply/jkkn-admission-2026 or visit the campus at Komarapalayam, 18 km from Erode. Enquiries for 2027-28 are open for B.Pharm, M.Pharm and Pharm.D. The admission office is on +91-9345855001.',
    },
  ];

  return (
    <div className="min-h-screen">
      <BreadcrumbListSchema items={[
        { name: 'Home', url: 'https://pharmacy.jkkn.ac.in/' },
        { name: 'Pharmacy College near Erode', url: 'https://pharmacy.jkkn.ac.in/erode/' }
      ]} />
      {/* ── EducationalOrganization + LocalBusiness Schema ── */}
      {/* Organization: a REFERENCE to the site-wide #organization node, not a second
          description of it. Until 2026-09-17 this block re-declared the whole entity and
          disagreed with it: foundingDate 1952 against the 1985 on the same page (1952 is
          the parent group), email admissions@pharmacy.jkkn.ac.in against pharmacy@jkkn.ac.in,
          and a logo at /images/jkkn-pharmacy-logo.png which does not exist in public/images.
          A second LocalBusiness block said the same things again with a different areaServed.
          The full entity is declared ONCE in components/SchemaOrg.tsx and renders here via
          app/layout.tsx; sharing its @id merges this node into that one. All this block adds
          is what is specific to this town. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@id": "https://pharmacy.jkkn.ac.in/#organization",
            "@type": ["CollegeOrUniversity", "LocalBusiness"],
            "areaServed": [
              { "@type": "City", "name": "Erode" },
              { "@type": "City", "name": "Namakkal" },
              { "@type": "City", "name": "Salem" },
              { "@type": "State", "name": "Tamil Nadu" }
            ],
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
              "opens": "09:00",
              "closes": "17:30"
            }
          })
        }}
      />
      {/* ── Sticky Announcement Bar ── */}
      <div className="sticky top-16 sm:top-[88px] xl:top-28 z-40 bg-[#032816] text-white py-2 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-center gap-2 sm:gap-6 flex-wrap">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ffde59] inline-block animate-pulse" />
            <span className="text-[10px] sm:text-xs font-medium">Admissions 2027-28</span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={`tel:${PHONE}`}
              className="border border-white/50 hover:border-white text-white text-[10px] sm:text-xs font-medium px-2.5 sm:px-4 py-1 rounded-full transition-colors duration-200"
            >
              Call Now
            </a>
            <a
              href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=pharmacy.jkkn.ac.in&utm_campaign=erode"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] text-[10px] sm:text-xs font-semibold px-2.5 sm:px-4 py-1 rounded-full transition-colors duration-200 border border-white"
            >
              Apply Now
            </a>
          </div>
        </div>
      </div>

      {/* ── Hero Section ── */}
      <section className="bg-[#032816] text-white pt-7 sm:pt-10 md:pt-14 pb-0">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 md:px-8 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 bg-white/10 rounded-full px-3.5 py-1.5 mb-4 sm:mb-6">
            <Rocket className="w-4 h-4" />
            <span className="text-[10px] sm:text-xs font-medium tracking-wide">
              NAAC Accredited (A) · PCI Approved • Enquiries Open 2027-28
            </span>
          </div>

          {/* H1 */}
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 leading-tight">
            Pharmacy College near{' '}
            <span className="text-[#ffde59]">Erode</span> — JKKN College of Pharmacy, Komarapalayam (18 km)
          </h1>

          {/* Description */}
          <p className="snippet-answer text-xs sm:text-sm md:text-base text-gray-300 mb-6 sm:mb-8 max-w-xl mx-auto leading-relaxed">
            JKKN College of Pharmacy, founded in 1985, is 18 km from Erode Bus Stand at Komarapalayam, Namakkal district, on NH-544. It is NAAC Accredited (A, CGPA 3.09) and PCI approved, offers B.Pharm (100 seats), M.Pharm (90), Pharm.D (30) and Ph.D, and placed 78% of its 2024-25 graduates who sought placement (97 of 124).
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 mb-6 sm:mb-8 max-w-xl mx-auto">
            {[
              { value: '78%', label: 'PLACEMENTS' },
              { value: '97/124', label: 'PLACED 2024-25' },
              { value: '18km', label: 'FROM ERODE' },
              { value: '3', label: 'PROGRAMMES' },
            ].map((stat) => (
              <div key={stat.label} className="bg-[#0b6d41] rounded-xl p-2.5 sm:p-3">
                <div className="text-lg sm:text-xl md:text-2xl font-bold">{stat.value}</div>
                <div className="text-[9px] sm:text-[10px] text-gray-200 uppercase tracking-wider mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-center mb-7 sm:mb-9">
            <a
              href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=pharmacy.jkkn.ac.in&utm_campaign=erode"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-full transition-all duration-300 text-xs sm:text-sm"
            >
              Enquire for 2027-28
            </a>
            <a
              href={`tel:${PHONE}`}
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-full transition-all duration-300 text-xs sm:text-sm"
            >
              Call Us: +91-9345855001
            </a>
          </div>
        </div>

        {/* Trust Bar */}
        <div className="bg-white py-2 px-4">
          <div className="max-w-3xl mx-auto flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {['NAAC Accredited (A)', 'PCI Approved'].map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1 bg-[#FBFBEE] text-[#0b6d41] text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full"
              >
                <Check className="w-3 h-3" /> {badge}
              </span>
            ))}
            <span className="text-gray-300 hidden sm:inline select-none">|</span>
            <span className="text-[10px] sm:text-xs text-gray-500 text-center">
              Affiliated to The Tamil Nadu Dr. M.G.R. Medical University, Chennai
            </span>
          </div>
        </div>
      </section>

      {/* ── Quick facts (S6 draft #4, Change B) ──
          ChatGPT ranks Erode pharmacy colleges on "established in 1992" and NAAC grade; this page
          gave neither. Sources: founded 1985 = /overview/; NAAC = NAAC's list of institutions with
          valid accreditation as on 14-08-2025 (J.K.K. Nattraja College of Pharmacy, A, CGPA 3.09,
          declared 08-11-2024); seats = this page + /admissions/b.pharm/; fees = /fee-structure/;
          placement = NIRF 2026; distance = Google Maps 2026-09-22 (comment at the top). */}
      <section className="bg-white py-5 sm:py-7 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-3">JKKN College of Pharmacy: quick facts</h2>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm">
            {[
              ['Founded', '1985'],
              ['NAAC', 'Accredited (A), CGPA 3.09, first cycle, declared 8 November 2024'],
              ['Approval / university', 'PCI approved; The Tamil Nadu Dr. M.G.R. Medical University'],
              ['Seats', 'B.Pharm 100 (+10 lateral entry), M.Pharm 90 in six specialisations, Pharm.D 30, Ph.D'],
              ['B.Pharm tuition', 'Rs 1,40,000 a year (management quota)'],
              ['2024-25 placement', '97 of 124 placed (78%); median B.Pharm Rs 4,40,000, M.Pharm Rs 6,75,000, Pharm.D Rs 4,42,000 (NIRF 2026)'],
              ['From Erode', '18.4 km, 28 minutes by car (Google Maps, 22 September 2026)'],
            ].map(([k, v]) => (
              <div key={k} className="border-b border-gray-100 py-1.5">
                <dt className="text-[10px] sm:text-xs uppercase tracking-wide text-gray-500">{k}</dt>
                <dd className="text-gray-900">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="text-[10px] sm:text-xs text-gray-500 mt-3">
            Sources: college About and NAAC pages, NAAC list of accredited institutions (14-08-2025), NIRF 2026 submission, Google Maps 2026-09-22.
          </p>
        </div>
      </section>

      {/* ── Distance Banner ── */}
      <section className="bg-[#FBFBEE] py-5 sm:py-7 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6 flex flex-col md:flex-row items-center gap-4 sm:gap-6">
            <div className="flex items-baseline gap-0.5 shrink-0">
              <span className="text-4xl sm:text-5xl font-bold text-[#0b6d41]">18</span>
              <span className="text-lg sm:text-xl font-bold text-[#0b6d41]">km</span>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-sm sm:text-base md:text-lg font-bold text-gray-900 mb-0.5">
                From Erode to JKKN Pharmacy
              </h2>
              <p className="text-xs sm:text-sm text-gray-500">
                About 30 minutes by car via NH-544 (Google Maps, Erode Bus Stand to campus) — longer by bus
              </p>
            </div>
            <a
              href="https://maps.google.com/?q=JKKN+College+of+Pharmacy+Komarapalayam+Namakkal"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0b6d41] hover:bg-[#032816] text-white font-semibold px-3 py-2.5 rounded-lg transition-colors text-xs flex flex-col items-center justify-center gap-1 min-w-[90px]"
            >
              <MapPin className="w-4 h-4" />
              <span>View on Map</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── Why Choose Section ── */}
      <section className="bg-white py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
            Why Students from Erode Choose JKKN College of Pharmacy
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-gray-500 mb-2 max-w-2xl mx-auto leading-relaxed">
            JKKN College of Pharmacy is outside Erode city, but for many Erode families it is the practical choice: 18 km on a national highway, daily buses, an on-campus hostel, three PCI-approved programmes and placement figures published in NIRF. Below is what a student from Erode actually gets — and, further down, an honest look at the other pharmacy colleges around Erode.
          </p>
          <div className="w-12 h-0.5 bg-[#ffde59] rounded-full mx-auto mb-7 sm:mb-9" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {[
              {
                icon: <ShieldCheck className="w-7 h-7 text-[#0b6d41] mx-auto" />,
                title: 'PCI Approved',
                desc: 'PCI-approved pharmacy college with modern pharmaceutical learning labs',
              },
              {
                icon: <Microscope className="w-7 h-7 text-[#0b6d41] mx-auto" />,
                title: 'Well-Equipped Learning Labs',
                desc: 'Learning Labs for Pharmaceutical Chemistry, Pharmacology, Pharmaceutics, Pharmacognosy',
              },
              {
                icon: <FlaskConical className="w-7 h-7 text-[#0b6d41] mx-auto" />,
                title: 'Research Opportunities',
                desc: 'Research opportunities for M.Pharm and Pharm.D learners',
              },
              {
                icon: <Factory className="w-7 h-7 text-[#0b6d41] mx-auto" />,
                title: 'Industry Connections',
                desc: 'Strong pharmaceutical industry connections across Tamil Nadu',
              },
              {
                icon: <Briefcase className="w-7 h-7 text-[#0b6d41] mx-auto" />,
                title: 'Campus Placements',
                desc: 'Campus placement support with leading pharma companies',
              },
              {
                icon: <Bus className="w-7 h-7 text-[#0b6d41] mx-auto" />,
                title: 'Easy Commute',
                desc: '18 km from Erode Bus Stand via NH-544 — about 30 minutes by car. Daily commute or on-campus hostel.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-[#FBFBEE] rounded-xl p-4 sm:p-5 text-center">
                <div className="mb-2">{item.icon}</div>
                <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-[11px] sm:text-xs text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Programmes Offered ── */}
      <section className="bg-[#FBFBEE] py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Programmes Offered
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mb-2">
            Choose the right programme for your career goals
          </p>
          <div className="w-12 h-0.5 bg-[#ffde59] rounded-full mx-auto mb-7 sm:mb-9" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {[
              {
                icon: <GraduationCap className="w-6 h-6 text-[#0b6d41]" />,
                title: 'B.Pharm (Bachelor of Pharmacy)',
                duration: '4 years',
                level: 'UG',
                intake: '100 seats',
                eligibility: '10+2 with Physics, Chemistry, and Mathematics/Biology',
                href: '/b-pharmacy',
              },
              {
                icon: <GraduationCap className="w-6 h-6 text-[#0b6d41]" />,
                title: 'M.Pharm (Master of Pharmacy)',
                duration: '2 years',
                level: 'PG',
                intake: '90 seats (6 specialisations)',
                eligibility: 'B.Pharm degree',
                href: '/m-pharmacy',
              },
              {
                icon: <Stethoscope className="w-6 h-6 text-[#0b6d41]" />,
                title: 'Pharm.D (Doctor of Pharmacy)',
                duration: '6 years',
                level: 'UG (Professional)',
                intake: '30 seats',
                eligibility: '10+2 with PCM/PCB',
                href: '/pharm-d',
              },
            ].map((prog) => (
              <div
                key={prog.title}
                className="bg-white rounded-xl p-4 sm:p-5 text-left flex flex-col border border-gray-100 shadow-sm"
              >
                <div className="mb-3">{prog.icon}</div>
                <h3 className="text-xs sm:text-sm font-bold text-gray-900 mb-3">{prog.title}</h3>
                <div className="mb-3">
                  {[
                    { label: 'Duration', value: prog.duration },
                    { label: 'Level', value: prog.level },
                    { label: 'Intake', value: prog.intake },
                  ].map((detail) => (
                    <div
                      key={detail.label}
                      className="flex items-center justify-between border-b border-gray-100 py-1.5"
                    >
                      <span className="text-[11px] sm:text-xs text-gray-400">{detail.label}</span>
                      <span className="text-[11px] sm:text-xs font-bold text-gray-900">
                        {detail.value}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-[10px] sm:text-xs text-gray-400 mb-4 flex-1">{prog.eligibility}</p>
                <a
                  href={prog.href}
                  className="block bg-gray-50 hover:bg-gray-100 text-gray-700 font-semibold text-[10px] sm:text-xs py-2 px-3 rounded-lg text-center transition-colors duration-200 border border-gray-200 mb-2"
                >
                  View Course Details
                </a>
                <a
                  href={`tel:${PHONE}`}
                  className="bg-[#FBFBEE] hover:bg-[#085032] text-[#0b6d41] font-semibold text-[10px] sm:text-xs py-2 px-3 rounded-lg text-center transition-colors duration-200 border border-[#0f8f56]"
                >
                  Call to Enquire
                </a>
              </div>
            ))}
          </div>

          <p className="text-[11px] sm:text-xs text-gray-500 mt-5 sm:mt-7 max-w-2xl mx-auto leading-relaxed">
            B.Pharm, M.Pharm and Pharm.D (Doctor of Pharmacy) programmes are all affiliated to <strong className="text-gray-700">The Tamil Nadu Dr. M.G.R. Medical University, Chennai</strong>. All programmes are approved by the <strong className="text-gray-700">Pharmacy Council of India (PCI)</strong>.
          </p>
        </div>
      </section>

      {/* ── B.Pharm near Erode (added 2026-09-30) ──
          Answers "b pharm college in / near erode" for JKKN only: JKKN facts against each
          thing a family should check, no other college named (user decision 2026-09-30).
          Every fact here is already on this page or on /admissions/b.pharm and /fee-structure/. */}
      <section id="bpharm-near-erode" className="bg-white py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 text-center">
            B.Pharm College near Erode — JKKN College of Pharmacy, Komarapalayam (18 km)
          </h2>
          <div className="w-12 h-0.5 bg-[#ffde59] rounded-full mx-auto mb-5 sm:mb-7" />
          <p className="snippet-answer text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed mb-5 sm:mb-6">
            JKKN College of Pharmacy in Komarapalayam, 18 km from Erode Bus Stand on NH-544, offers a four-year B.Pharm with 100 seats, approved by the Pharmacy Council of India and affiliated to The Tamil Nadu Dr. M.G.R. Medical University. Management-quota tuition is Rs 1,40,000 a year; government-quota seats are allotted through the Tamil Nadu Selection Committee.
          </p>

          <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-3">
            How to choose a B.Pharm college near Erode — five checks
          </h3>
          <ol className="space-y-2 text-xs sm:text-sm text-gray-700 mb-5 sm:mb-6">
            {[
              { check: 'PCI approval', jkkn: 'JKKN College of Pharmacy is approved by the Pharmacy Council of India.' },
              { check: 'University affiliation', jkkn: 'Affiliated to The Tamil Nadu Dr. M.G.R. Medical University, Chennai.' },
              { check: 'NAAC accreditation', jkkn: 'JKKN College of Pharmacy is NAAC Accredited (A), CGPA 3.09, first cycle.' },
              { check: 'Published placement data', jkkn: '97 of 124 students placed in 2024-25; median B.Pharm salary Rs 4,40,000 (NIRF 2026).' },
              { check: 'Travel and hostel', jkkn: '18 km from Erode Bus Stand on NH-544, about 30 minutes by car; separate hostels on campus.' },
            ].map((item, i) => (
              <li key={item.check} className="flex items-start gap-3 bg-[#FBFBEE] rounded-lg p-3">
                <span className="w-6 h-6 rounded-full bg-[#0b6d41] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <span>
                  <strong className="text-gray-900">{item.check}:</strong> {item.jkkn}
                </span>
              </li>
            ))}
          </ol>

          <p className="text-[11px] sm:text-xs text-gray-500 leading-relaxed">
            B.Pharm fees and admission steps:{' '}
            <a href="/admissions/b.pharm" className="text-[#0b6d41] font-semibold underline">B.Pharm admission 2027-28</a>
            {' '}· course details:{' '}
            <a href="/b-pharmacy/" className="text-[#0b6d41] font-semibold underline">Bachelor of Pharmacy at JKKN</a>
            {' '}· other pharmacy colleges around Erode:{' '}
            <a href="#erode-comparison" className="text-[#0b6d41] font-semibold underline">comparison table below</a>.
          </p>
        </div>
      </section>

      {/* ── Placement Highlights ── */}
      <section className="bg-white py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Placement Highlights
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mb-2">
            The placement cell connects learners with India&apos;s top employers
          </p>
          <div className="w-12 h-0.5 bg-[#ffde59] rounded-full mx-auto mb-7 sm:mb-9" />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
            {[
              { value: '78%', label: 'PLACEMENT RATE' },
              { value: '97/124', label: 'PLACED 2024-25' },
              { value: 'Rs 4.4L', label: 'MEDIAN B.PHARM' },
              { value: 'Rs 6.75L', label: 'MEDIAN M.PHARM' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="border border-gray-200 rounded-xl p-4 sm:p-5 text-center"
              >
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-[#0b6d41] mb-1">
                  {stat.value}
                </div>
                <div className="text-[9px] sm:text-[10px] text-gray-400 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

              {/* Recruiter chips removed 2026-09-18: no filed document names a recruiter. */}
        </div>
      </section>

      {/* ── How to Reach ── */}
      <section className="bg-[#FBFBEE] py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            How to Reach from Erode
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mb-2">
            Multiple transport options to get to campus easily
          </p>
          <div className="w-12 h-0.5 bg-[#ffde59] rounded-full mx-auto mb-7 sm:mb-9" />

          <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 text-left">
            <div className="bg-[#0b6d41] text-white p-4 sm:p-5 flex items-center gap-3">
              <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />
              <div>
                <h3 className="text-sm sm:text-base font-bold">
                  Erode → JKKN Pharmacy Campus
                </h3>
                <p className="text-[10px] sm:text-xs text-[#ffde59] mt-0.5">
                  18 km • about 30 minutes by car
                </p>
              </div>
            </div>

            <div className="divide-y divide-gray-100">
              {[
                {
                  emoji: <Navigation className="w-5 h-5 text-gray-600" />,
                  label: 'ROUTE',
                  text: 'NH-544 (Salem–Coimbatore highway) — 18.4 km via NH-544 and NH-544H, 28 minutes by car (Google Maps, 2026-09-22)',
                },
                {
                  emoji: <Bus className="w-5 h-5 text-gray-600" />,
                  label: 'BY BUS',
                  text: 'Regular government and private buses from Erode Central Bus Stand to Komarapalayam available throughout the day',
                },
                {
                  emoji: <Train className="w-5 h-5 text-gray-600" />,
                  label: 'NEAREST RAILWAY STATION',
                  text: 'Erode Junction — 21 km by road',
                },
                {
                  emoji: <Plane className="w-5 h-5 text-gray-600" />,
                  label: 'NEAREST AIRPORT',
                  text: 'Coimbatore International Airport (CJB) — 101 km by road',
                },
                {
                  emoji: <Building2 className="w-5 h-5 text-gray-600" />,
                  label: 'CAMPUS ADDRESS',
                  text: 'JKKN Institutions, Natarajapuram, NH-544, Komarapalayam (TK), Namakkal (DT), Tamil Nadu - 638183',
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3 p-3 sm:p-4">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#FBFBEE] rounded-lg flex items-center justify-center shrink-0">
                    {item.emoji}
                  </div>
                  <div>
                    <p className="text-[9px] sm:text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-800">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Campus & Facilities ── */}
      <section className="bg-white py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Campus &amp; Facilities
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mb-2">
            Everything you need for a comprehensive education experience
          </p>
          <div className="w-12 h-0.5 bg-[#ffde59] rounded-full mx-auto mb-7 sm:mb-9" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              {
                emoji: <Microscope className="w-5 h-5 text-[#0b6d41]" />,
                title: 'Modern Learning Labs',
                desc: 'Advanced learning labs and smart learning studios',
              },
              {
                emoji: <BookOpen className="w-5 h-5 text-[#0b6d41]" />,
                title: 'Digital Library',
                desc: 'Well-stocked library with digital access and journals',
              },
              {
                emoji: <Building2 className="w-5 h-5 text-gray-600" />,
                title: 'Hostel',
                desc: 'Separate hostels for boys and girls with mess facility',
              },
              {
                emoji: <Bus className="w-5 h-5 text-[#0b6d41]" />,
                title: 'Transport',
                desc: 'College buses connecting to Erode and surrounding areas',
              },
              {
                emoji: <Activity className="w-5 h-5 text-[#0b6d41]" />,
                title: 'Sports',
                desc: 'Playground, indoor games, gym, and annual sports events',
              },
              {
                emoji: <Wifi className="w-5 h-5 text-[#0b6d41]" />,
                title: 'WiFi Campus',
                desc: 'High-speed internet across the entire campus',
              },
            ].map((facility) => (
              <div
                key={facility.title}
                className="bg-white border border-gray-100 rounded-xl p-3.5 sm:p-4 text-left flex items-start gap-3 shadow-sm"
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#FBFBEE] rounded-lg flex items-center justify-center shrink-0">
                  {facility.emoji}
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-gray-900 mb-0.5">
                    {facility.title}
                  </h3>
                  <p className="text-[10px] sm:text-xs text-gray-500 leading-relaxed">{facility.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Day scholar or hostel (Erode-only content) ── */}
      <section className="bg-[#FBFBEE] py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            From Erode: Day Scholar or Hostel?
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mb-2">
            What a student from Erode should weigh before choosing
          </p>
          <div className="w-12 h-0.5 bg-[#ffde59] rounded-full mx-auto mb-7 sm:mb-9" />

          <div className="bg-white rounded-xl overflow-x-auto shadow-sm border border-gray-100 text-left">
            <table className="w-full text-xs sm:text-sm">
              <thead className="bg-[#0b6d41] text-white">
                <tr>
                  <th className="p-3 sm:p-4 font-semibold"></th>
                  <th className="p-3 sm:p-4 font-semibold">Day scholar from Erode</th>
                  <th className="p-3 sm:p-4 font-semibold">Hostel on campus</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                <tr>
                  <td className="p-3 sm:p-4 font-semibold text-gray-900">Daily travel</td>
                  <td className="p-3 sm:p-4">18 km each way on NH-544 — about 30 minutes by car, longer by bus</td>
                  <td className="p-3 sm:p-4">None — hostel is inside the campus</td>
                </tr>
                <tr>
                  <td className="p-3 sm:p-4 font-semibold text-gray-900">How to get there</td>
                  <td className="p-3 sm:p-4">Government and private buses from Erode Central Bus Stand to Komarapalayam; college transport connects Erode and nearby towns</td>
                  <td className="p-3 sm:p-4">Weekend travel home by the same buses</td>
                </tr>
                <tr>
                  <td className="p-3 sm:p-4 font-semibold text-gray-900">Accommodation</td>
                  <td className="p-3 sm:p-4">At home in Erode</td>
                  <td className="p-3 sm:p-4">Separate hostels for male and female students with mess facility</td>
                </tr>
                <tr>
                  <td className="p-3 sm:p-4 font-semibold text-gray-900">Usually chosen by</td>
                  <td className="p-3 sm:p-4">Students living in Erode city or along NH-544</td>
                  <td className="p-3 sm:p-4">Students from the outer parts of Erode district and beyond</td>
                </tr>
                <tr>
                  <td className="p-3 sm:p-4 font-semibold text-gray-900">Fees</td>
                  <td className="p-3 sm:p-4" colSpan={2}>
                    Tuition is the same for both. Programme fees for 2026-27 are on the{' '}
                    <a href="/fee-structure/" className="text-[#0b6d41] font-semibold underline">fee structure page</a>; hostel charges are given by the admission office on +91-9345855001.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── Colleges in and around Erode (honest comparison) ──
          Added 2026-09-22 by the user's decision: the plural query "pharmacy colleges in erode"
          is a list intent, and the other pharmacy colleges near Erode are already in every
          list a searcher sees. Rival rows carry name, town and programmes ONLY — no fees,
          no placement figures, no links to the colleges.
          2026-12-10 (GL6-407 J1): the rows now come from the university's own lists instead of the
          colleges' websites (checked 2026-09-21). The old table said "five" colleges and listed KMR
          College of Pharmacy (Perundurai), which is on none of the university's B.Pharm, Pharm.D or
          M.Pharm lists, while JKK Munirajah Institute of Health Sciences and Shree Venkateshwara College
          of Paramedical Sciences - both on the B.Pharm 2026-27 and Pharm.D 2025-26 lists - were missing.
          D.Pharm is not on these lists, so it is not shown for anyone.
          The only distance printed is the one that was measured. */}
      <section id="erode-comparison" className="bg-white py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Pharmacy Colleges in and around Erode — the Official List, Compared Honestly
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mb-2 max-w-2xl mx-auto">
            JKKN College of Pharmacy is just across the district line, in Komarapalayam, Namakkal district, 18 km from Erode Bus Stand. Six colleges with an Erode-district address are on The Tamil Nadu Dr. M.G.R. Medical University&rsquo;s B.Pharm list for 2026-27. Here is the whole picture, so you can choose with open eyes.
          </p>
          <div className="w-12 h-0.5 bg-[#ffde59] rounded-full mx-auto mb-7 sm:mb-9" />

          <div className="bg-white rounded-xl overflow-x-auto shadow-sm border border-gray-100 text-left">
            <table className="w-full text-xs sm:text-sm">
              <thead className="bg-[#0b6d41] text-white">
                <tr>
                  <th className="p-3 sm:p-4 font-semibold">College</th>
                  <th className="p-3 sm:p-4 font-semibold">Where</th>
                  <th className="p-3 sm:p-4 font-semibold">Programmes</th>
                  <th className="p-3 sm:p-4 font-semibold">From Erode Bus Stand</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                <tr className="bg-[#FBFBEE]">
                  <td className="p-3 sm:p-4 font-bold text-[#0b6d41]">JKKN College of Pharmacy</td>
                  <td className="p-3 sm:p-4">Komarapalayam, Namakkal district — on NH-544</td>
                  <td className="p-3 sm:p-4">B.Pharm (100 seats), M.Pharm (6 specialisations, 90 seats), Pharm.D (30 seats), Ph.D — PCI approved, affiliated to The Tamil Nadu Dr. M.G.R. Medical University; 78% placed in 2024-25 (97 of 124 who sought placement); hostel on campus</td>
                  <td className="p-3 sm:p-4 font-semibold text-gray-900">18 km · about 30 min by car</td>
                </tr>
                {ERODE_COLLEGES.map((c) => (
                  <tr key={c.name}>
                    <td className="p-3 sm:p-4 font-semibold text-gray-900">{c.name}</td>
                    <td className="p-3 sm:p-4">{ERODE_TOWN[c.name] ?? 'Erode district'}</td>
                    <td className="p-3 sm:p-4">{programmeLine(c)}</td>
                    <td className="p-3 sm:p-4">Inside Erode district</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[10px] sm:text-xs text-gray-400 mt-3 max-w-2xl mx-auto leading-relaxed">
            Colleges, seats and specialisations for other colleges are from The Tamil Nadu Dr. M.G.R. Medical University&rsquo;s affiliation lists: B.Pharm 2026-27, Pharm.D 2025-26 and M.Pharm 2025-26 (both dated 11.08.2026). D.Pharm is not on these lists &mdash; confirm it with the college. The JKKN distance is a Google Maps measurement from Erode Bus Stand to the campus (18.4 km, 28 minutes, 22 September 2026).
          </p>
          {/* 2026-12-10 user decision: JKK Munirajah (JKKM group) colleges are not JKKN. One neutral line,
              no comparison words; the college stays in the official-list table above. */}
          <p className="text-xs sm:text-sm text-gray-600 mt-3 max-w-2xl mx-auto leading-relaxed">
            JKK Munirajah Institute of Health Sciences, College of Pharmacy (Thookanaickenpalayam, Erode district) is a separate college under a different management. It is not part of JKKN College of Pharmacy, Komarapalayam.
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-2 text-xs sm:text-sm">
            <a href={TNMGRMU_BPHARM_LIST_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-[44px] px-4 rounded-full border border-[#0b6d41] text-[#0b6d41] font-semibold hover:bg-[#d4f1e4]">B.Pharm list 2026-27 (PDF)</a>
            <a href={TNMGRMU_PHARMD_LIST_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-[44px] px-4 rounded-full border border-[#0b6d41] text-[#0b6d41] font-semibold hover:bg-[#d4f1e4]">Pharm.D list 2025-26 (PDF)</a>
            <a href={TNMGRMU_MPHARM_LIST_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-[44px] px-4 rounded-full border border-[#0b6d41] text-[#0b6d41] font-semibold hover:bg-[#d4f1e4]">M.Pharm list 2025-26 (PDF)</a>
          </div>

          <div className="mt-6 sm:mt-8">
            <a
              href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=pharmacy.jkkn.ac.in&utm_campaign=erode"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0b6d41] hover:bg-[#085032] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full transition-all duration-300"
            >
              Enquire at JKKN College of Pharmacy — 2027-28
            </a>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-white py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mb-2">
            Studying pharmacy near Erode — your questions answered
          </p>
          <div className="w-12 h-0.5 bg-[#ffde59] rounded-full mx-auto mb-7 sm:mb-9" />

          <div className="space-y-2 text-left">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`rounded-xl border overflow-hidden transition-colors duration-200 ${
                  expandedFAQ === index ? 'border-[#0f8f56]' : 'border-gray-200'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-white"
                >
                  <span className="text-xs sm:text-sm font-semibold text-gray-900 pr-3">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-500 shrink-0 transition-transform duration-200 ${
                      expandedFAQ === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                  <div hidden={expandedFAQ !== index} className="px-4 sm:px-5 pb-4 sm:pb-5 bg-white">
                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Explore More Cities ── */}
      <section className="bg-[#FBFBEE] py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Explore More Cities
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mb-2">
            Find the best pharmacy college near your city
          </p>
          <div className="w-12 h-0.5 bg-[#ffde59] rounded-full mx-auto mb-7 sm:mb-9" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
            {[
              { emoji: <MapPin className="w-5 h-5 text-[#0b6d41]" />, city: 'Namakkal', distance: '65 km', href: '/namakkal/' },
              { emoji: <MapPin className="w-5 h-5 text-[#0b6d41]" />, city: 'Salem', distance: '57 km', href: '/salem/' },
              { emoji: <MapPin className="w-5 h-5 text-[#0b6d41]" />, city: 'Tiruppur', distance: '65 km', href: '/tiruppur/' },
              { emoji: <MapPin className="w-5 h-5 text-[#0b6d41]" />, city: 'Coimbatore', distance: '112 km', href: '/coimbatore/' },
            ].map((item) => (
              <a
                key={item.city}
                href={item.href}
                className="bg-white border border-gray-100 rounded-xl p-3.5 sm:p-4 flex items-center gap-3 shadow-sm hover:border-[#0f8f56] transition-colors duration-200"
              >
                <span>{item.emoji}</span>
                <div className="text-left">
                  <p className="text-xs sm:text-sm font-bold text-gray-900">{item.city}</p>
                  <p className="text-[10px] sm:text-xs text-gray-400">{item.distance}</p>
                </div>
              </a>
            ))}
          </div>

          <button
            onClick={() => { sessionStorage.setItem('scrollTo', 'programmes-section'); router.push('/'); }}
            className="inline-block bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] font-bold text-xs sm:text-sm px-6 py-3 rounded-full transition-all duration-300"
          >
            View All Programmes
          </button>
        </div>
      </section>

      {/* ── FAQ Schema Markup ── */}
      <FaqSchema faqs={faqs} />

      {/* ── ItemList Schema for Programmes ── */}
      <ItemListSchema
        name="Pharmacy Programmes at JKKN College of Pharmacy near Erode"
        description="List of pharmacy courses offered at JKKN College of Pharmacy, accessible from Erode"
        items={[
          { name: 'B.Pharm (Bachelor of Pharmacy)', url: 'https://pharmacy.jkkn.ac.in/b-pharmacy/' },
          { name: 'M.Pharm (Master of Pharmacy)', url: 'https://pharmacy.jkkn.ac.in/m-pharmacy/' },
          { name: 'Pharm.D (Doctor of Pharmacy)', url: 'https://pharmacy.jkkn.ac.in/pharm-d/' },
        ]}
      />

      {/* ── Course Schemas ── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Course",
              "name": "B.Pharm (Bachelor of Pharmacy)",
              "description": "4-year Bachelor of Pharmacy programme at JKKN College of Pharmacy, approved by PCI and affiliated to The Tamil Nadu Dr. M.G.R. Medical University.",
              "provider": {
                "@type": "CollegeOrUniversity",
                "@id": "https://pharmacy.jkkn.ac.in/#organization",
                "name": "JKKN College of Pharmacy",
                "url": "https://pharmacy.jkkn.ac.in/"
              },
              "educationalLevel": "Undergraduate",
              "timeRequired": "P4Y",
              "hasCourseInstance": {
                "@type": "CourseInstance",
                "courseMode": "Full-time",
                "courseWorkload": "PT40H",
                "startDate": "2026-08",
                "endDate": "2030-05"
              },
              "dateModified": "2026-03-27"
            },
            {
              "@context": "https://schema.org",
              "@type": "Course",
              "name": "M.Pharm (Master of Pharmacy)",
              "description": "2-year Master of Pharmacy programme at JKKN College of Pharmacy, approved by PCI and affiliated to The Tamil Nadu Dr. M.G.R. Medical University.",
              "provider": {
                "@type": "CollegeOrUniversity",
                "@id": "https://pharmacy.jkkn.ac.in/#organization",
                "name": "JKKN College of Pharmacy",
                "url": "https://pharmacy.jkkn.ac.in/"
              },
              "educationalLevel": "Postgraduate",
              "timeRequired": "P2Y",
              "hasCourseInstance": {
                "@type": "CourseInstance",
                "courseMode": "Full-time",
                "courseWorkload": "PT40H",
                "startDate": "2026-08",
                "endDate": "2028-05"
              },
              "dateModified": "2026-03-27"
            },
            {
              "@context": "https://schema.org",
              "@type": "Course",
              "name": "Pharm.D (Doctor of Pharmacy)",
              "description": "6-year Doctor of Pharmacy programme at JKKN College of Pharmacy, approved by PCI and affiliated to Tamil Nadu Dr. M.G.R. Medical University.",
              "provider": {
                "@type": "CollegeOrUniversity",
                "@id": "https://pharmacy.jkkn.ac.in/#organization",
                "name": "JKKN College of Pharmacy",
                "url": "https://pharmacy.jkkn.ac.in/"
              },
              "educationalLevel": "Professional Doctorate",
              "timeRequired": "P6Y",
              "hasCourseInstance": {
                "@type": "CourseInstance",
                "courseMode": "Full-time",
                "courseWorkload": "PT40H",
                "startDate": "2026-08",
                "endDate": "2032-05"
              },
              "dateModified": "2026-03-27"
            }
          ])
        }}
      />


      {/* ── Speakable WebPage Schema (AEO/GEO) ── */}
      <SpeakableWebPageSchema
        name="Pharmacy College near Erode — JKKN College of Pharmacy, Komarapalayam"
        description="JKKN College of Pharmacy, 18 km from Erode on NH-544 — PCI approved. B.Pharm, M.Pharm (90 seats), Pharm.D. 78% placed in 2024-25 (97 of 124 who sought placement). Enquire 2027-28."
        url="https://pharmacy.jkkn.ac.in/erode/"
        dateModified="2026-09-30"
      />
      {/* Enquiry form (user's call 2026-11-13): an admission page with no form of its own. */}
      <EnquirySection sourcePage="city-erode" />

    </div>
  );
}
