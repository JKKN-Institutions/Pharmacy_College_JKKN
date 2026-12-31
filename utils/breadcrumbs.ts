import { BreadcrumbItem } from '@/components/Breadcrumb'

// Mapping of URL slugs to readable names
const pageNameMap: Record<string, string> = {
  // Home
  '': 'Home',

  // About
  'about': 'About',
  'overview': 'About us Overview',
  'vision-mission': 'Vision & Mission',
  'institutional-distinctiveness': 'Institutional Distinctiveness',
  'our-trust': 'Our Trust',
  'our-management': 'Our Management',
  'our-institutions': 'Our Institutions',
  'the-principal': 'The Principal',
  'administration': 'Administration',
  'cpio': 'Central Public Information Officer',
  'why-jkkn': 'Why JKKN?',
  'peos': "PEO'S",
  'quality-policy': 'Quality Policy',
  'general-rules': 'General Rules and Regulations',
  'affiliation-details': 'Affiliation Details',
  'recognition-approval-and-accreditation': 'Recognition Approval & Accreditation',
  'institutional-development-plan': 'Institutional Development Plan',
  'institutional-strategic-plan': 'Institutional Strategic Plan',

  // Programmes
  'programmes': 'Programmes Offered',
  'b-pharmacy': 'B.Pharm',
  'b-pharmacy-lateral-entry': 'B.Pharm (Lateral Entry)',
  'm-pharmacy': 'M.Pharmacy',
  'pharm-d': 'Pharm.D',
  'phd': 'PhD',
  'pharmacology': 'Pharmacology',
  'pharmaceutical-analysis': 'Pharmaceutical Analysis',
  'pharmaceutical-chemistry': 'Pharmaceutical Chemistry',
  'pharmacy-practice': 'Pharmacy Practice',
  'pharmaceutics': 'Pharmaceutics',
  'pharmaceutical-regulatory-affairs': 'Pharmaceutical Regulatory Affairs',
  'pharmaceutical-education': 'Pharmaceutical Education',

  // Academic
  'academic': 'Academic',
  'admissions': 'Admission Process',
  'bpharm-time-table': 'B.Pharm Time Table',
  'pharmd-time-table': 'Pharm.D Time Table',
  'mpharm-time-table': 'M.Pharm Time Table',
  'exam-schedule': 'Exam Schedule',
  'ordinances': 'Ordinances Pertaining To Examinations',
  'bpharm-cos-pos': 'B.PHARM - COs & POs',
  'mpharm-cos-pos': 'M.PHARM - COs & POs',
  'pharmd-cos-pos': 'PHARM D - COs & POs',
  'attainment-cos-pos': 'Attainment of COs and POs',
  'study-material': 'Study Material',
  'details-of-students': 'Details of Students',

  // Facilities
  'facilities': 'Facilities',
  'class-room': 'Class Room',
  'seminar-hall': 'Seminar Hall',
  'lab': 'Lab',
  'laboratories': 'Laboratories',
  'central-facilities': 'Central Facilities',
  'library': 'Library',
  'internship-opportunities': 'Internship Opportunities',
  'hostel': 'Hostel',
  'sports': 'Sports',
  'food-court': 'Food Court',
  'transport': 'Transport',
  'health-facilities': 'Health Facilities',
  'ambulance-services': 'Ambulance Services',
  'wifi': 'Wifi',
  'bank-post-office': 'Bank & Post Office',
  'nss': 'National Service Scheme',
  'animal-house': 'Animal House Facility',
  'barrier-free-environment': 'Disabled-friendly and Barrier Free Environment',

  // Blog
  'blog': 'Blog',
  'campus': 'Campus News',
  // Posts whose URL carries 2026: without a name here the crumb is built from the slug and shows the old year.
  'bpharm-admission-in-tamil-nadu-2026-eligibility-counseling-college-selection-guide': 'B.Pharm Admission in Tamil Nadu 2027',
  'bpharm-course-at-jkkn-college-of-pharmacy-complete-guide-for-2026-admissions': 'B.Pharm Course at JKKN: Guide for 2027 Admissions',
  'bpharm-vs-pharmd-which-to-choose-2026': 'B.Pharm vs Pharm.D',
  'mpharm-in-pharmaceutical-analysis-at-jkkn-college-of-pharmacy-complete-guide-for-2026-admissions': 'M.Pharm Pharmaceutical Analysis: Guide for 2027 Admissions',
  'mpharm-in-pharmaceutical-chemistry-at-jkkn-college-of-pharmacy-complete-guide-for-2026-admissions': 'M.Pharm Pharmaceutical Chemistry: Guide for 2027 Admissions',
  'mpharm-in-pharmaceutics-at-jkkn-college-of-pharmacy-complete-guide-for-2026-admissions': 'M.Pharm Pharmaceutics: Guide for 2027 Admissions',
  'mpharm-in-pharmacology-at-jkkn-college-of-pharmacy-complete-guide-for-2026-admissions': 'M.Pharm Pharmacology: Guide for 2027 Admissions',
  'mpharm-in-pharmacy-practice-at-jkkn-college-of-pharmacy-complete-guide-for-2026-admissions': 'M.Pharm Pharmacy Practice: Guide for 2027 Admissions',
  'pharmacy-courses-after-12th-in-india-eligibility-fees-duration-career-scope-2026': 'Pharmacy Courses After 12th in India',
  'pharmd-counselling-tamil-nadu-2026-guide': 'Pharm.D Counselling 2027 in Tamil Nadu',
  'pharmd-course-at-jkkn-college-of-pharmacy-complete-guide-for-2026-admissions': 'Pharm.D Course at JKKN: Guide for 2027 Admissions',
  'pharmd-salary-career-scope-india-2026': 'Pharm.D Salary and Career Scope in India',

  // Other pages
  'naac': 'NAAC',
  'iqac': 'IQAC',
  'alumni': 'Alumni',
  'nirf': 'NIRF',
  'nirf-2024': 'NIRF 2024',
  'nirf-2025': 'NIRF 2025',
  'research': 'Research',
  'research-enhancement': 'Research Enhancement',
  'interdisciplinary-research': 'Interdisciplinary Research',
  'placement': 'Placement',
  'placement-cell': 'Placement Cell',
  'campus-recruitment': 'Campus Recruitment',
  'corporate-relations': 'Corporate Relations',
  'contact': 'Contact',
  'gallery': 'Gallery',
  'circulars': 'Circulars',
  'newsletters': 'Newsletters',
  'privacy-policy': 'Privacy Policy',
  'undertaking': 'Undertaking',

  // Committees
  'anti-ragging-committee': 'Anti Ragging Committee',
  'internal-complaints-committee': 'Internal Complaints Committee',
  'student-grievance-redressal-committee': 'Student Grievance Redressal Committee',
  'discipline-committee': 'Discipline Committee',
  'cultural-committee': 'Cultural Committee',
  'sports-committee': 'Sports Committee',
  'malpractice-prevention-committee': 'Malpractice Prevention Committee',
  'equal-opportunity-cell': 'Equal Opportunity Cell',
  'sedg-cell': 'SEDG Cell',
  'red-ribbon-club': 'Red Ribbon Club',
  'youth-red-cross': 'Youth Red Cross',
  'nss-social': 'NSS Social',

  // Others
  'entrepreneurship-development-cell': 'Entrepreneurship Development Cell',
  'edc': 'EDC',
  'institutions-innovation-council': 'Institutions Innovation Council',
  'incubation-centre': 'Incubation Centre',
  'national-innovation-startup-policy': 'National Innovation Startup Policy',
  'best-practice': 'Best Practice',
  'digital-campus': 'Digital Campus',
  'drug-information-center': 'Drug Information Center',
  'ipa-bhavani-kumarapalayam': 'IPA Bhavani Komarapalayam',
  'pharmacy-council': 'Pharmacy Council',
  'university': 'University',
  'competitive-examination': 'Competitive Examination',
  'coe': 'COE',
  'gc': 'GC',
  'various-committees': 'Various Committees',
  'ugc-public-disclosure-compliance': 'UGC Public Disclosure Compliance',
  'feedback-analysis': 'Feedback Analysis',
}

// Parent-child relationships for hierarchical breadcrumbs
const hierarchyMap: Record<string, string[]> = {
  // About section pages
  'overview': ['about'],
  'vision-mission': ['about'],
  'institutional-distinctiveness': ['about'],
  'our-trust': ['about'],
  'our-management': ['about'],
  'our-institutions': ['about'],
  'the-principal': ['about'],
  'administration': ['about'],
  'cpio': ['about'],
  'why-jkkn': ['about'],
  'peos': ['about'],
  'quality-policy': ['about'],
  'general-rules': ['about'],
  'affiliation-details': ['about'],
  'recognition-approval-and-accreditation': ['about', 'affiliation-details'],
  'institutional-development-plan': ['about'],
  'institutional-strategic-plan': ['about'],

  // Programme pages
  'b-pharmacy': ['programmes'],
  'b-pharmacy-lateral-entry': ['programmes'],
  'm-pharmacy': ['programmes'],
  'pharm-d': ['programmes'],
  'phd': ['programmes'],
  'pharmacology': ['programmes', 'm-pharmacy'],
  'pharmaceutical-analysis': ['programmes', 'm-pharmacy'],
  'pharmaceutical-chemistry': ['programmes', 'm-pharmacy'],
  'pharmacy-practice': ['programmes', 'm-pharmacy'],
  'pharmaceutics': ['programmes', 'm-pharmacy'],
  'pharmaceutical-regulatory-affairs': ['programmes', 'm-pharmacy'],

  // Academic pages
  'admissions': ['academic'],
  'bpharm-time-table': ['academic'],
  'pharmd-time-table': ['academic'],
  'mpharm-time-table': ['academic'],
  'exam-schedule': ['academic'],
  'ordinances': ['academic'],
  'bpharm-cos-pos': ['academic'],
  'mpharm-cos-pos': ['academic'],
  'pharmd-cos-pos': ['academic'],
  'attainment-cos-pos': ['academic'],
  'study-material': ['academic'],
  'details-of-students': ['academic'],

  // Facilities pages
  'class-room': ['facilities'],
  'seminar-hall': ['facilities'],
  'lab': ['facilities'],
  'laboratories': ['facilities'],
  'central-facilities': ['facilities'],
  'library': ['facilities'],
  'internship-opportunities': ['facilities'],
  'hostel': ['facilities'],
  'sports': ['facilities'],
  'food-court': ['facilities'],
  'transport': ['facilities'],
  'health-facilities': ['facilities'],
  'ambulance-services': ['facilities'],
  'wifi': ['facilities'],
  'bank-post-office': ['facilities'],
  'nss': ['facilities'],
  'animal-house': ['facilities'],
  'barrier-free-environment': ['facilities'],

  // NIRF sub-pages
  'nirf-2024': ['nirf'],
  'nirf-2025': ['nirf'],

  // Placement pages
  'placement-cell': ['placement'],
  'campus-recruitment': ['placement'],
  'corporate-relations': ['placement'],
}

/**
 * Generate breadcrumb items for a given pathname
 * @param pathname - Current page pathname (e.g., "/b-pharmacy")
 * @returns Array of breadcrumb items
 */
function formatSlug(slug: string): string {
  return slug
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

/**
 * Where a parent crumb should link. Measured live 2026-09-18: /about 308 -> /overview/,
 * /placement 308 -> /placements/, /programmes 308 -> /b-pharmacy/ (a redirect to ONE
 * programme is not a "Programmes" page, so that crumb carries no link). Everything else
 * links with a trailing slash, which is the canonical form on this site.
 */
const parentUrlMap: Record<string, string | null> = {
  about: '/overview/',
  placement: '/placements/',
  programmes: null,
}
function parentUrl(slug: string): string | null {
  if (slug in parentUrlMap) return parentUrlMap[slug]
  return `/${slug}/`
}

export function generateBreadcrumbs(pathname: string): BreadcrumbItem[] {
  // Remove leading and trailing slashes
  const cleanPath = pathname.replace(/^\/|\/$/g, '')

  // Home page
  if (!cleanPath) {
    return [{ name: 'Home' }]
  }

  const breadcrumbs: BreadcrumbItem[] = [{ name: 'Home', url: '/' }]

  // Handle blog paths
  if (cleanPath === 'blog' || cleanPath.startsWith('blog/')) {
    const segments = cleanPath.split('/')
    if (segments.length === 1) {
      // /blog — current page
      breadcrumbs.push({ name: 'Blog' })
    } else if (segments[1] === 'campus' && segments.length > 2) {
      // /blog/campus/[slug]
      breadcrumbs.push({ name: 'Blog', url: '/blog/' })
      // /blog/campus/ is not a page (404, measured 2026-09-18). A middle crumb with no link made
      // Google's BreadcrumbList check fail ("Missing field item", GSC URL Inspection 2026-12-01),
      // so the "Campus News" crumb is left out: Home > Blog > post.
      breadcrumbs.push({ name: pageNameMap[segments[2]] ?? formatSlug(segments[2]) })
    } else {
      // /blog/[slug]
      breadcrumbs.push({ name: 'Blog', url: '/blog/' })
      breadcrumbs.push({ name: formatSlug(segments[1]) })
    }
    return breadcrumbs
  }

  // Check if this page has a hierarchy
  const hierarchy = hierarchyMap[cleanPath]

  if (hierarchy) {
    // Add parent pages
    hierarchy.forEach((parentSlug) => {
      const url = parentUrl(parentSlug)
      // A parent with no page (today only "Programmes Offered") is left out. Google requires an
      // `item` URL on every crumb except the last, and /pharm-d/, /m-pharmacy/, /b-pharmacy/ failed
      // its Breadcrumbs check for exactly this crumb (GSC URL Inspection, 2026-12-01).
      if (url) breadcrumbs.push({ name: pageNameMap[parentSlug] || parentSlug, url })
    })
  }

  // Add current page (no URL means current page)
  breadcrumbs.push({
    name: pageNameMap[cleanPath] || cleanPath
  })

  return breadcrumbs
}
