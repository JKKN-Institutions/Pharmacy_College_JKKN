// Order changed 2026-12-30: people arrive from "top / best / b pharm colleges in tamilnadu", so the ranked list comes
// first, then JKKN's fee and the form, then the official 124-college list. Tables became cards on a phone (they were
// cut on the right). Unsourced fee ranges and average packages are out. sm is 375 px on this site: tablet = md / lg.
import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronDown, Mail, Phone } from 'lucide-react'
import Header from '@/components/Header'
import ScrollToTop from '@/components/ScrollToTop'
import {
  FaqSchema,
  SpeakableWebPageSchema,
  ArticleSchema,
  ItemListSchema,
} from '@/components/SchemaOrg'
import BlogEnquiryBox from '@/components/lead/BlogEnquiryBox'
import EnquiryButton from '@/components/lead/EnquiryButton'
import { TNMGRMU_BPHARM_LIST_URL } from '@/lib/bpharm-colleges-tn'
import BPharmList from './BPharmList'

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
      'How to apply for pharmacy college admission 2027 in Tamil Nadu?',
    answer:
      'Pharmacy college admission 2027 in Tamil Nadu follows this process: (1) Complete 10+2 with Physics and Chemistry plus Biology or Mathematics - no entrance exam is required in Tamil Nadu. (2) Register with the TN Selection Committee (government quota) or the college admission portal (management quota) after the +2 results. (3) Attend the Selection Committee\u2019s online counselling - in 2026-27 the B.Pharm prospectus came out on 20.06.2026, applications closed on 12.07.2026 after an extension, and the first allotment list was published on 03.09.2026; 2027-28 dates are not announced yet. (4) Pay admission fees and secure the seat. Direct admission through management quota is available at private colleges. JKKN College of Pharmacy accepts applications at jkkn.ai/apply/jkkn-admission-2026.',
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
  { rank: 13, name: 'JKKN College of Pharmacy',                       location: 'Komarapalayam, Namakkal', nirf: 'Participating institution', naac: 'A', placement: '78%', usp: 'PCI approved, NAAC A Grade; 78% placed in 2024-25 (97 of 124 who sought placement)' },
];

// Management quota, 2026-27, a year: same figures as /fee-structure/. Change both together.
const JKKN_FEES = [
  { course: 'Pharm.D', note: '6 years, 30 seats', fee: '₹2,75,000' },
  { course: 'B.Pharm', note: '4 years, 100 seats', fee: '₹1,40,000' },
  { course: 'M.Pharm', note: '2 years, 90 seats in 6 specialisations', fee: '₹75,000' },
]

type Row = { head: string; cells: ReactNode[] }

const TYPES: Row[] = [
  { head: 'Government', cells: ['2 (Madras Medical College, Madurai Medical College; 60 seats each)', 'Selection Committee online counselling on +2 marks', 'As Per Government Norm'] },
  { head: 'Self-financing, government quota', cells: ['122 on the university list, including JKKN College of Pharmacy (100 seats)', 'Same Selection Committee counselling', 'As Per Government Norm'] },
  { head: 'Self-financing, management quota', cells: ['The same 122 colleges', 'Apply to the college', 'Set by each college. JKKN: ₹1,40,000'] },
  { head: 'Deemed / state universities', cells: ['JSS, SRM, Amrita, Sri Ramachandra, Vels, Annamalai and others', "The university's own process", 'Set by the university'] },
]

const FEES: Row[] = [
  { head: 'B.Pharm (Bachelor of Pharmacy)', cells: ['4 years', 'As Per Government Norm', 'Set by each college. JKKN: ₹1,40,000 a year'] },
  { head: 'M.Pharm (Master of Pharmacy)', cells: ['2 years', 'As Per Government Norm', 'Set by each college. JKKN: ₹75,000 a year'] },
  { head: 'Pharm.D (Doctor of Pharmacy)', cells: ['6 years', 'As Per Government Norm', 'Set by each college. JKKN: ₹2,75,000 a year (day scholar)'] },
  { head: 'D.Pharm (Diploma in Pharmacy)', cells: ['2 years', 'As Per Government Norm', 'Set by each college'] },
]

const PLACEMENT = [
  { value: '78%', label: 'Placed in 2024-25', sub: 'JKKN College of Pharmacy (97 of 124 who sought placement)' },
  { value: 'Rs 4.4 lakh', label: 'Median Salary, B.Pharm', sub: 'JKKN College of Pharmacy (NIRF 2026)' },
  { value: 'Rs 6.75 lakh', label: 'Median Salary, M.Pharm', sub: 'JKKN College of Pharmacy (NIRF 2026)' },
  { value: 'Rs 4.42 lakh', label: 'Median Salary, Pharm.D', sub: 'JKKN College of Pharmacy (NIRF 2026)' },
]

const STEPS = [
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
]

const RELATED = [
  {
    title: 'B.Pharm Course at JKKN College of Pharmacy',
    href: '/b-pharmacy/',
    desc: 'Complete B.Pharm details — learning framework, eligibility, fees, career paths',
  },
  {
    title: 'M.Pharm with 6 Specialisations',
    href: '/m-pharmacy/',
    desc: 'Pharmaceutics, Pharmacology, Pharmaceutical Chemistry, Pharmaceutical Analysis, Pharmacy Practice, Regulatory Affairs',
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
]

const WRAP = 'mx-auto max-w-[960px] px-4 md:px-6'
const BAND = 'scroll-mt-24 py-9 lg:py-14'
const MINT = `bg-[#f1f8f4] ${BAND}`
const H2 = 'text-balance text-[23px] font-bold leading-[1.28] text-[#0b6d41] lg:text-[31px]'
const H3 = 'text-[17px] font-semibold leading-snug text-[#032816]'
const BODY = 'text-[15.5px] leading-[1.65] text-[#46564d] lg:text-base'
const SMALL = 'text-sm leading-relaxed text-[#46564d]'
const CARD = 'rounded-2xl border border-[#d9e7df] bg-white p-4 md:p-5'
const LINK = 'font-semibold text-[#0b6d41] underline underline-offset-2'
const EXT = { target: '_blank', rel: 'noopener noreferrer' } as const

/** A table on a laptop; on a phone each row is a card and every cell carries its column name. */
function CardTable({ cols, rows }: { cols: string[]; rows: Row[] }) {
  return (
    <div className="mt-4 overflow-hidden rounded-2xl border border-[#d9e7df] bg-white">
      <table className="w-full border-collapse text-left text-[15px] text-[#46564d] max-md:block">
        <thead className="bg-[#dff1e7] text-[#064a2a] max-md:sr-only">
          <tr>{cols.map((c) => <th key={c} scope="col" className="px-4 py-3 font-semibold">{c}</th>)}</tr>
        </thead>
        <tbody className="max-md:block">
          {rows.map((r) => (
            <tr key={r.head} className="border-t border-[#d9e7df] max-md:block max-md:px-4 max-md:py-3.5 max-md:first:border-t-0">
              <th scope="row" className="px-4 py-3 align-top font-semibold text-[#032816] max-md:block max-md:p-0">{r.head}</th>
              {r.cells.map((c, i) => (
                <td key={i} className="px-4 py-3 align-top max-md:mt-1 max-md:block max-md:p-0">
                  <span className="font-semibold text-[#0b6d41] md:hidden">{cols[i + 1]}: </span>{c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function BestPharmacyCollegesTamilNadu() {
  return (
    <main className="min-h-screen bg-white">
      {/* Schema Markup */}
      <ArticleSchema
        headline="Best Pharmacy Colleges in Tamil Nadu 2026 — Rankings, Fees, Placements, Admission"
        description="Comprehensive comparison of the top pharmacy colleges in Tamil Nadu (tamilnadu) based on NIRF 2025 rankings, NAAC grades, placement rates, and fees. Includes B.Pharm, M.Pharm, and Pharm.D programs."
        url="https://pharmacy.jkkn.ac.in/blog/best-pharmacy-colleges-tamil-nadu/"
        datePublished="2026-03-18"
        dateModified="2026-12-30"
        image="https://pharmacy.jkkn.ac.in/images/logo.png"
        wordCount={2200}
      />
      <FaqSchema faqs={faqs} />
      <SpeakableWebPageSchema
        name="Best Pharmacy Colleges in Tamil Nadu 2026 — Rankings, Fees, Placements"
        description="Compare top pharmacy colleges in Tamil Nadu by NIRF ranking, NAAC grade, fees and placements."
        url="https://pharmacy.jkkn.ac.in/blog/best-pharmacy-colleges-tamil-nadu/"
        dateModified="2026-12-30"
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

      <section className="bg-[#0b6d41] py-5 text-white lg:py-11">
        <div className={WRAP}>
          <h1 className="text-balance text-[26px] font-bold leading-[1.22] lg:text-[42px]">
            Best Pharmacy Colleges in Tamil Nadu 2026 — Rankings, Fees, Placements, Admission
          </h1>
          <p className="mt-2 text-sm lg:text-base">Updated 30 December 2026</p>
          <nav aria-label="On this page" className="mt-4 flex flex-wrap gap-2">
            {[
              ['#ranked', 'Top ranked'],
              ['#bpharm-colleges-list', 'All 124 colleges'],
              ['#government', 'Government'],
              ['#fees', 'Fees'],
            ].map(([href, label]) => (
              <a key={href} href={href} className="inline-flex min-h-[44px] items-center rounded-full border border-white/60 px-4 text-[15px] font-semibold hover:bg-white/10">{label}</a>
            ))}
          </nav>
          {/* The form now sits after the list, so this opens it from the first screen. */}
          <EnquiryButton
            sourcePage="blog-best-hero-btn"
            fallbackHref="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=pharmacy.jkkn.ac.in&utm_campaign=blog-best-pharmacy-colleges-tamil-nadu"
            fallbackLabel="Start Your Application"
            className="mt-4 flex min-h-[50px] w-full items-center justify-center rounded-xl bg-[#ffde59] px-6 text-center font-bold text-[#032816] hover:bg-[#e6c64d] md:w-auto"
          >
            Get JKKN Pharmacy Fee Details
          </EnquiryButton>
        </div>
      </section>

      <article>
        <section id="ranked" className={BAND}>
          <div className={WRAP}>
            <h2 className={H2}>Best Pharmacy Colleges in Tamil Nadu</h2>
            <p className={`snippet-answer mt-3 ${BODY}`}>
              NIRF 2025 ranks eleven Tamil Nadu institutions in Pharmacy, led by JSS College of Pharmacy (Ooty, #4 nationally), SRM Institute of Science and Technology (Chennai, #10) and Amrita Vishwa Vidyapeetham (Coimbatore, #14).
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-[#d9e7df]">
              <table className="w-full border-collapse text-left text-[15px] text-[#46564d]">
                <thead className="bg-[#dff1e7] text-[#064a2a]">
                  <tr>
                    <th scope="col" className="w-12 py-3 pl-4 font-semibold"><span className="sr-only">Rank in Tamil Nadu</span><span aria-hidden="true">No.</span></th>
                    <th scope="col" className="px-3 py-3 font-semibold">College</th>
                    <th scope="col" className="px-3 py-3 font-semibold max-md:hidden">Location</th>
                    <th scope="col" className="px-3 py-3 font-semibold max-md:hidden">NAAC</th>
                    <th scope="col" className="py-3 pl-2 pr-4 font-semibold max-md:text-right">NIRF 2025</th>
                  </tr>
                </thead>
                <tbody>
                  {collegeRankings.map((c) => {
                    const ranked = c.nirf.startsWith('#')
                    const jkkn = c.name === 'JKKN College of Pharmacy'
                    return (
                      <tr key={c.rank} className={`border-t border-[#d9e7df] ${jkkn ? 'bg-[#dff1e7]' : 'bg-white'}`}>
                        <td className="py-2.5 pl-4 align-top font-semibold text-[#032816]">{ranked ? c.rank : <span aria-label="not ranked">–</span>}</td>
                        <th scope="row" className="px-3 py-2.5 align-top font-semibold leading-snug text-[#032816]">
                          {c.name}
                          <span className="mt-0.5 block text-sm font-normal text-[#46564d] md:hidden">{c.location}{c.naac !== '—' ? `, NAAC ${c.naac}` : ''}</span>
                        </th>
                        <td className="px-3 py-2.5 align-top max-md:hidden">{c.location}</td>
                        <td className="px-3 py-2.5 align-top max-md:hidden">{c.naac}</td>
                        <td className={`py-2.5 pl-2 pr-4 align-top max-md:text-right ${ranked ? 'text-[17px] font-bold text-[#0b6d41]' : 'max-w-[112px] text-sm'}`}>{jkkn ? 'Not ranked' : c.nirf}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
            <p className={`mt-3 ${SMALL}`}>
              Every Tamil Nadu institution in the NIRF 2025 Pharmacy list, in rank order, plus JKKN, which took part. Source: <a href="https://www.nirfindia.org/Rankings/2025/PharmacyRanking.html" {...EXT} className={LINK}>NIRF 2025 Pharmacy ranking</a>, read 23 September 2026. Most of the 124 B.Pharm colleges carry no rank, so compare approval, seats, fees and placement too.
            </p>
          </div>
        </section>

        <section id="jkkn-fee" className={MINT}>
          <div className={`${WRAP} lg:grid lg:grid-cols-[1fr_minmax(0,460px)] lg:gap-12`}>
            <div>
              <h2 className={H2}>JKKN College of Pharmacy: Fee 2026-27</h2>
              <ul className="mt-4 overflow-hidden rounded-2xl border border-[#d9e7df] bg-white">
                {JKKN_FEES.map((f) => (
                  <li key={f.course} className="flex items-center justify-between gap-4 border-t border-[#d9e7df] px-4 py-3 first:border-t-0">
                    <span><strong className={`block ${H3}`}>{f.course}</strong><span className="text-sm text-[#46564d]">{f.note}</span></span>
                    <span className="shrink-0 text-right"><strong className="block text-[18px] font-bold text-[#0b6d41]">{f.fee}</strong><span className="text-sm text-[#46564d]">a year</span></span>
                  </li>
                ))}
              </ul>
              <p className={`mt-3 ${SMALL}`}>Management quota, day scholar. Government quota: As Per Government Norm. PCI approved, NAAC A Grade, since 1985.</p>
            </div>
            <div className="mt-5 lg:mt-0 [&>aside]:my-0 [&>aside]:max-w-none">
              <BlogEnquiryBox sourcePage="blog-best-top" />
            </div>
          </div>
        </section>

        {/* Data and source notes: lib/bpharm-colleges-tn.ts (TNMGRMU B.Pharm list 2026-27, 124 rows). */}
        <section id="bpharm-colleges-list" className={BAND}>
          <div className={WRAP}>
            <h2 className={H2}>All 124 B.Pharm Colleges in Tamil Nadu (tamilnadu) - Official List 2026-27</h2>
            <p className={`mt-3 ${BODY}`}>
              Every college on the Tamil Nadu Dr. M.G.R. Medical University&apos;s B.Pharm affiliation list for 2026-27, in the university&apos;s order, with the district printed in its address and its sanctioned seats.
            </p>
            <BPharmList />
            <p className="mt-3">
              <a href={TNMGRMU_BPHARM_LIST_URL} {...EXT} className={`inline-flex min-h-[44px] items-center ${LINK}`}>Download the official B.Pharm college list (TNMGRMU PDF)</a>
            </p>
            <p className={`mt-1 ${SMALL}`}>
              Source: The Tamil Nadu Dr. M.G.R. Medical University, B.Pharmacy - Affiliated Colleges/Institutions for the Academic Year 2026-27 (published September 2026). *The list&apos;s &ldquo;Year of PA issued&rdquo;. Deemed and state universities (JSS, SRM, Amrita, Sri Ramachandra, Vels, Annamalai and others) admit on their own and are not on this list.
            </p>

            <h3 id="government" className="mt-8 scroll-mt-24 text-[19px] font-bold text-[#0b6d41] lg:text-[23px]">Government pharmacy colleges in Tamil Nadu</h3>
            <p className={`mt-2 ${BODY}`}>
              For B.Pharm there are two: the College of Pharmacy at Madras Medical College, Chennai and the College of Pharmacy at Madurai Medical College, with 60 sanctioned seats each; their fee is As Per Government Norm. For Pharm.D there are none - the university&apos;s Pharm.D list has no government college (see the{' '}
              <Link href="/pharm-d/" className={LINK}>Pharm.D college list</Link>). Annamalai University, a state university, runs its own pharmacy faculty outside these lists. Government-quota seats in the self-financing colleges, JKKN included, are allotted by the Selection Committee at the same As Per Government Norm fee.
            </p>
          </div>
        </section>

        {/* Sources: TNMGRMU B.Pharm list 2026-27 and the DME Selection Committee prospectus 2025-26, clause 29 (fees not
            quoted on the site: As Per Government Norm, user 2026-11-13). */}
        <section id="bpharm-colleges-tamil-nadu" className={MINT}>
          <div className={WRAP}>
            <h2 className={H2}>B.Pharm Colleges in Tamil Nadu (tamilnadu) — How Many, Government vs Private, Fees</h2>
            <p className={`snippet-answer mt-3 ${BODY}`}>
              The Tamil Nadu Dr. M.G.R. Medical University&apos;s 2026-27 list carries 124 B.Pharm colleges: 2 government colleges (Madras Medical College and Madurai Medical College, 60 seats each) and 122 self-financing colleges. Government-college fees and government-quota fees in self-financing colleges are As Per Government Norm. Deemed universities admit and charge on their own terms.
            </p>
            <CardTable cols={['Type', 'Colleges', 'How you get a seat', 'Tuition a year']} rows={TYPES} />
            <p className={`mt-3 ${SMALL}`}>
              Hostel, mess and transport are extra in every row. Sources: <a href={TNMGRMU_BPHARM_LIST_URL} {...EXT} className={LINK}>TNMGRMU B.Pharm affiliation list 2026-27</a> and <a href="https://tnmedicalselection.net/archives/22052026023111432.pdf" {...EXT} className={LINK}>Tamil Nadu Selection Committee prospectus 2025-26</a>, clause 29. JKKN College of Pharmacy (row 23 on the university list, first permitted in 1989-90) is in Komarapalayam, Namakkal district. <Link href="/admissions/b.pharm" className={LINK}>B.Pharm admission 2027-28</Link>, <Link href="/b-pharmacy/" className={LINK}>B.Pharm course details</Link>.
            </p>
          </div>
        </section>

        <section id="fees" className={BAND}>
          <div className={WRAP}>
            <h2 className={H2}>Pharmacy College Fees in Tamil Nadu</h2>
            <CardTable cols={['Program', 'Duration', 'Government quota', 'Management quota']} rows={FEES} />
            <p className={`mt-3 ${SMALL}`}>JKKN fees are for 2026-27: <Link href="/fee-structure/" className={LINK}>full fee structure</Link>.</p>
          </div>
        </section>

        <section className={MINT}>
          <div className={WRAP}>
            <h2 className={H2}>Overview of Pharmacy Education in Tamil Nadu</h2>
            <div className={`speakable-summary mt-3 grid gap-3 ${BODY}`}>
              <p>
                The Tamil Nadu Dr. M.G.R. Medical University&apos;s B.Pharm affiliation list for 2026-27 carries 124 colleges - 2 government and 122 self-financing - and deemed and state universities such as JSS, SRM, Amrita, Sri Ramachandra, Vels and Annamalai run pharmacy programmes of their own. Between them they offer Bachelor of Pharmacy (B.Pharm), Master of Pharmacy (M.Pharm), Doctor of Pharmacy (Pharm.D) and Diploma in Pharmacy (D.Pharm).
              </p>
              <p>
                The National Institutional Ranking Framework (NIRF) 2025 ranks JSS College of Pharmacy, Ooty at #4 nationally, making it the highest-ranked pharmacy college in Tamil Nadu. JKKN College of Pharmacy, Komarapalayam, Namakkal district, is PCI-approved, NAAC A Grade and affiliated to The Tamil Nadu Dr. M.G.R. Medical University. Pharmacy admission needs 10+2 with Physics, Chemistry, and Biology or Mathematics - NEET is not required - and government-quota seats are allotted by the Tamil Nadu Selection Committee&apos;s online counselling after the +2 results (in 2026: prospectus 20.06.2026, applications closed 12.07.2026 after an extension, first allotment list 03.09.2026).
              </p>
            </div>
          </div>
        </section>

        <section className={BAND}>
          <div className={WRAP}>
            <h2 className={H2}>Eligibility and Admission Process 2027</h2>
            <ol className="mt-4 grid gap-3 md:grid-cols-2">
              {STEPS.map((s) => (
                <li key={s.step} className={`${CARD} flex gap-3.5`}>
                  <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0b6d41] font-bold text-white">{s.step}</span>
                  <div className="min-w-0">
                    <h3 className={H3}>{s.title}</h3>
                    <p className={`mt-1 break-words ${BODY}`}>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={MINT}>
          <div className={WRAP}>
            <h2 className={H2}>Placement Records of Top Pharmacy Colleges</h2>
            <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {PLACEMENT.map((p) => (
                <li key={p.label} className={`${CARD} !p-4`}>
                  <strong className="block text-xl font-bold leading-tight text-[#0b6d41] lg:text-2xl">{p.value}</strong>
                  <span className="mt-1 block text-[15px] font-semibold leading-snug text-[#032816]">{p.label}</span>
                  <span className="mt-1 block text-sm leading-snug text-[#46564d]">{p.sub}</span>
                </li>
              ))}
            </ul>
            <p className={`mt-4 ${BODY}`}>
              JKKN College of Pharmacy placed 97 of 124 placement-seeking graduates in 2024-25 (78%, NIRF 2026 submission); other colleges&apos; placement figures are in the data each one files with NIRF.
            </p>
          </div>
        </section>

        <section className={BAND}>
          <div className={WRAP}>
            <h2 className={H2}>JKKN College of Pharmacy — A Complete Overview</h2>
            <div className={`voice-answer mt-3 grid gap-3 ${BODY}`}>
              <p>
                JKKN College of Pharmacy (formally known as JKK Nattraja College of Pharmacy) is a PCI-approved pharmacy institution established in 1985 in Komarapalayam, Namakkal District, Tamil Nadu. Affiliated to Tamil Nadu Dr. M.G.R. Medical University and accredited with NAAC A Grade, JKKN College of Pharmacy offers B.Pharm (4 years, 100 seats), M.Pharm (2 years, 6 specialisations, 90 seats), and Pharm.D (6 years, 30 seats) programs.
              </p>
              <p>
                JKKN College of Pharmacy placed 78% of its placement-seeking 2024-25 graduates - 97 of 124, as filed in its NIRF 2026 submission - with median salaries of Rs 4.4 lakh (B.Pharm), Rs 6.75 lakh (M.Pharm) and Rs 4.42 lakh (Pharm.D). The college does not publish a highest or average package because no filed document records one. The college campus is located on NH-544 (Salem-Coimbatore Highway), about an hour from Salem (57 km) and about 30 minutes from Erode, within the larger JKKN Institutions campus that includes a teaching hospital. For students in Erode district, the campus is 18 km from Erode Bus Stand - see the{' '}
                <Link href="/erode/" className={LINK}>pharmacy college near Erode</Link> page for bus routes and hostel options; for Salem district, the{' '}
                <Link href="/salem/" className={LINK}>pharmacy colleges in Salem district</Link> list compares all five district colleges with JKKN.
              </p>
            </div>
            <h3 className="mt-6 text-[19px] font-bold text-[#0b6d41] lg:text-[23px]">Campus and Hospital Facilities</h3>
            <p className={`mt-2 ${BODY}`}>
              JKKN College of Pharmacy is part of the larger JKKN Institutions campus on NH-544 (Salem-Coimbatore Highway) in Komarapalayam, Namakkal. Pharm.D learners train in hospital through the college&apos;s collaboration with Government Headquarters Hospital, Erode. The pharmacy college features dedicated pharmaceutical chemistry, pharmacology, pharmaceutics, and pharmaceutical analysis learning labs. The campus serves learners from Salem, Erode, Namakkal, Tiruchengode, Karur, Tiruppur, and Coimbatore regions. For a district-level view, see <Link href="/namakkal/" className={LINK}>pharmacy colleges in Namakkal district</Link>.
            </p>
          </div>
        </section>

        <section id="faq" className={MINT}>
          <div className={WRAP}>
            <h2 className={H2}>Frequently Asked Questions</h2>
            <div className="mt-2">
              {faqs.map((f) => (
                <details key={f.question} className="group border-b border-[#d9e7df]">
                  <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-2 [&::-webkit-details-marker]:hidden">
                    <h3 className="text-[15.5px] font-semibold leading-snug text-[#032816] lg:text-base">{f.question}</h3>
                    <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-[#0b6d41] transition-transform group-open:rotate-180" />
                  </summary>
                  <div className={`voice-answer pb-4 ${BODY}`}>{f.answer}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={BAND}>
          <div className={WRAP}>
            <h2 className={H2}>Related Resources</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {RELATED.map((l) => (
                <Link key={l.href} href={l.href} className={`${CARD} flex items-start gap-3 hover:border-[#0b6d41]`}>
                  <ArrowRight aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#0b6d41]" />
                  <span><strong className={`block ${H3}`}>{l.title}</strong><span className="mt-1 block text-sm text-[#46564d]">{l.desc}</span></span>
                </Link>
              ))}
            </div>

            <div className="mt-9 grid gap-6 rounded-[20px] bg-[#0b6d41] px-5 py-7 text-white md:px-8 lg:grid-cols-[1fr_auto] lg:items-center lg:px-10 lg:py-10">
              <div>
                <h2 className="text-balance text-[23px] font-bold leading-[1.28] lg:text-[31px]">Enquire — Pharmacy Admission 2027-28</h2>
                <p className="mt-2 text-[15.5px] leading-relaxed lg:text-base">
                  JKKN College of Pharmacy: PCI approved, NAAC A Grade, 78% placement rate (2024-25). Enquiries for 2027-28 are open for B.Pharm, M.Pharm, and Pharm.D programs.
                </p>
                <ul className="mt-1 text-[15.5px] lg:text-base">
                  <li className="flex items-center gap-2.5">
                    <Phone aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-[#ffde59]" />
                    <a href="tel:+919345855001" className="inline-flex min-h-[44px] items-center font-semibold underline underline-offset-2">+91 93458 55001</a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Mail aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-[#ffde59]" />
                    <a href="mailto:pharmacy@jkkn.ac.in" className="inline-flex min-h-[44px] items-center font-semibold underline underline-offset-2">pharmacy@jkkn.ac.in</a>
                  </li>
                </ul>
              </div>
              <div className="grid gap-3 lg:w-[300px]">
                <EnquiryButton
                  sourcePage="blog-best"
                  fallbackHref="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=pharmacy.jkkn.ac.in&utm_campaign=blog-best-pharmacy-colleges-tamil-nadu"
                  fallbackLabel="Start Your Application"
                  className="flex min-h-[52px] items-center justify-center rounded-xl bg-[#ffde59] px-5 text-center font-bold text-[#032816] hover:bg-[#e6c64d]"
                >
                  Get Fee &amp; Admission Details
                </EnquiryButton>
                <a
                  href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=pharmacy.jkkn.ac.in&utm_campaign=blog-best-pharmacy-colleges-tamil-nadu"
                  {...EXT}
                  className="flex min-h-[48px] items-center justify-center rounded-xl border border-white px-5 text-center font-semibold hover:bg-white/10"
                >
                  Start Your Application
                </a>
              </div>
            </div>
          </div>
        </section>
      </article>

      <ScrollToTop />
    </main>
  )
}
