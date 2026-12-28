import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { PHARMD_COLLEGES_TN } from "./pharmd-colleges-tn"

const page = readFileSync("app/pharm-d/page.tsx", "utf8")
const admission = readFileSync("app/admissions/pharm.d/page.tsx", "utf8")

describe("Pharm.D pages answer the search first (2026-12-28)", () => {
  it("the title's number of colleges is the length of the official list", () => {
    const layout = readFileSync("app/pharm-d/layout.tsx", "utf8")
    expect(layout.split(`List of ${PHARMD_COLLEGES_TN.length}, Seats | JKKN`).length - 1).toBe(3)
  })

  it("form and college list come before the long 'What is Pharm.D' text", () => {
    const at = (s: string) => page.indexOf(s)
    expect(at('sourcePage="pharm-d-top"')).toBeLessThan(at('id="pharmd-colleges-list"'))
    expect(at('id="pharmd-colleges-list"')).toBeLessThan(at("What is Pharm.D (Doctor of Pharmacy)?</h2>"))
  })

  it("the short date box and the full list on the admission page agree", () => {
    for (const [short, long] of [
      ["21 June to 12 July 2026", /21\.06\.2026.*extended to 12\.07\.2026/],
      ["12 August 2026", /12\.08\.2026/],
      ["11 September 2026", /Result 11\.09\.2026/],
      ["28 October 2026", /28\.10\.2026/],
    ] as const) {
      expect(admission).toContain(short)
      expect(admission).toMatch(long)
    }
  })
})
