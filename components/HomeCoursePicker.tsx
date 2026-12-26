"use client"

import Link from "next/link"
import { FlaskConical, Pill, Stethoscope, type LucideIcon } from "lucide-react"
import { HOME_COURSES, type HomeCourseIcon } from "@/lib/home-courses"
import { sendGaEvent } from "@/lib/ga-event"

// Course cards right under the homepage H1 (lib/home-courses.ts says why). White icon cards = the user's
// pick of 6 designs, 2026-12-26; the same card is on every JKKN college homepage. Plain links, so they
// work without JavaScript; the tap is counted in GA4 as course_pick (no name, no phone).
// This site sets sm to 375px, so the wide layout uses min-[640px].

const ICONS: Record<HomeCourseIcon, LucideIcon> = {
  stethoscope: Stethoscope,
  pill: Pill,
  flask: FlaskConical,
}

export default function HomeCoursePicker() {
  return (
    <nav aria-label="Choose your course">
      <p className="mb-3 text-base font-semibold text-white">Which course are you looking for?</p>
      <ul className="grid grid-cols-3 gap-2.5">
        {HOME_COURSES.map(({ label, hint, href, icon }) => {
          const Icon = ICONS[icon]
          return (
            <li key={href} className="min-w-0">
              <Link
                href={href}
                onClick={() => sendGaEvent("course_pick", { program: label, button_text: label, event_label: "home" })}
                className="group flex h-full flex-col gap-[7px] rounded-[14px] bg-white p-2.5 text-left shadow-[0_1px_2px_rgba(3,40,22,0.08),0_6px_16px_rgba(3,40,22,0.07)] transition-colors hover:bg-[#0b6d41] active:bg-[#0b6d41] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffde59] touch-manipulation min-[640px]:flex-row min-[640px]:items-center min-[640px]:gap-3 min-[640px]:px-3 lg:flex-col lg:items-start lg:gap-[7px] xl:flex-row xl:items-center xl:gap-3"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-[#dff1e6] text-[#0b6d41] transition-colors group-hover:bg-[#ffde59] group-hover:text-[#032816] min-[640px]:h-10 min-[640px]:w-10">
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-bold leading-[1.2] text-[#032816] transition-colors group-hover:text-white group-active:text-white min-[640px]:text-[14px]">{label}</span>
                  <span className="mt-0.5 block text-xs leading-[1.35] text-[#53625a] transition-colors group-hover:text-white group-active:text-white">{hint}</span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
