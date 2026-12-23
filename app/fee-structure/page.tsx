'use client'
import EnquirySection from '@/components/lead/EnquirySection'
import Link from 'next/link'

import Header from '@/components/Header'
import { NEXT_YEAR_FEE_NOTE } from '@/lib/admission-year';

export default function FeeStructurePage() {
  return (
    <div className="min-h-screen bg-[#FBFBEE] flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12 lg:py-16">

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#032816] mb-3 sm:mb-4">
            Fee Structure 2026-27
          </h1>

          <p className="text-sm sm:text-base text-gray-600 mb-8 sm:mb-10">
            Fees for the academic year 2026-27. Government-quota (GQ) fees: As Per Government Norm; management-quota (MQ) fees are the college&apos;s tuition. {NEXT_YEAR_FEE_NOTE}
          </p>

          <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
            <table className="w-full text-sm sm:text-base border-collapse">
              <thead>
                <tr className="bg-[#0b6d41] text-white">
                  <th colSpan={5} className="px-4 py-3 text-center text-base sm:text-lg font-bold tracking-wide">
                    PHARMACY
                  </th>
                </tr>
                <tr className="bg-[#ffde59] text-[#032816]">
                  <th className="px-4 py-3 text-left font-semibold border border-[#0f8f56]">COURSE</th>
                  <th className="px-4 py-3 text-left font-semibold border border-[#0f8f56]">PROGRAMS</th>
                  <th className="px-4 py-3 text-center font-semibold border border-[#0f8f56]">GQ</th>
                  <th className="px-4 py-3 text-center font-semibold border border-[#0f8f56]">MQ</th>
                  <th className="px-4 py-3 text-center font-semibold border border-[#0f8f56]">REMARKS</th>
                </tr>
              </thead>
              <tbody>
                {/* Bachelor Pharmacy UG */}
                <tr className="bg-white hover:bg-[#f0f7f0] transition-colors">
                  <td rowSpan={2} className="px-4 py-3 font-semibold text-[#032816] border border-gray-200 align-middle">
                    BACHELOR PHARMACY UG
                  </td>
                  <td className="px-4 py-3 border border-gray-200">B.Pharm</td>
                  <td className="px-4 py-3 text-center border border-gray-200 text-[#0b6d41] font-medium text-xs sm:text-sm">As Per Government Norm</td>
                  <td className="px-4 py-3 text-center border border-gray-200 font-semibold">₹1,40,000</td>
                  <td className="px-4 py-3 text-center border border-gray-200">—</td>
                </tr>
                <tr className="bg-[#f9fdf9] hover:bg-[#f0f7f0] transition-colors">
                  <td className="px-4 py-3 border border-gray-200">B.Pharm (LE)</td>
                  <td className="px-4 py-3 text-center border border-gray-200 text-[#0b6d41] font-medium text-xs sm:text-sm">As Per Government Norm</td>
                  <td className="px-4 py-3 text-center border border-gray-200 font-semibold">₹1,00,000</td>
                  <td className="px-4 py-3 text-center border border-gray-200">—</td>
                </tr>

                {/* Doctor of Pharmacy UG */}
                <tr className="bg-white hover:bg-[#f0f7f0] transition-colors">
                  <td rowSpan={4} className="px-4 py-3 font-semibold text-[#032816] border border-gray-200 align-middle">
                    DOCTOR OF PHARMACY UG
                  </td>
                  <td className="px-4 py-3 border border-gray-200">Pharm.D</td>
                  <td className="px-4 py-3 text-center border border-gray-200 text-[#0b6d41] font-medium text-xs sm:text-sm">As Per Government Norm</td>
                  <td className="px-4 py-3 text-center border border-gray-200 font-semibold">₹2,75,000</td>
                  <td className="px-4 py-3 text-center border border-gray-200 text-sm">Dayscholar</td>
                </tr>
                <tr className="bg-[#f9fdf9] hover:bg-[#f0f7f0] transition-colors">
                  <td className="px-4 py-3 border border-gray-200">Pharm.D</td>
                  <td className="px-4 py-3 text-center border border-gray-200 text-[#0b6d41] font-medium text-xs sm:text-sm">As Per Government Norm</td>
                  <td className="px-4 py-3 text-center border border-gray-200 font-semibold">₹3,25,000</td>
                  <td className="px-4 py-3 text-center border border-gray-200 text-sm">With Hostel</td>
                </tr>
                <tr className="bg-white hover:bg-[#f0f7f0] transition-colors">
                  <td className="px-4 py-3 border border-gray-200">Pharm.D (PB)</td>
                  <td className="px-4 py-3 text-center border border-gray-200 text-[#0b6d41] font-medium text-xs sm:text-sm">As Per Government Norm</td>
                  <td className="px-4 py-3 text-center border border-gray-200 font-semibold">₹70,000</td>
                  <td className="px-4 py-3 text-center border border-gray-200 text-sm">Dayscholar</td>
                </tr>
                <tr className="bg-[#f9fdf9] hover:bg-[#f0f7f0] transition-colors">
                  <td className="px-4 py-3 border border-gray-200">Pharm.D (PB)</td>
                  <td className="px-4 py-3 text-center border border-gray-200 text-[#0b6d41] font-medium text-xs sm:text-sm">As Per Government Norm</td>
                  <td className="px-4 py-3 text-center border border-gray-200 font-semibold">₹1,50,000</td>
                  <td className="px-4 py-3 text-center border border-gray-200 text-sm">With Hostel</td>
                </tr>

                {/* Pharmacy PG (M.Pharm) */}
                <tr className="bg-white hover:bg-[#f0f7f0] transition-colors">
                  <td rowSpan={6} className="px-4 py-3 font-semibold text-[#032816] border border-gray-200 align-middle">
                    PHARMACY PG (M.PHARM)
                  </td>
                  <td className="px-4 py-3 border border-gray-200">Pharmaceutics</td>
                  <td className="px-4 py-3 text-center border border-gray-200 text-[#0b6d41] font-medium text-xs sm:text-sm">As Per Government Norm</td>
                  <td className="px-4 py-3 text-center border border-gray-200 font-semibold">₹75,000</td>
                  <td className="px-4 py-3 text-center border border-gray-200">—</td>
                </tr>
                <tr className="bg-[#f9fdf9] hover:bg-[#f0f7f0] transition-colors">
                  <td className="px-4 py-3 border border-gray-200">Pharma. Chemistry</td>
                  <td className="px-4 py-3 text-center border border-gray-200 text-[#0b6d41] font-medium text-xs sm:text-sm">As Per Government Norm</td>
                  <td className="px-4 py-3 text-center border border-gray-200 font-semibold">₹75,000</td>
                  <td className="px-4 py-3 text-center border border-gray-200">—</td>
                </tr>
                <tr className="bg-white hover:bg-[#f0f7f0] transition-colors">
                  <td className="px-4 py-3 border border-gray-200">Pharmacology</td>
                  <td className="px-4 py-3 text-center border border-gray-200 text-[#0b6d41] font-medium text-xs sm:text-sm">As Per Government Norm</td>
                  <td className="px-4 py-3 text-center border border-gray-200 font-semibold">₹75,000</td>
                  <td className="px-4 py-3 text-center border border-gray-200">—</td>
                </tr>
                <tr className="bg-[#f9fdf9] hover:bg-[#f0f7f0] transition-colors">
                  <td className="px-4 py-3 border border-gray-200">Pharma. Analysis</td>
                  <td className="px-4 py-3 text-center border border-gray-200 text-[#0b6d41] font-medium text-xs sm:text-sm">As Per Government Norm</td>
                  <td className="px-4 py-3 text-center border border-gray-200 font-semibold">₹75,000</td>
                  <td className="px-4 py-3 text-center border border-gray-200">—</td>
                </tr>
                <tr className="bg-white hover:bg-[#f0f7f0] transition-colors">
                  <td className="px-4 py-3 border border-gray-200">Pharmacy Practice</td>
                  <td className="px-4 py-3 text-center border border-gray-200 text-[#0b6d41] font-medium text-xs sm:text-sm">As Per Government Norm</td>
                  <td className="px-4 py-3 text-center border border-gray-200 font-semibold">₹75,000</td>
                  <td className="px-4 py-3 text-center border border-gray-200">—</td>
                </tr>
                <tr className="bg-[#f9fdf9] hover:bg-[#f0f7f0] transition-colors">
                  <td className="px-4 py-3 border border-gray-200"><Link href="/pharmaceutical-regulatory-affairs/" className="text-[#0b6d41] underline">Pharma. Regulatory Affairs</Link></td>
                  <td className="px-4 py-3 text-center border border-gray-200 text-[#0b6d41] font-medium text-xs sm:text-sm">As Per Government Norm</td>
                  <td className="px-4 py-3 text-center border border-gray-200 font-semibold">₹75,000</td>
                  <td className="px-4 py-3 text-center border border-gray-200 text-sm">New for 2026-27</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="mt-6 text-xs sm:text-sm text-gray-500">
            MQ fees shown are per annum for the academic year 2026-27. The Pharm.D and Pharm.D (PB) &quot;With Hostel&quot; rows include hostel, as listed in the college fee schedule; every other MQ amount is tuition only, and hostel is extra (room ₹27,500 to ₹72,500 a year by room type). Mess (₹42,500 or ₹62,500 a year), transport, examination and caution-deposit charges are not included in any row - confirm the last three with the admission office. GQ — Government Quota. MQ — Management Quota.
          </p>
          <p className="mt-3 text-xs sm:text-sm text-gray-500">
            * GQ: Government Quota fee - As Per Government Norm. Sources: Selection Committee, Directorate of Medical Education and Research, Tamil Nadu -{' '}
            <a href="https://tnmedicalselection.net/news/20062026234247.pdf" target="_blank" rel="noopener noreferrer" className="underline text-[#0b6d41]">B.Pharm</a>,{' '}
            <a href="https://tnmedicalselection.net/news/28082026050032.pdf" target="_blank" rel="noopener noreferrer" className="underline text-[#0b6d41]">B.Pharm (LE)</a>,{' '}
            <a href="https://tnmedicalselection.net/news/20062026232658.pdf" target="_blank" rel="noopener noreferrer" className="underline text-[#0b6d41]">Pharm.D</a> and{' '}
            <a href="https://tnmedicalselection.net/news/14082026004705.pdf" target="_blank" rel="noopener noreferrer" className="underline text-[#0b6d41]">M.Pharm</a> prospectuses 2026-27.
          </p>

          <div id="total-course-fee" className="mt-8">
            <h2 className="text-lg sm:text-xl font-bold text-[#0b6d41] mb-3">What the Whole Course Costs (Tuition Only)</h2>
            <p className="text-sm sm:text-base text-gray-700 mb-4">
              B.Pharm at JKKN College of Pharmacy costs ₹5,60,000 in tuition over 4 years at the 2026-27 management-quota rate of ₹1,40,000 a year. Government-quota seats follow the government norm.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-[#0b6d41] text-white">
                    <th className="px-4 py-3 text-left border border-gray-200">Course</th>
                    <th className="px-4 py-3 text-center border border-gray-200">Per year (MQ, 2026-27)</th>
                    <th className="px-4 py-3 text-center border border-gray-200">Years</th>
                    <th className="px-4 py-3 text-center border border-gray-200">Tuition total</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['B.Pharm', '₹1,40,000', '4', '₹5,60,000'],
                    ['B.Pharm (Lateral Entry)', '₹1,00,000', '3', '₹3,00,000'],
                    ['M.Pharm', '₹75,000', '2', '₹1,50,000'],
                  ].map(([course, perYear, years, total]) => (
                    <tr key={course} className="bg-white">
                      <td className="px-4 py-3 border border-gray-200">{course}</td>
                      <td className="px-4 py-3 text-center border border-gray-200">{perYear}</td>
                      <td className="px-4 py-3 text-center border border-gray-200">{years}</td>
                      <td className="px-4 py-3 text-center border border-gray-200 font-semibold">{total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs sm:text-sm text-gray-500">
              Totals assume the yearly fee stays the same. Hostel, mess, transport, examination and caution deposit are extra.
            </p>
          </div>

        </div>
      </main>
      {/* Enquiry form (user's call 2026-11-13): an admission page with no form of its own. */}
      <EnquirySection sourcePage="fee-structure" />

    </div>
  )
}
