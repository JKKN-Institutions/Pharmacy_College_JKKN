// components/SchemaOrg.tsx
import { PHARMACY_SAME_AS } from '@/lib/entity-profiles'
export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    // CollegeOrUniversity is the specific schema.org type for a degree-granting college;
    // it inherits everything EducationalOrganization has. LocalBusiness is kept for the
    // address / geo / opening-hours vocabulary. Aligned 2026-09-18 - before that the town
    // pages typed this same @id as CollegeOrUniversity while the site-wide node did not.
    "@type": ["CollegeOrUniversity", "LocalBusiness"],
    "@id": "https://pharmacy.jkkn.ac.in/#organization",
    "name": "JKKN College of Pharmacy",
    "alternateName": ["JKKN Pharmacy College", "J.K.K. Nattraja College of Pharmacy"],
    "url": "https://pharmacy.jkkn.ac.in/",
    "logo": "https://pharmacy.jkkn.ac.in/images/logo.png",
    "description": "JKKN College of Pharmacy, established in 1985, is a Pharmacy Council of India (PCI) approved and NAAC A Grade accredited pharmacy institution in Kumarapalayam (also written Komarapalayam), Namakkal District, Tamil Nadu, affiliated to The Tamil Nadu Dr. M.G.R. Medical University. The college offers B.Pharm, M.Pharm, Pharm.D, and Ph.D programmes.",
    "foundingDate": "1985",
    "identifier": [
      {
        "@type": "PropertyValue",
        "name": "NAAC Grade",
        "value": "A",
        "description": "National Assessment and Accreditation Council accreditation grade"
      },
      {
        "@type": "PropertyValue",
        "name": "University Affiliation",
        "value": "The Tamil Nadu Dr. M.G.R. Medical University",
        "description": "Primary university affiliation"
      }
    ],
    "accreditation": "NAAC A Grade",
    "hasCredential": [
      {
        "@type": "EducationalOccupationalCredential",
        "credentialCategory": "Accreditation",
        "recognizedBy": {
          "@type": "Organization",
          "name": "National Assessment and Accreditation Council (NAAC)",
          "url": "https://www.naac.gov.in/"
        },
        "description": "NAAC A Grade"
      },
      {
        "@type": "EducationalOccupationalCredential",
        "credentialCategory": "Approval",
        "recognizedBy": {
          "@type": "Organization",
          "name": "Pharmacy Council of India (PCI)",
          "url": "https://www.pci.nic.in/"
        },
        "description": "PCI Approved Institution"
      }
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Natarajapuram, NH-544, Salem To Coimbatore National Highway",
      "addressLocality": "Kumarapalayam",
      "addressRegion": "Tamil Nadu",
      "postalCode": "638183",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "11.4449861",
      "longitude": "77.7307333"
    },
    "areaServed": [
      {"@type": "City", "name": "Erode"},
      {"@type": "City", "name": "Salem"},
      {"@type": "City", "name": "Namakkal"},
      {"@type": "City", "name": "Tiruppur"},
      {"@type": "City", "name": "Coimbatore"},
      {"@type": "City", "name": "Karur"},
      {"@type": "AdministrativeArea", "name": "Namakkal District"},
      {"@type": "State", "name": "Tamil Nadu"},
      {"@type": "Country", "name": "India"}
    ],
    "telephone": "+919345855001",
    "email": "pharmacy@jkkn.ac.in",
    "memberOf": {
      "@type": "Organization",
      "name": "The Tamil Nadu Dr. M.G.R. Medical University",
      "url": "https://www.tnmgrmu.ac.in"
    },
    "parentOrganization": {
      "@type": "EducationalOrganization",
      "name": "JKK Nattraja Educational Institutions",
      "alternateName": "JKKN Institutions",
      "url": "https://jkkn.ac.in"
    },
    "sameAs": PHARMACY_SAME_AS
    // An `aggregateRating` (4.3 / 238, Google Maps 2026-09-16) stood here until 2026-09-18.
    // Removed in the schema audit: self-serving review markup earns no rich result, GSC
    // flagged it as an ERROR on one URL, and the live Maps figure had already moved to
    // 4.3 / 244. See lib/entity-profiles.ts for the full note.
    // A `review` array stood here until 2026-09-16 carrying three testimonials signed
    // "Pharmacy Student", "B.Pharm Graduate" and "M.Pharm Student". Those are not people.
    // They rendered on every page, because this component is imported by app/layout.tsx.
    // Removed rather than rewritten: a review has to come from a reviewer.
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface CourseSchemaProps {
  name: string;
  description: string;
  duration: string;
  provider: string;
  url: string;
  educationalLevel?: string;
  courseMode?: string;
  numberOfCredits?: string;
  inLanguage?: string;
  teaches?: string[];
  offersUrl?: string;
}

export function CourseSchema({ name, description, duration, provider, url, educationalLevel, courseMode = "onsite", numberOfCredits, inLanguage = "en", teaches, offersUrl }: CourseSchemaProps) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": name,
    "description": description,
    "url": url,
    "provider": {
      "@type": "CollegeOrUniversity",
      "@id": "https://pharmacy.jkkn.ac.in/#organization",
      "name": provider,
      "url": "https://pharmacy.jkkn.ac.in/",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Natarajapuram, NH-544",
        "addressLocality": "Kumarapalayam",
        "addressRegion": "Tamil Nadu",
        "postalCode": "638183",
        "addressCountry": "IN"
      }
    },
    "timeRequired": duration,
    "duration": duration,
    "courseMode": courseMode,
    "inLanguage": inLanguage,
    "educationalCredentialAwarded": name,
    "offers": {
      "@type": "Offer",
      "category": "Tuition",
      "priceCurrency": "INR",
      // Admissions are open. Stated here on the Offer rather than as an Event: an Event
      // needs an end date, ours read 2026-08-31, and from 2026-09-01 the site was telling
      // every answer engine that admissions had closed while the page still said OPEN.
      // No validThrough is published because no closing date has been given - an invented
      // one would recreate exactly the bug this replaces.
      "availability": "https://schema.org/InStock",
      "validFrom": "2026-05-01",
      "url": offersUrl || "https://pharmacy.jkkn.ac.in/admissions/"
    },
    "hasCourseInstance": {
      "@type": "CourseInstance",
      "courseMode": courseMode,
      "courseSchedule": {
        "@type": "Schedule",
        "startDate": "2026-07-01",
        "repeatFrequency": "P1Y",
        "duration": duration
      },
      "instructor": {
        "@type": "Organization",
        "name": "JKKN College of Pharmacy Faculty"
      }
    }
  };

  if (educationalLevel) schema["educationalLevel"] = educationalLevel;
  if (numberOfCredits) schema["numberOfCredits"] = numberOfCredits;
  if (teaches && teaches.length > 0) schema["teaches"] = teaches;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface FAQ {
  question: string;
  answer: string;
}

interface FaqSchemaProps {
  faqs: FAQ[];
}

export function FaqSchema({ faqs }: FaqSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface PersonSchemaProps {
  name: string;
  jobTitle: string;
  description?: string;
  email?: string;
  telephone?: string;
  image?: string;
  url?: string;
  alumniOf?: string;
  knowsAbout?: string[];
  sameAs?: string[];
  worksFor?: {
    name: string;
    url: string;
  };
}

export function PersonSchema({
  name,
  jobTitle,
  description,
  email,
  telephone,
  image,
  url,
  alumniOf,
  knowsAbout,
  sameAs,
  worksFor
}: PersonSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": name,
    "jobTitle": jobTitle,
    ...(description && { "description": description }),
    ...(email && { "email": email }),
    ...(telephone && { "telephone": telephone }),
    ...(image && { "image": image }),
    ...(url && { "url": url }),
    ...(alumniOf && { "alumniOf": alumniOf }),
    ...(knowsAbout && { "knowsAbout": knowsAbout }),
    ...(sameAs && { "sameAs": sameAs }),
    ...(worksFor && {
      "worksFor": {
        "@type": "CollegeOrUniversity",
        "@id": "https://pharmacy.jkkn.ac.in/#organization",
        "name": worksFor.name,
        "url": worksFor.url
      }
    })
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface SpeakableWebPageSchemaProps {
  name: string;
  description: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
  speakableCssSelectors?: string[];
}

export function SpeakableWebPageSchema({
  name,
  description,
  url,
  datePublished,
  dateModified,
  speakableCssSelectors = ["h1", "h2", ".voice-answer", ".speakable-summary", ".snippet-answer"]
}: SpeakableWebPageSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": name,
    "description": description,
    "url": url,
    ...(datePublished && { "datePublished": datePublished }),
    ...(dateModified && { "dateModified": dateModified }),
    "isPartOf": {
      "@type": "WebSite",
      "name": "JKKN College of Pharmacy",
      "url": "https://pharmacy.jkkn.ac.in/"
    },
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": speakableCssSelectors
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface HowToStep {
  name: string;
  text: string;
}

interface HowToSchemaProps {
  name: string;
  description: string;
  steps: HowToStep[];
}

export function HowToSchema({ name, description, steps }: HowToSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": name,
    "description": description,
    "step": steps.map((step, index) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "name": step.name,
      "text": step.text
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface ArticleSchemaProps {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  wordCount?: number;
  author?: {
    name: string;
    url?: string;
  };
}

export function ArticleSchema({
  headline,
  description,
  url,
  datePublished,
  dateModified,
  image,
  wordCount,
  author = { name: "JKKN College of Pharmacy", url: "https://pharmacy.jkkn.ac.in/" }
}: ArticleSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": headline,
    "description": description,
    "url": url,
    "mainEntityOfPage": url,
    "datePublished": datePublished,
    "dateModified": dateModified || datePublished,
    ...(image && { "image": image }),
    ...(wordCount && { "wordCount": wordCount }),
    "author": {
      "@type": "Organization",
      "name": author.name,
      ...(author.url && { "url": author.url })
    },
    "publisher": {
      "@type": "Organization",
      "name": "JKKN College of Pharmacy",
      "url": "https://pharmacy.jkkn.ac.in/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://pharmacy.jkkn.ac.in/images/logo.png"
      }
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface EventSchemaProps {
  name: string;
  description: string;
  startDate: string;
  endDate?: string;
  location?: string;
  url?: string;
  eventStatus?: string;
  eventAttendanceMode?: string;
}

export function EventSchema({
  name,
  description,
  startDate,
  endDate,
  location = "JKKN College of Pharmacy, Komarapalayam, Tamil Nadu 638183",
  url = "https://pharmacy.jkkn.ac.in/admissions/",
  eventStatus = "https://schema.org/EventScheduled",
  eventAttendanceMode = "https://schema.org/MixedEventAttendanceMode"
}: EventSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Event",
    "name": name,
    "description": description,
    "startDate": startDate,
    ...(endDate && { "endDate": endDate }),
    "eventStatus": eventStatus,
    "eventAttendanceMode": eventAttendanceMode,
    "location": {
      "@type": "Place",
      "name": "JKKN College of Pharmacy",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Natarajapuram, NH-544",
        "addressLocality": "Kumarapalayam",
        "addressRegion": "Tamil Nadu",
        "postalCode": "638183",
        "addressCountry": "IN"
      }
    },
    "organizer": {
      "@type": "EducationalOrganization",
      "name": "JKKN College of Pharmacy",
      "url": "https://pharmacy.jkkn.ac.in/"
    },
    "url": url
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface ItemListItem {
  name: string;
  url: string;
  description?: string;
}

interface ItemListSchemaProps {
  name: string;
  description: string;
  items: ItemListItem[];
}

export function ItemListSchema({ name, description, items }: ItemListSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": name,
    "description": description,
    "numberOfItems": items.length,
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "url": item.url,
      ...(item.description && { "description": item.description })
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface BreadcrumbItem {
  name: string;
  url: string;
}

interface BreadcrumbListSchemaProps {
  items: BreadcrumbItem[];
}

export function BreadcrumbListSchema({ items }: BreadcrumbListSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
