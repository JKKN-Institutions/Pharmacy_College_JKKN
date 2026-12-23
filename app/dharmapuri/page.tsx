'use client';

import CityLandingPage, { CityLandingConfig } from '@/components/CityLandingPage';

const config: CityLandingConfig = {
  city: 'Dharmapuri',
  slug: 'dharmapuri',
  district: 'Dharmapuri',
  distance: '110 km',
  travelTime: '~2-3 hours',
  routeText: 'Dharmapuri–Salem–Komarapalayam route via NH-44 and NH-544',
  busText: 'Buses operate on the Dharmapuri–Komarapalayam route, with frequent connections via Salem',
  pageTitle: 'Pharmacy College near Dharmapuri',
  snippetAnswer:
    'JKKN College of Pharmacy is a PCI-approved, NAAC-accredited (A) residential pharmacy college about 110 km from Dharmapuri, located in Komarapalayam beyond Salem on NH-544. The campus offers B.Pharm, M.Pharm, and Pharm.D programmes with separate hostels, Pharm.D hospital training through Government Headquarters Hospital, Erode, and 78% campus placements (2024-25).',
  whyText:
    'Dharmapuri learners looking for a quality pharmacy college in the Salem–Erode belt choose JKKN for its PCI approval, hospital training through Government Headquarters Hospital, Erode, and full residential facilities. At about 110 km via Salem, the campus hostel makes JKKN practical, with buses for weekend travel home.',
  commuteText:
    'About 110 km from Dharmapuri via Salem — around 2-3 hours. The campus hostel is the recommended option; buses via Salem make weekend travel easy.',
  schemaDescription:
    'JKKN College of Pharmacy is a PCI-approved, NAAC-accredited (A) pharmacy institution in Komarapalayam, Namakkal district, about 110 km from Dharmapuri via Salem. The college offers B.Pharm, M.Pharm, and Pharm.D programmes with Pharm.D hospital training through Government Headquarters Hospital, Erode.',
  areaServed: ['Dharmapuri', 'Salem', 'Komarapalayam', 'Namakkal'],
  faqs: [
    {
      question: 'Which is a good pharmacy college near Dharmapuri?',
      answer:
        'JKKN College of Pharmacy in Komarapalayam, about 110 km from Dharmapuri via Salem, is a PCI-approved, NAAC-accredited (A) college offering B.Pharm, M.Pharm, and Pharm.D. Pharm.D students train in hospital through Government Headquarters Hospital, Erode; the campus has separate hostels, and 78% placements (2024-25).',
    },
    {
      question: 'How far is JKKN Pharmacy from Dharmapuri?',
      answer:
        'JKKN College of Pharmacy is approximately 110 km from Dharmapuri, around 2 to 3 hours by road on the Dharmapuri–Salem–Komarapalayam route. Buses operate on this route, with frequent connections available via Salem.',
    },
    {
      question: 'Does JKKN Pharmacy provide hostel for Dharmapuri learners?',
      answer:
        'Yes. Given the 2-3 hour journey, learners from Dharmapuri stay in the separate boys and girls hostels on campus, which include mess facilities and WiFi. Buses via Salem make weekend trips home straightforward.',
    },
    {
      question: 'What pharmacy courses can I study after 12th near Dharmapuri?',
      answer:
        'After 12th with Physics, Chemistry, and Mathematics or Biology, learners from Dharmapuri can join B.Pharm (4 years) or Pharm.D (6 years) at JKKN College of Pharmacy, Komarapalayam. B.Pharm graduates can continue to M.Pharm. All programmes are PCI approved.',
    },
    {
      question: 'Is JKKN College of Pharmacy PCI approved?',
      answer:
        'JKKN College of Pharmacy holds full approval from the Pharmacy Council of India for all programmes. All degrees are recognised nationally, and graduates are eligible for pharmacist registration across India through the respective state pharmacy councils.',
    },
    {
      question: 'How can I apply for admission at JKKN Pharmacy from Dharmapuri?',
      answer:
        'Enquiries for 2027-28 admission at JKKN College of Pharmacy are open through the official portal at jkkn.ai/apply/jkkn-admission-2026. Learners from Dharmapuri can also visit the campus in Komarapalayam or call +91-9345855001 for admission guidance and programme details.',
    },
  ],
  exploreCities: [
    { city: 'Salem', distance: '57 km', href: '/salem/' },
    { city: 'Mettur', distance: '46 km', href: '/mettur/' },
    { city: 'Attur', distance: '108 km', href: '/attur/' },
    { city: 'Rasipuram', distance: '59 km', href: '/rasipuram/' },
  ],
  dateModified: '2026-12-10',
  // 2026-12-10 (GL6-407 J5): "pharmacy colleges in dharmapuri" searchers got no list here. Nine rows of the
  // university's 2026-27 B.Pharm PDF print "Dharmapuri"; Sri Ayyappa College of Pharmacy prints only its
  // taluk (Pappireddipatti, Dharmapuri district), so the note says how it was placed.
  districtColleges: {
    district: 'Dharmapuri',
    note:
      'JKKN College of Pharmacy is not one of them - it is in Komarapalayam, about 110 km away. Sri Ayyappa College of Pharmacy (Kadathur) is placed in Dharmapuri district by its taluk, Pappireddipatti; its address in the list names no district.',
  },
};

export default function DharmapuriPage() {
  return <CityLandingPage config={config} />;
}
