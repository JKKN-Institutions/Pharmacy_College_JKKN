import { describe, expect, it } from 'vitest'
import { generateBreadcrumbs } from '../utils/breadcrumbs'

// Google's BreadcrumbList rule: every crumb except the last needs an `item` URL. The JSON-LD in
// components/Breadcrumb.tsx writes `item` only when a crumb has a url, so a middle crumb without one
// fails the check (GSC URL Inspection 2026-12-01: /pharm-d/, /m-pharmacy/, /b-pharmacy/, blog posts).
const PATHS = [
  '/pharm-d/',
  '/m-pharmacy/',
  '/b-pharmacy/',
  '/b-pharmacy-lateral-entry/',
  '/phd/',
  '/pharmacology/',
  '/pharmaceutical-regulatory-affairs/',
  '/blog/',
  '/blog/campus/pharmd-counselling-tamil-nadu-2026-guide/',
  '/blog/best-pharmacy-colleges-tamil-nadu/',
  '/admissions/',
  '/institutional-strategic-plan/',
]

describe('generateBreadcrumbs', () => {
  it.each(PATHS)('every crumb before the last has a url: %s', (path) => {
    const crumbs = generateBreadcrumbs(path)
    expect(crumbs.length).toBeGreaterThan(1)
    crumbs.slice(0, -1).forEach((c) => expect(c.url, `${path} -> ${c.name}`).toBeTruthy())
  })

  it('programme pages skip the page-less "Programmes Offered" crumb', () => {
    expect(generateBreadcrumbs('/pharm-d/').map((c) => c.name)).toEqual(['Home', 'Pharm.D'])
    expect(generateBreadcrumbs('/pharmacology/').map((c) => c.name)).toEqual(['Home', 'M.Pharmacy', 'Pharmacology'])
  })

  it('campus blog posts go Home > Blog > post', () => {
    const names = generateBreadcrumbs('/blog/campus/pharmd-counselling-tamil-nadu-2026-guide/').map((c) => c.name)
    expect(names.length).toBe(3)
    expect(names.slice(0, 2)).toEqual(['Home', 'Blog'])
  })
})
