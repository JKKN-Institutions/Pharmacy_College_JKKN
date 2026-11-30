'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import ScrollToTop from '@/components/ScrollToTop';
import Link from 'next/link';
import {
  FaqSchema,
  SpeakableWebPageSchema,
  ArticleSchema,
  BreadcrumbListSchema,
  ItemListSchema,
} from '@/components/SchemaOrg';
import {
  ChevronDown,
  ChevronUp,
  MapPin,
  GraduationCap,
  Award,
  TrendingUp,
  Phone,
  Mail,
  ArrowRight,
} from 'lucide-react';
import PharmacyEnquiryForm from "@/components/lead/PharmacyEnquiryForm";
import { BPHARM_COLLEGES_TN, BPHARM_DISTRICTS, TNMGRMU_BPHARM_LIST_URL } from '@/lib/bpharm-colleges-tn';

const faqs = [
  {
    question: 'What are the top pharmacy colleges in Tamil Nadu (tamilnadu)?',
    answer:
      'NIRF 2025 ranks eleven Tamil Nadu institutions in its Pharmacy list: JSS College of Pharmacy, Ooty (#4 nationally), SRM Institute of Science and Technology, Chennai (#10), Amrita Vishwa Vidyapeetham, Coimbatore (#14), Sri Ramachandra Institute, Chennai (#36), Annamalai University (#42), Vels Institute, Chennai (#61), PSG College of Pharmacy, Coimbatore (#65), Nandha College of Pharmacy, Erode (#77), College of Pharmacy at Madras Medical College, Chennai (#94), Arulmigu Kalasalingam College of Pharmacy, Srivilliputtur (#96) and Vinayaka Mission’s Research Foundation, Salem (#99). JKKN College of Pharmacy, Komarapalayam, Namakkal district, is on NIRF’s list of participating institutions rather than in the rank list; it is PCI-approved, NAAC A Grade and affiliated to The Tamil Nadu Dr. M.G.R. Medical University. KMCH College of Pharmacy, Coimbatore is in the published 102-125 band. The Tamil Nadu Dr. M.G.R. Medical University\u2019s 2026-27 B.Pharm affiliation list alone carries 124 colleges, so a NIRF rank covers only a fraction of them.',
  },
  {
    question:
      'Which pharmacy college in Tamil Nadu has the best placement?',
    answer:
      'JKKN College of Pharmacy in Namakkal district placed 78% of its placement-seeking 2024-25 graduates (97 of 124, NIRF 2026 submission), with median salaries of Rs 4.4 lakh for B.Pharm and Rs 6.75 lakh for M.Pharm. Other colleges’ placement figures are not repeated here; compare the placement figure each college files with NIRF.',
  },
  {
    question:
      'How much are the fees for pharmacy colleges in Tamil Nadu (tamilnadu)?',
    answer:
      'For B.Pharm, the fee in government colleges and for government-quota seats in self-financing colleges is As Per Government Norm (hostel, mess and transport extra). Management-quota fees are set by each college: at JKKN College of Pharmacy, B.Pharm management-quota tuition is Rs 1,40,000 a year. Deemed universities set their own fees, so confirm the current figure with the college.',
  },
  {
    question:
      'What is the eligibility for pharmacy college admission in Tamil Nadu?',
    answer:
      'B.Pharm eligibility requires 10+2 with Physics, Chemistry, and Biology or Mathematics - a pass; the PCI regulations and the Selection Committee prospectus set no minimum percentage. NEET is not required for B.Pharm in Tamil Nadu. Pharm.D requires the same 10+2 qualification. M.Pharm requires a B.Pharm degree with minimum 55% (50% for SC, SCA and ST); in Tamil Nadu, government-quota M.Pharm seats are filled through the Selection Committee\u2019s own entrance examination, not GPAT. D.Pharm (Diploma) requires 10+2 pass in science stream. All programs must be from PCI-approved institutions.',
  },
  {
    question:
      'Which is the best college for pharmacy in Tamil Nadu (tamilnadu)?',
    answer:
      'No single college is "the best" for everyone, and no body awards that title. NIRF 2025 ranks eleven Tamil Nadu institutions in Pharmacy, led by JSS College of Pharmacy, Ooty at #4 nationally - but the university’s 2026-27 B.Pharm list alone has 124 colleges and only eleven Tamil Nadu institutions carry a rank at all, so a rank cannot decide it for most applicants. Compare four published facts instead: PCI approval and university affiliation, NAAC or NBA accreditation, sanctioned seats per programme, and the placement figure the college files with NIRF. JKKN College of Pharmacy, Komarapalayam, is PCI-approved, NAAC A Grade, affiliated to The Tamil Nadu Dr. M.G.R. Medical University, and placed 97 of 124 placement-seeking graduates in 2024-25 (78%).',
  },
  {
    question: 'Which colleges offer Pharm.D in Tamil Nadu?',
    answer:
      'JKKN College of Pharmacy, Komarapalayam, Namakkal district, offers Pharm.D (Doctor of Pharmacy). It has 30 Pharm.D seats and is one of 52 colleges on the Tamil Nadu Dr. M.G.R. Medical University\u2019s 2025-26 Pharm.D list (all self-financing, 30 seats each), alongside colleges such as PSG College of Pharmacy and KMCH College of Pharmacy (Coimbatore). Deemed universities such as JSS (Ooty) and SRM (Chennai) run Pharm.D on their own. Pharm.D is a 6-year program (5 academic years + 1 year clinical clerkship) approved by PCI and affiliated to Tamil Nadu Dr. M.G.R. Medical University.',
  },
  {
    question: 'Which pharmacy college is near Salem or Namakkal?',
    answer:
      'JKKN College of Pharmacy is located in Komarapalayam, Namakkal district, on NH-544 (Salem-Coimbatore Highway), about an hour from Salem city (57 km). Established in 1985, JKKN is PCI-approved, NAAC A Grade accredited, and affiliated to Tamil Nadu Dr. M.G.R. Medical University. The university\u2019s 2026-27 B.Pharm list has ten colleges in Namakkal district: JKKN and Annai J.K.K. Sampoorani Ammal (both Komarapalayam), Excel, P.G.P., Paavai, Senghundhar, Swamy Vivekanandha, K.S. Rangasamy, Kasthooribha Gandhi and Mahendra.',
  },
  {
    question:
      'How to apply for pharmacy college admission 2026 in Tamil Nadu?',
    answer:
      'Pharmacy college admission 2026 in Tamil Nadu follows this process: (1) Complete 10+2 with Physics and Chemistry plus Biology or Mathematics - no entrance exam is required in Tamil Nadu. (2) Register with the TN Selection Committee (government quota) or the college admission portal (management quota) after the +2 results. (3) Attend the Selection Committee\u2019s online counselling - in 2026-27 the B.Pharm prospectus came out on 20.06.2026, applications closed on 12.07.2026 after an extension, and the first allotment list was published on 03.09.2026; 2027-28 dates are not announced yet. (4) Pay admission fees and secure the seat. Direct admission through management quota is available at private colleges. JKKN College of Pharmacy accepts applications at jkkn.ai/apply/jkkn-admission-2026.',
  },
  {
    question:
      'What is the cutoff for pharmacy colleges in Tamil Nadu?',
    answer:
      'B.Pharm admission in Tamil Nadu requires a pass in 10+2 with the required subjects; the PCI regulations and the Selection Committee prospectus set no minimum percentage. NEET is not required. Government-quota seats are allotted by the TN Selection Committee on +2 marks in Physics, Chemistry and Mathematics or Biology, so B.Pharm has no separate entrance-exam cutoff — the merit list is built from your +2 marks and category rank. Management quota seats have separate cutoff criteria. In 2026 the Selection Committee published the B.Pharm prospectus on 20.06.2026, closed applications on 12.07.2026 after an extension, and published the first allotment list (government colleges) on 03.09.2026; the Round 2 schedule, the first round for government-quota seats in self-financing colleges, came out on 10.09.2026.',
  },
  {
    question: 'How many B.Pharm colleges are there in Tamil Nadu (tamilnadu)?',
    answer:
      'The Tamil Nadu Dr. M.G.R. Medical University\u2019s B.Pharm affiliation list for 2026-27 (published September 2026) carries 124 colleges: 2 government colleges and 122 self-financing colleges. Deemed and state universities - among them JSS (Ooty), SRM, Amrita, Sri Ramachandra, Vels and Annamalai - run B.Pharm programmes of their own and are not on that list. JKKN College of Pharmacy, Komarapalayam, is on it with 100 sanctioned seats.',
  },
  {
    question: 'How many government B.Pharm colleges are there in Tamil Nadu?',
    answer:
      'Two on the university\u2019s affiliation list: the College of Pharmacy at Madras Medical College, Chennai and the College of Pharmacy at Madurai Medical College, with 60 sanctioned seats each (120 in all). Their fee is As Per Government Norm. Annamalai University, a state university, runs its own pharmacy faculty outside that list.',
  },
  {
    question: 'Where can I get the list of B.Pharm colleges in Tamil Nadu as a PDF?',
    answer:
      'The official list is the Tamil Nadu Dr. M.G.R. Medical University\u2019s "B.Pharmacy - Affiliated Colleges/Institutions for the Academic Year 2026-27" (published September 2026) on tnmgrmu.ac.in. It gives every affiliated college with its institution code, the year it was first permitted and its sanctioned intake. All 124 colleges are also in the table on this page, with a district filter.',
  },
  {
    question: 'Is there an official list of the top 20 pharmacy colleges in Tamil Nadu?',
    answer:
      'No. No government body publishes a "top 20" for Tamil Nadu. The government ranking, NIRF 2025, ranks eleven Tamil Nadu institutions in Pharmacy (1-100), plus KMCH College of Pharmacy in its published 102-125 band; any longer "top 20" list is a website\u2019s own choice. The full official list - 124 B.Pharm colleges for 2026-27 - is on this page with a district filter.',
  },
];

const collegeRankings = [
  // Every Tamil Nadu institution NIRF 2025 ranks in Pharmacy (1-100), in rank order, read
  // from https://www.nirfindia.org/Rankings/2025/PharmacyRanking.html on 2026-09-23, plus
  // the one Tamil Nadu entry in that year's published band (102-125), plus JKKN.
  // NAAC grade and placement carry an em dash where we could not read the college's own
  // published figure - a rival's number is never estimated.
  // The previous table listed eight colleges, gave Annamalai its 2024 rank (#27) under a
  // "NIRF 2025" heading, and omitted Amrita (#14), Vels (#61), Nandha (#77), Kalasalingam
  // (#96) and Vinayaka Mission's (#99), every one of which NIRF 2025 ranks.
  { rank: 1,  name: 'JSS College of Pharmacy',                        location: 'Ooty',                    nirf: '#4',   naac: 'A+',  placement: '—', usp: 'Highest-ranked pharmacy institution in Tamil Nadu (NIRF 2025 score 76.14)' },
  { rank: 2,  name: 'SRM Institute of Science and Technology',        location: 'Chennai',                 nirf: '#10',  naac: 'A++', placement: '—', usp: 'Deemed university, NBA-accredited pharmacy programmes' },
  { rank: 3,  name: 'Amrita Vishwa Vidyapeetham',                     location: 'Coimbatore',              nirf: '#14',  naac: 'A++', placement: '—', usp: 'Deemed university with a health-sciences campus' },
  { rank: 4,  name: 'Sri Ramachandra Institute (SRIHER)',             location: 'Chennai',                 nirf: '#36',  naac: 'A++', placement: '—', usp: 'Health-sciences deemed university, hospital-based clinical training' },
  { rank: 5,  name: 'Annamalai University',                           location: 'Annamalainagar',          nirf: '#42',  naac: 'A+',  placement: '—', usp: 'State university with a long-established pharmacy faculty' },
  { rank: 6,  name: 'Vels Institute (VISTAS)',                        location: 'Chennai',                 nirf: '#61',  naac: 'A++', placement: '—', usp: 'Deemed university, B.Pharm through to Ph.D' },
  { rank: 7,  name: 'PSG College of Pharmacy',                        location: 'Coimbatore',              nirf: '#65',  naac: '—', placement: '—', usp: 'PSG group; affiliated to The TN Dr. M.G.R. Medical University' },
  { rank: 8,  name: 'Nandha College of Pharmacy',                     location: 'Erode',                   nirf: '#77',  naac: '—', placement: '—', usp: 'The highest NIRF-ranked pharmacy college in the Kongu belt' },
  { rank: 9,  name: 'College of Pharmacy, Madras Medical College',    location: 'Chennai',                 nirf: '#94',  naac: '—', placement: '—', usp: 'One of only two government pharmacy colleges in Tamil Nadu' },
  { rank: 10, name: 'Arulmigu Kalasalingam College of Pharmacy',      location: 'Srivilliputtur',          nirf: '#96',  naac: '—', placement: '—', usp: 'Affiliated to The TN Dr. M.G.R. Medical University' },
  { rank: 11, name: "Vinayaka Mission's Research Foundation",         location: 'Salem',                   nirf: '#99',  naac: '—', placement: '—', usp: "Deemed university; its pharmacy college is the one inside Salem city" },
  { rank: 12, name: 'KMCH College of Pharmacy',                       location: 'Coimbatore',              nirf: 'Band 102-125', naac: '—', placement: '—', usp: 'The only Tamil Nadu pharmacy college in the NIRF 2025 published band' },
  { rank: 13, name: 'JKKN College of Pharmacy',                       location: 'Komarapalayam, Namakkal', nirf: 'Participating institution', naac: 'A', placement: '78%', usp: 'PCI approved, NAAC A Grade; 97 of 124 placed in 2024-25 (NIRF 2026 submission)' },
];

export default function BestPharmacyCollegesTamilNadu() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [bpDistrict, setBpDistrict] = useState('All');
  const bpShown = bpDistrict === 'All' ? BPHARM_COLLEGES_TN : BPHARM_COLLEGES_TN.filter((c) => c.district === bpDistrict);

  return (
    <main className="min-h-screen bg-white">
      {/* Schema Markup */}
      <ArticleSchema
        headline="Best Pharmacy Colleges in Tamil Nadu 2026 — Rankings, Fees, Placements, Admission"
        description="Comprehensive comparison of the top pharmacy colleges in Tamil Nadu (tamilnadu) based on NIRF 2025 rankings, NAAC grades, placement rates, and fees. Includes B.Pharm, M.Pharm, and Pharm.D programs."
        url="https://pharmacy.jkkn.ac.in/blog/best-pharmacy-colleges-tamil-nadu/"
        datePublished="2026-03-18"
        dateModified="2026-11-30"
        image="https://pharmacy.jkkn.ac.in/images/logo.png"
        wordCount={2200}
      />
      <FaqSchema faqs={faqs} />
      <SpeakableWebPageSchema
        name="Best Pharmacy Colleges in Tamil Nadu 2026 — Rankings, Fees, Placements"
        description="Compare top pharmacy colleges in Tamil Nadu by NIRF ranking, NAAC grade, fees and placements."
        url="https://pharmacy.jkkn.ac.in/blog/best-pharmacy-colleges-tamil-nadu/"
        dateModified="2026-11-30"
        speakableCssSelectors={[
          '.speakable-summary',
          '.voice-answer',
          'h1',
          '.snippet-answer',
        ]}
      />
      {/* BreadcrumbList JSON-LD comes from app/blog/layout.tsx (the visible trail); the page-level copy was removed 2026-09-18. */}
      <ItemListSchema
        name="Best Pharmacy Colleges in Tamil Nadu 2026"
        description="Every Tamil Nadu institution in the NIRF 2025 Pharmacy ranking, with NAAC grade, placement and fees."
        items={collegeRankings.map((c) => ({
          name: c.name,
          url:
            c.name === 'JKKN College of Pharmacy'
              ? 'https://pharmacy.jkkn.ac.in/'
              : 'https://pharmacy.jkkn.ac.in/blog/best-pharmacy-colleges-tamil-nadu/',
          description: `${c.location} — NIRF ${c.nirf}, NAAC ${c.naac}, Placement: ${c.placement}. USP: ${c.usp}`,
        }))}
      />

      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#032816] via-[#085032] to-[#032816] text-white">
        <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-5" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="flex items-center gap-2 text-[#d4f1e4] text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/blog"
              className="hover:text-white transition-colors"
            >
              Blog
            </Link>
            <span>/</span>
            <span className="text-white">
              Best Pharmacy Colleges in Tamil Nadu
            </span>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <span className="px-3 py-1 bg-[#085032]/50 rounded-full text-xs font-medium text-[#d4f1e4]">
              Pharmacy Rankings
            </span>
            <span className="text-[#d4f1e4] text-xs">
              Updated October 1, 2026 · 10 min read
            </span>
          </div>

          {/* H1 — Broader than snippet query */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight max-w-4xl">
            Best Pharmacy Colleges in Tamil Nadu 2026 — Rankings, Fees,
            Placements, Admission
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#d4f1e4] max-w-3xl leading-relaxed">
            Comprehensive comparison of top pharmacy colleges in Tamil Nadu
            based on NIRF 2025 rankings, NAAC accreditation grades, placement
            rates, and fee structures. Covers B.Pharm, M.Pharm, Pharm.D, and
            D.Pharm programs, from the 124 B.Pharm colleges on the Tamil Nadu Dr. M.G.R. Medical University’s 2026-27 list to the state’s deemed universities.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Overview Section */}
        <section className="mb-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Overview of Pharmacy Education in Tamil Nadu
          </h2>
          <div className="speakable-summary prose prose-lg max-w-none text-gray-700">
            <p>
              The Tamil Nadu Dr. M.G.R. Medical University&apos;s B.Pharm
              affiliation list for 2026-27 carries 124 colleges - 2 government and
              122 self-financing - and deemed and state universities such as JSS,
              SRM, Amrita, Sri Ramachandra, Vels and Annamalai run pharmacy
              programmes of their own. Between them they offer Bachelor of Pharmacy
              (B.Pharm), Master of Pharmacy (M.Pharm), Doctor of Pharmacy (Pharm.D)
              and Diploma in Pharmacy (D.Pharm).
            </p>
            <p className="mt-4">
              The National Institutional Ranking Framework (NIRF) 2025 ranks
              JSS College of Pharmacy, Ooty at #4 nationally, making it the
              highest-ranked pharmacy college in Tamil Nadu. JKKN College of
              Pharmacy, Komarapalayam, Namakkal district, is PCI-approved, NAAC
              A Grade and affiliated to The Tamil Nadu Dr. M.G.R. Medical
              University. Pharmacy admission needs 10+2 with Physics, Chemistry,
              and Biology or Mathematics - NEET is not required - and
              government-quota seats are allotted by the Tamil Nadu Selection
              Committee&apos;s online counselling after the +2 results (in 2026:
              prospectus 20.06.2026, applications closed 12.07.2026 after an extension, first allotment list 03.09.2026).
            </p>
          </div>
        </section>

        {/* Step 4 of the 10,300-lead plan (2026-11-02): a compact form high on the page - on a phone the only form sat 18.2 of 21.2 screens down. */}
        <div className="max-w-xl mx-auto mb-12">
          <PharmacyEnquiryForm sourcePage="blog-best-top" compact heading="Pharmacy admission at JKKN - Talk to Our Admission Team" />
        </div>

        {/* SNIPPET TARGET — Exact Query Match as H2 */}
        <section className="mb-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Best Pharmacy Colleges in Tamil Nadu
          </h2>

          {/* Snippet paragraph — 40-60 word summary for featured snippet extraction */}
          <p className="snippet-answer text-gray-800 leading-relaxed mb-6">
            NIRF 2025 ranks eleven Tamil Nadu institutions in Pharmacy, led by JSS College of Pharmacy (Ooty, #4 nationally), SRM Institute of Science and Technology (Chennai, #10) and Amrita Vishwa Vidyapeetham (Coimbatore, #14). The university&apos;s 2026-27 B.Pharm list alone has 124 colleges, so most — including JKKN College of Pharmacy, Komarapalayam, which placed 97 of 124 in 2024-25 — carry no NIRF rank. Rank is one signal; approval, accreditation, seats, fees and placement are the others.
          </p>

          {/* Snippet-optimized table — immediately below snippet paragraph */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm sm:text-base">
              <caption className="text-left text-xs text-gray-500 mb-2">Table: every Tamil Nadu institution in the NIRF 2025 Pharmacy ranked list (1-100) and its published 102-125 band, in rank order, plus JKKN. Source: <a href="https://www.nirfindia.org/Rankings/2025/PharmacyRanking.html" target="_blank" rel="noopener noreferrer" className="underline text-[#0b6d41]">NIRF 2025 Pharmacy ranking</a>, read 23 September 2026.</caption>
              <thead>
                <tr className="bg-[#032816] text-white">
                  <th className="px-3 py-3 text-left font-semibold">
                    Rank
                  </th>
                  <th className="px-3 py-3 text-left font-semibold">
                    College Name
                  </th>
                  <th className="px-3 py-3 text-left font-semibold hidden sm:table-cell">
                    Location
                  </th>
                  <th className="px-3 py-3 text-left font-semibold">
                    NIRF 2025
                  </th>
                  <th className="px-3 py-3 text-left font-semibold">
                    NAAC
                  </th>
                  <th className="px-3 py-3 text-left font-semibold hidden md:table-cell">
                    Placement
                  </th>
                </tr>
              </thead>
              <tbody>
                {collegeRankings.map((college) => (
                  <tr
                    key={college.rank}
                    className={`border-b border-gray-200 ${
                      college.name === 'JKKN College of Pharmacy'
                        ? 'bg-[#fbfbee] font-medium'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <td className="px-3 py-3 font-semibold text-[#032816]">
                      {college.rank}
                    </td>
                    <td className="px-3 py-3">
                      <div className="font-medium text-gray-900">
                        {college.name}
                      </div>
                      <div className="text-xs text-gray-500 sm:hidden">
                        {college.location}
                      </div>
                    </td>
                    <td className="px-3 py-3 text-gray-600 hidden sm:table-cell">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {college.location}
                      </div>
                    </td>
                    <td className="px-3 py-3 font-semibold text-[#085032]">
                      {college.nirf}
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={`px-2 py-0.5 rounded text-xs font-semibold ${
                          college.naac === 'A++'
                            ? 'bg-[#d4f1e4] text-[#085032]'
                            : college.naac === 'A+'
                              ? 'bg-[#d4f1e4] text-[#085032]'
                              : college.naac === 'A'
                                ? 'bg-[#d4f1e4] text-[#085032]'
                                : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {college.naac}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-gray-700 hidden md:table-cell">
                      {college.placement}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-6 text-gray-700 leading-relaxed">
            The Tamil Nadu Dr. M.G.R. Medical University lists 124 B.Pharm
            colleges for 2026-27 (2 government, 122 self-financing). The top pharmacy colleges are ranked by
            NIRF (National Institutional Ranking Framework) and accredited by
            NAAC (National Assessment and Accreditation Council). JSS College
            of Pharmacy in Ooty leads with NIRF #4 nationally, followed by SRM
            College of Pharmacy at #10.
          </p>
        </section>

        {/* B.Pharm colleges in Tamil Nadu (added 2026-10-01, GL6-362) - the B.Pharm slice of this page.
            "b pharm colleges in tamilnadu" is 606 impressions in 90 days on this page alone, but no block here
            answered how many B.Pharm colleges there are, how many are government, what they charge, or
            where the official list is - the questions in Google's People Also Ask and related searches.
            Sources: TNMGRMU B.Pharm affiliation list AY 2026-27, published September 2026 (124 rows: 2 government,
            122 self-financing; JKKN = row 23, code 32, PA 1989-90, intake 100; the 2025-26 list had 115) and the DME Selection
            Committee Prospectus for Paramedical Degree Courses 2025-26, clause 29 (fees not quoted on the site:
            As Per Government Norm, user 2026-11-13). */}
        <section id="bpharm-colleges-tamil-nadu" className="mb-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            B.Pharm Colleges in Tamil Nadu (tamilnadu) — How Many, Government vs Private, Fees
          </h2>
          <p className="snippet-answer text-gray-800 leading-relaxed mb-6">
            The Tamil Nadu Dr. M.G.R. Medical University&apos;s 2026-27 list carries 124 B.Pharm colleges: 2 government colleges (Madras Medical College and Madurai Medical College, 60 seats each) and 122 self-financing colleges. Government-college fees and government-quota fees in self-financing colleges are As Per Government Norm. Deemed universities admit and charge on their own terms.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm sm:text-base">
              <caption className="text-left text-xs text-gray-500 mb-2">
                Table: B.Pharm in Tamil Nadu by type of college. Sources:{' '}
                <a href={TNMGRMU_BPHARM_LIST_URL} target="_blank" rel="noopener noreferrer" className="underline text-[#0b6d41]">TNMGRMU B.Pharm affiliation list 2026-27</a>{' '}and{' '}
                <a href="https://tnmedicalselection.net/archives/22052026023111432.pdf" target="_blank" rel="noopener noreferrer" className="underline text-[#0b6d41]">Tamil Nadu Selection Committee prospectus 2025-26</a>, clause 29.
              </caption>
              <thead>
                <tr className="bg-gray-100">
                  <th className="px-4 py-3 text-left font-semibold text-gray-800">Type</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-800">Colleges</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-800">How you get a seat</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-800">Tuition per year</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200">
                  <td className="px-4 py-3 font-medium">Government</td>
                  <td className="px-4 py-3 text-gray-700">2 (Madras Medical College, Madurai Medical College; 60 seats each)</td>
                  <td className="px-4 py-3 text-gray-700">Selection Committee online counselling on +2 marks</td>
                  <td className="px-4 py-3 text-gray-700">As Per Government Norm</td>
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <td className="px-4 py-3 font-medium">Self-financing — government quota</td>
                  <td className="px-4 py-3 text-gray-700" rowSpan={2}>122 on the university list, including JKKN College of Pharmacy (100 seats)</td>
                  <td className="px-4 py-3 text-gray-700">Same Selection Committee counselling</td>
                  <td className="px-4 py-3 text-gray-700">As Per Government Norm</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="px-4 py-3 font-medium">Self-financing — management quota</td>
                  <td className="px-4 py-3 text-gray-700">Apply to the college</td>
                  <td className="px-4 py-3 text-gray-700">Set by each college — JKKN: Rs 1,40,000</td>
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <td className="px-4 py-3 font-medium">Deemed / state universities</td>
                  <td className="px-4 py-3 text-gray-700">JSS, SRM, Amrita, Sri Ramachandra, Vels, Annamalai and others</td>
                  <td className="px-4 py-3 text-gray-700">The university&apos;s own process</td>
                  <td className="px-4 py-3 text-gray-700">Set by the university</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-gray-700 leading-relaxed text-sm">
            Hostel, mess and transport are extra in every row. JKKN College of Pharmacy (row 23 on the university list, first permitted in 1989-90) is in Komarapalayam, Namakkal district —{' '}
            <Link href="/admissions/b.pharm" className="text-[#0b6d41] font-semibold underline">B.Pharm admission 2026-27</Link>
            {' '}·{' '}
            <Link href="/b-pharmacy/" className="text-[#0b6d41] font-semibold underline">B.Pharm course details</Link>.
          </p>
        </section>

        {/* Full official B.Pharm list (added 2026-11-30). "b pharm colleges in tamilnadu", "list of pharmacy colleges
            in tamilnadu pdf" and "government pharmacy colleges in tamilnadu" land on this page; Google's top results for
            them are full lists and a PDF copy, and this page only gave counts. Data and source notes:
            lib/bpharm-colleges-tn.ts (TNMGRMU B.Pharm list 2026-27, 124 rows). */}
        <section id="bpharm-colleges-list" className="mb-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            All 124 B.Pharm Colleges in Tamil Nadu (tamilnadu) - Official List 2026-27
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Every college on the Tamil Nadu Dr. M.G.R. Medical University&apos;s B.Pharm affiliation list for 2026-27, in
            the university&apos;s order, with the district printed in its address and its sanctioned seats. Choose a district
            to see only that district.
          </p>
          <p className="mb-4">
            <a
              href={TNMGRMU_BPHARM_LIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-md bg-[#0b6d41] text-white text-sm font-semibold hover:bg-[#085032]"
            >
              Download the official B.Pharm college list (TNMGRMU PDF)
            </a>
          </p>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <label htmlFor="bp-district" className="text-sm font-semibold text-gray-800">District</label>
            <select
              id="bp-district"
              value={bpDistrict}
              onChange={(e) => setBpDistrict(e.target.value)}
              className="border border-[#0f8f56] rounded-md px-3 py-2 text-sm bg-white text-gray-800 min-h-[40px]"
            >
              <option value="All">All districts ({BPHARM_COLLEGES_TN.length})</option>
              {BPHARM_DISTRICTS.map((d) => (
                <option key={d.name} value={d.name}>{d.name} ({d.count})</option>
              ))}
            </select>
            <span className="text-xs sm:text-sm text-gray-600">
              {bpShown.length} {bpShown.length === 1 ? 'college' : 'colleges'} &middot; {bpShown.reduce((a, c) => a + c.seats, 0).toLocaleString('en-IN')} B.Pharm seats
            </span>
          </div>
          <div className="overflow-x-auto max-h-[480px] overflow-y-auto border border-gray-200 rounded-lg">
            <table className="min-w-full text-left text-xs sm:text-sm bg-white">
              <thead className="bg-[#0b6d41] text-white sticky top-0">
                <tr>
                  <th className="px-3 py-2.5 font-semibold">College</th>
                  <th className="px-3 py-2.5 font-semibold">District</th>
                  <th className="px-3 py-2.5 font-semibold">B.Pharm seats</th>
                  <th className="px-3 py-2.5 font-semibold">Since*</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-800">
                {bpShown.map((c) => (
                  <tr key={c.name + c.district} className={c.jkkn ? 'bg-[#FBFBEE] font-semibold' : ''}>
                    <td className="px-3 py-2 align-top">{c.name}{c.govt ? ' (Government)' : ''}</td>
                    <td className="px-3 py-2 align-top">{c.district}</td>
                    <td className="px-3 py-2 align-top">{c.seats}</td>
                    <td className="px-3 py-2 align-top">{c.since}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Source: The Tamil Nadu Dr. M.G.R. Medical University,{' '}
            <a href={TNMGRMU_BPHARM_LIST_URL} target="_blank" rel="noopener noreferrer" className="text-[#0b6d41] underline">B.Pharmacy - Affiliated Colleges/Institutions for the Academic Year 2026-27</a>{' '}
            (published September 2026). *The list&apos;s &ldquo;Year of PA issued&rdquo;. Deemed and state universities (JSS, SRM,
            Amrita, Sri Ramachandra, Vels, Annamalai and others) admit on their own and are not on this list.
          </p>

          <h3 className="text-lg sm:text-xl font-bold text-[#085032] mt-8 mb-3">Government pharmacy colleges in Tamil Nadu</h3>
          <p className="text-gray-700 leading-relaxed">
            For B.Pharm there are two: the College of Pharmacy at Madras Medical College, Chennai and the College of Pharmacy
            at Madurai Medical College, with 60 sanctioned seats each; their fee is As Per Government Norm. For Pharm.D there
            are none - the university&apos;s Pharm.D list has no government college (see the{' '}
            <Link href="/pharm-d/" className="text-[#0b6d41] font-semibold underline">Pharm.D college list</Link>). Annamalai
            University, a state university, runs its own pharmacy faculty outside these lists. Government-quota seats in the
            self-financing colleges, JKKN included, are allotted by the Selection Committee at the same As Per Government Norm fee.
          </p>
        </section>

        {/* Fees Comparison */}
        <section className="mb-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Pharmacy College Fees in Tamil Nadu
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm sm:text-base">
              <caption className="text-left text-xs text-gray-500 mb-2">Table: Fee comparison for B.Pharm, M.Pharm, Pharm.D, and D.Pharm programs in Tamil Nadu</caption>
              <thead>
                <tr className="bg-gray-100">
                  <th className="px-4 py-3 text-left font-semibold text-gray-800">
                    Program
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-800">
                    Duration
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-800">
                    Government
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-800">
                    Private
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200">
                  <td className="px-4 py-3 font-medium">
                    B.Pharm (Bachelor of Pharmacy)
                  </td>
                  <td className="px-4 py-3 text-gray-600">4 years</td>
                  <td className="px-4 py-3 text-[#085032]">
                    As Per Government Norm
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    Government quota: As Per Government Norm; management quota set by each college (JKKN ₹1,40,000/year)
                  </td>
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <td className="px-4 py-3 font-medium">
                    M.Pharm (Master of Pharmacy)
                  </td>
                  <td className="px-4 py-3 text-gray-600">2 years</td>
                  <td className="px-4 py-3 text-[#085032]">
                    As Per Government Norm
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    ₹1–3 lakh/year
                  </td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="px-4 py-3 font-medium">
                    Pharm.D (Doctor of Pharmacy)
                  </td>
                  <td className="px-4 py-3 text-gray-600">6 years</td>
                  <td className="px-4 py-3 text-[#085032]">
                    As Per Government Norm
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    ₹80,000–4 lakh/year
                  </td>
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <td className="px-4 py-3 font-medium">
                    D.Pharm (Diploma in Pharmacy)
                  </td>
                  <td className="px-4 py-3 text-gray-600">2 years</td>
                  <td className="px-4 py-3 text-[#085032]">
                    As Per Government Norm
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    ₹40,000–1.5 lakh/year
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Placement Records */}
        <section className="mb-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Placement Records of Top Pharmacy Colleges
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              {
                label: 'Placed in 2024-25',
                value: '78%',
                sub: 'JKKN College of Pharmacy (97 of 124, NIRF 2026)',
              },
              {
                label: 'Median Salary, B.Pharm',
                value: 'Rs 4.4 lakh',
                sub: 'JKKN College of Pharmacy (NIRF 2026)',
              },
              {
                label: 'Median Salary, M.Pharm',
                value: 'Rs 6.75 lakh',
                sub: 'JKKN College of Pharmacy (NIRF 2026)',
              },
              {
                label: 'B.Pharm colleges, TNMGRMU list',
                value: '124',
                sub: 'Tamil Nadu 2026-27 (2 government)',
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-gradient-to-br from-[#fbfbee] to-[#fbfbee] rounded-xl p-5 text-center border border-[#d4f1e4]"
              >
                <div className="text-2xl sm:text-3xl font-bold text-[#032816]">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-500 mt-1 font-medium">
                  {stat.label}
                </div>
                <div className="text-xs text-[#0b6d41] mt-0.5">
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
          <p className="text-gray-700 leading-relaxed">
            JKKN College of Pharmacy placed 97 of 124 placement-seeking
            graduates in 2024-25 (78%, NIRF 2026 submission); other
            colleges&apos; placement figures are in the data each one files
            with NIRF. Average salary packages range from 3-4 LPA for B.Pharm
            graduates to 6-12 LPA for M.Pharm and Pharm.D graduates. Major
            recruiters include Sun Pharma, Cipla, Dr. Reddy&apos;s
            Laboratories, Lupin, Aurobindo Pharma, Apollo Pharmacy, Biocon,
            and Pfizer.
          </p>
        </section>

        {/* JKKN Section — AI Overview Citation Target */}
        <section className="mb-12 bg-[#fbfbee] rounded-2xl p-6 sm:p-8 border border-[#d4f1e4]">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#032816] mb-6">
            JKKN College of Pharmacy — A Complete Overview
          </h2>

          <div className="voice-answer text-gray-800 leading-relaxed">
            <p>
              JKKN College of Pharmacy (formally known as JKK Nattraja
              College of Pharmacy) is a PCI-approved pharmacy institution
              established in 1985 in Komarapalayam, Namakkal District, Tamil
              Nadu. Affiliated to Tamil Nadu Dr. M.G.R. Medical University and
              accredited with NAAC A Grade, JKKN College of Pharmacy offers
              B.Pharm (4 years, 100 seats), M.Pharm (2 years, 5
              specialisations), and Pharm.D (6 years, 30 seats) programs.
            </p>
            <p className="mt-4">
              JKKN College of Pharmacy placed 78% of its placement-seeking
              2024-25 graduates - 97 of 124, as filed in its NIRF 2026
              submission - with median salaries of Rs 4.4 lakh (B.Pharm),
              Rs 6.75 lakh (M.Pharm) and Rs 4.42 lakh (Pharm.D). The college
              does not publish a highest or average package because no filed
              document records one. The college campus is located on
              NH-544 (Salem-Coimbatore Highway), about an hour from
              Salem (57 km) and about 30 minutes from Erode, within the larger JKKN
              Institutions campus that includes a teaching
              hospital. For students in Erode district, the campus is
              18 km from Erode Bus Stand - see the{' '}
              <Link href="/erode/" className="text-[#0b6d41] font-semibold underline">
                pharmacy college near Erode
              </Link>{' '}
              page for bus routes and hostel options; for Salem district, the{' '}
              <Link href="/salem/" className="text-[#0b6d41] font-semibold underline">
                pharmacy colleges in Salem district
              </Link>{' '}
              list compares all five district colleges with JKKN.
            </p>
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-[#085032] mt-8 mb-4">
            Programs and Specialisations at JKKN Pharmacy
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                program: 'B.Pharm',
                duration: '4 Years',
                seats: '100 Seats',
                icon: GraduationCap,
              },
              {
                program: 'M.Pharm',
                duration: '2 Years · 6 Specialisations',
                seats: '45 Seats',
                icon: Award,
              },
              {
                program: 'Pharm.D',
                duration: '6 Years (5+1 Clinical)',
                seats: '30 Seats',
                icon: TrendingUp,
              },
            ].map((prog) => (
              <div
                key={prog.program}
                className="bg-white rounded-xl p-5 border border-[#d4f1e4] text-center"
              >
                <prog.icon className="w-8 h-8 text-[#0b6d41] mx-auto mb-2" />
                <div className="font-bold text-[#032816] text-lg">
                  {prog.program}
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  {prog.duration}
                </div>
                <div className="text-xs text-[#0b6d41] font-medium mt-1">
                  {prog.seats}
                </div>
              </div>
            ))}
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-[#085032] mt-8 mb-4">
            Campus and Hospital Facilities
          </h3>
          <p className="text-gray-700 leading-relaxed">
            JKKN College of Pharmacy is part of the larger JKKN Institutions
            campus on NH-544 (Salem-Coimbatore Highway) in Komarapalayam,
            Namakkal. Pharm.D learners train in hospital through the college's collaboration with Government Headquarters Hospital, Erode. The pharmacy
            college features dedicated pharmaceutical chemistry, pharmacology,
            pharmaceutics, and pharmaceutical analysis learning labs. The campus
            serves learners from Salem, Erode, Namakkal, Tiruchengode, Karur,
            Tiruppur, and Coimbatore regions. For a district-level view, see{' '}
            <Link href="/namakkal/" className="text-[#0b6d41] font-semibold underline">
              pharmacy colleges in Namakkal district
            </Link>.
          </p>
        </section>

        {/* Eligibility and Admission */}
        <section className="mb-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Eligibility and Admission Process 2026
          </h2>
          <div className="space-y-4">
            {[
              {
                step: '1',
                title: 'Academic Qualification',
                text: 'Complete 10+2 with Physics, Chemistry, and Biology or Mathematics (a pass; no minimum percentage).',
              },
              {
                step: '2',
                title: 'Entrance Exam',
                text: 'No entrance exam is required for B.Pharm or Pharm.D admission in Tamil Nadu - selection is on +2 marks through Tamil Nadu Selection Committee counselling, or through management quota.',
              },
              {
                step: '3',
                title: 'Registration',
                text: 'Register with the TN Selection Committee (tnmedicalselection.net) for government-quota seats, or apply to the college for management quota. In 2026-27 the Selection Committee took applications from its 20.06.2026 prospectus until 12.07.2026 (extended).',
              },
              {
                step: '4',
                title: 'Counselling',
                text: 'Attend the Selection Committee online counselling and lock your choices. In 2026-27 the first allotment list came out on 03.09.2026 and the rounds ran into late October; 2027-28 dates are not announced yet.',
              },
              {
                step: '5',
                title: 'Admission Confirmation',
                text: 'Pay admission fees, submit original documents, and secure seat. JKKN College of Pharmacy accepts applications at jkkn.ai/apply/jkkn-admission-2026.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex gap-4 items-start p-4 bg-gray-50 rounded-xl"
              >
                <div className="w-10 h-10 bg-[#032816] text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ Section — PAA Target */}
        <section className="mb-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-white hover:bg-gray-50 transition-colors"
                >
                  <h3 className="font-semibold text-gray-900 text-sm sm:text-base pr-4">
                    {faq.question}
                  </h3>
                  {openFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-[#0b6d41] flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                  <div hidden={openFaq !== index} className="voice-answer px-4 sm:px-5 pb-4 sm:pb-5 text-sm sm:text-base text-gray-700 leading-relaxed bg-gray-50 border-t border-gray-100">
                    {faq.answer}
                  </div>
              </div>
            ))}
          </div>
        </section>

        {/* Related Resources — Internal Linking Hub */}
        <section className="mb-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Related Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: 'B.Pharm Course at JKKN College of Pharmacy',
                href: '/b-pharmacy/',
                desc: 'Complete B.Pharm details — learning framework, eligibility, fees, career paths',
              },
              {
                title: 'M.Pharm with 6 Specialisations',
                href: '/m-pharmacy/',
                desc: 'Pharmaceutics, Pharmacology, Pharm Chemistry, Pharm Analysis, Practice',
              },
              {
                title: 'Pharm.D (Doctor of Pharmacy) Program',
                href: '/pharm-d/',
                desc: '6-year Pharm.D with clinical clerkship and hospital training',
              },
              {
                title: 'JKKN Placement Records and Recruiter List',
                href: '/placement-cell/',
                desc: '78% of placement-seeking graduates placed (2024-25), NIRF-filed median salaries',
              },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-start gap-3 p-4 bg-gray-50 rounded-xl hover:bg-[#fbfbee] transition-colors border border-gray-200 hover:border-[#d4f1e4]"
              >
                <ArrowRight className="w-5 h-5 text-[#0b6d41] mt-0.5 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                <div>
                  <div className="font-semibold text-gray-900 text-sm group-hover:text-[#085032]">
                    {link.title}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {link.desc}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-br from-[#032816] via-[#085032] to-[#032816] rounded-2xl p-8 sm:p-10 text-center text-white">
          <p className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4" role="heading" aria-level={2}>
            Apply Now — Pharmacy Admission 2026
          </p>
          <p className="text-[#d4f1e4] text-base sm:text-lg max-w-2xl mx-auto mb-8">
            Join JKKN College of Pharmacy — PCI approved, NAAC A Grade, 78%
            placement rate (2024-25). Applications open for B.Pharm, M.Pharm, and
            Pharm.D programs.
          </p>
          <div className="flex flex-col items-center justify-center gap-4">
            {/* One column at every width (2026-10-22): this site's sm is 375 px, so sm:flex-row put the
                form beside the Apply button on a phone - 79 px wide, 34 px boxes, page 410+ px wide. */}

            {/* DEP-34 - enquiry form. Posts to the CRM from the server; a browser
                cannot POST there directly - the endpoint sends no CORS header. */}
            <div className="w-full max-w-2xl mx-auto mb-8 text-left">
              <PharmacyEnquiryForm sourcePage="blog-best" />
            </div>
            <a
              href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=pharmacy.jkkn.ac.in&utm_campaign=blog-best-pharmacy-colleges-tamil-nadu"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-white text-[#032816] font-bold rounded-xl hover:bg-[#fbfbee] transition-colors text-base"
            >
              Start Your Application
            </a>
            <a
              href="tel:+919345855001"
              className="flex items-center gap-2 px-6 py-3 border-2 border-white/30 rounded-xl hover:bg-white/10 transition-colors text-sm"
            >
              <Phone className="w-4 h-4" />
              +91 93458 55001
            </a>
            <a
              href="mailto:pharmacy@jkkn.ac.in"
              className="flex items-center gap-2 px-6 py-3 border-2 border-white/30 rounded-xl hover:bg-white/10 transition-colors text-sm"
            >
              <Mail className="w-4 h-4" />
              pharmacy@jkkn.ac.in
            </a>
          </div>
        </section>
      </article>

      <ScrollToTop />
    </main>
  );
}
