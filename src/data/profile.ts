import type { ProfileData } from "./types";

/**
 * Primary personal profile, hero copy, about narrative, resume info, and contact details.
 * Update values here to personalize the entire portfolio without editing any UI components.
 */
export const profile: ProfileData = {
  name: "Jasper J. Lim",
  initials: "JL",
  role: "BSIT Student & Web Developer",
  availability: "Open to Internships & Opportunities",
  headline: "Building clear, reliable web interfaces and AI-assisted workflows.",
  valueProposition:
    "Bachelor of Science in Information Technology student at Holy Cross of Davao College focused on modern React & Next.js web development, MySQL databases, and practical AI automation.",
  location: "Davao City, Philippines",
  portrait: {
    src: "/images/portrait.jpg",
    alt: "Formal portrait of Jasper J. Lim",
    caption: "FIG. 01 — JASPER J. LIM / DAVAO CITY, PH",
  },
  about: {
    background:
      "I am a Bachelor of Science in Information Technology student at Holy Cross of Davao College in Davao City, Philippines, with a strong foundation in web development, technical support, and database systems. Alongside my academic track—earning an NC II certification and an Excellence Award in Leadership—I gained practical workplace discipline during my OJT at McDonald's Maa-Diversion.",
    interests:
      "I focus on building minimalist, user-friendly interfaces using React, Next.js, TypeScript, and Tailwind CSS, backed by clean MySQL schemas. I am also actively exploring AI automation workflows using Claude and Gemini, alongside visual design in Figma and Canva.",
    careerGoals:
      "I am a motivated, reliable, and quick-learning individual seeking an internship or junior web development opportunity that offers hands-on engineering experience, continuous skill development, and the chance to contribute meaningfully to a fast-paced, dynamic team.",
  },
  quickMetadata: [
    {
      label: "Location",
      value: "Davao City, Philippines",
    },
    {
      label: "Degree / Track",
      value: "B.S. Information Technology — Holy Cross of Davao College",
    },
    {
      label: "Focus Areas",
      value: "Next.js, TypeScript, MySQL, AI Automation",
    },
  ],
  resume: {
    url: "/resume.pdf",
    fileName: "Jasper-J-Lim-CV.pdf",
    updatedAt: "Updated 2026",
    fileSize: "PDF · 2 Pages",
    summary:
      "Curriculum vitae detailing my educational attainment in Davao City, OJT work experience, technical support & IT foundation, certifications, and character references.",
    highlights: [
      "B.S. Information Technology — Holy Cross of Davao College",
      "NC II Passer & Excellence Award in Leadership",
      "Educational Tour in Davao — PLDT VITRO Inc. & Jairosoft Inc.",
    ],
  },
  contact: {
    email: "limjasper595@gmail.com",
    heading: "Let's build something clear and useful.",
    subtext:
      "Open to OJT / internships, junior web development roles, and collaborative tech projects in Davao City or remote.",
    socials: [
      {
        label: "GitHub",
        href: "https://github.com/your-username",
        platform: "github",
        handle: "Add your GitHub URL",
      },
      {
        label: "LinkedIn",
        href: "https://linkedin.com/in/your-username",
        platform: "linkedin",
        handle: "Add your LinkedIn URL",
      },
      {
        label: "X / Twitter",
        href: "https://x.com/your-username",
        platform: "x",
        handle: "Add your X handle",
      },
      {
        label: "Portfolio",
        href: "https://your-portfolio.vercel.app",
        platform: "website",
        handle: "Vercel Deployment",
      },
    ],
  },
  seo: {
    title: "Jasper J. Lim — BSIT Student & Web Developer",
    description:
      "Minimalist portfolio of Jasper J. Lim, BS Information Technology student at Holy Cross of Davao College showcasing web applications, AI automation workflows, Davao educational tour archive, and CV.",
    keywords: [
      "Jasper J. Lim",
      "Holy Cross of Davao College",
      "BSIT Portfolio",
      "Davao City Web Developer",
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "MySQL",
      "AI Automation",
    ],
  },
};
