import { describe, expect, it } from 'vitest'
import { generateBreadcrumbs } from '../../utils/breadcrumbs'
import { ADMISSION_YEAR_FIXES } from './admission-year'

describe('blog breadcrumbs', () => {
  const slugs = [...Object.keys(ADMISSION_YEAR_FIXES), 'pharmd-counselling-tamil-nadu-2026-guide', 'pharmd-salary-career-scope-india-2026']
  it.each(slugs)('%s does not show the old year', (slug) => {
    expect(generateBreadcrumbs(`/blog/campus/${slug}/`).at(-1)?.name).not.toContain('2026')
  })
  it('still names a normal post from its slug', () => {
    expect(generateBreadcrumbs('/blog/campus/pharm-d-eligibility-and-the-age-question/').at(-1)?.name).toMatch(/Eligibility/)
  })
})
