// Blog posts come from MyJKKN (BLOG_SOURCE=myjkkn). Some of them state figures the college cannot support: "95% placement"
// (the NIRF 2026 filing says 97 of 124 graduates who sought placement = 78%), "500+ bed hospital on campus" (the NAAC SSR
// names Government Headquarters Hospital, Erode) and [UPDATE] / [UNVERIFIED] notes left in the text. They are corrected here
// when the post is read; nothing in MyJKKN is edited. Built 2026-12-03 from the live pages. A post rewritten at the source no
// longer matches and passes through unchanged. Delete a rule once the post itself is corrected in MyJKKN.

interface Correctable {
  slug: string;
  excerpt: string | null;
  content: string;
  seo: { title: string; description: string | null };
}

type Rule = readonly [old: string, next: string];

const RULES: Readonly<Record<string, readonly Rule[]>> = {
  "bpharm-vs-pharmd-which-to-choose-2026": [
    [
      "<strong>95% placement in 2024-25</strong>, with a highest package of <strong>Rs 8 LPA</strong> and an average of <strong>Rs 3.5 LPA</strong>",
      "78% placement in 2024-25 (97 of 124 graduates who sought it), with median salaries of Rs 4.40 lakh for B.Pharm, Rs 6.75 lakh for M.Pharm and Rs 4.42 lakh for Pharm.D",
    ],
    [
      "95% placement in 2024-25, average Rs 3.5 LPA and highest Rs 8 LPA",
      "78% placement in 2024-25 (97 of 124 graduates who sought it), with median salaries of Rs 4.40 lakh for B.Pharm, Rs 6.75 lakh for M.Pharm and Rs 4.42 lakh for Pharm.D",
    ],
  ],
  "career-after-bpharm-jobs-higher-study-government": [
    [
      "<strong>95% placement in 2024-25</strong> — average <strong>Rs 3.5 LPA</strong>, highest <strong>Rs 8 LPA</strong>",
      "78% placement in 2024-25 (97 of 124 graduates who sought it), with median salaries of Rs 4.40 lakh for B.Pharm, Rs 6.75 lakh for M.Pharm and Rs 4.42 lakh for Pharm.D",
    ],
  ],
  "dpharm-to-bpharm-lateral-entry-guide": [
    [
      "<strong>95% placement in 2024-25</strong> — average <strong>Rs 3.5 LPA</strong>, highest <strong>Rs 8 LPA</strong>",
      "78% placement in 2024-25 (97 of 124 graduates who sought it), with median salaries of Rs 4.40 lakh for B.Pharm, Rs 6.75 lakh for M.Pharm and Rs 4.42 lakh for Pharm.D",
    ],
  ],
  "government-vs-private-pharmacy-colleges-tamil-nadu": [
    [
      "<strong>95% placement in 2024-25</strong> — average <strong>Rs 3.5 LPA</strong>, highest <strong>Rs 8 LPA</strong>",
      "78% placement in 2024-25 (97 of 124 graduates who sought it), with median salaries of Rs 4.40 lakh for B.Pharm, Rs 6.75 lakh for M.Pharm and Rs 4.42 lakh for Pharm.D",
    ],
  ],
  "how-to-choose-pharmd-college-tamil-nadu-checklist": [
    [
      "<strong>95% placement in 2024-25</strong>, average <strong>Rs 3.5 LPA</strong>, highest <strong>Rs 8 LPA</strong>",
      "78% placement in 2024-25 (97 of 124 graduates who sought it), with median salaries of Rs 4.40 lakh for B.Pharm, Rs 6.75 lakh for M.Pharm and Rs 4.42 lakh for Pharm.D",
    ],
  ],
  "mpharm-specialisation-which-to-choose": [
    [
      "<strong>95% placement in 2024-25</strong>, average <strong>Rs 3.5 LPA</strong>, highest <strong>Rs 8 LPA</strong>",
      "78% placement in 2024-25 (97 of 124 graduates who sought it), with median salaries of Rs 4.40 lakh for B.Pharm, Rs 6.75 lakh for M.Pharm and Rs 4.42 lakh for Pharm.D",
    ],
  ],
  "parents-guide-to-pharmacy-admission-eight-questions": [
    [
      "<strong>\"95% placement (2024-25); highest Rs 8 LPA, average Rs 3.5 LPA; 30+ recruiters\"</strong>",
      "<strong>78% placement in 2024-25 (97 of 124 graduates who sought it), with median salaries of Rs 4.40 lakh for B.Pharm, Rs 6.75 lakh for M.Pharm and Rs 4.42 lakh for Pharm.D</strong>",
    ],
    [
      "(JKKN facts master sheet, 30 July 2026 — the college's own published figures, not independently audited)",
      "(the college's own NIRF 2026 submission)",
    ],
  ],
  "pharmacy-career-abroad-registration-routes": [
    [
      "<strong>95% placement in 2024-25</strong>, average <strong>Rs 3.5 LPA</strong>, highest <strong>Rs 8 LPA</strong>",
      "78% placement in 2024-25 (97 of 124 graduates who sought it), with median salaries of Rs 4.40 lakh for B.Pharm, Rs 6.75 lakh for M.Pharm and Rs 4.42 lakh for Pharm.D",
    ],
  ],
  "pharmacy-courses-after-12th-in-india-eligibility-fees-duration-career-scope-2026": [
    [
      "<strong>JKKN Placement Data:</strong> JKKN College of Pharmacy reports a <strong>95% placement rate</strong> for pharmacy graduates, with 60+ recruiting companies including <strong>Sun Pharma, Apollo Hospitals, Hetero, Dr. Reddy's, Cipla, and Lupin</strong>. Students gain clinical exposure from Year 1 through the on-campus 500+ bed multi-specialty teaching hospital — giving them a distinct advantage in hospital and clinical pharmacy roles.",
      "<strong>JKKN Placement Data:</strong> JKKN College of Pharmacy recorded 78% placement in 2024-25 (97 of 124 graduates who sought it), with median salaries of Rs 4.40 lakh for B.Pharm, Rs 6.75 lakh for M.Pharm and Rs 4.42 lakh for Pharm.D. Pharm.D students train in hospital through Government Headquarters Hospital, Erode.",
    ],
    [
      "B.Pharm, M.Pharm, Pharm.D &amp; D.Pharm",
      "B.Pharm, M.Pharm and Pharm.D",
    ],
    [
      "<tr><td colspan=\"1\" rowspan=\"1\"><p><strong>D.Pharm</strong></p></td><td colspan=\"1\" rowspan=\"1\"><p>2 years</p></td><td colspan=\"1\" rowspan=\"1\"><p>10+2 PCB or PCM, 45-50% marks</p></td><td colspan=\"1\" rowspan=\"1\"><p>[UPDATE]</p></td><td colspan=\"1\" rowspan=\"1\"><p>Retail pharmacy, hospital dispensing, government pharmacist</p></td></tr>",
      "<tr><td colspan=\"1\" rowspan=\"1\"><p><strong>D.Pharm</strong></p></td><td colspan=\"1\" rowspan=\"1\"><p>2 years</p></td><td colspan=\"1\" rowspan=\"1\"><p>10+2 PCB or PCM, 45-50% marks</p></td><td colspan=\"1\" rowspan=\"1\"><p>Ask the college</p></td><td colspan=\"1\" rowspan=\"1\"><p>Retail pharmacy, hospital dispensing, government pharmacist</p></td></tr>",
    ],
    [
      "<tr><td colspan=\"1\" rowspan=\"1\"><p><strong>B.Pharm</strong></p></td><td colspan=\"1\" rowspan=\"1\"><p>4 years</p></td><td colspan=\"1\" rowspan=\"1\"><p>10+2 PCB or PCM, 50-60% marks</p></td><td colspan=\"1\" rowspan=\"1\"><p>[UPDATE]</p></td><td colspan=\"1\" rowspan=\"1\"><p>Pharma industry, R&amp;D, quality control, drug regulatory, sales</p></td></tr>",
      "<tr><td colspan=\"1\" rowspan=\"1\"><p><strong>B.Pharm</strong></p></td><td colspan=\"1\" rowspan=\"1\"><p>4 years</p></td><td colspan=\"1\" rowspan=\"1\"><p>10+2 PCB or PCM, 50-60% marks</p></td><td colspan=\"1\" rowspan=\"1\"><p>Rs 1,40,000 a year</p></td><td colspan=\"1\" rowspan=\"1\"><p>Pharma industry, R&amp;D, quality control, drug regulatory, sales</p></td></tr>",
    ],
    [
      "<tr><td colspan=\"1\" rowspan=\"1\"><p><strong>B.Pharm (Lateral Entry)</strong></p></td><td colspan=\"1\" rowspan=\"1\"><p>3 years</p></td><td colspan=\"1\" rowspan=\"1\"><p>D.Pharm with 50% marks</p></td><td colspan=\"1\" rowspan=\"1\"><p>[UPDATE]</p></td><td colspan=\"1\" rowspan=\"1\"><p>Same as B.Pharm — upgrade pathway for D.Pharm holders</p></td></tr>",
      "<tr><td colspan=\"1\" rowspan=\"1\"><p><strong>B.Pharm (Lateral Entry)</strong></p></td><td colspan=\"1\" rowspan=\"1\"><p>3 years</p></td><td colspan=\"1\" rowspan=\"1\"><p>D.Pharm with 50% marks</p></td><td colspan=\"1\" rowspan=\"1\"><p>Rs 1,00,000 a year</p></td><td colspan=\"1\" rowspan=\"1\"><p>Same as B.Pharm — upgrade pathway for D.Pharm holders</p></td></tr>",
    ],
    [
      "<tr><td colspan=\"1\" rowspan=\"1\"><p><strong>Pharm.D</strong></p></td><td colspan=\"1\" rowspan=\"1\"><p>6 years (5+1 residency)</p></td><td colspan=\"1\" rowspan=\"1\"><p>10+2 PCB or PCM, 50-60% marks</p></td><td colspan=\"1\" rowspan=\"1\"><p>[UPDATE]</p></td><td colspan=\"1\" rowspan=\"1\"><p>Clinical pharmacy, hospital pharmacy, patient care, drug therapy management</p></td></tr>",
      "<tr><td colspan=\"1\" rowspan=\"1\"><p><strong>Pharm.D</strong></p></td><td colspan=\"1\" rowspan=\"1\"><p>6 years (5+1 residency)</p></td><td colspan=\"1\" rowspan=\"1\"><p>10+2 PCB or PCM, 50-60% marks</p></td><td colspan=\"1\" rowspan=\"1\"><p>Rs 2,75,000 a year</p></td><td colspan=\"1\" rowspan=\"1\"><p>Clinical pharmacy, hospital pharmacy, patient care, drug therapy management</p></td></tr>",
    ],
    [
      "<tr><td colspan=\"1\" rowspan=\"1\"><p><strong>Pharm.D (Post Baccalaureate)</strong></p></td><td colspan=\"1\" rowspan=\"1\"><p>3 years (2+1 residency)</p></td><td colspan=\"1\" rowspan=\"1\"><p>B.Pharm with 50% marks</p></td><td colspan=\"1\" rowspan=\"1\"><p>[UPDATE]</p></td><td colspan=\"1\" rowspan=\"1\"><p>Clinical pharmacy upgrade for B.Pharm graduates, hospital specialist roles</p></td></tr>",
      "<tr><td colspan=\"1\" rowspan=\"1\"><p><strong>Pharm.D (Post Baccalaureate)</strong></p></td><td colspan=\"1\" rowspan=\"1\"><p>3 years (2+1 residency)</p></td><td colspan=\"1\" rowspan=\"1\"><p>B.Pharm with 50% marks</p></td><td colspan=\"1\" rowspan=\"1\"><p>Rs 70,000 a year</p></td><td colspan=\"1\" rowspan=\"1\"><p>Clinical pharmacy upgrade for B.Pharm graduates, hospital specialist roles</p></td></tr>",
    ],
    [
      "<tr><td colspan=\"1\" rowspan=\"1\"><p><strong>M.Pharm</strong></p></td><td colspan=\"1\" rowspan=\"1\"><p>2 years</p></td><td colspan=\"1\" rowspan=\"1\"><p>B.Pharm with 55% marks, GPAT recommended</p></td><td colspan=\"1\" rowspan=\"1\"><p>[UPDATE]</p></td><td colspan=\"1\" rowspan=\"1\"><p>Research, academia, senior pharma industry roles, drug discovery</p></td></tr>",
      "<tr><td colspan=\"1\" rowspan=\"1\"><p><strong>M.Pharm</strong></p></td><td colspan=\"1\" rowspan=\"1\"><p>2 years</p></td><td colspan=\"1\" rowspan=\"1\"><p>B.Pharm with 55% marks, GPAT recommended</p></td><td colspan=\"1\" rowspan=\"1\"><p>Rs 75,000 a year</p></td><td colspan=\"1\" rowspan=\"1\"><p>Research, academia, senior pharma industry roles, drug discovery</p></td></tr>",
    ],
    [
      "<tr><td colspan=\"1\" rowspan=\"1\"><p><strong>MBA Pharma Management</strong></p></td><td colspan=\"1\" rowspan=\"1\"><p>2 years</p></td><td colspan=\"1\" rowspan=\"1\"><p>B.Pharm or equivalent, CAT/MAT/CMAT score</p></td><td colspan=\"1\" rowspan=\"1\"><p>[UPDATE]</p></td><td colspan=\"1\" rowspan=\"1\"><p>Pharmaceutical marketing, supply chain, business development, leadership</p></td></tr>",
      "<tr><td colspan=\"1\" rowspan=\"1\"><p><strong>MBA Pharma Management</strong></p></td><td colspan=\"1\" rowspan=\"1\"><p>2 years</p></td><td colspan=\"1\" rowspan=\"1\"><p>B.Pharm or equivalent, CAT/MAT/CMAT score</p></td><td colspan=\"1\" rowspan=\"1\"><p>Ask the college</p></td><td colspan=\"1\" rowspan=\"1\"><p>Pharmaceutical marketing, supply chain, business development, leadership</p></td></tr>",
    ],
    [
      "Fee data marked [UPDATE] — exact fee structure to be confirmed from JKKN College of Pharmacy admissions office. Duration and eligibility are as per PCI (Pharmacy Council of India) approved norms.</em>",
      "Fees shown are JKKN College of Pharmacy's 2026-27 management-quota tuition per year (Pharm.D: day scholar). Government-quota fees follow the government norm.",
    ],
  ],
  "pharmd-post-baccalaureate-guide-for-bpharm-graduates": [
    [
      "<strong>95% placement in 2024-25</strong>, average <strong>Rs 3.5 LPA</strong>, highest <strong>Rs 8 LPA</strong>",
      "78% placement in 2024-25 (97 of 124 graduates who sought it), with median salaries of Rs 4.40 lakh for B.Pharm, Rs 6.75 lakh for M.Pharm and Rs 4.42 lakh for Pharm.D",
    ],
  ],
  "pharmd-salary-career-scope-india-2026": [
    [
      "95% placement in 2024-25, average Rs 3.5 LPA, highest Rs 8 LPA",
      "78% placement in 2024-25 (97 of 124 graduates who sought it), with median salaries of Rs 4.40 lakh for B.Pharm, Rs 6.75 lakh for M.Pharm and Rs 4.42 lakh for Pharm.D",
    ],
    [
      "<strong>95% placement in 2024-25</strong>, with an <strong>average of Rs 3.5 LPA</strong> and a <strong>highest of Rs 8 LPA</strong>",
      "78% placement in 2024-25 (97 of 124 graduates who sought it), with median salaries of Rs 4.40 lakh for B.Pharm, Rs 6.75 lakh for M.Pharm and Rs 4.42 lakh for Pharm.D",
    ],
    [
      "95% placement in 2024-25, average Rs 3.5 LPA and highest Rs 8 LPA",
      "78% placement in 2024-25 (97 of 124 graduates who sought it), with median salaries of Rs 4.40 lakh for B.Pharm, Rs 6.75 lakh for M.Pharm and Rs 4.42 lakh for Pharm.D",
    ],
    [
      "95% placement in 2024-25, with an average of Rs 3.5 LPA and a highest of Rs 8 LPA",
      "78% placement in 2024-25 (97 of 124 graduates who sought it), with median salaries of Rs 4.40 lakh for B.Pharm, Rs 6.75 lakh for M.Pharm and Rs 4.42 lakh for Pharm.D",
    ],
  ],
  // 2026-12-10 (GL6-407 J2): the fees post's "What we charge" heading names the fee; its source line pointed at an internal sheet.
  // 2026-12-10 (GL6-407 J3): the government-colleges post refused a seat count. The university list (52 x 30 = 1,560, none
  // government) and the Selection Committee seat matrix of 07-09-2026 (976 government-quota seats in 51 colleges) are dated facts.
  "pharm-d-fees-what-six-years-actually-costs": [
    [
      "<h2>What we charge</h2>",
      "<h2>What we charge: Pharm.D management-quota fees at JKKN, 2026-27</h2>",
    ],
    [
      "<p><em>Source: JKKN facts master sheet, 30 July 2026, sourced to the college fee structure. The current notification on our </em>",
      "<p><em>Source: JKKN fee structure 2026-27 (read 10.12.2026). The current notification on our </em>",
    ],
  ],
  "pharm-d-government-colleges-tamil-nadu": [
    [
      "<p>We are not publishing a seat count, and the reason matters: <strong>the number changes every admission cycle</strong>, it is set by the counselling authority's seat matrix rather than by any permanent list, and a figure printed here would be wrong within a year. Our guide to <a target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-blue-600 underline\" href=\"https://pharmacy.jkkn.ac.in/blog/campus/where-the-official-pharm-d-college-list-comes-from/\">where the official college list comes from</a> sets out where to find the current one.</p>",
      "<p><strong>How many Pharm D seats are there in Tamil Nadu?</strong> The Tamil Nadu Dr. M.G.R. Medical University's Pharm.D list for 2025-26 (dated 11.08.2026) has <strong>52 colleges with 30 sanctioned seats each &mdash; 1,560 seats</strong>, and none of the 52 is a government college. In 2026-27, round 1 of the Selection Committee's counselling offered <strong>976 government-quota Pharm.D seats</strong> in 51 of these self-financing colleges (seat matrix of 07-09-2026). Both numbers change every cycle, so check the current documents: the <a target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-blue-600 underline\" href=\"https://www.tnmgrmu.ac.in/wp-content/uploads/2026/08/Pharm.D-Affl.Inst-11.08.2026.pdf\">university's Pharm.D list (PDF)</a> and the <a target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-blue-600 underline\" href=\"https://tnmedicalselection.net/Notification.aspx\">Selection Committee notifications</a>. Our guide to <a target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-blue-600 underline\" href=\"https://pharmacy.jkkn.ac.in/blog/campus/where-the-official-pharm-d-college-list-comes-from/\">where the official college list comes from</a> explains both.</p>",
    ],
    [
      "<p>Yes, but very few compared with the number offering B.Pharm, so competition is high. The current list and seat count are in the counselling authority's seat matrix for that cycle rather than in any permanent published list.</p>",
      "<p>Not on The Tamil Nadu Dr. M.G.R. Medical University's 2025-26 Pharm.D list: all 52 colleges on it are self-financing. Deemed and state universities admit on their own and are not on that list, so check each one directly. Government-quota seats do exist inside the self-financing colleges &mdash; 976 in round 1 of 2026-27, allotted by the Selection Committee.</p>",
    ],
    [
      "<p>The number changes every admission cycle and is set by that cycle's seat matrix. No fixed figure is reliable, which is why the matrix rather than a listicle is the document to check before choice filling.</p>",
      "<p>In 2026-27, round 1 of the Selection Committee's counselling offered 976 government-quota Pharm.D seats across 51 self-financing colleges (seat matrix of 07-09-2026). The number changes every cycle, so check that year's seat matrix before choice filling.</p>",
    ],
  ],
};

// Excerpt ("Quick Answer" box) and meta description, replaced only while MyJKKN still serves the old excerpt word for word.
// The list API sends no content, so this check stands on the excerpt alone. Added 2026-12-10 (GL6-407 J2, J3).
interface MetaFix {
  oldExcerpt: string;
  excerpt: string;
  description: string;
}

const META_FIXES: Readonly<Record<string, MetaFix>> = {
  "pharm-d-fees-what-six-years-actually-costs": {
    oldExcerpt: "What six years of Pharm D actually costs — tuition, the items outside it, how quota changes the number, and the letter to send every college.",
    excerpt: "At JKKN College of Pharmacy the 2026-27 Pharm.D management-quota fee is Rs 2,75,000 a year for a day scholar or Rs 3,25,000 with hostel. Government-quota fees are As Per Government Norm. Mess, transport and examination charges are extra. Below: what six years really cost and how quota changes the number.",
    description: "Pharm.D fees 2026-27 at JKKN: Rs 2,75,000 a year (Rs 3,25,000 with hostel) in the management quota; government quota As Per Government Norm.",
  },
  "pharm-d-government-colleges-tamil-nadu": {
    oldExcerpt: "Pharm D in a government college in Tamil Nadu — how the seats work, what genuinely differs from a private college, and how to check the current position.",
    excerpt: "Tamil Nadu has 52 Pharm.D colleges on the university's 2025-26 list, 30 seats each (1,560 seats), and none of them is a government college. In 2026-27 round 1, 976 government-quota Pharm.D seats were offered in 51 of them. How those seats work, and what differs from a private college.",
    description: "Pharm.D seats in Tamil Nadu: 52 colleges and 1,560 seats on the university's 2025-26 list, none government; 976 government-quota seats in 2026-27 round 1.",
  },
};

// The B.Pharm admission guide had 33 unfinished notes, so the whole text is replaced while the old one is still served.
const GUIDE_SLUG = "bpharm-admission-in-tamil-nadu-2026-eligibility-counseling-college-selection-guide";
const GUIDE_EXCERPT = "B.Pharm admission in Tamil Nadu needs a pass in 10+2 with Physics, Chemistry, and Biology or Mathematics. There is no minimum percentage and no NEET. Government-quota seats are allotted on +2 marks through the Tamil Nadu Selection Committee's online counselling. For 2026-27, applications closed on 12.07.2026 and the first allotment list came on 03.09.2026.";
const GUIDE_SEO_TITLE = "B.Pharm Admission in Tamil Nadu: Eligibility, Dates, Fees";
const GUIDE_SEO_DESCRIPTION = "B.Pharm admission in Tamil Nadu: who can apply, the two quota routes, 2026-27 counselling dates, JKKN fees and five checks before you choose.";
const GUIDE_CONTENT = "<h2>1. Who can apply for B.Pharm in Tamil Nadu?</h2><table><tbody><tr><th><p>Criteria</p></th><th><p>Requirement</p></th></tr><tr><td><p>Qualifying exam</p></td><td><p>10+2 or an equivalent board examination</p></td></tr><tr><td><p>Subjects</p></td><td><p>Physics and Chemistry, plus Biology or Mathematics</p></td></tr><tr><td><p>Minimum marks</p></td><td><p>A pass. The PCI regulations and the Tamil Nadu 2026-27 prospectus set no minimum percentage</p></td></tr><tr><td><p>Minimum age</p></td><td><p>17 years on 31 December of the admission year</p></td></tr><tr><td><p>Entrance exam</p></td><td><p>None. NEET is not required for B.Pharm</p></td></tr><tr><td><p>Duration</p></td><td><p>4 years (8 semesters)</p></td></tr></tbody></table><h2>2. How does B.Pharm admission work?</h2><p>There are two routes: government-quota seats through the Tamil Nadu Selection Committee, and management-quota seats directly from the college.</p><p><strong>Government quota</strong></p><ol><li><p>Apply online on the Selection Committee's site when the B.Pharm notification is out.</p></li><li><p>Upload your certificates and pay the application fee.</p></li><li><p>Choose colleges in the online counselling. Seats are allotted on +2 marks.</p></li><li><p>Accept the allotment, then report to the college with your original certificates before the last date.</p></li></ol><p><strong>Management quota</strong></p><p>Apply to the college. For JKKN College of Pharmacy, call +91 93458 55001 or see <a href=\"https://pharmacy.jkkn.ac.in/admissions/b.pharm\">B.Pharm admission</a>.</p><h2>3. B.Pharm counselling dates</h2><table><tbody><tr><th><p>2026-27 event</p></th><th><p>Date</p></th></tr><tr><td><p>Prospectus released</p></td><td><p>20.06.2026</p></td></tr><tr><td><p>Applications closed (after an extension)</p></td><td><p>12.07.2026</p></td></tr><tr><td><p>First allotment list</p></td><td><p>03.09.2026</p></td></tr></tbody></table><p>Use these dates to plan for 2027-28. Check the Selection Committee's site for the new dates.</p><h2>4. What does B.Pharm cost?</h2><p>At JKKN College of Pharmacy the 2026-27 management-quota tuition is Rs 1,40,000 a year, which is Rs 5,60,000 over 4 years if the fee stays the same. Hostel, mess, transport and examination fees are extra. Government-quota fees follow the government norm. See the <a href=\"https://pharmacy.jkkn.ac.in/fee-structure/\">fee structure</a>.</p><h2>5. How do I choose a B.Pharm college?</h2><p>Ask every college these five questions, and ask for the answers in writing.</p><table><tbody><tr><th><p>Ask</p></th><th><p>JKKN College of Pharmacy</p></th></tr><tr><td><p>Is it PCI approved?</p></td><td><p>Yes</p></td></tr><tr><td><p>Which university?</p></td><td><p>The Tamil Nadu Dr. M.G.R. Medical University</p></td></tr><tr><td><p>What is the NAAC grade?</p></td><td><p>A (CGPA 3.09, first cycle)</p></td></tr><tr><td><p>How many students got jobs?</p></td><td><p>78% of 2024-25 graduates who sought placement (97 of 124). Median B.Pharm salary Rs 4.40 lakh</p></td></tr><tr><td><p>Where is it, and is there a hostel?</p></td><td><p>Komarapalayam on NH-544: Erode 18 km, Tiruchengode 26 km, Salem 57 km. Separate hostels for boys and girls</p></td></tr></tbody></table><p>To compare colleges by area, see <a href=\"https://pharmacy.jkkn.ac.in/tiruchengode/\">near Tiruchengode</a>, <a href=\"https://pharmacy.jkkn.ac.in/erode/\">near Erode</a>, <a href=\"https://pharmacy.jkkn.ac.in/namakkal/\">in Namakkal district</a> and the <a href=\"https://pharmacy.jkkn.ac.in/blog/best-pharmacy-colleges-tamil-nadu/\">NIRF-ranked colleges in Tamil Nadu</a>.</p><h2>6. Can a D.Pharm holder join B.Pharm directly?</h2><p>Yes. A pass in D.Pharm from a PCI-approved institution lets you join B.Pharm in the 3rd semester and finish in 3 years. For Tamil Nadu government-quota seats in 2026-27 the minimum was a 40% aggregate in D.Pharm (35% for SC, SCA and ST). JKKN College of Pharmacy has 10 lateral-entry seats. See the <a href=\"https://pharmacy.jkkn.ac.in/blog/campus/dpharm-to-bpharm-lateral-entry-guide/\">lateral entry guide</a>.</p>";

const OLD_LAB_LINKS: readonly Rule[] = [
  ['href="https://pharmacy.jkkn.ac.in/lab/"', 'href="https://pharmacy.jkkn.ac.in/laboratories/"'],
  ['href="https://pharmacy.jkkn.ac.in/lab"', 'href="https://pharmacy.jkkn.ac.in/laboratories/"'],
  ['href="/lab/"', 'href="/laboratories/"'],
  ['href="/lab"', 'href="/laboratories/"'],
];

export function withFactCorrections<T extends Correctable>(post: T): T {
  if (post.slug === GUIDE_SLUG) {
    // The list API sends no content, so the excerpt is checked on its own.
    const oldExcerpt = post.excerpt?.includes('at least 50%') ?? false;
    const oldContent = post.content.includes('[UNVERIFIED]');
    if (!oldExcerpt && !oldContent) return post;
    return {
      ...post,
      excerpt: oldExcerpt ? GUIDE_EXCERPT : post.excerpt,
      content: oldContent ? GUIDE_CONTENT : post.content,
      seo: { ...post.seo, title: GUIDE_SEO_TITLE, description: GUIDE_SEO_DESCRIPTION },
    };
  }
  const meta = META_FIXES[post.slug];
  const fixed: T =
    meta && post.excerpt === meta.oldExcerpt
      ? { ...post, excerpt: meta.excerpt, seo: { ...post.seo, description: meta.description } }
      : post;
  const rules = RULES[post.slug];
  if (typeof fixed.content !== 'string') return fixed; // the list API sends no content
  // split/join, not replace(): a "$" in the new text must stay a plain character.
  const corrected = rules ? rules.reduce((text, [old, next]) => text.split(old).join(next), fixed.content) : fixed.content;
  // The lab page moved from /lab/ to /laboratories/ on 2026-12-31 and the old address answers 410. Posts written in
  // MyJKKN before that still link to the old address, so every post's links are pointed at the new one here.
  const content = OLD_LAB_LINKS.reduce((text, [old, next]) => text.split(old).join(next), corrected);
  return content === fixed.content ? fixed : { ...fixed, content };
}
