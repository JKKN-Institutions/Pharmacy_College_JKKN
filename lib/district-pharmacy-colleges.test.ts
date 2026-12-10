import { describe, expect, it } from 'vitest'
import { districtPharmacyColleges, programmeLine } from './district-pharmacy-colleges'

// Counts read from the university PDFs on 2026-12-10 (triple-check): Erode-district rows on the B.Pharm 2026-27
// list = 6, on the Pharm.D 2025-26 list = 6 (the same six); Dharmapuri = 10 B.Pharm (9 print "Dharmapuri", Sri
// Ayyappa prints only its taluk, Pappireddipatti) and 3 Pharm.D.
describe('districtPharmacyColleges', () => {
  it('Erode: the six colleges on the 2026-27 B.Pharm list, all six also on the Pharm.D list', () => {
    const rows = districtPharmacyColleges('Erode')
    expect(rows).toHaveLength(6)
    expect(rows.every((r) => r.bpharmSeats != null)).toBe(true)
    expect(rows.filter((r) => r.pharmdSeats === 30)).toHaveLength(6)
    expect(rows.map((r) => r.name)).toContain('JKK Munirajah Institute of Health Sciences, College of Pharmacy')
    expect(rows.map((r) => r.name)).toContain('Shree Venkateshwara College of Paramedical Sciences')
    expect(rows.some((r) => /KMR/i.test(r.name))).toBe(false)
  })

  it('Dharmapuri: 10 B.Pharm colleges, 3 of them on the Pharm.D list', () => {
    const rows = districtPharmacyColleges('Dharmapuri')
    expect(rows.filter((r) => r.bpharmSeats != null)).toHaveLength(10)
    expect(rows.filter((r) => r.pharmdSeats != null)).toHaveLength(3)
    expect(rows).toHaveLength(10)
  })

  it('never lists JKKN itself', () => {
    expect(districtPharmacyColleges('Namakkal').some((r) => /JKKN|Natarajah|Nattraja/.test(r.name))).toBe(false)
  })

  it('programme line shows only what the lists show', () => {
    expect(programmeLine({ name: 'x', bpharmSeats: 100, pharmdSeats: null, mpharmBranches: 1 })).toBe(
      'B.Pharm (100 seats) · M.Pharm (1 specialisation)',
    )
  })
})
