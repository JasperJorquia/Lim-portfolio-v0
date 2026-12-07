import type {
  TourCertificateItem,
  TourJournalEntry,
  TourOverview,
  TourPhotoItem,
} from "./types";

export const tourOverview: TourOverview = {
  title: "Educational Tour in Davao",
  subtitle: "Holy Cross of Davao College · BSIT Industry Exposure",
  location: "Davao City, Davao del Sur, Philippines",
  dates: "November 25, 2026",
  summary:
    "An academic industry immersion coordinated with World of Adventures Travel and Tours, visiting enterprise telecommunications and data center infrastructure at PLDT VITRO Inc. and software development operations at Jairosoft Inc. in Davao City.",
};

export const tourJournals: TourJournalEntry[] = [
  {
    id: "visit-01-pldt-vitro",
    day: "Company Visit 01",
    date: "November 25, 2026",
    company: "PLDT VITRO Inc. (ePLDT Data Center)",
    location: "Poblacion District, Davao City, Davao del Sur",
    summary:
      "Toured VITRO Davao's enterprise data center and PLDT Smart facility to observe mission-critical telecommunications, server colocation, and high-availability infrastructure.",
    reflection: [
      "Visiting PLDT VITRO Inc. in Poblacion District brought classroom concepts about networking, uptime, and enterprise infrastructure to life. Seeing how ePLDT designs physical security, power redundancy, cooling systems, and carrier-grade fiber connectivity showed the level of engineering rigor required behind everyday web applications.",
      "Hearing directly from the facility team emphasized that reliable software does not end at writing clean code—it depends equally on resilient infrastructure, proactive monitoring, and strict operational discipline.",
    ],
    keyLearnings: [
      "Enterprise data centers rely on layered physical security, backup power, and precision cooling to maintain continuous uptime.",
      "Redundant telecommunications links protect regional businesses and cloud applications against single points of failure.",
      "Understanding infrastructure fundamentals helps web developers build faster, more resilient client and database systems.",
    ],
  },
  {
    id: "visit-02-jairosoft",
    day: "Company Visit 02",
    date: "November 25, 2026",
    company: "Jairosoft Inc.",
    location: "Buhangin, Davao City, Davao del Sur",
    summary:
      "Observed real-world software engineering workflows, collaborative development culture, and end-to-end digital product delivery in Davao City's tech sector.",
    reflection: [
      "Our visit to Jairosoft Inc. in Buhangin offered a firsthand look at how professional software teams plan, build, test, and ship client solutions. Seeing how developers, designers, and project leads coordinate across sprints clarified what companies expect from incoming IT interns and junior engineers.",
      "The session reinforced the value of mastering core web fundamentals—clean TypeScript, structured databases, and clear communication—while staying adaptable to emerging AI-assisted development tools.",
    ],
    keyLearnings: [
      "Team collaboration, version control hygiene, and readable code matter just as much as technical speed.",
      "Modern software companies expect adaptability, continuous learning, and strong problem-solving habits.",
      "Davao City has a growing local technology ecosystem where skilled BSIT graduates can build impactful software careers.",
    ],
  },
];

export const tourPhotos: TourPhotoItem[] = [
  {
    id: "photo-pldt-smart",
    src: "/images/tour/pldt-smart-davao.jpg",
    alt: "Holy Cross of Davao College BSIT delegation outside the PLDT Smart building in Davao City",
    caption:
      "BSIT student delegation gathered outside the PLDT Smart facility in Poblacion District during the Davao Educational Tour.",
    location: "PLDT Smart Facility · Davao City",
    date: "November 25, 2026",
    objectPosition: "50% 68%",
  },
  {
    id: "photo-vitro-davao",
    src: "/images/tour/vitro-davao-epldt.jpg",
    alt: "BSIT students posing inside the VITRO Davao ePLDT data center lobby",
    caption:
      "Group photo inside the VITRO Davao — ePLDT lobby following our data center and enterprise infrastructure orientation.",
    location: "VITRO Davao · ePLDT Data Center",
    date: "November 25, 2026",
    objectPosition: "50% 42%",
  },
];

export const tourCertificates: TourCertificateItem[] = [
  {
    id: "cert-davao-tour",
    title: "Certificate of Completion — Educational Tour in Davao",
    issuer: "World of Adventures Travel and Tours (DOT Accredited)",
    date: "November 25, 2026",
    credentialNote: "Companies Visited: PLDT VITRO Inc. & Jairosoft Inc. · Davao City",
    imageSrc: "/images/certificates/educational-tour-davao.jpg",
    imageAlt:
      "Certificate of Completion awarded to Jasper J. Lim for the Educational Tour in Davao visiting PLDT VITRO Inc. and Jairosoft Inc.",
    documentUrl: "/images/certificates/educational-tour-davao.jpg",
  },
];
