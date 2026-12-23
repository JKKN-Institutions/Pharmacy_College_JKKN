import { describe, expect, it } from 'vitest'
import { withAdmissionYear } from './admission-year'

const post = (slug: string, content: string, title = 't') => ({ slug, title, excerpt: null, content, seo: { title, description: null } })

describe('withAdmissionYear', () => {
  it('moves the title and dates of a guide post, keeps the fee year', () => {
    const slug = 'bpharm-course-at-jkkn-college-of-pharmacy-complete-guide-for-2026-admissions'
    const out = withAdmissionYear(post(slug, '<h2>B.Pharm Fee Structure 2026</h2><p>Contact for B.Pharm Admission 2026</p>', 'Complete Guide for 2026 Admissions'))
    expect(out.title).toBe('Complete Guide for 2027 Admissions')
    expect(out.content).toBe('<h2>B.Pharm Fee Structure 2026-27</h2><p>Contact for B.Pharm Admission 2027-28</p>')
  })
  it('leaves every other post alone', () => {
    const other = post('pharm-d-government-colleges-tamil-nadu', 'In 2026-27, round 1 offered 976 seats')
    expect(withAdmissionYear(other)).toBe(other)
  })
})
