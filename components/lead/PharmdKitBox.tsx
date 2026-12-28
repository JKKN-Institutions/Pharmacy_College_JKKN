// Name + mobile, then the Pharm.D counselling PDF opens in the same tap (plan step 9, 2026-12-28).
//
// Same path as the Call / WhatsApp form: the lead goes to /api/enquiry/ with keepalive while the PDF opens, because a
// browser opens a new tab only during the tap. The PDF is given even when the CRM does not answer: it was promised.
// CRM tag: pharmacy-<sourcePage>, so PDF leads are counted apart. No name or phone goes to GA4.

"use client"

import { useActionState, useEffect, useId, useRef, useState, type FormEvent } from "react"
import { submitPharmacyEnquiry, type PharmacyEnquiryState } from "@/app/actions/pharmacy-enquiry"
import CampaignFields from "@/components/lead/CampaignFields"
import { toTenDigitMobile } from "@/components/lead/PharmacyEnquiryForm"
import { GATE_PHONE_DISPLAY, telGateUrl, whatsappGateUrl } from "@/lib/call-gate"
import { ENQUIRY_DONE_KEY, writeStore } from "@/lib/enquiry-store"
import { sendGaEvent } from "@/lib/ga-event"
import { sendMetaLead } from "@/lib/meta-lead"
import { DEFAULT_PROGRAMME_BY_PAGE } from "@/lib/pharmacy-programmes"
import { PHARMD_KIT_PDF } from "@/lib/pharmd-kit"

const PHARMD_ID = DEFAULT_PROGRAMME_BY_PAGE["pharm-d"]

export default function PharmdKitBox({ sourcePage }: { sourcePage: string }) {
  const uid = useId()
  const [state, formAction] = useActionState<PharmacyEnquiryState | null, FormData>(submitPharmacyEnquiry, null)
  const [opened, setOpened] = useState(false)
  const [refused, setRefused] = useState(false)
  const doneBox = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!opened) return
    // The box gets shorter than the form, so on a phone its top (message + PDF button) would sit above the screen.
    doneBox.current?.scrollIntoView({ block: "start" })
    doneBox.current?.focus({ preventScroll: true })
  }, [opened])

  const track = (event: string, extra: Record<string, string> = {}) =>
    sendGaEvent(event, { source_page: sourcePage, page_path: window.location.pathname, ...extra })

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    // Also stops React's form action; that one runs only when JavaScript is off.
    e.preventDefault()
    const form = e.currentTarget
    const nameBox = form.elements.namedItem("name") as HTMLInputElement | null
    if (nameBox) nameBox.setCustomValidity(nameBox.value.trim().length < 2 ? "Please enter your full name." : "")
    if (!form.reportValidity()) return

    const body = new URLSearchParams()
    new FormData(form).forEach((value, key) => {
      if (typeof value === "string") body.append(key, value)
    })
    const request = fetch("/api/enquiry/", { method: "POST", body, keepalive: true })
    const tab = window.open(PHARMD_KIT_PDF, "_blank")
    if (tab) tab.opener = null
    track("pdf_open", { file: "pharmd-kit" })
    setOpened(true)

    request
      .then(async (res) => {
        const result = (await res.json().catch(() => null)) as PharmacyEnquiryState | null
        if (!res.ok || !result?.success) {
          setRefused(true)
          track("lead_form_error", { form_name: "pharmacy_enquiry" })
          return
        }
        writeStore(ENQUIRY_DONE_KEY, new Date().toISOString())
        track(result.duplicate ? "lead_form_duplicate" : "lead_form_submit", {
          form_name: "pharmacy_enquiry",
          programme: PHARMD_ID,
          destination: "crm",
        })
        if (!result.duplicate) sendMetaLead(sourcePage)
      })
      // The browser lost the answer (the PDF took the screen); keepalive has usually delivered the lead.
      .catch(() => track("lead_form_unconfirmed", { form_name: "pharmacy_enquiry" }))
  }

  const card =
    "scroll-mt-28 mx-auto max-w-xl rounded-[20px] bg-white p-4 text-left text-[#032816] shadow-[0_18px_40px_rgba(3,40,22,0.18)] min-[640px]:p-6"

  if (opened || state?.success) {
    return (
      <div id="pharmd-kit" ref={doneBox} tabIndex={-1} role="status" className={`${card} space-y-3 text-center focus:outline-none`}>
        <p className="text-lg font-semibold">Your PDF is ready</p>
        <a
          href={PHARMD_KIT_PDF}
          target="_blank"
          rel="noopener"
          className="block w-full rounded-full bg-[#0b6d41] px-4 py-4 text-[16px] font-bold leading-6 text-white hover:bg-[#095a36]"
        >
          Did not open? Open the PDF
        </a>
        {refused && (
          <p className="text-sm text-[#b42318]" role="alert">
            We could not save your number. To talk to us, please call or send a WhatsApp message.
          </p>
        )}
        <p className="text-sm text-[#4b5563]">Questions about Pharm.D at JKKN?</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href={telGateUrl} className="inline-flex min-h-[44px] items-center rounded-full border-[1.5px] border-[#0b6d41] px-4 text-sm font-semibold text-[#0b6d41]">
            Call {GATE_PHONE_DISPLAY}
          </a>
          <a
            href={whatsappGateUrl(PHARMD_ID, "/pharm-d/")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center rounded-full bg-[#25d366] px-4 text-sm font-semibold text-[#032816]"
          >
            WhatsApp
          </a>
        </div>
      </div>
    )
  }

  const inputCls =
    "w-full bg-white border-[1.5px] border-[#75867e] rounded-xl px-4 py-3 text-[16px] leading-6 text-[#1f2a24] placeholder:text-[#5f6b66] focus:outline-none focus:border-[#0b6d41] focus:ring-[3px] focus:ring-[#0b6d41]/20"
  const labelCls = "block text-sm font-semibold mb-1.5"

  return (
    <div id="pharmd-kit" className={card}>
      <h3 className="text-xl font-bold leading-7">Free PDF: last marks of 51 Pharm.D colleges</h3>
      <p className="mt-1.5 text-[15px] leading-6 text-[#33443b]">
        Round 1 and round 2 marks for 2026, documents to keep ready, and a college choice sheet.
      </p>
      <table className="mt-3 w-full border-collapse text-sm">
        <caption className="sr-only">Sample: lowest mark out of 200 that got a government quota seat, 2026</caption>
        <thead className="bg-[#e6f2ec]">
          <tr>
            <th scope="col" className="px-2 py-1.5 text-left font-semibold">Sample (out of 200)</th>
            <th scope="col" className="whitespace-nowrap px-2 py-1.5 text-right font-semibold">Round 1</th>
            <th scope="col" className="whitespace-nowrap px-2 py-1.5 text-right font-semibold">Round 2</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="px-2 py-1.5">Vellalar, Erode</td>
            <td className="px-2 py-1.5 text-right">155.5</td>
            <td className="px-2 py-1.5 text-right">140.5</td>
          </tr>
          <tr className="border-t border-[#d9e4dd]">
            <td className="px-2 py-1.5">JKKN, Namakkal</td>
            <td className="px-2 py-1.5 text-right">159.5</td>
            <td className="px-2 py-1.5 text-right">129.5</td>
          </tr>
        </tbody>
      </table>

      <form action={formAction} onSubmit={onSubmit} className="mt-4 space-y-3">
        <input type="hidden" name="source_page" value={sourcePage} />
        <input type="hidden" name="programme" value={PHARMD_ID} />
        <CampaignFields />
        {/* Honeypot, same as PharmacyEnquiryForm (the autoComplete token is made up on purpose there). */}
        <input
          type="text"
          name="company_website"
          tabIndex={-1}
          autoComplete="hp-ignore"
          aria-hidden="true"
          className="absolute left-[-9999px] h-0 w-0 opacity-0"
        />
        <div>
          <label htmlFor={`${uid}-name`} className={labelCls}>
            Your Name <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-name`}
            type="text"
            name="name"
            autoComplete="name"
            required
            minLength={2}
            placeholder="Enter your full name"
            onInput={(e) => e.currentTarget.setCustomValidity("")}
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor={`${uid}-phone`} className={labelCls}>
            Mobile Number <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-phone`}
            type="tel"
            name="phone"
            autoComplete="tel-national"
            inputMode="numeric"
            required
            pattern="[6-9][0-9]{9}"
            title="10-digit mobile number starting with 6, 7, 8 or 9"
            placeholder="10-digit mobile number"
            onInput={(e) => {
              const box = e.currentTarget
              const tenDigits = toTenDigitMobile(box.value)
              if (tenDigits !== box.value) box.value = tenDigits
            }}
            className={inputCls}
          />
        </div>
        {state && !state.success && state.error && (
          <p className="text-sm text-[#b42318]" role="alert">{state.error}</p>
        )}
        <button
          type="submit"
          className="w-full rounded-full bg-[#0b6d41] py-4 text-[16px] font-bold leading-6 text-white transition-colors hover:bg-[#095a36]"
        >
          Open the PDF
        </button>
        <p className="text-center text-xs text-[#5f6b66]">
          By submitting, you agree to be contacted by our admission team.
        </p>
      </form>
    </div>
  )
}
