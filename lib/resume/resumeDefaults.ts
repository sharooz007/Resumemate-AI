import {
  ResumeContent,
  PersonalInfo,
  ResumeDraft,
  TemplateId,
} from "@/types/resume";
import { generateId, nowIso } from "@/lib/storage/localStorage";

export const DEFAULT_TEMPLATE: TemplateId = "ats-simple";

/** Empty personal info shell */
export function getDefaultPersonalInfo(): PersonalInfo {
  return {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    portfolio: "",
    website: "",
  };
}

/** Empty but valid ResumeContent structure */
export function getDefaultResumeContent(): ResumeContent {
  return {
    personalInfo: getDefaultPersonalInfo(),
    careerTarget: undefined,
    summary: "",
    education: [],
    experience: [],
    internships: [],
    projects: [],
    skills: [],
    certifications: [],
    achievements: [],
    languages: [],
  };
}

/** Create a completely empty draft (useful for "Start from Fresh") */
export function createEmptyDraft(options?: {
  title?: string;
  templateId?: TemplateId;
  source?: ResumeDraft["source"];
}): ResumeDraft {
  const now = nowIso();

  return {
    id: generateId(),
    title: options?.title?.trim() || "Untitled Resume",
    targetRole: undefined,
    purpose: undefined,
    templateId: options?.templateId ?? DEFAULT_TEMPLATE,
    source: options?.source ?? "start-fresh",
    createdAt: now,
    updatedAt: now,
    content: getDefaultResumeContent(),
  };
}

/** Create a minimal valid draft with some starter content (for testing / future) */
export function createStarterDraft(title?: string): ResumeDraft {
  const draft = createEmptyDraft({ title });
  draft.content.personalInfo = {
    ...draft.content.personalInfo,
    fullName: "Your Name",
    email: "you@example.com",
    phone: "+91 98765 43210",
    location: "City, India",
  };
  draft.content.summary =
    "Motivated and detail-oriented professional seeking opportunities to apply skills in a dynamic environment.";
  return draft;
}
