'use client'

import EnquirySection from '@/components/lead/EnquirySection'
import { useState } from 'react'
import Header from '@/components/Header'
import { FaqSchema, BreadcrumbListSchema } from '@/components/SchemaOrg'
import { ChevronDown } from 'lucide-react'

type Faq = { question: string; answer: string }

const categories: { id: string; label: string; faqs: Faq[] }[] = [
  {
    id: 'general',
    label: 'General',
    faqs: [
      {
        question: 'What pharmacy courses are offered at JKKN Pharmacy College?',
        answer: 'JKKN College of Pharmacy offers B.Pharm (4 years), M.Pharm (2 years) with six specialisations including Pharmaceutics, Pharmacology, Pharmaceutical Chemistry, Pharmaceutical Analysis, Pharmacy Practice, and Pharmaceutical Regulatory Affairs, Pharm.D (6 years), and Ph.D in Pharmaceutical Sciences.',
      },
      {
        question: 'Is JKKN Pharmacy College PCI approved?',
        answer: 'JKKN College of Pharmacy is approved by the Pharmacy Council of India (PCI) and accredited by NAAC with A Grade. The college is affiliated with The Tamil Nadu Dr. M.G.R. Medical University for B.Pharm, M.Pharm, and Pharm.D programmes.',
      },
      {
        question: 'Is JKKN Pharmacy College NAAC accredited?',
        answer: 'Yes, JKKN College of Pharmacy is accredited by NAAC with A Grade. The college is also approved by the Pharmacy Council of India (PCI) and affiliated to The Tamil Nadu Dr. M.G.R. Medical University. These accreditations ensure quality education standards and national recognition of degrees.',
      },
      {
        question: 'Where is JKKN College of Pharmacy located?',
        answer: 'JKKN College of Pharmacy is located at Natarajapuram, NH-544 (Salem-Coimbatore National Highway), Komarapalayam, Namakkal District, Tamil Nadu 638183. The campus is on NH-544 about 18 km from Erode Bus Stand, 26 km from Tiruchengode, 57 km from Salem bus stand and 65 km from Namakkal town.',
      },
      {
        question: 'Is JKKN among the best pharmacy colleges in Tamil Nadu?',
        answer: 'JKKN College of Pharmacy is accredited NAAC A Grade, approved by the Pharmacy Council of India, affiliated to The Tamil Nadu Dr. M.G.R. Medical University and has taught pharmacy since 1985. It is a participating institution in the NIRF Pharmacy framework, and in 2024-25 it placed 97 of 124 placement-seeking graduates (78%, NIRF 2026 submission). No body awards a “best college” title - compare each college’s published approval, accreditation, intake and placement figures before you decide. JKKN offers B.Pharm, M.Pharm with six specialisations, Pharm.D and Ph.D programmes.',
      },
      {
        question: 'Is hostel accommodation available?',
        answer: 'JKKN College of Pharmacy provides separate hostel facilities for men and women on the Komarapalayam campus. Hostels include furnished rooms, 24/7 security, mess facilities, Wi-Fi, recreation areas, and medical facilities. Hostel and mess are billed separately from tuition: room ₹27,500 to ₹72,500 a year by room type, mess ₹42,500 or ₹62,500 a year.',
      },
    ],
  },
  {
    id: 'admissions',
    label: 'Admissions',
    faqs: [
      {
        question: 'What is the admission process for B.Pharm/Pharm.D?',
        answer: 'B.Pharm and Pharm.D admission at JKKN College of Pharmacy requires +2 with Physics, Chemistry, and Biology or Mathematics - a pass is enough: the PCI regulations and the Tamil Nadu 2026-27 prospectus set no minimum percentage. Admission is through TN Selection Committee counselling or management quota. Applications open May-June annually.',
      },
      {
        question: 'When do admissions open for JKKN Pharmacy College?',
        answer: 'Admissions for JKKN College of Pharmacy typically open after the announcement of 12th standard results (usually May-June). Application forms are issued five days before the Higher Secondary Examination results in Tamil Nadu. Government-quota counselling dates are set by the TN Selection Committee: 2027-28 is not announced yet, and in 2026-27 the first B.Pharm allotment list came out on 03.09.2026. Exact dates for B.Pharm, M.Pharm, Pharm.D, and PhD programmes are announced through advertisements in leading newspapers, the official website pharmacy.jkkn.ac.in, and social media channels.',
      },
      {
        question: 'What is the application fee for pharmacy programmes?',
        answer: 'The application form costs ₹1,000 for all candidates across all programmes (B.Pharm, M.Pharm, Pharm.D, PhD) at JKKN College of Pharmacy. Fee concessions apply for SC/ST candidates upon producing a photocopy of their community certificate. Payment can be made online through net banking, debit/credit card, or UPI. The fee is non-refundable. Candidates should retain the payment receipt for admission counselling.',
      },
      {
        question: 'Can I apply for multiple programmes with one application?',
        answer: 'Yes, a single application form at JKKN College of Pharmacy is issued with options for various courses. You can indicate your preferences for B.Pharm, B.Pharm (Lateral Entry), M.Pharm specialisations (Pharmaceutics, Pharmacology, Pharmaceutical Chemistry, Pharmaceutical Analysis, Pharmacy Practice), and Pharm.D programmes in the same application. This allows you to maximise admission opportunities based on your eligibility and merit ranking.',
      },
      {
        question: 'Is NEET required for B.Pharm or Pharm.D admission?',
        answer: 'NEET is not mandatory for B.Pharm admission in Tamil Nadu. Admission is primarily based on +2 marks through TN Selection Committee counselling or management quota. For Pharm.D in Tamil Nadu, NEET is not required; admission is based on +2 marks in Physics, Chemistry, and Biology or Mathematics.',
      },
      {
        question: 'Does JKKN College of Pharmacy offer D.Pharm?',
        answer: 'No. JKKN College of Pharmacy offers B.Pharm, B.Pharm (Lateral Entry), Pharm.D, Pharm.D (Post Baccalaureate), M.Pharm in six specialisations and Ph.D. Students who already hold a D.Pharm can join B.Pharm through lateral entry.',
      },
      {
        question: 'What documents are required for admission?',
        answer: 'Required documents for JKKN Pharmacy College admission include: +2 mark sheet/provisional certificate (self-attested), community certificate (if applicable - SC/ST/MBC/BC/OBC), transfer certificate from previous institution, migration certificate (for learners from other boards), eligibility certificate for learners from other states, conduct certificate, proof for special quotas (differently abled - 3% reservation, sports, NCC, ex-servicemen), Aadhaar card, and 6 recent passport-size photographs. All documents must be submitted in original during final admission.',
      },
      {
        question: 'Can I get admission after the last date?',
        answer: 'Yes, late applications are accepted and considered only if seats remain available. The last date for issuing and receiving application forms is determined by the principal. In the case of SC/ST/MBC/BC candidates, late applications will be considered if reserved seats are unfilled.',
      },
      {
        question: 'Are scholarships available for pharmacy learners?',
        answer: 'Yes, Tamil Nadu government scholarships are available for eligible learners - the Post-Matric Scholarship (SC/ST), the BC/MBC/DNC Community Scholarship, and the First Graduate Scholarship (counselling quota only). Amounts are fixed by the Tamil Nadu Government and revised each year - contact the JKKN scholarship cell on +91 93458 55001 for the rate that applies to you. Learners can apply through the college scholarship cell after admission, and through the National Scholarship Portal.',
      },
      {
        question: 'How are seats allocated for different categories?',
        answer: 'Seat allocation at JKKN Pharmacy College follows the Tamil Nadu reservation in the Selection Committee prospectus: Open Competition 31%, Backward Class 30% (of which 3.5% for BC Muslims), Most Backward Class and Denotified Communities 20%, Scheduled Caste 18% (16% of these seats for Arunthathiyars) and Scheduled Tribe 1%. Seats for special categories, including persons with benchmark disability, are allotted as horizontal reservation. Selection is based on merit within each category using the roster method. TN Selection Committee counselling determines seat allocation based on +2 marks and category rank. Separate registers maintain reserved category applications.',
      },
      {
        question: 'What is the fee structure for B.Pharm at JKKN Pharmacy College?',
        answer: 'B.Pharm fee at JKKN College of Pharmacy is As Per Government Norm for government quota seats and management quota rates for management seats. The published fee is tuition only. Hostel, mess, transport, examination and caution-deposit charges are additional. Scholarships are available for merit learners and economically weaker sections. Contact the admission office at +91 9345855001 for the latest fee details.',
      },
    ],
  },
  {
    id: 'bpharm',
    label: 'B.Pharm',
    faqs: [
      {
        question: 'Is NEET required for B.Pharm admission?',
        answer: 'NEET is not required for B.Pharm admission in Tamil Nadu. Admission here is on +2 marks through Tamil Nadu Selection Committee counselling for government-quota seats, or through management-quota counselling. A few other states run their own entrance exams (MHT-CET, KCET, EAMCET) for pharmacy admission.',
      },
      {
        question: 'What is the difference between B.Pharm and Pharm.D?',
        answer: 'B.Pharm is a 4-year undergraduate degree focused on pharmaceutical sciences, drug formulation, and industry-oriented skills. Pharm.D is a 6-year professional doctorate with clinical pharmacy focus and hospital rotations. B.Pharm suits those interested in pharmaceutical industry, R&D, or pursuing M.Pharm. Pharm.D suits those aiming for clinical pharmacy careers in hospitals or international practice. B.Pharm has broader scope with 100 seats vs Pharm.D\'s 30 seats at JKKN.',
      },
      {
        question: 'What is the salary after B.Pharm?',
        answer: 'Entry-level B.Pharm graduates earn ₹3-6 lakhs per annum depending on job role and employer. Hospital pharmacists earn ₹3.5-5 lakhs, medical representatives earn ₹3-6 lakhs, drug inspectors earn ₹4-7 lakhs, and research scientists earn ₹4-8 lakhs annually. Salaries increase significantly with experience and specialisation.',
      },
      {
        question: 'Is B.Pharm a good career option?',
        answer: 'Yes, B.Pharm offers excellent career prospects with diverse opportunities in pharmaceutical industry, healthcare, research, regulatory affairs, and entrepreneurship. India\'s pharmaceutical sector is growing rapidly, creating consistent demand for qualified pharmacists. The profession offers job stability, good salary growth, and opportunities for higher studies and specialisation.',
      },
      {
        question: 'Can I open my own pharmacy after B.Pharm?',
        answer: 'Yes, B.Pharm graduates registered with the State Pharmacy Council can open and operate retail pharmacies. You need to obtain a drug license from the State Drug Control Department, register your pharmacy business, and comply with regulatory requirements. Many graduates successfully run their own pharmacy chains.',
      },
      {
        question: 'What are the subjects in B.Pharm?',
        answer: 'B.Pharm learning framework covers: Year 1 — Remedial Biology/Maths, Pharmaceutical Analysis, Inorganic Chemistry, Anatomy & Physiology; Year 2 — Pharmaceutical Organic Chemistry, Pharmacognosy, Physical Pharmaceutics, Pharmacology; Year 3 — Medicinal Chemistry, Pharmacology II, Pharmaceutical Microbiology, Industrial Pharmacy; Year 4 — Industrial Pharmacy II, Pharmaceutical Regulatory Science, Pharmacy Practice, Novel Drug Delivery System. Lab practicals and industrial internship are mandatory components.',
      },
      {
        question: 'Is B.Pharm difficult to study?',
        answer: 'B.Pharm requires dedicated study as it combines chemistry, biology, and mathematics. The course includes extensive laboratory work, practical training, and industrial internships. Learners with strong fundamentals in PCM/B at 10+2 level and consistent study habits generally perform well. The learning framework becomes progressively specialised in later years.',
      },
      {
        question: 'Can I do M.Pharm after B.Pharm?',
        answer: 'Yes, B.Pharm graduates can pursue M.Pharm (Master of Pharmacy) through entrance exams like GPAT (Graduate Pharmacy Aptitude Test), university-specific exams, or management quota. At JKKN, M.Pharm is offered in six specialisations: Pharmaceutics, Pharmacology, Pharmaceutical Chemistry, Pharmaceutical Analysis, Pharmacy Practice and Pharmaceutical Regulatory Affairs.',
      },
      {
        question: 'What is the scope of B.Pharm in government sector?',
        answer: 'B.Pharm graduates can join government sector as Drug Inspectors, Pharmaceutical Analysts, Research Scientists in CSIR/ICMR laboratories, Pharmacists in government hospitals, Drug Control Officers, and in defense organisations like DRDO. These positions are filled through competitive exams like SSC, UPSC, or state public service commissions.',
      },
    ],
  },
  {
    id: 'mpharm-pharmd',
    label: 'M.Pharm & Pharm.D',
    faqs: [
      {
        question: 'What M.Pharm specialisations are available?',
        answer: 'JKKN College of Pharmacy offers 2-year M.Pharm in six specialisations: Pharmaceutics, Pharmaceutical Analysis, Pharmacology, Pharmaceutical Chemistry, Pharmacy Practice, and Pharmaceutical Regulatory Affairs. Each has 15 seats, for a total intake of 90. Eligibility requires B.Pharm with 55% marks (50% SC/ST) and GPAT score (preferred).',
      },
      {
        question: 'What is Pharm.D course?',
        answer: 'Pharm.D (Doctor of Pharmacy) is a 6-year professional doctorate (5 years academic + 1 year clinical clerkship) focusing on clinical pharmacy and patient care. Two pathways: Pharm.D after 12th standard and Pharm.D (PB) — 3 years after B.Pharm. Learning framework covers pharmacotherapy, clinical pharmacokinetics, patient counselling, and hospital rotations. Graduates work as clinical pharmacists in hospitals providing medication reviews, patient education, and drug therapy management.',
      },
      {
        question: 'Does JKKN offer Pharm.D programme?',
        answer: 'JKKN College of Pharmacy offers PCI-approved Pharm.D (Doctor of Pharmacy), a 6-year programme with 5 years of academics and 1 year of clinical internship. The programme has 30 seats and focuses on clinical pharmacy and patient care. Graduates work in hospitals or pursue US licensure.',
      },
      {
        question: 'What is the difference between Pharm.D and Pharm.D (PB)?',
        answer: 'Pharm.D is 6 years after 12th (5 years academic + 1 year clerkship); in Tamil Nadu, government-quota seats are allotted on +2 marks, not NEET. Pharm.D (PB) is 3 years after B.Pharm (2 years academic + 1 year clerkship). Both lead to the same clinical pharmacist qualification with equivalent career opportunities, salary ranges, and eligibility for residency programmes. Choose Pharm.D for a clinical career from 12th; choose Pharm.D (PB) if you already hold B.Pharm.',
      },
      {
        question: 'What is the salary after Pharm.D?',
        answer: 'Pharm.D salaries vary by hospital type. Government hospitals: ₹25,000-40,000/month. Corporate hospitals (Apollo, Fortis, Max): ₹30,000-60,000/month. After residency: ₹45,000-80,000/month. Experience progression: 0-2 years ₹25-40K, 5-10 years ₹60-90K, 10+ years ₹80K-1.5L/month. International: USA clinical pharmacist $80,000-120,000/year, Middle East ₹80K-1.5L/month tax-free.',
      },
      {
        question: 'What is the scope of Pharm.D in India?',
        answer: 'Pharm.D scope in India is growing with corporate hospitals (Apollo, Fortis, Max, Manipal) establishing clinical pharmacy departments. Estimated 5,000-8,000 clinical pharmacist positions nationally, growing 15-20% annually. PCI-approved since 2008, graduates can use the \'Dr.\' prefix. Best prospects in corporate hospital chains, specialty hospitals (cancer/cardiac), medical college hospitals, and clinical research organisations.',
      },
      {
        question: 'Should I do Pharm.D (PB) after B.Pharm or M.Pharm?',
        answer: 'Choose Pharm.D (PB) for patient-facing clinical careers in hospitals, direct patient care, and clinical specialisation through residency programmes. Choose M.Pharm for pharmaceutical R&D, industry technical roles, academic careers, or laboratory-based research. Both represent 7-year total investments (4 years B.Pharm + 3 years). Career outcomes differ: clinical pharmacist ₹25-60K starting vs research scientist ₹30-50K starting, with different growth paths.',
      },
    ],
  },
  {
    id: 'phd',
    label: 'Ph.D',
    faqs: [
      {
        question: 'What is Ph.D in Pharmacy?',
        answer: 'Ph.D (Doctor of Philosophy) in Pharmacy is a 3-5 year doctoral research programme that trains candidates to become independent researchers and scholars in pharmaceutical sciences. The programme involves original research contributing new knowledge to drug discovery, novel drug delivery systems (NDDS), pharmacology, pharmaceutical chemistry, and pharmacognosy. Doctoral candidates work under expert supervisors to conduct experiments, analyse data, publish research papers, and defend their thesis. Graduates pursue careers as professors in pharmacy colleges, scientists in pharmaceutical R&D, research heads in industry, and policy advisors in regulatory bodies.',
      },
      {
        question: 'What are the eligibility criteria for Ph.D in Pharmacy?',
        answer: 'Ph.D in Pharmacy eligibility includes: (1) M.Pharm from PCI-approved institution with minimum 55% marks (50% for reserved categories), OR (2) M.Sc in relevant subject (Pharmacology, Biochemistry, Microbiology, Biotechnology) with 55% marks, OR (3) MBBS/MD with pharmacy research interest. Additionally, candidates must qualify GPAT/CSIR-NET/UGC-NET/GATE or clear university entrance test. GPAT/NET qualified candidates receive fellowship of ₹31,000-42,000/month.',
      },
      {
        question: 'What is the duration of Ph.D in Pharmacy?',
        answer: 'Ph.D in Pharmacy duration is minimum 3 years and maximum 6 years (extendable to 7 years in exceptional cases with approval). Most candidates complete in 3-4 years. First year involves coursework covering research methodology, advanced subjects, literature review, and proposal development. Years 2-4 focus on original research, laboratory experimentation, data collection, analysis, and thesis writing.',
      },
      {
        question: 'What is the fellowship/stipend during Ph.D in Pharmacy?',
        answer: 'Ph.D fellowship in Pharmacy varies by qualification: CSIR-NET/UGC-NET JRF: ₹37,000/month (first 2 years as JRF) + ₹42,000/month (after 2 years as SRF) + HRA; GPAT Qualified: ₹31,000/month (GPAT fellowship); GATE Qualified: ₹31,000/month (MHRD fellowship); ICMR JRF: ₹37,000/month + HRA; DBT JRF: ₹37,000/month + HRA; University Fellowship: ₹15,000-25,000/month.',
      },
      {
        question: 'Can I do Ph.D in Pharmacy after B.Pharm directly?',
        answer: 'Direct Ph.D after B.Pharm is available through Integrated Ph.D programmes at select top institutions like NIPER, IISc Bangalore, and some IITs. Regular Ph.D mandatorily requires M.Pharm/M.Sc qualification. Integrated Ph.D duration is 5-6 years combining M.Pharm coursework with doctoral research. Eligibility: B.Pharm with 60%+ marks and valid GPAT/GATE score.',
      },
      {
        question: 'What are the career opportunities after Ph.D in Pharmacy?',
        answer: 'Ph.D Pharmacy career opportunities include: (1) Academic: Assistant/Associate/Full Professor (₹80,000-2,00,000/month), Dean, Principal; (2) Industry R&D: Senior Scientist (₹1-2 lakhs/month), R&D Director (₹3-5 lakhs/month); (3) Government: Scientist at CSIR/ICMR/DRDO (₹70,000-1,50,000/month), Drug Controller; (4) Regulatory: Consultant, Regulatory Affairs Director; (5) Entrepreneurship: Biotech startup founder, CRO establishment; (6) International: Postdoctoral researcher abroad ($50,000-80,000/year).',
      },
      {
        question: 'Is GPAT mandatory for Ph.D in Pharmacy?',
        answer: 'GPAT is not universally mandatory for Ph.D admission but is highly recommended. GPAT Qualified candidates receive direct fellowship eligibility (₹31,000/month) at recognised institutions. NET/GATE Qualified candidates receive higher fellowship (₹37,000-42,000/month) and priority admission. Without GPAT/NET, candidates can apply through university entrance tests — admission is possible but government fellowship is not available.',
      },
    ],
  },
  {
    id: 'placements',
    label: 'Placements',
    faqs: [
      {
        question: 'What is the placement record at JKKN Pharmacy College?',
        answer: 'JKKN Pharmacy College placed 78% of its 2024-25 graduates who sought placement - 97 of 124, as filed in the NIRF 2026 submission. Median salary of placed graduates: Rs 4,40,000 for B.Pharm, Rs 6,75,000 for M.Pharm and Rs 4,42,000 for Pharm.D.',
      },
      {
        question: 'What is the placement rate at JKKN College of Pharmacy?',
        answer: 'In 2024-25, 78% of JKKN College of Pharmacy graduates who sought placement were placed - 97 of 124 across B.Pharm, M.Pharm, Pharm.D and Pharm.D (Post Baccalaureate), per the NIRF 2026 submission. Counting every graduate, including the 31 who went on to higher studies, the figure is 62.6% (97 of 155).',
      },
      {
        question: 'What is the median salary of placed JKKN pharmacy graduates?',
        answer: 'The NIRF 2026 submission (academic year 2024-25) records the median salary of placed graduates as Rs 4,40,000 for B.Pharm, Rs 6,75,000 for M.Pharm, Rs 4,42,000 for Pharm.D and Rs 4,30,000 for Pharm.D (Post Baccalaureate). The college does not publish a highest or average package because no filed document records one.',
      },
      {
        question: 'Which companies recruit from JKKN College of Pharmacy?',
        answer: 'The Training & Placement Cell brings pharmaceutical manufacturers, hospital and retail pharmacy chains, and clinical research organisations to campus. Recruiter names are published only from the placement cell\'s own offer-letter record; the NIRF 2026 submission reports placement counts and median salaries, not company names.',
      },
      {
        question: 'What career opportunities are available after pharmacy?',
        answer: 'Pharmacy graduates pursue careers in pharmaceutical manufacturing, quality control, research and development, clinical research, hospital pharmacy, drug regulatory affairs, pharmacovigilance, and pharmaceutical marketing. Higher studies include M.Pharm, Pharm.D, or Ph.D. The median salary of JKKN\'s placed graduates in 2024-25 was Rs 4,40,000 for B.Pharm and Rs 6,75,000 for M.Pharm (NIRF 2026 submission).',
      },
      {
        question: 'What placement training does JKKN Pharmacy College provide?',
        answer: 'JKKN provides comprehensive placement training including aptitude and reasoning skills, soft skills and communication development, mock interviews and group discussions, resume building and LinkedIn profile optimisation, industry-specific technical training, pharmaceutical industry awareness workshops, and personality development programmes.',
      },
      {
        question: 'Are there internship opportunities at JKKN College of Pharmacy?',
        answer: 'Yes, JKKN facilitates internship opportunities with pharmaceutical companies, hospitals, and research institutions. B.Pharm learners complete a mandatory 6-month industrial internship, while Pharm.D learners undergo clinical rotations in hospitals, providing hands-on industry experience before graduation.',
      },
    ],
  },
]

const allFaqs = categories.flatMap((c) => c.faqs)

export default function FaqPage() {
  const [activeCategory, setActiveCategory] = useState('general')
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setExpandedFAQ(expandedFAQ === index ? null : index)
  }

  const handleCategoryChange = (id: string) => {
    setActiveCategory(id)
    setExpandedFAQ(null)
  }

  const currentCategory = categories.find((c) => c.id === activeCategory)!

  return (
    <div className="min-h-screen bg-[#FBFBEE]">
      <FaqSchema faqs={allFaqs} />
      <BreadcrumbListSchema
        items={[
          { name: 'Home', url: 'https://pharmacy.jkkn.ac.in/' },
          { name: 'FAQ', url: 'https://pharmacy.jkkn.ac.in/faq/' },
        ]}
      />
      <Header />

      {/* Hero */}
      <section className="bg-[#0b6d41] pt-24 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#ffde59] text-xs sm:text-sm font-semibold uppercase tracking-widest mb-3">
            Help Centre
          </p>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-[#d4f1e4] text-sm sm:text-base max-w-2xl mx-auto">
            Answers to common questions about admissions, programmes, placements, and campus life at JKKN College of Pharmacy.
          </p>
        </div>
      </section>

      {/* Category tabs */}
      <section className="sticky top-0 z-10 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto gap-1 py-3 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  activeCategory === cat.id
                    ? 'bg-[#0b6d41] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ list */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <p className="text-xs sm:text-sm text-gray-500 mb-6">
          {currentCategory.faqs.length} questions in this section
        </p>
        {/* Every category is rendered; the inactive ones are hidden, not absent. Until
            2026-09-18 only the active tab reached the HTML, so the FAQPage JSON-LD declared
            47 questions while a crawler could see 6 - schema that describes hidden content. */}
        {categories.map((cat) => (
        <div key={cat.id} hidden={cat.id !== activeCategory} className="space-y-3">
          {cat.faqs.map((faq, index) => (
            <div
              key={`${cat.id}-${index}`}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left hover:bg-[#FBFBEE] transition-colors"
              >
                <span className="font-semibold text-gray-800 text-xs sm:text-sm md:text-base flex-1">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41] flex-shrink-0 transition-transform duration-300 ${
                    expandedFAQ === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
                <div hidden={expandedFAQ !== index} className="px-4 sm:px-6 py-4 sm:py-5 bg-[#FBFBEE] border-t border-gray-200">
                  <p className="text-gray-700 leading-relaxed text-[10px] sm:text-xs md:text-sm">
                    {faq.answer}
                  </p>
                </div>
            </div>
          ))}
        </div>
        ))}
      </section>

      {/* Contact CTA */}
      <section className="bg-[#0b6d41] py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3">
            Still have questions?
          </h2>
          <p className="text-[#d4f1e4] text-sm sm:text-base mb-6">
            Our admissions team is happy to help. Reach us at{' '}
            <a href="tel:+919345855001" className="underline text-white font-medium">
              +91 9345855001
            </a>{' '}
            or visit the campus.
          </p>
          <a
            href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=pharmacy.jkkn.ac.in&utm_campaign=faq"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-[#0b6d41] font-semibold px-6 py-3 rounded-lg text-sm sm:text-base hover:bg-[#FBFBEE] transition-colors"
          >
            Apply Now
          </a>
        </div>
      </section>
      {/* Enquiry form (user's call 2026-11-13): an admission page with no form of its own. */}
      <EnquirySection sourcePage="faq" />

    </div>
  )
}
