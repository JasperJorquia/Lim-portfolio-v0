export type SocialPlatform = "github" | "linkedin" | "facebook" | "x" | "website";

export interface SocialLink {
  label: string;
  href: string;
  platform: SocialPlatform;
  handle: string;
}

export interface MetadataItem {
  label: string;
  value: string;
}

export interface ProfileData {
  name: string;
  initials: string;
  role: string;
  availability: string;
  headline: string;
  valueProposition: string;
  location: string;
  portrait: {
    src: string;
    alt: string;
    caption: string;
  };
  about: {
    background: string;
    interests: string;
    careerGoals: string;
  };
  quickMetadata: MetadataItem[];
  resume: {
    url: string;
    fileName: string;
    updatedAt: string;
    fileSize: string;
    summary: string;
    highlights: string[];
  };
  contact: {
    email: string;
    heading: string;
    subtext: string;
    socials: SocialLink[];
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  skills: string[];
}

export type ProjectCategory = "Web Apps" | "Academic" | "AI & Automation";

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  summary: string;
  thumbnail: string;
  thumbnailAlt: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  details: {
    problem: string;
    solution: string;
    role: string;
    outcomes: string[];
  };
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  status?: string;
  coursework: string[];
  honors: string[];
}

export interface TourOverview {
  title: string;
  subtitle: string;
  location: string;
  dates: string;
  summary: string;
}

export interface TourJournalEntry {
  id: string;
  day: string;
  date: string;
  company: string;
  location: string;
  summary: string;
  reflection: string[];
  keyLearnings: string[];
}

export interface TourPhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  location: string;
  date: string;
  objectPosition?: string;
}

export interface TourCertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialNote: string;
  imageSrc: string;
  imageAlt: string;
  documentUrl?: string;
}
