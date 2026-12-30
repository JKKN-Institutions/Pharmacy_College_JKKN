'use client'

// All 124 colleges stay in the HTML; the button only opens the rest of the list. A district shows all of its rows.
import { useState } from 'react'
import { BPHARM_COLLEGES_TN, BPHARM_DISTRICTS } from '@/lib/bpharm-colleges-tn'

const FIRST = 12
const CELL = 'px-4 py-2.5 align-middle max-md:block max-md:p-0'

export default function BPharmList() {
  const [district, setDistrict] = useState('All')
  const [open, setOpen] = useState(false)
  const shown = district === 'All' ? BPHARM_COLLEGES_TN : BPHARM_COLLEGES_TN.filter((c) => c.district === district)
  const short = district === 'All' && !open
  return (
    <>
      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
        <label htmlFor="bp-district" className="text-[15px] font-semibold text-[#032816]">District</label>
        <select
          id="bp-district"
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          className="min-h-[46px] rounded-xl border border-[#7da892] bg-white px-3 text-base text-[#032816]"
        >
          <option value="All">All districts ({BPHARM_COLLEGES_TN.length})</option>
          {BPHARM_DISTRICTS.map((d) => (
            <option key={d.name} value={d.name}>{d.name} ({d.count})</option>
          ))}
        </select>
        <span aria-live="polite" className="text-sm text-[#46564d]">
          {shown.length} {shown.length === 1 ? 'college' : 'colleges'}, {shown.reduce((a, c) => a + c.seats, 0).toLocaleString('en-IN')} B.Pharm seats
        </span>
      </div>
      <div className="mt-3 overflow-hidden rounded-2xl border border-[#d9e7df] bg-white">
        <table className="w-full border-collapse text-left text-[15px] text-[#46564d] max-md:block">
          <thead className="bg-[#dff1e7] text-[#064a2a] max-md:sr-only">
            <tr>
              {['College', 'District', 'Since*', 'B.Pharm seats'].map((t) => (
                <th key={t} scope="col" className="px-4 py-3 font-semibold">{t}</th>
              ))}
            </tr>
          </thead>
          <tbody className="max-md:block">
            {shown.map((c, i) => (
              <tr
                key={c.name + c.district}
                className={`border-t border-[#d9e7df] max-md:relative max-md:px-4 max-md:py-2.5 max-md:first:border-t-0 ${c.jkkn ? 'bg-[#dff1e7]' : ''} ${short && i >= FIRST ? 'hidden' : 'max-md:block'}`}
              >
                <th scope="row" className={`${CELL} font-semibold leading-snug text-[#032816] max-md:pr-20`}>{c.name}{c.govt ? ' (Government)' : ''}</th>
                <td className={`${CELL} max-md:!inline max-md:text-sm max-md:after:content-[',_since_']`}>{c.district}</td>
                <td className={`${CELL} whitespace-nowrap max-md:!inline max-md:text-sm`}>{c.since}</td>
                <td className={`${CELL} max-md:absolute max-md:right-4 max-md:top-2.5 font-bold text-[#0b6d41]`}>
                  {c.seats}<span className="text-sm font-normal text-[#46564d] md:hidden"> seats</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {district === 'All' && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="mt-3 flex min-h-[48px] w-full items-center justify-center rounded-xl border border-[#7da892] bg-white px-5 font-semibold text-[#0b6d41] hover:bg-[#f1f8f4]"
        >
          {open ? 'Show fewer colleges' : `See all ${BPHARM_COLLEGES_TN.length} colleges`}
        </button>
      )}
    </>
  )
}
