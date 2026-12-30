// Admissions hub, new layout 2026-12-30: form in the first screen, one fee table (there were two with the same
// figures), a link to every course page, larger text. No client state: FAQ and guidelines are <details>, so every
// answer stays in the HTML. sm is 375 px on this site (tailwind.config.ts), so tablet and up starts at md / lg here.
import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Check, ChevronDown, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Header from '@/components/Header'
import PciMPharmSource from '@/components/PciMPharmSource'
import BlogEnquiryBox from '@/components/lead/BlogEnquiryBox'
import BrochureWhatsAppLink from '@/components/lead/BrochureWhatsAppLink'
import EnquiryButton from '@/components/lead/EnquiryButton'
import { HowToSchema, FaqSchema, SpeakableWebPageSchema } from '@/components/SchemaOrg'
import { NEXT_YEAR_FEE_NOTE } from '@/lib/admission-year'

const admissionSteps = [
  {
    name: "Check Eligibility",
    text: "Verify you meet the eligibility criteria for your chosen programme - B.Pharm requires a pass in +2 with PCM/B, M.Pharm requires B.Pharm degree, Pharm.D requires a pass in +2 with Physics, Chemistry and Biology or Mathematics."
  },
  {
    name: "Fill Application Form",
    text: "Complete the online application form with personal and academic details. Application form costs ₹1000 for all candidates. Submit at least two contact numbers."
  },
  {
    name: "Submit Required Documents",
    text: "Upload photocopies of mark sheets, transfer certificate, community certificate (if applicable), and other required documents as specified in the checklist."
  },
  {
    name: "Application Screening",
    text: "The Admission Committee will screen and scrutinize applications. Selection is based on merit and the roster method as per Tamil Nadu Government guidelines."
  },
  {
    name: "Counselling & Selection",
    text: "Attend counselling on the announced dates. Eligible candidates recommended by the Admission Committee and the Principal will be granted admission."
  },
  {
    name: "Fee Payment & Enrolment",
    text: "Pay the admission fees as per the fee structure. Submit original documents for verification. Complete the enrolment formalities to confirm your admission."
  }
]

const admissionFaqs = [
  {
    question: "When do admissions open for JKKN Pharmacy College?",
    answer: "Admissions for JKKN College of Pharmacy typically open after the announcement of 12th standard results (usually May-June). Application forms are issued five days before the Higher Secondary Examination results in Tamil Nadu. Government-quota counselling dates are set by the TN Selection Committee: 2027-28 is not announced yet, and in 2026-27 the first B.Pharm allotment list came out on 03.09.2026. Exact dates for B.Pharm, M.Pharm, Pharm.D, and PhD programmes are announced through advertisements in leading newspapers, the official website pharmacy.jkkn.ac.in, and social media channels."
  },
  {
    question: "What is the application fee for pharmacy programmes?",
    answer: "The application form costs ₹1,000 for all candidates across all programmes (B.Pharm, M.Pharm, Pharm.D, PhD) at JKKN College of Pharmacy. Fee concessions apply for SC/ST candidates upon producing a photocopy of their community certificate. Payment can be made online through net banking, debit/credit card, or UPI. The fee is non-refundable. Candidates should retain the payment receipt for admission counselling."
  },
  {
    question: "Can I apply for multiple programmes with one application?",
    answer: "Yes, a single application form at JKKN College of Pharmacy is issued with options for various courses. You can indicate your preferences for B.Pharm, B.Pharm (Lateral Entry), M.Pharm specialisations (Pharmaceutics, Pharmacology, Pharmaceutical Chemistry, Pharmaceutical Analysis, Pharmacy Practice, Pharmaceutical Regulatory Affairs), and Pharm.D programmes in the same application. This allows you to maximise admission opportunities based on your eligibility and merit ranking."
  },
  {
    question: "Is NEET required for B.Pharm or Pharm.D admission?",
    answer: "NEET is not mandatory for B.Pharm admission in Tamil Nadu. Admission is primarily based on +2 marks through TN Selection Committee counselling or management quota. For Pharm.D in Tamil Nadu, NEET is not required; admission is based on +2 marks in Physics, Chemistry, and Biology or Mathematics."
  },
  {
    question: "What documents are required for admission?",
    answer: "Required documents for JKKN Pharmacy College admission include: +2 mark sheet/provisional certificate (self-attested), community certificate (if applicable - SC/ST/MBC/BC/OBC), transfer certificate from previous institution, migration certificate (for learners from other boards), eligibility certificate for learners from other states, conduct certificate, proof for special quotas (differently abled - 3% reservation, sports, NCC, ex-servicemen), Aadhaar card, and 6 recent passport-size photographs. All documents must be submitted in original during final admission."
  },
  {
    question: "Can I get admission after the last date?",
    answer: "Yes, late applications are accepted and considered only if seats remain available. The last date for issuing and receiving application forms is determined by the principal. In the case of SC/ST/MBC/BC candidates, late applications will be considered if reserved seats are unfilled."
  },
  {
    question: "Are scholarships available for pharmacy learners?",
    answer: "Yes, Tamil Nadu government scholarships are available for eligible learners - the Post-Matric Scholarship (SC/ST), the BC/MBC/DNC Community Scholarship, and the First Graduate Scholarship (counselling quota only). Amounts are fixed by the Tamil Nadu Government and revised each year - contact the JKKN scholarship cell on +91 93458 55001 for the rate that applies to you. Learners can apply through the college scholarship cell after admission, and through the National Scholarship Portal."
  },
  {
    question: "How are seats allocated for different categories?",
    answer: "Seat allocation at JKKN Pharmacy College follows the Tamil Nadu reservation in the Selection Committee prospectus: Open Competition 31%, Backward Class 30% (of which 3.5% for BC Muslims), Most Backward Class and Denotified Communities 20%, Scheduled Caste 18% (16% of these seats for Arunthathiyars) and Scheduled Tribe 1%. Seats for special categories, including persons with benchmark disability, are allotted as horizontal reservation. Selection is based on merit within each category using the roster method. TN Selection Committee counselling determines seat allocation based on +2 marks and category rank. Separate registers maintain reserved category applications."
  }
]

const GOVT_NORM = 'As Per Government Norm'

type Programme = { name: string; note?: ReactNode; years: string; seats: string; fee: string; hostelFee?: string; href: string; link: string }

// Same figures as /fee-structure/ (management quota, 2026-27). Change both together.
const PROGRAMMES: Programme[] = [
  { name: 'Pharm.D', years: '6 years', seats: '30 seats', fee: '₹2,75,000', hostelFee: '₹3,25,000', href: '/admissions/pharm.d', link: 'Pharm.D admission' },
  { name: 'Pharm.D (Post Baccalaureate)', years: '3 years', seats: '10 seats', fee: '₹70,000', hostelFee: '₹1,50,000', href: '/admissions/pharm.d', link: 'Pharm.D (PB) admission' },
  { name: 'B.Pharm', years: '4 years', seats: '100 seats', fee: '₹1,40,000', href: '/admissions/b.pharm', link: 'B.Pharm admission' },
  { name: 'B.Pharm (Lateral Entry)', years: '3 years', seats: '10 seats', fee: '₹1,00,000', href: '/b-pharmacy-lateral-entry/', link: 'Lateral entry details' },
  {
    name: 'M.Pharm',
    note: (
      <>
        Pharmaceutics, Pharmacology, Pharmaceutical Chemistry, Pharmaceutical Analysis, Pharmacy Practice,{' '}
        <Link href="/pharmaceutical-regulatory-affairs/" className="text-[#0b6d41] underline underline-offset-2">Pharmaceutical Regulatory Affairs</Link>
      </>
    ),
    years: '2 years', seats: '15 seats each', fee: '₹75,000', href: '/admissions/m.pharm', link: 'M.Pharm admission',
  },
  { name: 'PhD (Pharmaceutical Sciences)', years: '3-5 years (min 3, max 6)', seats: 'As per University', fee: 'As per University', href: '/phd/', link: 'PhD details' },
]

const ELIGIBILITY: { title: string; points: string[]; source?: boolean }[] = [
  { title: 'For B.Pharm', points: [
    'Passed 10+2 or equivalent examination with Physics, Chemistry, and Mathematics/Biology',
    'A pass in these subjects - the PCI regulations and the Tamil Nadu 2026-27 prospectus set no minimum percentage',
    'Admission through TN Selection Committee counselling or management quota based on +2 marks',
  ] },
  { title: 'For B.Pharm (Lateral Entry)', points: [
    'Candidates holding a Diploma in Pharmacy (D.Pharm) from a recognised institution',
    'Registered with State Pharmacy Council',
    'Eligible for direct admission to 2nd year of B.Pharm programme',
  ] },
  { title: 'For Pharm.D', points: [
    'Passed 10+2 with Physics, Chemistry and Biology or Mathematics',
    'A pass in these subjects - no minimum percentage (PCI, Tamil Nadu 2026-27)',
    'For Pharm.D (PB): B.Pharm degree from a recognised university',
  ] },
  { title: 'For M.Pharm', source: true, points: [
    'Passed B.Pharm (4-year degree under 10+2+4 pattern) from a PCI-approved institution',
    'Registered with State Pharmacy Council',
    'Valid GPAT score (preferred) or university entrance exam score',
    'Minimum 55% aggregate in B.Pharm (50% for SC/ST candidates, and for candidates with 5+ years professional experience after B.Pharm)',
  ] },
  { title: 'For PhD (Pharmaceutical Sciences)', points: [
    'M.Pharm degree from a recognised university',
    'Valid GPAT/GATE/NET score or qualifying university entrance examination',
    'Research proposal and interview as per university norms',
  ] },
]

const GUIDELINES = [
  "The admission process is governed by Tamil Nadu Government guidelines and university regulations",
  "An Admission Committee provides guidance and advice throughout the admission process",
  "The committee screens and scrutinizes applications with selection based on merit and roster method",
  "Admission procedures commence after the announcement of 12th standard results",
  "Learners should consult with the concerned branch HOD for programme-specific procedures",
  "Under no circumstances will the admission list be published before the last date for receiving applications",
  "All original documents must be presented upon demand during admission",
  "Grace time may be granted for document submission with the principal's consent",
  "Failure to submit required documents may result in admission cancellation",
]

const DATES: [string, string][] = [
  ["Application Form Release", "Five days before +2 results announcement (2027 date not announced yet)"],
  ["Application Submission Starts", "After announcement of Higher Secondary results"],
  ["Last Date for Application", "To be announced by Principal (Late applications accepted subject to seat availability)"],
  ["TN Selection Committee Counselling", "2027-28 dates are not announced yet. In 2026-27, applications closed on 12.07.2026, the first allotment list came out on 03.09.2026 and the rounds ran into late October"],
  ["Management Quota Counselling", "To be announced (Will be notified via website and SMS)"],
  ["Document Verification", "During counselling (Bring all original documents)"],
  ["Fee Payment Deadline", "Within 7 days of seat allotment (As per counselling schedule)"],
  ["Classes Commencement", "As per the academic calendar"],
]

const DOCUMENTS: [string, string][] = [
  ["Mark Sheets", "Qualifying examination mark sheet/provisional certificate (attested by School Headmaster)"],
  ["Transfer Certificate", "Original TC from the last institution attended"],
  ["Community Certificate", "If applicable (for SC/ST/OBC/MBC candidates)"],
  ["Eligibility Certificate", "For learners from other states/universities"],
  ["Special Quota Proof", "Differently Abled, Sports, NCC, Ex-Servicemen certificates (if applicable)"],
  ["Passport Photos", "Recent passport-size photographs (6 copies)"],
  ["Conduct Certificate", "From the last institution attended"],
  ["Income Certificate", "For scholarship applications (if applicable)"],
]

const SCHOLARSHIPS: { title: string; points: [string, string][] }[] = [
  { title: 'Government Scholarships', points: [
    ['Post-Matric Scholarship (SC/ST)', 'B.Pharm, Pharm.D, M.Pharm'],
    ['BC/MBC/DNC Scholarship', 'B.Pharm (government counselling quota), Pharm.D, M.Pharm'],
    ['First Graduate Scholarship', 'B.Pharm, government counselling quota, for first-generation graduates'],
  ] },
  { title: 'Merit-Based Scholarships', points: [
    ['Top Rank Holders', 'Special scholarships for learners ranking in top 10 in qualifying exams'],
    ['Academic Excellence Award', 'Annual awards for learners with outstanding academic performance'],
    ['GPAT Qualified', 'Fee concession for M.Pharm learners with valid GPAT scores'],
  ] },
  { title: 'Special Category Support', points: [
    ['Differently Abled Learners', 'Special fee concessions and support facilities'],
    ['Sports Quota', 'Scholarships for learners with state/national level sports achievements'],
    ['Ex-Servicemen Ward', 'Fee concessions for children of ex-servicemen'],
    ['NCC/NSS', 'Support for learners with active participation in NCC/NSS'],
  ] },
]

const WRAP = 'mx-auto max-w-[1240px] px-4 md:px-6'
const BAND = 'py-10 lg:py-16'
const H2 = 'text-balance text-[25px] font-bold leading-[1.25] text-[#0b6d41] lg:text-[34px]'
const H3 = 'text-[17px] font-semibold leading-snug text-[#032816]'
const BODY = 'text-[15.5px] leading-[1.6] text-[#46564d] lg:text-base'
const SMALL = 'text-sm leading-relaxed text-[#46564d]'
const CARD = 'rounded-2xl border border-[#d9e7df] bg-white p-4 md:p-5'
const TICK = 'mt-1 h-[18px] w-[18px] shrink-0 text-[#0b6d41]'
const SUMMARY = 'flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-2 text-[15.5px] font-semibold text-[#032816] lg:text-base [&::-webkit-details-marker]:hidden'
const CELL = 'px-5 py-3.5 align-middle max-lg:block max-lg:p-0'

export default function AdmissionProcessPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* BreadcrumbList comes from the layout's BreadcrumbWrapper (visible trail). */}
      <SpeakableWebPageSchema
        name="Pharmacy Admission 2027-28 — JKKN College of Pharmacy"
        description="Step-by-step admission process for B.Pharm, M.Pharm, and Pharm.D programmes at JKKN College of Pharmacy. Application fee Rs 1,000, forms usually open May-June."
        url="https://pharmacy.jkkn.ac.in/admissions/"
        dateModified="2026-12-30"
      />
      <HowToSchema
        name="How to Apply for Admission at JKKN College of Pharmacy"
        description="Step-by-step guide for applying to B.Pharm, M.Pharm, Pharm.D, and PhD programmes at JKKN College of Pharmacy, Komarapalayam, Tamil Nadu."
        steps={admissionSteps}
      />
      <FaqSchema faqs={admissionFaqs} />
      <Header />

      <main className="flex-1">
        <section className="bg-[#0b6d41] pb-9 pt-7 text-white lg:pb-14 lg:pt-11">
          <div className={`${WRAP} lg:grid lg:grid-cols-[1fr_minmax(0,520px)] lg:gap-14`}>
            <div className="lg:pt-8">
              <span className="mb-3.5 inline-block rounded-full bg-white/[.16] px-4 py-1.5 text-[13.5px] font-semibold">ADMISSIONS 2027-28</span>
              <h1 className="text-balance text-[32px] font-bold leading-[1.18] lg:text-[48px]">
                Admission Process <span className="whitespace-nowrap text-[#ffde59]">2027-28</span>
              </h1>
              <p className="speakable-summary mt-3 text-base leading-relaxed lg:text-lg">
                B.Pharm, Pharm.D, M.Pharm and PhD at JKKN College of Pharmacy. One application form covers B.Pharm, Pharm.D and M.Pharm.
              </p>
              <ul className="mt-4 grid gap-2 text-[15.5px] font-medium lg:text-base">
                {['Application fee: ₹1,000', 'B.Pharm, Pharm.D: NEET not needed', 'Forms: 5 days before +2 results'].map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#ffde59]" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div id="enquiry" className="mt-6 lg:mt-0 [&>aside]:my-0 [&>aside]:max-w-none">
              <BlogEnquiryBox sourcePage="admissions-top" />
            </div>
          </div>
        </section>

        <section id="fees" className={`bg-[#f1f8f4] ${BAND}`}>
          <div className={WRAP}>
            <h2 className={H2}>Programmes Offered and Fee Structure 2026-27</h2>
            <div className="mt-4 overflow-hidden rounded-2xl border border-[#d9e7df] bg-white lg:mt-5">
              {/* One table. Under lg each row is a card: name + years + seats on the left, fee on the right. */}
              <table className="w-full border-collapse text-left text-[15.5px] text-[#46564d] max-lg:block">
                <thead className="bg-[#dff1e7] text-[15px] text-[#064a2a] max-lg:sr-only">
                  <tr>
                    {['Programme', 'Duration', 'Seats', 'Government quota', 'Management quota, a year', 'Details'].map((t) => (
                      <th key={t} scope="col" className="px-5 py-3 font-semibold">{t}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="max-lg:block">
                  {PROGRAMMES.map((p) => (
                    <tr key={p.name} className="border-t border-[#d9e7df] first:border-t-0 max-lg:relative max-lg:block max-lg:px-4 max-lg:pb-1.5 max-lg:pt-3.5 lg:first:border-t">
                      <th scope="row" className={`${CELL} max-lg:pr-[124px] lg:w-[31%]`}>
                        <span className={`block ${H3}`}>{p.name}</span>
                        {p.note && <span className="mt-1 block text-sm font-normal leading-relaxed">{p.note}</span>}
                      </th>
                      <td className={`${CELL} max-lg:!inline max-lg:text-sm max-lg:after:content-[',_']`}>{p.years}</td>
                      <td className={`${CELL} max-lg:!inline max-lg:text-sm`}>{p.seats}</td>
                      <td className={`${CELL} max-lg:pr-[124px] max-lg:text-sm`}><span className="lg:hidden">Government quota: </span>{GOVT_NORM}</td>
                      <td className={`${CELL} max-lg:absolute max-lg:right-4 max-lg:top-3.5 max-lg:max-w-[116px] max-lg:text-right`}>
                        <span className="block text-[17px] font-bold leading-snug text-[#0b6d41]">{p.fee}</span>
                        {p.hostelFee && <span className="block text-sm">Day scholar</span>}
                        {p.hostelFee && <span className="mt-1 block text-[15px] font-semibold text-[#032816]">{p.hostelFee}</span>}
                        {p.hostelFee && <span className="block text-sm">With hostel</span>}
                      </td>
                      <td className={`${CELL} lg:whitespace-nowrap`}>
                        <Link href={p.href} className="inline-flex min-h-[44px] items-center font-semibold text-[#0b6d41] underline underline-offset-2">{p.link}</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={`mt-3 ${SMALL}`}>
              Fee shown is management quota, 2026-27, a year. The Pharm.D and Pharm.D (PB) &quot;With hostel&quot; amounts include hostel; for every other programme hostel is extra. Mess, exam fees, transport, caution deposit and other charges are additional. Application form: ₹1,000 for all candidates (concessions apply for SC/ST with community certificate). Fees are subject to revision as per university/government directives. {NEXT_YEAR_FEE_NOTE}
            </p>
          </div>
        </section>

        <section id="eligibility" className={BAND}>
          <div className={WRAP}>
            <h2 className={H2}>Eligibility Criteria</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2 lg:mt-5 lg:grid-cols-6 lg:gap-4">
              {ELIGIBILITY.map((e, i) => (
                <div key={e.title} className={`${CARD} ${i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'} ${i === 4 ? 'md:max-lg:col-span-2' : ''}`}>
                  <h3 className={H3}>{e.title}</h3>
                  <ul className={`mt-2 grid gap-2 ${BODY}`}>
                    {e.points.map((t) => (
                      <li key={t} className="flex gap-2.5"><Check aria-hidden="true" className={TICK} /><span>{t}</span></li>
                    ))}
                  </ul>
                  {e.source && <PciMPharmSource className="mt-3 !text-sm" />}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className={`bg-[#f1f8f4] ${BAND}`}>
          <div className={WRAP}>
            <h2 className={H2}>Step-by-Step Admission Process</h2>
            <ol className="mt-4 grid gap-3 md:grid-cols-2 lg:mt-5 lg:grid-cols-3 lg:gap-4">
              {admissionSteps.map((s, i) => (
                <li key={s.name} className={`${CARD} flex gap-3.5`}>
                  <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0b6d41] font-bold text-white">{i + 1}</span>
                  <div>
                    <h3 className={H3}>{s.name}</h3>
                    <p className={`mt-1 ${BODY}`}>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <details className="group mt-4 border-b border-[#d9e7df]">
              <summary className={SUMMARY}>
                <h3 className="text-[15.5px] font-semibold lg:text-base">Important Process Guidelines</h3>
                <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-[#0b6d41] transition-transform group-open:rotate-180" />
              </summary>
              <ul className={`grid gap-2 pb-4 ${BODY}`}>
                {GUIDELINES.map((t) => (
                  <li key={t} className="flex gap-2.5"><Check aria-hidden="true" className={TICK} /><span>{t}</span></li>
                ))}
              </ul>
            </details>
          </div>
        </section>

        <section id="dates" className={BAND}>
          <div className={`${WRAP} grid gap-6 lg:grid-cols-2 lg:gap-16`}>
            <div>
              <h2 className={H2}>Important Dates 2027-28</h2>
              <dl className="mt-2">
                {DATES.map(([t, d]) => (
                  <div key={t} className="border-t border-[#d9e7df] py-3 first:border-t-0">
                    <dt className={H3}>{t}</dt>
                    <dd className={BODY}>{d}</dd>
                  </div>
                ))}
              </dl>
              <p className={`mt-2 ${SMALL}`}>Exact dates will be announced through advertisements in leading newspapers, college website, and SMS notifications to registered applicants. Please check the website regularly for updates.</p>
            </div>
            <Image
              src="/images/Pharmacy photos/IMG_6912.webp"
              alt="Pharmacy learners at work in a laboratory at JKKN College of Pharmacy, Komarapalayam"
              width={3472}
              height={1952}
              sizes="(min-width: 1024px) 580px, 100vw"
              className="h-[220px] w-full rounded-[18px] object-cover md:h-[340px] lg:h-[440px]"
            />
          </div>
        </section>

        <section id="documents" className={`bg-[#f1f8f4] ${BAND}`}>
          <div className={WRAP}>
            <h2 className={H2}>Required Documents Checklist</h2>
            <p className={`mt-3 max-w-[860px] ${BODY}`}>
              Photocopies of the following documents must be submitted along with the completed application. Original documents should be presented during admission for verification:
            </p>
            <ul className="mt-4 grid gap-x-7 gap-y-3 md:grid-cols-2 lg:grid-cols-4 lg:gap-y-5">
              {DOCUMENTS.map(([t, d]) => (
                <li key={t} className="flex gap-2.5">
                  <Check aria-hidden="true" className={TICK} />
                  <div className={BODY}><strong className="block font-semibold text-[#032816]">{t}</strong>{d}</div>
                </li>
              ))}
            </ul>
            <p className={`mt-4 ${SMALL}`}>All documents should be presented upon demand during admission. If any document is not readily available, grace time may be granted with the principal&apos;s consent. Failure to submit required documents may result in admission cancellation.</p>
          </div>
        </section>

        <section id="scholarships" className={BAND}>
          <div className={WRAP}>
            <h2 className={H2}>Scholarships &amp; Financial Assistance</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2 lg:mt-5 lg:grid-cols-3 lg:gap-4">
              {SCHOLARSHIPS.map((s, i) => (
                <div key={s.title} className={`${CARD} ${i === 2 ? 'md:max-lg:col-span-2' : ''}`}>
                  <h3 className={H3}>{s.title}</h3>
                  <ul className={`mt-2 grid gap-2 ${BODY}`}>
                    {s.points.map(([t, d]) => (
                      <li key={t} className="flex gap-2.5">
                        <Check aria-hidden="true" className={TICK} />
                        <span><strong className="font-semibold text-[#032816]">{t}:</strong> {d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className={`mt-4 max-w-[980px] ${BODY}`}>
              Government scholarship amounts are fixed by the Tamil Nadu Government and revised each year - contact the JKKN scholarship cell on{' '}
              <a href="tel:+919345855001" className="font-semibold text-[#0b6d41] underline underline-offset-2">+91 93458 55001</a> for the rate that applies to you.
            </p>
            <h3 className={`mt-4 ${H3}`}>How to Apply for Scholarships</h3>
            <p className={`mt-1 max-w-[980px] ${BODY}`}>Learners can apply for scholarships after admission through the college office. Required documents include income certificate, community certificate, and academic certificates. Applications for government scholarships are processed through the National Scholarship Portal (NSP). For merit-based and institutional scholarships, learners should contact the scholarship cell at the college.</p>
          </div>
        </section>

        <section id="faq" className={`bg-[#f1f8f4] ${BAND}`}>
          <div className={`${WRAP} lg:grid lg:grid-cols-[340px_1fr] lg:gap-16`}>
            <h2 className={H2}>Frequently Asked Questions</h2>
            <div className="mt-2 lg:mt-0">
              {admissionFaqs.map((f) => (
                <details key={f.question} className="group border-b border-[#d9e7df]">
                  <summary className={SUMMARY}>
                    {f.question}
                    <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-[#0b6d41] transition-transform group-open:rotate-180" />
                  </summary>
                  <p className={`pb-4 ${BODY}`}>{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={BAND}>
          <div className={`${WRAP} grid gap-8 lg:grid-cols-2 lg:gap-16`}>
            <div>
              <h2 className={H2}>Admission <span className="whitespace-nowrap">2027-28</span> Overview</h2>
              <p className={`mt-3 ${BODY}`}>JKKN College of Pharmacy, a PCI-approved and NAAC A grade institution since 1985, invites applications for admission to various undergraduate and postgraduate pharmacy programmes for the academic year 2027-28. The admission process is governed by the guidelines of the Tamil Nadu Government and ensures transparency, merit-based selection, and equal opportunity for all candidates.</p>
              <p className={`mt-3 ${BODY}`}>The college offers comprehensive pharmacy education with modern infrastructure, experienced senior learners, extensive research facilities, and excellent placement opportunities. With 41 years of excellence in pharmaceutical education since 1985, JKKN has established itself as one of the recognized pharmacy institutions in South India.</p>
            </div>
            <div>
              <h2 className={H2}>International &amp; NRI Admissions</h2>
              <p className={`mt-3 ${BODY}`}>JKKN College of Pharmacy welcomes applications from international learners and NRIs who aspire to pursue their higher education in India. The college ensures a seamless and transparent admission process with dedicated support for overseas applicants. International learners should contact the admission office for specific requirements regarding visa documentation, equivalence certificates, and fee structure.</p>
            </div>
          </div>

          <div className={`${WRAP} mt-9 lg:mt-14`}>
            <div className="grid gap-6 rounded-[20px] bg-[#0b6d41] px-5 py-7 text-white md:px-8 lg:grid-cols-[1fr_auto] lg:items-center lg:px-11 lg:py-10">
              <div>
                <h2 className="text-balance text-[25px] font-bold leading-[1.25] lg:text-[34px]">Contact for Admission Queries</h2>
                <ul className="mt-3 grid gap-1 text-[15.5px] lg:text-base">
                  <li className="flex flex-wrap items-center gap-x-2.5">
                    <Phone aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-[#ffde59]" />
                    <a href="tel:+919345855001" className="inline-flex min-h-[44px] items-center font-semibold underline underline-offset-2">+91 93458 55001</a>
                    <span>Mon-Sat: 9:00 AM - 5:30 PM</span>
                  </li>
                  <li className="flex flex-wrap items-center gap-x-2.5">
                    <Mail aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-[#ffde59]" />
                    <a href="mailto:admissions@jkkn.ac.in" className="inline-flex min-h-[44px] items-center font-semibold underline underline-offset-2">admissions@jkkn.ac.in</a>
                    <span>Response within 24 hours</span>
                  </li>
                  <li className="flex flex-wrap items-center gap-x-2.5">
                    <MessageCircle aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-[#ffde59]" />
                    <a href="https://wa.me/919345855001" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center font-semibold underline underline-offset-2">WhatsApp</a>
                    <span>Quick responses via chat</span>
                  </li>
                  <li className="flex gap-2.5 pt-2">
                    <MapPin aria-hidden="true" className="mt-1 h-[18px] w-[18px] shrink-0 text-[#ffde59]" />
                    <span>JKKN College of Pharmacy, Natarajapuram, NH-544, Salem To Coimbatore National Highway, Komarapalayam, Namakkal District, Tamil Nadu - 638183</span>
                  </li>
                </ul>
              </div>
              <div className="grid gap-3 lg:w-[390px]">
                <EnquiryButton
                  sourcePage="admissions"
                  fallbackHref="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=pharmacy.jkkn.ac.in&utm_campaign=admissions"
                  fallbackLabel="Start Your Application"
                  className="flex min-h-[52px] items-center justify-center rounded-xl bg-[#ffde59] px-5 text-center font-bold text-[#032816] hover:bg-[#e6c64d]"
                >
                  Get Pharmacy Fee &amp; Admission Details
                </EnquiryButton>
                <a href="/pdf/brochure.pdf" download className="flex min-h-[48px] items-center justify-center rounded-xl border border-white px-5 text-center font-semibold hover:bg-white/10">Download Prospectus</a>
                <BrochureWhatsAppLink label="Get Prospectus on WhatsApp" className="flex min-h-[48px] items-center justify-center rounded-xl border border-white px-5 text-center font-semibold hover:bg-white/10" />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
