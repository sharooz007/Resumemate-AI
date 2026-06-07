export type TemplateId = "ats-simple" | "fresher" | "professional";

export type DraftSource = "start-fresh" | "optimized";

export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
  website?: string;
}

export interface CareerTarget {
  targetRole?: string;
  experienceLevel?: "Fresher" | "Internship seeker" | "0–1 years" | "1–3 years" | "3+ years";
  resumePurpose?: string;
  industry?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location?: string;
  startYear?: string;
  endYear?: string;
  cgpa?: string;
  relevantCoursework?: string[];
}

export interface ExperienceItem {
  id: string;
  jobTitle: string;
  company: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  currentlyWorking?: boolean;
  responsibilities?: string[];
  achievements?: string[];
  tools?: string[];
}

export interface InternshipItem {
  id: string;
  role: string;
  company: string;
  duration?: string;
  workDone?: string[];
  skillsUsed?: string[];
  result?: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  description?: string;
  problemSolved?: string;
  role?: string;
  technologies?: string[];
  features?: string[];
  result?: string;
  githubLink?: string;
  liveLink?: string;
}

export interface SkillGroup {
  id: string;
  category: string; // e.g. "Programming Languages", "Frameworks", "Tools", "Soft Skills"
  skills: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  platform?: string;
  completionDate?: string;
  url?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  description?: string;
  date?: string;
}

export type LanguageProficiency =
  | "Native"
  | "Fluent"
  | "Professional"
  | "Intermediate"
  | "Basic";

export interface LanguageItem {
  id: string;
  language: string;
  proficiency: LanguageProficiency;
}

export interface ResumeContent {
  personalInfo: PersonalInfo;
  careerTarget?: CareerTarget;
  summary?: string;
  education: EducationItem[];
  experience: ExperienceItem[];
  internships: InternshipItem[];
  projects: ProjectItem[];
  skills: SkillGroup[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
  languages: LanguageItem[];
}

export interface ResumeAnalysis {
  overallScore?: number;
  strengths?: string[];
  weaknesses?: string[];
  suggestions?: string[];
  missingQuestions?: string[];
  roleMatch?: {
    targetRole?: string;
    score?: number;
    matchingSkills?: string[];
    missingSkills?: string[];
    keywords?: string[];
  };
}

export interface ResumeDraft {
  id: string;
  title: string;
  targetRole?: string;
  purpose?: string;
  templateId: TemplateId;
  source: DraftSource;
  createdAt: string; // ISO 8601 string
  updatedAt: string; // ISO 8601 string
  content: ResumeContent;
  aiAnalysis?: ResumeAnalysis;
}
