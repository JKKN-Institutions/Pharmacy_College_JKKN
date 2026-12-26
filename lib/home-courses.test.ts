import { existsSync, readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { HOME_COURSES } from "./home-courses"

describe("homepage course cards", () => {
  it("every card opens a real page that carries the enquiry form", () => {
    for (const { href, label } of HOME_COURSES) {
      const file = `app${href}/page.tsx`
      expect(existsSync(file), label).toBe(true)
      expect(readFileSync(file, "utf8"), label).toMatch(/<(PharmacyEnquiryForm|BlogEnquiryBox)/)
    }
  })

  it("no label or address twice", () => {
    expect(new Set(HOME_COURSES.map((c) => c.label)).size).toBe(HOME_COURSES.length)
    expect(new Set(HOME_COURSES.map((c) => c.href)).size).toBe(HOME_COURSES.length)
  })
})
