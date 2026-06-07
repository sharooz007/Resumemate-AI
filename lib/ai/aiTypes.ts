import { ResumeContent } from "@/types/resume";
import type { AIConnectionTestResult } from "@/types/ai";

// Re-export basic types for convenience
export type { AIProviderId, AISettings } from "@/types/ai";
export type { AIConnectionTestResult };

export interface TestConnectionInput {
  apiKey: string;
  model: string;
}

export interface GenerateResumeInput {
  apiKey: string;
  model: string;
  resumeContent: ResumeContent;
  targetRole?: string;
  purpose?: string;
  missingQuestionAnswers?: Record<string, string>;
}

export interface GenerateResumeOutput {
  resumeContent: ResumeContent;
  missingQuestions: string[];
  suggestions: string[];
  warnings: string[];
}

export interface OptimizeResumeInput {
  apiKey: string;
  model: string;
  rawResumeText: string;
  targetRole?: string;
  jobDescription?: string;
  missingQuestionAnswers?: Record<string, string>;
}

export interface RoleMatch {
  targetRole?: string;
  score?: number;
  matchingSkills?: string[];
  missingSkills?: string[];
  keywords?: string[];
}

export interface ResumeAnalysis {
  overallScore?: number;
  strengths?: string[];
  weaknesses?: string[];
  suggestions?: string[];
  missingQuestions?: string[];
  roleMatch?: RoleMatch;
}

export interface OptimizeResumeOutput {
  resumeContent: ResumeContent;
  analysis: ResumeAnalysis;
  roleMatch?: RoleMatch;
  missingQuestions: string[];
  suggestions: string[];
  warnings: string[];
}

export interface ImproveSectionInput {
  apiKey: string;
  model: string;
  sectionName: string;
  sectionContent: unknown; // string | string[] | object depending on section
  fullResumeContext?: ResumeContent;
  targetRole?: string;
  instruction?: string;
}

export interface ImproveSectionOutput {
  improvedContent: unknown;
  suggestions: string[];
  warnings: string[];
}

export interface AIProvider {
  testConnection(input: TestConnectionInput): Promise<AIConnectionTestResult>;
  generateResume(input: GenerateResumeInput): Promise<GenerateResumeOutput>;
  optimizeResume(input: OptimizeResumeInput): Promise<OptimizeResumeOutput>;
  improveSection(input: ImproveSectionInput): Promise<ImproveSectionOutput>;
}
