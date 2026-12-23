/**
 * Admission-cycle wording for posts written in MyJKKN (2026-12-23), same method as the Dental site.
 *
 * The posts live in MyJKKN, so the wording is corrected when a post is read, after the fact corrections.
 * A pair whose old text is no longer in the post simply does nothing. Dates: Tamil Nadu Selection Committee
 * notices for 2026-27 (also on /admissions/m.pharm, /admissions/pharm.d and /admissions/b.pharm).
 * Fees, prospectus rules, NIRF figures and source dates stay 2026.
 * Also here: two dead blog links, and the wrong admission route (TNEA, "TNPHARMA CET") - B.Pharm and Pharm.D
 * government-quota seats go through the Selection Committee on +2 marks, with no entrance exam (prospectuses 2026-27).
 */
type Pair = readonly [from: string, to: string];

const CALENDAR: Pair = ['<strong>Classes Commencement:</strong> Expected August 2026', '<strong>Classes Commencement:</strong> As per the academic calendar'];

const mpharm = (branch: string, extra: readonly Pair[] = []): readonly Pair[] => [
  ['Complete Guide for 2026', 'Complete Guide for 2027'],
  ['Fee Structure 2026<', 'Fee Structure 2026-27<'],
  [`${branch} fee at JKKN for 2026?`, `${branch} fee at JKKN for 2026-27?`],
  ['Important Dates for M.Pharm Admission 2026<', 'Important Dates for M.Pharm Admission 2027-28<'],
  ['<strong>Application Form Release:</strong> May 2026, after GPAT results announcement', '<strong>2027-28 dates:</strong> not announced yet; the Selection Committee posts them on tnmedicalselection.net'],
  ['<strong>Application Submission Window:</strong> May to July 2026', '<strong>Government-quota applications in 2026-27:</strong> 12.08.2026 to 17.08.2026, entrance examination 23.08.2026'],
  ['<strong>Tamil Nadu State M.Pharm Counselling:</strong> Expected July-August 2026', '<strong>Allotment lists in 2026-27:</strong> 15.09.2026, 28.09.2026 and 29.10.2026'],
  ['<strong>Management Quota Counselling:</strong> July-August 2026', '<strong>Management Quota:</strong> ask the admission office for the 2027-28 dates'],
  CALENDAR,
  [`Contact for M.Pharm ${branch.replace('M.Pharm ', '')} Admission 2026`, `Contact for M.Pharm ${branch.replace('M.Pharm ', '')} Admission 2027-28`],
  ...extra,
];

const EXCELLENT: Pair = ['excellent choice for the 2026-27 admission cycle', 'excellent choice for the 2027-28 admission cycle'];
const PICTURE: Pair = ['complete picture of the programme for 2026-27', 'complete picture of the programme for 2027-28'];
const TAIL = '-at-jkkn-college-of-pharmacy-complete-guide-for-2026-admissions';

export const ADMISSION_YEAR_FIXES: Readonly<Record<string, readonly Pair[]>> = {
  [`mpharm-in-pharmacy-practice${TAIL}`]: mpharm('M.Pharm Pharmacy Practice', [
    ['of the programme for the 2026-27 academic year', 'of the programme for the 2027-28 academic year'],
    ['outstanding choice for the 2026-27 admission cycle', 'outstanding choice for the 2027-28 admission cycle'],
  ]),
  [`mpharm-in-pharmacology${TAIL}`]: mpharm('M.Pharm Pharmacology', [
    ['of the M.Pharm Pharmacology programme for 2026-27', 'of the M.Pharm Pharmacology programme for 2027-28'],
    ['excellent choice for 2026-27', 'excellent choice for 2027-28'],
  ]),
  [`mpharm-in-pharmaceutics${TAIL}`]: mpharm('M.Pharm Pharmaceutics', [
    ['clarity on this specialisation for 2026-27', 'clarity on this specialisation for 2027-28'],
    ['choice for the 2026-27 academic year', 'choice for the 2027-28 academic year'],
  ]),
  [`mpharm-in-pharmaceutical-chemistry${TAIL}`]: mpharm('M.Pharm Pharmaceutical Chemistry', [PICTURE, EXCELLENT]),
  [`mpharm-in-pharmaceutical-analysis${TAIL}`]: mpharm('M.Pharm Pharmaceutical Analysis', [
    PICTURE,
    ['choice for the 2026-27 academic year', 'choice for the 2027-28 academic year'],
  ]),
  'pharmd-course-at-jkkn-college-of-pharmacy-complete-guide-for-2026-admissions': [
    ['Complete Guide for 2026', 'Complete Guide for 2027'],
    ['Fee Structure 2026<', 'Fee Structure 2026-27<'],
    ['fee at JKKN for 2026?', 'fee at JKKN for 2026-27?'],
    ['Important Dates for Pharm.D Admission 2026<', 'Important Dates for Pharm.D Admission 2027-28<'],
    ['<strong>Application Form Release:</strong> Five days before +2 results — Expected May 2026', '<strong>2027-28 dates:</strong> not announced yet; the Selection Committee posts them on tnmedicalselection.net'],
    ['<strong>Application Submission Window:</strong> May to June 2026', '<strong>Government-quota applications in 2026-27:</strong> 21.06.2026 to 12.07.2026 (after an extension)'],
    ['<strong>Pharm.D Counselling:</strong> Expected June-July 2026', '<strong>Pharm.D counselling in 2026-27:</strong> round 1 in September, round 2 result on 28.10.2026'],
    ['<strong>Pharm.D Post Baccalaureate Counselling:</strong> July-August 2026', '<strong>Pharm.D Post Baccalaureate in 2026-27:</strong> the same two rounds'],
    CALENDAR,
    ['Pharm.D course for the 2026-27 academic year', 'Pharm.D course for the 2027-28 academic year'],
    ['strong choice for the 2026-27 admission cycle', 'strong choice for the 2027-28 admission cycle'],
    ['Contact for Pharm.D Admission 2026', 'Contact for Pharm.D Admission 2027-28'],
  ],
  'bpharm-course-at-jkkn-college-of-pharmacy-complete-guide-for-2026-admissions': [
    ['Complete Guide for 2026', 'Complete Guide for 2027'],
    ['Smart Career Choice in 2026', 'Smart Career Choice in 2027'],
    ['Admission through TNEA counselling', 'Admission through Selection Committee counselling'],
    ['Attend TNEA counselling', 'Attend Selection Committee counselling'],
    ['through TNEA counselling or Management', 'through Selection Committee counselling or Management'],
    ['B.Pharm at JKKN for the 2026-27 academic year', 'B.Pharm at JKKN for the 2027-28 academic year'],
    ['Fee Structure 2026<', 'Fee Structure 2026-27<'],
    ['fee structure at JKKN for 2026?', 'fee structure at JKKN for 2026-27?'],
    ['Important Dates for B.Pharm Admission 2026<', 'Important Dates for B.Pharm Admission 2027-28<'],
    ['Five days before +2 results — Expected May 2026', 'Five days before the +2 results (2027 date not announced yet)'],
    ['After +2 results — May to June 2026', 'After the +2 results'],
    ['<strong>TNEA Counselling (Government Quota):</strong> Expected June-July 2026', '<strong>Selection Committee Counselling (Government Quota):</strong> 2027-28 dates not announced yet; in 2026-27 the first allotment list came out on 03.09.2026'],
    CALENDAR,
    ['Contact for B.Pharm Admission 2026', 'Contact for B.Pharm Admission 2027-28'],
  ],
  'bpharm-vs-pharmd-which-to-choose-2026': [
    ['Should You Choose in 2026?', 'Should You Choose in 2027?'],
    ['A clear 2026 decision guide', 'A clear 2027 decision guide'],
    ['counselling in Tamil Nadu for 2026?', 'counselling in Tamil Nadu for 2027?'],
    ['Pharm.D course guide for 2026 admissions', 'Pharm.D course guide for 2027 admissions'],
    ['B.Pharm admission in Tamil Nadu 2026 —', 'B.Pharm admission in Tamil Nadu 2027 —'],
    ['/blog/campus/best-pharmacy-colleges-tamil-nadu/', '/blog/best-pharmacy-colleges-tamil-nadu/'],
  ],
  'bpharm-admission-in-tamil-nadu-2026-eligibility-counseling-college-selection-guide': [
    ['B.Pharm Admission in Tamil Nadu 2026:', 'B.Pharm Admission in Tamil Nadu 2027:'],
  ],
  'pharmacy-courses-after-12th-in-india-eligibility-fees-duration-career-scope-2026': [
    ['Career Scope (2026)', 'Career Scope (2027)'],
    [
      '<p>Tamil Nadu (TNPHARMA CET)</p></td><td colspan="1" rowspan="1"><p>B.Pharm, Pharm.D</p></td><td colspan="1" rowspan="1"><p>Tamil Nadu Professional Courses Counselling / Anna University</p></td><td colspan="1" rowspan="1"><p>May–June 2026</p>',
      '<p>Tamil Nadu (no entrance exam)</p></td><td colspan="1" rowspan="1"><p>B.Pharm, Pharm.D</p></td><td colspan="1" rowspan="1"><p>Selection Committee, Directorate of Medical Education and Research</p></td><td colspan="1" rowspan="1"><p>Ranked on +2 marks</p>',
    ],
    ['are handled through the Tamil Nadu Professional Courses Counselling process under the direction of the Directorate of Medical Education (DME)', 'are handled through the Selection Committee, Directorate of Medical Education and Research'],
    ['Students need to register for Tamil Nadu Engineering Admissions / Medical Admissions counseling portal and select pharmacy as their preferred course stream.', 'Students register on tnmedicalselection.net for government-quota seats.'],
    ['Pharmacy Admission Process 2026', 'Pharmacy Admission Process 2027'],
    ['Pharmacy Admissions in Tamil Nadu (2026)', 'Pharmacy Admissions in Tamil Nadu (2027)'],
    ['>February–March 2026<', '>February–March<'],
    ['>April–May 2026<', '>April–May<'],
    ['>June–August 2026<', '>June–August<'],
  ],
  'gpat-and-m-pharm-entrance-routes': [['/blog/campus/phd-in-pharmacy-india-what-the-routes-are/', '/phd/']],
  'how-to-choose-pharmd-college-tamil-nadu-checklist': [
    ['/blog/campus/best-pharmacy-colleges-tamil-nadu/', '/blog/best-pharmacy-colleges-tamil-nadu/'],
  ],
};

interface YearPost {
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  seo: { title: string; description: string | null };
}

/** The same post with its admission wording moved to 2027-28. */
export function withAdmissionYear<T extends YearPost>(post: T): T {
  const pairs = ADMISSION_YEAR_FIXES[post.slug];
  if (!pairs) return post;
  const fix = <S extends string | null>(text: S): S =>
    (text === null ? text : pairs.reduce<string>((out, [from, to]) => out.split(from).join(to), text)) as S;
  return {
    ...post,
    title: fix(post.title),
    excerpt: fix(post.excerpt),
    content: fix(post.content),
    seo: { ...post.seo, title: fix(post.seo.title), description: fix(post.seo.description) },
  };
}
