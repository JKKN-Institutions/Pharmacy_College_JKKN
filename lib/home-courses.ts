// The course cards high on the homepage ("Which course are you looking for?").
//
// WHY (2026-12-26). GA4 + CRM, 2026-11-13..12-24: the homepage had 703 views and 3 leads. On a 375 px phone the first course
// link sat 4.9 screens down.
//
// WHICH COURSES. The three /admissions/<course> pages: each has the enquiry form within the first two phone screens. They also
// cover the short routes: Pharm.D Post Baccalaureate on the Pharm.D page, Lateral Entry on the B.Pharm page.

export type HomeCourseIcon = "stethoscope" | "pill" | "flask"
export type HomeCourse = { label: string; hint: string; href: string; icon: HomeCourseIcon }

export const HOME_COURSES: ReadonlyArray<HomeCourse> = [
  { label: "Pharm.D", hint: "Regular and PB", href: "/admissions/pharm.d", icon: "stethoscope" },
  { label: "B.Pharm", hint: "Regular and Lateral", href: "/admissions/b.pharm", icon: "pill" },
  { label: "M.Pharm", hint: "2 years, PG", href: "/admissions/m.pharm", icon: "flask" },
]
