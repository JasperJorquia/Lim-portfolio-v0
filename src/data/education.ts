import type { EducationItem } from "./types";

export const educationList: EducationItem[] = [
  {
    id: "hcdc-bsit",
    institution: "Holy Cross of Davao College",
    degree: "Bachelor of Science in Information Technology",
    period: "2024 — 2028",
    location: "Sta. Ana Ave., Brgy. 14-B, Davao City",
    status: "College · Expected 2027–2028",
    coursework: [
      "Web Development (HTML, CSS, JavaScript, React, Next.js)",
      "Database Management Systems (MySQL)",
      "Technical Support & Computer Systems",
      "UI/UX Prototyping (Figma & Canva)",
      "AI & Workflow Automation",
    ],
    honors: [
      "Completed Educational Tour in Davao — PLDT VITRO Inc. & Jairosoft Inc. (Nov 25, 2026)",
      "Active BSIT student building modern TypeScript & Next.js web applications",
    ],
  },
  {
    id: "dcnhs-shs",
    institution: "Davao City National High School",
    degree: "Senior High School",
    period: "2023 — 2024",
    location: "F. Torres St., Brgy. 10-B, Davao City",
    status: "Graduated",
    coursework: [
      "Basic Computer Skills & Microsoft Office",
      "Technical Support Fundamentals",
      "Workplace Readiness & OJT Immersion",
    ],
    honors: [
      "NC II Passer (TESDA National Certificate II)",
      "Excellence Award — Leadership",
      "Certificate of Completion — OJT Service Crew, McDonald's Maa-Diversion (1 Month)",
    ],
  },
  {
    id: "dcnhs-madapo",
    institution: "Davao City National High School — Madapo Campus",
    degree: "Secondary Education (Junior High School)",
    period: "2021 — 2022",
    location: "A. Pichon St., Poblacion District, Davao City",
    coursework: ["Information & Communications Technology", "Mathematics & Logic"],
    honors: ["Completed Secondary Curriculum"],
  },
  {
    id: "wireless-elem",
    institution: "Wireless Elementary School",
    degree: "Primary Education",
    period: "2015 — 2016",
    location: "Fr. Selga St., 6-A, Davao City, Davao del Sur",
    coursework: ["Foundational Academic Curriculum"],
    honors: ["Completed Elementary Education"],
  },
];
