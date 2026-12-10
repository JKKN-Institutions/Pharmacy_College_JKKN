// One row per college in a district, joined across the three university lists by exact name:
//   B.Pharm 2026-27 (lib/bpharm-colleges-tn.ts), Pharm.D 2025-26 (lib/pharmd-colleges-tn.ts),
//   M.Pharm 2025-26 (lib/mpharm-colleges-tn.ts).
// Built 2026-12-10 for the Erode and Dharmapuri pages. JKKN's own rows are left out - the pages describe
// JKKN separately. A college missing from a list shows null for that programme, never a guess.
import { BPHARM_COLLEGES_TN } from './bpharm-colleges-tn'
import { PHARMD_COLLEGES_TN } from './pharmd-colleges-tn'
import { MPHARM_COLLEGES_TN } from './mpharm-colleges-tn'

export type DistrictPharmacyCollege = {
  name: string
  /** B.Pharm sanctioned intake on the 2026-27 list, or null when not on it */
  bpharmSeats: number | null
  /** Pharm.D sanctioned intake on the 2025-26 list, or null when not on it */
  pharmdSeats: number | null
  /** M.Pharm specialisations on the 2025-26 list (0 when not on it) */
  mpharmBranches: number
}

export function districtPharmacyColleges(district: string): DistrictPharmacyCollege[] {
  const inDistrict = <T extends { district: string; jkkn?: boolean }>(list: T[]) =>
    list.filter((c) => c.district === district && !c.jkkn)
  const b = inDistrict(BPHARM_COLLEGES_TN)
  const d = inDistrict(PHARMD_COLLEGES_TN)
  const m = inDistrict(MPHARM_COLLEGES_TN)
  const names: string[] = []
  for (const c of [...b, ...d, ...m]) if (!names.includes(c.name)) names.push(c.name)
  return names.map((name) => ({
    name,
    bpharmSeats: b.find((c) => c.name === name)?.seats ?? null,
    pharmdSeats: d.find((c) => c.name === name)?.seats ?? null,
    mpharmBranches: m.find((c) => c.name === name)?.branches.length ?? 0,
  }))
}

/** "B.Pharm (100 seats) · Pharm.D (30 seats) · M.Pharm (4 specialisations)" - only what the lists show. */
export function programmeLine(c: DistrictPharmacyCollege): string {
  const parts: string[] = []
  if (c.bpharmSeats != null) parts.push(`B.Pharm (${c.bpharmSeats} seats)`)
  if (c.pharmdSeats != null) parts.push(`Pharm.D (${c.pharmdSeats} seats)`)
  if (c.mpharmBranches > 0) parts.push(`M.Pharm (${c.mpharmBranches} specialisation${c.mpharmBranches === 1 ? '' : 's'})`)
  return parts.join(' · ')
}
