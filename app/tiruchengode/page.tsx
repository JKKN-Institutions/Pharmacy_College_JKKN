'use client';

import CityLandingPage, { CityLandingConfig } from '@/components/CityLandingPage';

const config: CityLandingConfig = {
  city: 'Tiruchengode',
  slug: 'tiruchengode',
  district: 'Namakkal',
  distance: '26 km',
  travelTime: '~30 minutes',
  routeText: 'Tiruchengode–Komarapalayam road — direct route within Namakkal district',
  busText: 'Frequent TNSTC and private buses operate between Tiruchengode and Komarapalayam throughout the day',
  pageTitle: 'Pharmacy College near Tiruchengode',
  snippetAnswer:
    'JKKN College of Pharmacy is a PCI-approved, NAAC-accredited (A) pharmacy college about 26 km from Tiruchengode, in Komarapalayam, in the same Namakkal district. The college offers B.Pharm, M.Pharm, and Pharm.D programmes with Pharm.D hospital training through Government Headquarters Hospital, Erode and 78% campus placements (2024-25).',
  whyText:
    'Tiruchengode is a major taluk town in Namakkal district, just 26 km from JKKN — close enough for a comfortable daily commute. Learners from Tiruchengode get a PCI-approved pharmacy education in their own district without relocating to a metro city.',
  commuteText:
    'Just 26 km from Tiruchengode — about 30 minutes. Daily commute by bus or college transport is easy; hostel is also available.',
  schemaDescription:
    'JKKN College of Pharmacy is a PCI-approved, NAAC-accredited (A) pharmacy institution in Komarapalayam, Namakkal district, about 26 km from Tiruchengode. The college offers B.Pharm, M.Pharm, and Pharm.D programmes with Pharm.D hospital training through Government Headquarters Hospital, Erode.',
  areaServed: ['Tiruchengode', 'Komarapalayam', 'Namakkal', 'Erode'],
  faqs: [
    {
      question: 'Which pharmacy college is near Tiruchengode?',
      answer:
        'JKKN College of Pharmacy in Komarapalayam is about 26 km from Tiruchengode, within the same Namakkal district. It is a PCI-approved, NAAC-accredited (A) college offering B.Pharm, M.Pharm, and Pharm.D programmes with Pharm.D hospital training through Government Headquarters Hospital, Erode and 78% placements (2024-25).',
    },
    {
      question: 'How far is JKKN Pharmacy from Tiruchengode?',
      answer:
        'JKKN College of Pharmacy is approximately 26 km from Tiruchengode, around 30 minutes by road on the Tiruchengode–Komarapalayam route. TNSTC and private buses run frequently between the two towns, and college transport also serves the Tiruchengode side.',
    },
    {
      question: 'Can learners from Tiruchengode commute daily to JKKN Pharmacy?',
      answer:
        'Yes. With only about 26 km between Tiruchengode and the Komarapalayam campus, daily commute takes roughly 30 minutes by bus or college transport. Learners who prefer campus life can also opt for the separate boys and girls hostels with mess facilities.',
    },
    {
      question: 'What pharmacy courses can I study after 12th near Tiruchengode?',
      answer:
        'After 12th with Physics, Chemistry, and Mathematics or Biology, learners near Tiruchengode can join B.Pharm (4 years) or Pharm.D (6 years) at JKKN College of Pharmacy, Komarapalayam. B.Pharm graduates can continue to M.Pharm. All programmes are PCI approved.',
    },
    {
      question: 'Is JKKN College of Pharmacy PCI approved?',
      answer:
        'JKKN College of Pharmacy holds full approval from the Pharmacy Council of India for all programmes. All degrees are recognised nationally, and graduates are eligible for pharmacist registration across India through the respective state pharmacy councils.',
    },
    {
      question: 'How can I apply for admission at JKKN Pharmacy from Tiruchengode?',
      answer:
        'Applications for JKKN College of Pharmacy 2026-27 admission are open through the official portal at jkkn.ai/apply/jkkn-admission-2026. Learners from Tiruchengode can also visit the campus in Komarapalayam — about 30 minutes away — or call +91-9345855001 for admission guidance.',
    },
  ],
  exploreCities: [
    { city: 'Namakkal', distance: '65 km', href: '/namakkal/' },
    { city: 'Salem', distance: '57 km', href: '/salem/' },
    { city: 'Erode', distance: '18 km', href: '/erode/' },
    { city: 'Rasipuram', distance: '59 km', href: '/rasipuram/' },
  ],
  dateModified: '2026-07-09',
};

export default function TiruchengodePage() {
  return (
    <>
      <CityLandingPage config={config} />

      {/* OpenAEO fix 01 (2026-12-03): side-by-side list for "X or Y" questions. Rival rows are the ones already on
          /namakkal/ (September 2026). Kept in this page because CityLandingPage is shared by 11 town pages. */}
      <section id="tiruchengode-comparison" className="bg-white py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 text-center">
            Choosing a B.Pharm College near Tiruchengode
          </h2>
          <p className="text-sm sm:text-base text-gray-700 mb-6 max-w-3xl mx-auto">
            K.S. Rangasamy, Senghundhar and Swamy Vivekanandha (girls only for B.Pharm) are on the Tiruchengode side; Excel and JKKN are on the Komarapalayam side. Choose by three things: whether the college admits your son or daughter, whether it runs the pharmacy course you may want next, and the full yearly fee in writing.
          </p>
          <div className="bg-white rounded-xl overflow-x-auto shadow-sm border border-gray-100">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#0b6d41] text-white">
                <tr>
                  <th className="p-3 sm:p-4 font-semibold">College</th>
                  <th className="hidden md:table-cell p-3 sm:p-4 font-semibold">Where</th>
                  <th className="p-3 sm:p-4 font-semibold">Programmes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                <tr className="bg-[#FBFBEE]">
                  <td className="align-top p-3 sm:p-4 font-bold text-[#0b6d41]">JKKN College of Pharmacy<span className="block md:hidden mt-1 font-normal text-gray-600">Komarapalayam, 26 km from Tiruchengode</span></td>
                  <td className="hidden md:table-cell align-top p-3 sm:p-4">Komarapalayam, 26 km from Tiruchengode</td>
                  <td className="align-top p-3 sm:p-4">B.Pharm (100 seats), B.Pharm Lateral Entry, Pharm.D, M.Pharm (6 specialisations), Ph.D</td>
                </tr>
                <tr>
                  <td className="align-top p-3 sm:p-4 font-semibold text-gray-900">K.S. Rangasamy College of Pharmacy<span className="block md:hidden mt-1 font-normal text-gray-600">KSR Kalvi Nagar, Tiruchengode</span></td>
                  <td className="hidden md:table-cell align-top p-3 sm:p-4">KSR Kalvi Nagar, Tiruchengode</td>
                  <td className="align-top p-3 sm:p-4">D.Pharm, B.Pharm, B.Pharm Lateral Entry</td>
                </tr>
                <tr>
                  <td className="align-top p-3 sm:p-4 font-semibold text-gray-900">Senghundhar College of Pharmacy<span className="block md:hidden mt-1 font-normal text-gray-600">Kumaramangalam, Tiruchengode</span></td>
                  <td className="hidden md:table-cell align-top p-3 sm:p-4">Kumaramangalam, Tiruchengode</td>
                  <td className="align-top p-3 sm:p-4">D.Pharm, B.Pharm, M.Pharm</td>
                </tr>
                <tr>
                  <td className="align-top p-3 sm:p-4 font-semibold text-gray-900">Swamy Vivekanandha College of Pharmacy<span className="block md:hidden mt-1 font-normal text-gray-600">Elaiyampalayam, Tiruchengode</span></td>
                  <td className="hidden md:table-cell align-top p-3 sm:p-4">Elaiyampalayam, Tiruchengode</td>
                  <td className="align-top p-3 sm:p-4">D.Pharm, B.Pharm, B.Pharm Lateral Entry and Pharm.D (girls only); M.Pharm and Ph.D (co-ed); NBA accredited</td>
                </tr>
                <tr>
                  <td className="align-top p-3 sm:p-4 font-semibold text-gray-900">Excel College of Pharmacy<span className="block md:hidden mt-1 font-normal text-gray-600">Pallakkapalayam, Komarapalayam</span></td>
                  <td className="hidden md:table-cell align-top p-3 sm:p-4">Pallakkapalayam, Komarapalayam</td>
                  <td className="align-top p-3 sm:p-4">D.Pharm, B.Pharm, B.Pharm Lateral Entry, Pharm.D, M.Pharm (Pharmaceutics, Pharmacy Practice)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-sm sm:text-base text-gray-700">
            <strong>Another college may suit you better if</strong> you want D.Pharm, a girls-only B.Pharm campus (Swamy Vivekanandha), or a college closer to Tiruchengode town.
          </p>
          <p className="mt-3 text-sm sm:text-base text-gray-700">
            <strong>JKKN may suit you if</strong> you want Pharm.D with hospital training through Government Headquarters Hospital, Erode, a choice of six M.Pharm specialisations later, or a fee you can read before you visit: B.Pharm is ₹1,40,000 a year (2026-27, management quota, tuition only).
          </p>
          <p className="mt-4 text-xs text-gray-500">
            Programme lists for other colleges come from their own websites or public listings (September 2026) and can change. Confirm with the college.
          </p>
        </div>
      </section>
    </>
  );
}
