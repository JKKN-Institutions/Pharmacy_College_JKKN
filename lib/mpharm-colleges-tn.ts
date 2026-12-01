// M.Pharm colleges in Tamil Nadu - official source only, read on 1 December 2026.
// The Tamil Nadu Dr. M.G.R. Medical University, "M.Pharmacy - Affiliated Colleges/Institutions for the
// Academic Year 2025-26" (PDF dated 11.08.2026; the university's affiliation page still lists it on
// 30.11.2026): 64 colleges - 2 government, 62 self-financing. Parsed from the PDF's layout text;
// `branches` = each specialisation and its sanctioned intake. Branches the list marks "disaffiliated"
// (K.M. College of Pharmacy: Pharmaceutical Chemistry, Pharmaceutical Analysis, Pharmacy Practice) are
// left out. `district` = the district in the printed address (R.V.S., "Trichy Road, Sulur, Coimbatore" =
// Coimbatore; GRT, "Tiruttani" = Tiruvallur). 2,391 sanctioned seats across the 64 as listed.
// JKKN: the list shows 60 across five specialisations; the college office confirms 90 - six x 15,
// with Pharmaceutical Regulatory Affairs from 2026-27 (user decision 2026-10-01). The page shows the
// office figure for JKKN and says what the list shows. Re-check when the university publishes 2026-27.
export const TNMGRMU_MPHARM_LIST_URL = 'https://www.tnmgrmu.ac.in/wp-content/uploads/2026/08/M.Pharm-Affl.Inst-11.08.2026.pdf'

export type MPharmCollege = {
  name: string
  district: string
  branches: { name: string; seats: number }[]
  govt?: boolean
  jkkn?: boolean
}

export const MPHARM_COLLEGES_TN: MPharmCollege[] = [
  { name: 'College of Pharmacy, Madras Medical College', district: 'Chennai', branches: [{ name: 'Pharmaceutics', seats: 10 }, { name: 'Pharmaceutical Chemistry', seats: 10 }, { name: 'Pharmacognosy', seats: 10 }, { name: 'Pharmacology', seats: 10 }], govt: true },
  { name: 'College of Pharmacy, Madurai Medical College', district: 'Madurai', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmaceutical Chemistry', seats: 15 }, { name: 'Pharmacognosy', seats: 15 }], govt: true },
  { name: 'Aadhi Bhagawan College of Pharmacy', district: 'Tiruvannamalai', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmacology', seats: 15 }] },
  { name: 'Adhiparasakthi College of Pharmacy', district: 'Kancheepuram', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmaceutical Chemistry', seats: 10 }, { name: 'Pharmaceutical Analysis', seats: 15 }, { name: 'Pharmacology', seats: 12 }] },
  { name: 'Annai J.K.K. Sampoorani Ammal College of Pharmacy', district: 'Namakkal', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmaceutical Chemistry', seats: 10 }, { name: 'Pharmacology', seats: 15 }, { name: 'Pharmaceutical Analysis', seats: 10 }, { name: 'Regulatory Affairs', seats: 15 }, { name: 'Pharmacognosy', seats: 12 }, { name: 'Pharmacy Practice', seats: 15 }] },
  { name: 'Annai Veilankanni\'s Pharmacy College', district: 'Chennai', branches: [{ name: 'Pharmaceutics', seats: 9 }, { name: 'Pharmaceutical Analysis', seats: 15 }] },
  { name: 'Arulmigu Kalasalingam College of Pharmacy', district: 'Virudhunagar', branches: [{ name: 'Pharmaceutics', seats: 10 }, { name: 'Pharmaceutical Chemistry', seats: 10 }, { name: 'Pharmacology', seats: 9 }, { name: 'Pharmaceutical Analysis', seats: 8 }] },
  { name: 'C.L. Baid Metha College of Pharmacy', district: 'Chennai', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmaceutical Chemistry', seats: 15 }, { name: 'Pharmacology', seats: 15 }, { name: 'Pharmaceutical Analysis', seats: 15 }] },
  { name: 'Cherraan\'s College of Pharmacy', district: 'Coimbatore', branches: [{ name: 'Pharmaceutics', seats: 6 }, { name: 'Pharmacology', seats: 6 }, { name: 'Pharmaceutical Analysis', seats: 9 }] },
  { name: 'Dhanalakshmi Srinivasan College of Pharmacy', district: 'Perambalur', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmaceutical Chemistry', seats: 15 }] },
  { name: 'Jaya College of Paramedical Sciences, College of Pharmacy', district: 'Tiruvallur', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmaceutical Analysis', seats: 12 }] },
  { name: 'College of Pharmacy, Sri Ramakrishna Institute of Paramedical Sciences', district: 'Coimbatore', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmaceutical Chemistry', seats: 15 }, { name: 'Pharmacology', seats: 15 }, { name: 'Pharmaceutical Analysis', seats: 15 }, { name: 'Pharmaceutical Biotechnology', seats: 15 }, { name: 'Pharmacy Practice', seats: 15 }] },
  { name: 'Edayathangudy G.S. Pillay College of Pharmacy', district: 'Nagapattinam', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmacology', seats: 6 }, { name: 'Pharmaceutical Analysis', seats: 15 }] },
  { name: 'Excel College of Pharmacy', district: 'Namakkal', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmacy Practice', seats: 15 }] },
  { name: 'JKK Munirajah Institute of Health Sciences, College of Pharmacy', district: 'Erode', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmaceutical Chemistry', seats: 15 }] },
  { name: 'J.K.K. Natarajah College of Pharmacy (JKKN College of Pharmacy)', district: 'Namakkal', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmaceutical Chemistry', seats: 10 }, { name: 'Pharmacology', seats: 15 }, { name: 'Pharmaceutical Analysis', seats: 10 }, { name: 'Pharmacy Practice', seats: 10 }], jkkn: true },
  { name: 'K.K. College of Pharmacy', district: 'Chennai', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmacology', seats: 12 }, { name: 'Pharmaceutical Analysis', seats: 12 }, { name: 'Pharmacy Practice', seats: 15 }, { name: 'Regulatory Affairs', seats: 15 }] },
  { name: 'K.M. College of Pharmacy', district: 'Madurai', branches: [{ name: 'Pharmaceutics', seats: 12 }, { name: 'Pharmacology', seats: 12 }] },
  { name: 'K.M.C.H. College of Pharmacy', district: 'Coimbatore', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmacology', seats: 15 }, { name: 'Pharmaceutical Analysis', seats: 15 }, { name: 'Pharmacy Practice', seats: 15 }] },
  { name: 'Kamalakshi Pandurangan College of Pharmacy', district: 'Tiruvannamalai', branches: [{ name: 'Pharmaceutics', seats: 12 }] },
  { name: 'Karpagam College of Pharmacy', district: 'Coimbatore', branches: [{ name: 'Pharmaceutics', seats: 9 }, { name: 'Pharmacology', seats: 15 }, { name: 'Pharmaceutical Analysis', seats: 15 }] },
  { name: 'Mohammed Sathak A.J. College of Pharmacy', district: 'Chennai', branches: [{ name: 'Pharmaceutics', seats: 12 }, { name: 'Pharmacology', seats: 9 }] },
  { name: 'Nandha College of Pharmacy', district: 'Erode', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmaceutical Chemistry', seats: 12 }, { name: 'Pharmacology', seats: 15 }, { name: 'Pharmaceutical Analysis', seats: 12 }, { name: 'Pharmaceutical Biotechnology', seats: 9 }] },
  { name: 'Pallavan Pharmacy College', district: 'Kancheepuram', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmacology', seats: 15 }] },
  { name: 'P.G.P. College of Pharmaceutical Sciences And Research Institute', district: 'Namakkal', branches: [{ name: 'Pharmaceutics', seats: 12 }, { name: 'Pharmaceutical Analysis', seats: 15 }, { name: 'Quality Assurance', seats: 15 }] },
  { name: 'PPG College of Pharmacy', district: 'Coimbatore', branches: [{ name: 'Pharmacology', seats: 15 }, { name: 'Pharmaceutics', seats: 12 }] },
  { name: 'P.S.G. College of Pharmacy', district: 'Coimbatore', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmacology', seats: 12 }, { name: 'Pharmaceutical Analysis', seats: 15 }, { name: 'Pharmacy Practice', seats: 15 }, { name: 'Pharmaceutical Chemistry', seats: 6 }, { name: 'Pharmacognosy', seats: 6 }] },
  { name: 'Padmavathi College of Pharmacy', district: 'Dharmapuri', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmacognosy', seats: 15 }, { name: 'Pharmacology', seats: 6 }, { name: 'Pharmaceutical Analysis', seats: 15 }, { name: 'Pharmacy Practice', seats: 9 }] },
  { name: 'Periyar College of Pharmaceutical Sciences', district: 'Tiruchirappalli', branches: [{ name: 'Pharmaceutics', seats: 9 }, { name: 'Pharmacognosy', seats: 10 }, { name: 'Pharmacology', seats: 10 }, { name: 'Pharmaceutical Analysis', seats: 10 }, { name: 'Pharmacy Practice', seats: 12 }] },
  { name: 'R.V.S. College of Pharmaceutical Sciences', district: 'Coimbatore', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmacology', seats: 9 }, { name: 'Pharmaceutical Analysis', seats: 15 }] },
  { name: 'S.A. Raja Pharmacy College', district: 'Tirunelveli', branches: [{ name: 'Pharmaceutics', seats: 6 }, { name: 'Pharmacology', seats: 6 }] },
  { name: 'Sankaralingam Bhuvaneswari College of Pharmacy', district: 'Virudhunagar', branches: [{ name: 'Pharmaceutics', seats: 9 }, { name: 'Pharmacology', seats: 15 }, { name: 'Pharmaceutical Analysis', seats: 6 }] },
  { name: 'Sri Vijay Vidyalaya College of Pharmacy', district: 'Dharmapuri', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmacology', seats: 12 }, { name: 'Pharmaceutical Analysis', seats: 12 }, { name: 'Pharmacy Practice', seats: 3 }] },
  { name: 'S.S.M. College of Pharmacy', district: 'Erode', branches: [{ name: 'Pharmaceutics', seats: 9 }, { name: 'Pharmacology', seats: 9 }, { name: 'Pharmacognosy', seats: 6 }] },
  { name: 'Surya School of Pharmacy', district: 'Villupuram', branches: [{ name: 'Pharmaceutics', seats: 15 }] },
  { name: 'Swamy Vivekanandha College of Pharmacy', district: 'Namakkal', branches: [{ name: 'Pharmaceutics', seats: 10 }, { name: 'Pharmacology', seats: 10 }, { name: 'Pharmaceutical Analysis', seats: 15 }, { name: 'Pharmaceutical Chemistry', seats: 6 }, { name: 'Pharmacognosy', seats: 6 }, { name: 'Pharmacy Practice', seats: 10 }] },
  { name: 'The Erode College of Pharmacy', district: 'Erode', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmacology', seats: 12 }, { name: 'Pharmaceutical Analysis', seats: 15 }, { name: 'Pharmacy Practice', seats: 12 }, { name: 'Pharmaceutical Chemistry', seats: 9 }, { name: 'Pharmacognosy', seats: 9 }] },
  { name: 'Thanthai Roever College of Pharmacy', district: 'Perambalur', branches: [{ name: 'Pharmaceutics', seats: 15 }] },
  { name: 'Ultra College of Pharmacy', district: 'Madurai', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmaceutical Chemistry', seats: 10 }, { name: 'Pharmacology', seats: 10 }, { name: 'Pharmaceutical Analysis', seats: 10 }, { name: 'Pharmaceutical Biotechnology', seats: 10 }, { name: 'Pharmacy Practice', seats: 15 }] },
  { name: 'P.S.V. College of Pharmaceutical Science And Research', district: 'Krishnagiri', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmaceutical Chemistry', seats: 15 }, { name: 'Pharmacognosy', seats: 15 }, { name: 'Pharmaceutical Analysis', seats: 15 }, { name: 'Pharmacy Practice', seats: 15 }] },
  { name: 'Sree Abirami College of Pharmacy', district: 'Coimbatore', branches: [{ name: 'Pharmaceutics', seats: 9 }, { name: 'Pharmaceutical Analysis', seats: 9 }, { name: 'Pharmacology', seats: 9 }] },
  { name: 'Senghundhar College of Pharmacy', district: 'Namakkal', branches: [{ name: 'Pharmaceutics', seats: 9 }, { name: 'Regulatory Affairs', seats: 15 }] },
  { name: 'Dr. Kalam College of Pharmacy', district: 'Thanjavur', branches: [{ name: 'Pharmaceutics', seats: 6 }, { name: 'Pharmaceutical Analysis', seats: 6 }] },
  { name: 'Shri Indra Ganesan Institute of Medical Sciences, College of Pharmacy', district: 'Tiruchirappalli', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmaceutical Analysis', seats: 15 }] },
  { name: 'Pannai College of Pharmacy', district: 'Dindigul', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmaceutical Chemistry', seats: 15 }, { name: 'Pharmaceutical Analysis', seats: 15 }, { name: 'Pharmacy Practice', seats: 15 }] },
  { name: 'Vellalar College of Pharmacy', district: 'Erode', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmaceutical Analysis', seats: 15 }] },
  { name: 'Sri Shanmugha College of Pharmacy', district: 'Salem', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmaceutical Chemistry', seats: 15 }] },
  { name: 'Paavai College of Pharmacy And Research', district: 'Namakkal', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmaceutical Analysis', seats: 15 }, { name: 'Pharmacy Practice', seats: 15 }] },
  { name: 'G.P. Pharmacy College', district: 'Tirupattur', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmaceutical Analysis', seats: 15 }, { name: 'Regulatory Affairs', seats: 15 }] },
  { name: 'Arunai College of Pharmacy', district: 'Tiruvannamalai', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmaceutical Analysis', seats: 15 }] },
  { name: 'G.R.D. College of Pharmacy', district: 'Tiruvallur', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmacology', seats: 15 }] },
  { name: 'Sri Rangapoopathi College of Pharmacy', district: 'Villupuram', branches: [{ name: 'Pharmaceutics', seats: 15 }] },
  { name: 'Pachamuthu College of Pharmacy', district: 'Dharmapuri', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmaceutical Analysis', seats: 15 }] },
  { name: 'Smt. Gandhimathi College of Pharmacy', district: 'Tiruvannamalai', branches: [{ name: 'Pharmaceutics', seats: 9 }, { name: 'Regulatory Affairs', seats: 9 }] },
  { name: 'Sree Bhavani College of Pharmacy', district: 'Cuddalore', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmaceutical Analysis', seats: 15 }] },
  { name: 'Immanuel Arasar College of Pharmacy', district: 'Kanyakumari', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmaceutical Analysis', seats: 15 }, { name: 'Pharmacy Practice', seats: 15 }] },
  { name: 'United College of Pharmacy', district: 'Coimbatore', branches: [{ name: 'Pharmaceutics', seats: 15 }] },
  { name: 'GRT Institute of Pharmaceutical Education and Research', district: 'Tiruvallur', branches: [{ name: 'Pharmaceutics', seats: 3 }, { name: 'Pharmaceutical Analysis', seats: 3 }] },
  { name: 'Tagore College of Pharmacy', district: 'Chennai', branches: [{ name: 'Pharmaceutics', seats: 15 }] },
  { name: 'Sun College of Pharmacy & Research Centre', district: 'Kanyakumari', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmacology', seats: 15 }, { name: 'Pharmacognosy', seats: 15 }] },
  { name: 'Sir Issac Newton College of Pharmacy', district: 'Nagapattinam', branches: [{ name: 'Pharmaceutics', seats: 15 }, { name: 'Pharmaceutical Chemistry', seats: 15 }, { name: 'Pharmacy Practice', seats: 15 }] },
  { name: 'Mother Terasa College of Pharmacy', district: 'Pudukkottai', branches: [{ name: 'Pharmaceutics', seats: 15 }] },
  { name: 'Kamarajar College of Pharmacy', district: 'Cuddalore', branches: [{ name: 'Pharmaceutics', seats: 6 }, { name: 'Pharmaceutical Chemistry', seats: 6 }] },
  { name: 'SNS College of Pharmacy and Health Sciences', district: 'Coimbatore', branches: [{ name: 'Pharmaceutics', seats: 15 }] },
]

export const MPHARM_DISTRICTS: { name: string; count: number }[] = Object.entries(
  MPHARM_COLLEGES_TN.reduce<Record<string, number>>((acc, c) => { acc[c.district] = (acc[c.district] || 0) + 1; return acc }, {})
).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
