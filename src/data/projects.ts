import type { ProjectCategory, ProjectItem } from "./types";

export const projectCategories: readonly ("All" | ProjectCategory)[] = [
  "All",
  "Web Apps",
  "Academic",
  "AI & Automation",
];

export const projects: ProjectItem[] = [
  {
    id: "deskflow-workspace",
    title: "DeskFlow — Academic Task & Milestone Portal",
    category: "Web Apps",
    year: "2026",
    summary:
      "Minimalist semester planner helping student teams track deliverables, sprints, and shared files without dashboard bloat.",
    thumbnail: "/images/projects/deskflow.svg",
    thumbnailAlt: "DeskFlow editorial interface preview showing task timeline and clean grid",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "MySQL"],
    liveUrl: "https://deskflow-demo.vercel.app",
    githubUrl: "https://github.com/your-username/deskflow",
    details: {
      problem:
        "Student capstone groups frequently lost track of thesis milestones across fragmented chat threads and spreadsheets, leading to missed submission deadlines.",
      solution:
        "Designed and built a distraction-free workspace with role-based milestone tracking, relational MySQL task dependencies, and instant keyboard filtering.",
      role: "Lead Frontend & Schema Developer — handled Figma wireframes, Next.js App Router views, and MySQL table design.",
      outcomes: [
        "Reduced weekly stand-up prep time for pilot student teams by centralizing deliverables.",
        "Achieved 99+ Lighthouse performance and accessibility scores with zero layout shift.",
      ],
    },
  },
  {
    id: "briefsync-automator",
    title: "BriefSync — AI Document & Report Automator",
    category: "AI & Automation",
    year: "2026",
    summary:
      "Automated workflow tool combining Claude and Gemini to transform raw meeting notes and PDFs into structured executive briefs.",
    thumbnail: "/images/projects/briefsync.svg",
    thumbnailAlt: "BriefSync AI workflow pipeline showing structured document synthesis",
    techStack: ["Next.js", "TypeScript", "Claude", "Gemini", "Automation"],
    liveUrl: "https://briefsync-demo.vercel.app",
    githubUrl: "https://github.com/your-username/briefsync",
    details: {
      problem:
        "Compiling structured summaries, action items, and compliance logs from multi-page field notes and transcripts consumed hours of repetitive editing.",
      solution:
        "Engineered a multi-step extraction pipeline using structured prompts across Claude and Gemini with side-by-side diff inspection and one-click Markdown export.",
      role: "Solo Creator — architected prompt templates, validation schemas, and responsive review UI.",
      outcomes: [
        "Cut raw-note-to-brief turnaround from 45 minutes down to under 2 minutes.",
        "Built deterministic schema checks to prevent hallucinated action items.",
      ],
    },
  },
  {
    id: "campusqueue-system",
    title: "CampusQueue — Registrar & Service Queue System",
    category: "Academic",
    year: "2025",
    summary:
      "Web-based digital queueing system built for university registrar and accounting offices to eliminate physical wait-line bottlenecks.",
    thumbnail: "/images/projects/campusqueue.svg",
    thumbnailAlt: "CampusQueue display board and student ticket status interface preview",
    techStack: ["React", "TypeScript", "Tailwind CSS", "MySQL"],
    liveUrl: "https://campusqueue-demo.vercel.app",
    githubUrl: "https://github.com/your-username/campusqueue",
    details: {
      problem:
        "Peak enrollment weeks created long hallways of waiting students with no visibility into counter status or estimated wait durations.",
      solution:
        "Developed a dual-interface web application featuring a mobile ticket tracker for students and a keyboard-driven counter console backed by MySQL queue logs.",
      role: "Full-Stack Capstone Developer — implemented ticket state machine, live display monitor, and analytics export.",
      outcomes: [
        "Presented as a top-rated departmental software engineering capstone prototype.",
        "Logged average service times per window to help staff balance peak counter load.",
      ],
    },
  },
  {
    id: "studiogrid-kit",
    title: "StudioGrid — Swiss Editorial Component Kit",
    category: "Web Apps",
    year: "2025",
    summary:
      "Lightweight accessible UI primitives and layout templates designed in Figma and coded in React & Tailwind CSS v4.",
    thumbnail: "/images/projects/studiogrid.svg",
    thumbnailAlt: "StudioGrid typographic grid system and minimalist UI primitive catalog",
    techStack: ["React", "Next.js", "Tailwind CSS", "Figma"],
    liveUrl: "https://studiogrid-demo.vercel.app",
    githubUrl: "https://github.com/your-username/studiogrid",
    details: {
      problem:
        "Many starter UI kits rely on heavy visual effects and bloated CSS overrides that slow down editorial and portfolio sites.",
      solution:
        "Authored a clean token-driven library emphasizing 1px hairline structure, strict WCAG AA contrast, keyboard navigation, and CSS-first Tailwind v4 tokens.",
      role: "Design Systems Engineer — created Figma token library and matching TypeScript React components.",
      outcomes: [
        "Reusable across personal, academic, and client microsites with minimal bundle footprint.",
        "Documented interactive states including focus rings, modals, and reduced-motion fallbacks.",
      ],
    },
  },
];
